const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../assets/form-live.js'), 'utf8');
function element() { return {style:{}, append(){}, setAttribute(){}, addEventListener(){}, remove(){}}; }
async function harness(question, user = {uid:'owner'}, spinning = false) {
  let listener, authCallback, status, reads = [], updates = [], timers = [], stopped = false;
  const context = {
    location:{hash:'#formlive=abc123%3A0'},
    document:{createElement(tag){const e=element(); if(tag==='span')status=e; return e;},body:{prepend(){}}},
    window:{confirm:()=>true,addEventListener(){},FormwheelLiveBridge:{update(items){if(spinning)return false;updates.push(JSON.parse(JSON.stringify(items)));return true;}}},
    setTimeout(fn){timers.push(fn);return timers.length;},clearTimeout(){},
    firebase:{apps:[],database(){},auth(){},initializeApp(){return {
      auth:()=>({onAuthStateChanged(fn){authCallback=fn;return ()=>{};}}),
      database:()=>({ref(path){reads.push(path);return {once:async()=>({val:()=>({owner:'owner',questions:[question]})}),on(type,fn){listener=fn;},off(){stopped=true;}};}})
    };}}
  };
  vm.runInNewContext(source, context);
  authCallback(user);
  await new Promise(resolve=>setImmediate(resolve));
  return {updates,reads,status,emit(data){listener({val:()=>data});},resume(){spinning=false;timers.shift()?.();},get stopped(){return stopped;}};
}
test('live choice updates include submitted frequencies and exclude unused choices', async () => {
  const h=await harness({type:'choice',choices:['A','B','C']});
  h.emit({r1:{answers:{0:'A'}},r2:{answers:{0:'A'}},r3:{answers:{0:'B'}},r4:{answers:{0:'bad'}}});
  assert.deepEqual(h.updates[0],[{label:'A',weight:2},{label:'B',weight:1}]);
  h.emit({r1:{answers:{0:'B'}}});
  assert.deepEqual(h.updates[1],[{label:'B',weight:1}]);
  h.emit(null);
  assert.deepEqual(h.updates[2],[]);
  assert.match(h.status.textContent,/제출된 답변이 없어요/);
});
test('checkbox counts individual selections; duplicate values count once', async () => {
  const h=await harness({type:'checkbox',choices:['A','B','C']});
  h.emit({r1:{answers:{0:['A','B','A']}},r2:{answers:{0:['B']}},r3:{answers:{0:[]}},r4:{answers:{0:['bad']}}});
  assert.deepEqual(h.updates[0],[{label:'A',weight:1},{label:'B',weight:2}]);
});
test('text works with existing stored replies and ignores blank answers', async () => {
  const h=await harness({type:'text'});
  h.emit({r1:{answers:{0:'hello'}},r2:{answers:{0:' hello '}},r3:{answers:{0:' '}},r4:{}});
  assert.deepEqual(h.updates[0],[{label:'hello',weight:2}]);
});
test('non-owner never reads private responses', async () => {
  const h=await harness({type:'choice',choices:['A']},{uid:'other'});
  assert.deepEqual(h.reads,['formwheelV2/forms/abc123/public']);
  assert.match(h.status.textContent,/게시한 사람만/);
});
test('live update waits for spinning to finish', async () => {
  const h=await harness({type:'choice',choices:['A']},{uid:'owner'},true);
  h.emit({r1:{answers:{0:'A'}}});
  assert.equal(h.updates.length,0);
  h.resume();
  assert.deepEqual(h.updates[0],[{label:'A',weight:1}]);
});
