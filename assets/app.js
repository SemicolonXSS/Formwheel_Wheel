(function () {
  const PALETTE = ["#E8B86D", "#6B7A97", "#C97B63", "#8FA998", "#D4A5C9", "#7E9CD8", "#B7A16C", "#7FB0A6"];
  const EFFECT_COLORS = PALETTE.concat(["#FFFFFF", "#E8B86D"]);
  const STORAGE_KEY = "formwheel-entries";
  const SETTINGS_KEY = "formwheel-settings";
  const USERS_KEY = "formwheel-users";
  const SESSION_KEY = "formwheel-session";
  const PRESETS_KEY = "formwheel-presets";
  const HISTORY_KEY = "formwheel-history";
  const DEFAULT_SETTINGS = {
    duration: 5.6, rounds: 7, popupStyle: "gold", popupFont: "default", effect: "confetti",
    background: "#FCF8ED", backgroundType: "color", backgroundImage: null,
    hubType: "color", hubColor: "#E5EAF3", hubImage: null,
    hubShape: "circle", wheelShape: "circle",
    wheelBorderColor: "#D5DAE5", wheelBorderWidth: 6,
    sliceTextColor: "#1B1A2E", sliceBorderColor: "#1B1A2E",
    soundEffect: "classic",
    excludeMode: false,
    glitchColors: ["#39FF14", "#FF2079", "#00EAFF", "#FFFFFF"],
    neonColor: "#39FF88",
    lightningColor: "#EAF0FF",
    matrixColor: "#39FF88",
    bubbleColor: "#BFE8FF",
    secretUnlocked: false,
    language: "ko"
  };
  const POPUP_FONTS = {
    default: "Georgia, 'Iowan Old Style', serif",
    sans: "'Poppins', ui-sans-serif, -apple-system, sans-serif",
    blackhan: "'Black Han Sans', ui-sans-serif, sans-serif",
    dohyeon: "'Do Hyeon', ui-sans-serif, sans-serif",
    pen: "'Nanum Pen Script', cursive",
    mono: "'Courier New', ui-monospace, monospace",
  };
  const DURATION_MIN = 2, DURATION_MAX = 15;
  const ROUNDS_MIN = 2, ROUNDS_MAX = 20;
  const WEIGHT_MIN = 1, WEIGHT_MAX = 10;
  const BORDER_WIDTH_MIN = 0, BORDER_WIDTH_MAX = 20;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ---------- i18n ----------
  const I18N = {
    ko: {
      login: "로그인", logout: "로그아웃", signup: "회원가입",
      brandTag: "돌림판",
      subtitle: '<code>[어쩌고] [저쩌고]</code> 처럼 대괄호로 적으면 각각 개별 항목으로 들어가고, 대괄호 없이 줄바꿈만 해도 한 줄씩 항목으로 들어가요. <code>[항목-5]</code>처럼 "-" 뒤에 숫자만 쓰면 그 숫자가 초기 가중치(1~10)로 설정돼요. <code>[어쩌고-저쩌고]</code>처럼 "-" 뒤가 숫자가 아니면 그 부분은 note로 저장되어, 그 항목이 당첨된 뒤 팝업이 닫히면 하단에 작게 표시돼요.',
      itemListTitle: function (n) { return "항목 목록 (" + n + "개)"; },
      copyAll: "모두 복사", copied: "복사됨 ✓",
      resetEffects: "효과 초기화", clearAll: "전체 삭제",
      newInputPlaceholder: "[어쩌고] [저쩌고]  또는  줄바꿈으로 한 줄씩",
      addBtn: "추가",
      addHint: '예: <code>[인터스텔라] [듄] [기생충-3]</code> 처럼 <code>-숫자</code>를 붙이면 그 항목 초기 크기(가중치)가 바로 설정돼요. 나중에 목록에서 항목 옆 숫자로도 언제든 조절할 수 있어요.',
      rotationSettingsTitle: "회전 설정",
      durationLabel: "회전 시간 (초)", roundsLabel: "회전 수 (속도)",
      popupSettingsTitle: "당첨 팝업 설정",
      popupStyleLabel: "팝업 스타일",
      popupStyleGold: "골드 (기본)", popupStyleBold: "화려한 그라디언트", popupStyleMinimal: "미니멀", popupStyleNeon: "네온", popupStyleRetro: "레트로",
      popupStyleAurora: "오로라", popupStylePaper: "찢어진 종이", popupStyleRoyal: "로얄 벨벳",
      popupStyleDiamond: "다이아몬드", popupStyleDiamondLocked: "다이아몬드 (시크릿)",
      popupStyleFire: "파이어", popupStyleFireLocked: "파이어 (시크릿)",
      popupStyleGalaxy: "갤럭시", popupStyleGalaxyLocked: "갤럭시 (시크릿)",
      neonColorLabel: "네온 색상",
      lightningColorLabel: "번개 색상", matrixColorLabel: "매트릭스 색상", bubbleColorLabel: "비눗방울 색상",
      effectLabel: "효과",
      effectConfetti: "폭죽 (컨페티)", effectFireworks: "불꽃놀이", effectSparkle: "반짝반짝", effectHearts: "하트 뿌리기",
      effectGlitch: "해킹 글리치", effectGlitchLocked: "해킹 글리치 (로그인 필요)", effectNone: "효과 없음",
      effectSnow: "눈송이", effectBalloons: "풍선 날리기", effectBubbles: "비눗방울",
      effectMoney: "머니 레인", effectMoneyLocked: "머니 레인 (시크릿)",
      effectLightning: "번개", effectLightningLocked: "번개 (시크릿)",
      effectMatrix: "매트릭스", effectMatrixLocked: "매트릭스 (시크릿)",
      secretCodeLabel: "시크릿 코드", secretCodePlaceholder: "코드를 입력하세요",
      secretUnlockBtn: "확인", secretUnlockedBadge: "🔓 시크릿 테마 잠금 해제됨",
      secretWrongCode: "코드가 올바르지 않아요.",
      soundSettingsTitle: "효과음 설정", soundEffectLabel: "효과음",
      soundClassic: "클래식 딸깍이", soundArcade: "아케이드", soundDrumroll: "드럼롤", soundChime: "차임벨 (당첨음만)", soundNone: "없음",
      excludeModeTitle: "제외 모드", excludeModeLabel: "제외 모드 켜기",
      excludeModeHint: "켜두면 당첨된 항목이 삭제되지 않고 회색으로 표시되어 다음부터 제외돼요. 완전히 삭제하려면 팝업의 삭제 버튼을 쓰세요.",
      resetExcludedBtn: "제외 초기화",
      excludeEntryTitle: "제외하기", includeEntryTitle: "포함하기", excludedNoneToSpin: "제외되지 않은 항목이 없어요.",
      historyTitle: "당첨 히스토리", historyEmpty: "아직 당첨 기록이 없어요.", clearHistoryBtn: "기록 지우기",
      shareBtn: "링크 공유", shareCopied: "링크 복사됨 ✓",
      importTitle: "공유된 돌림판을 불러올까요?", importBody: "지금 만들어둔 항목과 설정을 덮어써요. 되돌릴 수 없어요.",
      importConfirmBtn: "불러오기",
      popupFontLabel: "팝업 글씨체",
      fontDefault: "기본 (세리프)", fontSans: "모던 산세리프", fontBlackhan: "블랙한산스", fontDohyeon: "도현체", fontPen: "나눔손글씨", fontMono: "타자기체",
      glitchColorsLabel: "글리치 색상",
      decorateTitle: "꾸미기 설정",
      decorateLockNote: "🔒 배경(색상/사진), 돌림판 테두리/모양, 중앙 원 스타일·모양(색상/레인보우/사진/없음, 원/사각형/삼각형 등), 각 항목 색상은 로그인 후에 바꿀 수 있어요. 지금은 게스트로 돌림판을 사용할 수 있어요.",
      bgStyleLabel: "배경 스타일", bgColorOpt: "색상", bgImageOpt: "사진 업로드",
      borderColorLabel: "테두리 색상", bgColorLabel: "배경 색상",
      sliceTextColorLabel: "항목 글씨 색상", sliceBorderColorLabel: "항목 테두리 색상",
      bgImageSelectLabel: "배경 사진 선택", removeBtn: "제거",
      borderWidthLabel: "테두리 두께 (px)", wheelShapeLabel: "돌림판 테두리 모양",
      shapeCircle: "원 (기본)", shapeSquare: "사각형", shapeTriangle: "삼각형", shapeDiamond: "다이아몬드", shapePentagon: "오각형", shapeHexagon: "육각형",
      hubStyleLabel: "중앙 원 스타일", hubColorOpt: "단색", hubRainbowOpt: "레인보우", hubImageOpt: "사진 업로드", hubNoneOpt: "없음",
      hubShapeLabel: "중앙 원 모양", hubColorLabel: "중앙 원 색상", hubImageSelectLabel: "사진 선택",
      saveWheelTitle: "돌림판 저장",
      saveWheelLockNote: "🔒 로그인하면 지금 항목·가중치·색상·설정을 이름 붙여 저장하고, 나중에 다시 불러올 수 있어요.",
      presetNamePlaceholder: "프리셋 이름 (예: 점심 메뉴)", saveBtn: "저장",
      noPresetsYet: "아직 저장된 돌림판이 없어요.", loadBtn: "불러오기", deleteBtn: "삭제",
      noEntriesYet: "아직 항목이 없어요. 위에서 추가해보세요.",
      spinning: "도는 중...", spinBtn: "돌리기", recentWinnerLabel: "최근 당첨",
      footerText: "데이터는 이 앱에 안전하게 저장됩니다.",
      editBtn: "수정",
      entryColorTitle: "항목 색상", entryColorTitleLocked: "항목 색상 (로그인 후 변경 가능)",
      entryImageTitle: "항목 사진 업로드", entryImageTitleLocked: "항목 사진 업로드 (로그인 필요)",
      entryImageRemoveTitle: "사진 제거",
      weightTitle: "크기 (칸 비율, 클수록 당첨 확률 높음)",
      winnerLabel: "당첨", deleteWinnerBtn: "이 항목 삭제하기", confirmBtn: "확인",
      confirmClearTitle: "항목을 전부 삭제할까요?", confirmClearBody: "되돌릴 수 없어요.", cancelBtn: "취소",
      loginTitle: "이 기기의 로컬 프로필 로그인", signupTitle: "이 기기의 로컬 프로필 만들기",
      emailLabel: "이메일", passwordLabel: "비밀번호", passwordLabelSignup: "비밀번호 (6자 이상)", passwordConfirmLabel: "비밀번호 확인",
      notRobotLabel: "저는 로봇이 아닙니다",
      signupSubmit: "가입하기", loginSubmit: "로그인",
      noAccountText: "이 기기에 저장된 프로필이 없으신가요? 다른 기기와 동기화되거나 이메일이 인증되지 않습니다. ", haveAccountText: "이 프로필은 현재 브라우저에만 저장되며 이메일 인증·복구·다른 기기 로그인을 지원하지 않습니다. 이미 로컬 프로필이 있으신가요? ",
      errInvalidEmail: "올바른 이메일 형식이 아니에요.",
      errPasswordShort: "비밀번호는 6자 이상이어야 해요.",
      errPasswordMismatch: "비밀번호가 일치하지 않아요.",
      errNotRobot: "로봇이 아님을 확인해주세요.",
      errEmailExists: "이미 가입된 이메일이에요.",
      errEmailNotFound: "가입되지 않은 이메일이에요.",
      errWrongPassword: "비밀번호가 올바르지 않아요.",
      languageLabel: "언어",
      presetCount: function (n) { return "(" + n + "개)"; },
    },
    en: {
      login: "Log in", logout: "Log out", signup: "Sign up",
      brandTag: "Wheel",
      subtitle: 'Write <code>[Option A] [Option B]</code> in brackets to add each as its own item, or just put one per line without brackets. Add <code>[Item-5]</code> ("-" followed by a number) to set that item\'s starting weight (1–10). If what follows "-" isn\'t a number, like <code>[Item-note]</code>, it\'s saved as a note that shows below the wheel after that item wins and the popup closes.',
      itemListTitle: function (n) { return "Items (" + n + ")"; },
      copyAll: "Copy All", copied: "Copied ✓",
      resetEffects: "Reset Effects", clearAll: "Clear All",
      newInputPlaceholder: "[Option A] [Option B]  or one per line",
      addBtn: "Add",
      addHint: 'e.g. <code>[Pizza] [Sushi] [Tacos-3]</code> — adding <code>-number</code> sets that item\'s starting size (weight) right away. You can always adjust it later using the number next to each item.',
      rotationSettingsTitle: "Spin Settings",
      durationLabel: "Spin Duration (sec)", roundsLabel: "Spin Rounds (speed)",
      popupSettingsTitle: "Winner Popup Settings",
      popupStyleLabel: "Popup Style",
      popupStyleGold: "Gold (default)", popupStyleBold: "Bold Gradient", popupStyleMinimal: "Minimal", popupStyleNeon: "Neon", popupStyleRetro: "Retro",
      popupStyleAurora: "Aurora", popupStylePaper: "Torn Paper", popupStyleRoyal: "Royal Velvet",
      popupStyleDiamond: "Diamond", popupStyleDiamondLocked: "Diamond (secret)",
      popupStyleFire: "Fire", popupStyleFireLocked: "Fire (secret)",
      popupStyleGalaxy: "Galaxy", popupStyleGalaxyLocked: "Galaxy (secret)",
      neonColorLabel: "Neon Color",
      lightningColorLabel: "Lightning Color", matrixColorLabel: "Matrix Color", bubbleColorLabel: "Bubble Color",
      effectLabel: "Effect",
      effectConfetti: "Confetti", effectFireworks: "Fireworks", effectSparkle: "Sparkle", effectHearts: "Hearts",
      effectGlitch: "Hacker Glitch", effectGlitchLocked: "Hacker Glitch (login required)", effectNone: "No Effect",
      effectSnow: "Snow", effectBalloons: "Balloons", effectBubbles: "Bubbles",
      effectMoney: "Money Rain", effectMoneyLocked: "Money Rain (secret)",
      effectLightning: "Lightning", effectLightningLocked: "Lightning (secret)",
      effectMatrix: "Matrix", effectMatrixLocked: "Matrix (secret)",
      secretCodeLabel: "Secret Code", secretCodePlaceholder: "Enter code",
      secretUnlockBtn: "Unlock", secretUnlockedBadge: "🔓 Secret themes unlocked",
      secretWrongCode: "That code isn't right.",
      soundSettingsTitle: "Sound Effects", soundEffectLabel: "Sound",
      soundClassic: "Classic Click", soundArcade: "Arcade", soundDrumroll: "Drumroll", soundChime: "Chime (win only)", soundNone: "None",
      excludeModeTitle: "Exclude Mode", excludeModeLabel: "Turn on Exclude Mode",
      excludeModeHint: "When on, a winning item isn't deleted — it's grayed out and skipped from then on. Use the popup's delete button to remove it for good.",
      resetExcludedBtn: "Reset Exclusions",
      excludeEntryTitle: "Exclude", includeEntryTitle: "Include", excludedNoneToSpin: "No items left to spin.",
      historyTitle: "Winner History", historyEmpty: "No winners yet.", clearHistoryBtn: "Clear History",
      shareBtn: "Share Link", shareCopied: "Link Copied ✓",
      importTitle: "Load the shared wheel?", importBody: "This will overwrite your current items and settings. This can't be undone.",
      importConfirmBtn: "Load",
      popupFontLabel: "Popup Font",
      fontDefault: "Default (Serif)", fontSans: "Modern Sans", fontBlackhan: "Black Han Sans", fontDohyeon: "Do Hyeon", fontPen: "Handwriting", fontMono: "Typewriter",
      glitchColorsLabel: "Glitch Colors",
      decorateTitle: "Customize",
      decorateLockNote: "🔒 Log in to change the background (color/photo), wheel border/shape, center hub style & shape (color/rainbow/photo/none, circle/square/triangle etc.), and each item's color. You can still use the wheel as a guest for now.",
      bgStyleLabel: "Background Style", bgColorOpt: "Color", bgImageOpt: "Upload Photo",
      borderColorLabel: "Border Color", bgColorLabel: "Background Color",
      sliceTextColorLabel: "Item Text Color", sliceBorderColorLabel: "Item Border Color",
      bgImageSelectLabel: "Choose Background Photo", removeBtn: "Remove",
      borderWidthLabel: "Border Width (px)", wheelShapeLabel: "Wheel Border Shape",
      shapeCircle: "Circle (default)", shapeSquare: "Square", shapeTriangle: "Triangle", shapeDiamond: "Diamond", shapePentagon: "Pentagon", shapeHexagon: "Hexagon",
      hubStyleLabel: "Center Hub Style", hubColorOpt: "Solid Color", hubRainbowOpt: "Rainbow", hubImageOpt: "Upload Photo", hubNoneOpt: "None",
      hubShapeLabel: "Center Hub Shape", hubColorLabel: "Center Hub Color", hubImageSelectLabel: "Choose Photo",
      saveWheelTitle: "Save Wheel",
      saveWheelLockNote: "🔒 Log in to save your current items, weights, colors, and settings under a name, and load them again later.",
      presetNamePlaceholder: "Preset name (e.g. Lunch options)", saveBtn: "Save",
      noPresetsYet: "No saved wheels yet.", loadBtn: "Load", deleteBtn: "Delete",
      noEntriesYet: "No items yet. Add some above.",
      spinning: "Spinning...", spinBtn: "Spin", recentWinnerLabel: "Recent Winner",
      footerText: "Your data is saved securely in this app.",
      editBtn: "Edit",
      entryColorTitle: "Item Color", entryColorTitleLocked: "Item Color (log in to change)",
      entryImageTitle: "Upload Item Photo", entryImageTitleLocked: "Upload Item Photo (login required)",
      entryImageRemoveTitle: "Remove Photo",
      weightTitle: "Size (slice weight — higher means more likely to win)",
      winnerLabel: "Winner", deleteWinnerBtn: "Delete This Item", confirmBtn: "OK",
      confirmClearTitle: "Clear all items?", confirmClearBody: "This can't be undone.", cancelBtn: "Cancel",
      loginTitle: "Log in", signupTitle: "Sign up",
      emailLabel: "Email", passwordLabel: "Password", passwordLabelSignup: "Password (6+ characters)", passwordConfirmLabel: "Confirm Password",
      notRobotLabel: "I'm not a robot",
      signupSubmit: "Sign Up", loginSubmit: "Log In",
      noAccountText: "Don't have an account? ", haveAccountText: "Already have an account? ",
      errInvalidEmail: "Please enter a valid email address.",
      errPasswordShort: "Password must be at least 6 characters.",
      errPasswordMismatch: "Passwords don't match.",
      errNotRobot: "Please confirm you're not a robot.",
      errEmailExists: "This email is already registered.",
      errEmailNotFound: "This email isn't registered.",
      errWrongPassword: "Incorrect password.",
      languageLabel: "Language",
      presetCount: function (n) { return "(" + n + ")"; },
    },
  };

  function t(key) {
    const lang = (settings && settings.language) || "ko";
    const dict = I18N[lang] || I18N.ko;
    const val = dict[key];
    return val !== undefined ? val : (I18N.ko[key] !== undefined ? I18N.ko[key] : key);
  }

  function updateLanguage(val) {
    if (spinning) return;
    settings.language = (val === "en") ? "en" : "ko";
    saveSettings();
    render();
  }

  let settings = { ...DEFAULT_SETTINGS };
  let entries = [];
  let editingId = null;
  let spinning = false;
  let currentRotation = 0;
  let lastWinner = null;
  let copyFeedback = false;

  let winnerModalOpen = false;
  let confirmClearOpen = false;
  let effectStarted = false;
  let effectCleanup = null;

  // --- 계정 관련 상태 ---
  let users = [];        // { id, email, passHash, verified }[]
  let currentUser = null; // { email } | null
  let authView = null;    // null | "login" | "signup"
  let authBusy = false;
  let authForm = { email: "", password: "", confirm: "", notRobot: false, error: "" };

  // --- 저장된 돌림판(프리셋) 상태: { [email]: [{id,name,createdAt,entries,settings}] } ---
  let presetsStore = {};
  let presetNameInputValue = "";

  // --- 시크릿 코드 (FWsecret) 상태 ---
  let secretCodeInputValue = "";
  let secretCodeError = "";

  // --- 당첨 히스토리 ---
  let history = [];

  // --- 효과음 (Web Audio API, 외부 파일 없이 합성음 사용) ---
  let audioCtx = null;

  // --- 링크 공유 / 가져오기 ---
  let shareCopyFeedback = false;
  let importPendingPayload = null;

  const root = document.getElementById("wheel-app");

  function uid() {
    return "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function resetAuthForm() {
    authForm = { email: "", password: "", confirm: "", notRobot: false, error: "" };
  }

  // Claude 아티팩트 안에서는 window.storage(영구 저장소)를 쓰고,
  // 다른 곳에 호스팅해서 독립 웹사이트로 쓸 때는 자동으로 localStorage로 전환된다.
  const hasArtifactStorage = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";

  async function storageGet(key, shared) {
    if (hasArtifactStorage) {
      try {
        return await window.storage.get(key, !!shared);
      } catch (e) {
        return null;
      }
    }
    try {
      const raw = localStorage.getItem((shared ? "shared:" : "") + key);
      return raw ? { value: raw } : null;
    } catch (e) {
      return null;
    }
  }

  async function storageSet(key, value, shared) {
    if (hasArtifactStorage) {
      try {
        return await window.storage.set(key, value, !!shared);
      } catch (e) {
        return null;
      }
    }
    try {
      localStorage.setItem((shared ? "shared:" : "") + key, value);
      return true;
    } catch (e) {
      return null;
    }
  }

  function clamp(v, min, max) {
    if (Number.isNaN(v)) return min;
    return Math.min(max, Math.max(min, v));
  }

  async function loadSettings() {
    try {
      const res = await storageGet(SETTINGS_KEY, false);
      if (res && res.value) {
        const parsed = JSON.parse(res.value);
        settings = { ...DEFAULT_SETTINGS, ...parsed };
        // Migrate only legacy default dark colors; retain other custom colors/photos.
        if (settings.backgroundType === "color" && settings.background?.toUpperCase() === "#1B1A2E") settings.background = DEFAULT_SETTINGS.background;
        if (settings.wheelBorderColor?.toUpperCase() === "#242338") settings.wheelBorderColor = DEFAULT_SETTINGS.wheelBorderColor;
      }
    } catch (e) {
      settings = { ...DEFAULT_SETTINGS };
    }
  }

  async function saveSettings() {
    try {
      await storageSet(SETTINGS_KEY, JSON.stringify(settings), false);
    } catch (e) {
      console.error("설정 저장 실패", e);
    }
  }

  async function loadEntries() {
    try {
      const res = await storageGet(STORAGE_KEY, false);
      if (res && res.value) entries = JSON.parse(res.value);
    } catch (e) {
      entries = [];
    }
  }

  async function saveEntries() {
    try {
      await storageSet(STORAGE_KEY, JSON.stringify(entries), false);
    } catch (e) {
      console.error("저장 실패", e);
    }
  }

  async function loadHistory() {
    try {
      const res = await storageGet(HISTORY_KEY, false);
      if (res && res.value) history = JSON.parse(res.value);
    } catch (e) {
      history = [];
    }
  }

  async function saveHistory() {
    try {
      await storageSet(HISTORY_KEY, JSON.stringify(history), false);
    } catch (e) {
      console.error("히스토리 저장 실패", e);
    }
  }

  function recordHistory(label) {
    history.unshift({ label, ts: Date.now() });
    if (history.length > 50) history.length = 50;
    saveHistory();
  }

  function clearHistory() {
    history = [];
    saveHistory();
    render();
  }

  // --- 계정 저장/불러오기 (사용자 목록/인증대기는 공용 저장소 사용) ---
  async function loadUsers() {
    try {
      const res = await storageGet(USERS_KEY, true);
      if (res && res.value) users = JSON.parse(res.value);
    } catch (e) {
      users = [];
    }
  }

  async function saveUsers() {
    try {
      await storageSet(USERS_KEY, JSON.stringify(users), true);
    } catch (e) {
      console.error("사용자 저장 실패", e);
    }
  }

  async function loadSession() {
    try {
      const res = await storageGet(SESSION_KEY, false);
      if (res && res.value) {
        const parsed = JSON.parse(res.value);
        if (parsed && parsed.email) currentUser = { email: parsed.email };
      }
    } catch (e) {
      currentUser = null;
    }
  }

  async function saveSession() {
    try {
      await storageSet(SESSION_KEY, JSON.stringify({ email: currentUser ? currentUser.email : null }), false);
    } catch (e) {
      console.error("세션 저장 실패", e);
    }
  }

  // --- 저장된 돌림판(프리셋): 계정별 목록을 공용 저장소에 보관 ---
  async function loadPresetsStore() {
    try {
      const res = await storageGet(PRESETS_KEY, true);
      if (res && res.value) presetsStore = JSON.parse(res.value);
    } catch (e) {
      presetsStore = {};
    }
  }

  async function savePresetsStore() {
    try {
      await storageSet(PRESETS_KEY, JSON.stringify(presetsStore), true);
    } catch (e) {
      console.error("프리셋 저장 실패", e);
    }
  }

  function getUserPresets() {
    
    return presetsStore[currentUser ? currentUser.email : "__guest__"] || [];
  }

  // 프리셋에는 "꾸미기" 관련 값만 담는다. 회전 시간/횟수, 팝업 스타일, 효과는
  // 프리셋과 무관하게 유지되는 개인 설정으로 취급한다.
  function extractStyleSettings(s) {
    return {
      background: s.background,
      backgroundType: s.backgroundType,
      backgroundImage: s.backgroundImage,
      hubType: s.hubType,
      hubColor: s.hubColor,
      hubImage: s.hubImage,
      hubShape: s.hubShape,
      wheelShape: s.wheelShape,
      wheelBorderColor: s.wheelBorderColor,
      wheelBorderWidth: s.wheelBorderWidth,
      sliceTextColor: s.sliceTextColor,
      sliceBorderColor: s.sliceBorderColor,
    };
  }

  async function saveCurrentPreset() {
    if (entries.length === 0) return;
    const name = presetNameInputValue.trim();
    if (!name) return;
    const list = presetsStore[currentUser ? currentUser.email : "__guest__"] || (presetsStore[currentUser ? currentUser.email : "__guest__"] = []);
    list.unshift({
      id: uid(),
      name,
      createdAt: Date.now(),
      entries: JSON.parse(JSON.stringify(entries)),
      settings: JSON.parse(JSON.stringify(extractStyleSettings(settings))),
    });
    if (list.length > 20) list.length = 20;
    await savePresetsStore();
    presetNameInputValue = "";
    render();
  }

  function loadPreset(id) {
    if (spinning) return;
    const list = presetsStore[currentUser ? currentUser.email : "__guest__"] || [];
    const preset = list.find((p) => p.id === id);
    if (!preset) return;
    entries = JSON.parse(JSON.stringify(preset.entries));
    const ps = preset.settings || {};
    settings = {
      ...settings,
      background: ps.background !== undefined ? ps.background : settings.background,
      backgroundType: ps.backgroundType !== undefined ? ps.backgroundType : settings.backgroundType,
      backgroundImage: ps.backgroundImage !== undefined ? ps.backgroundImage : settings.backgroundImage,
      hubType: ps.hubType !== undefined ? ps.hubType : settings.hubType,
      hubColor: ps.hubColor !== undefined ? ps.hubColor : settings.hubColor,
      hubImage: ps.hubImage !== undefined ? ps.hubImage : settings.hubImage,
      hubShape: ps.hubShape !== undefined ? ps.hubShape : settings.hubShape,
      wheelShape: ps.wheelShape !== undefined ? ps.wheelShape : settings.wheelShape,
      wheelBorderColor: ps.wheelBorderColor !== undefined ? ps.wheelBorderColor : settings.wheelBorderColor,
      wheelBorderWidth: ps.wheelBorderWidth !== undefined ? ps.wheelBorderWidth : settings.wheelBorderWidth,
      sliceTextColor: ps.sliceTextColor !== undefined ? ps.sliceTextColor : settings.sliceTextColor,
      sliceBorderColor: ps.sliceBorderColor !== undefined ? ps.sliceBorderColor : settings.sliceBorderColor,
    };
    currentRotation = 0;
    lastWinner = null;
    editingId = null;
    saveEntries();
    saveSettings();
    render();
  }

  async function deletePreset(id) {
    
    const list = presetsStore[currentUser ? currentUser.email : "__guest__"] || [];
    presetsStore[currentUser ? currentUser.email : "__guest__"] = list.filter((p) => p.id !== id);
    await savePresetsStore();
    render();
  }

  async function hashPassword(pw) {
    const enc = new TextEncoder().encode("formwheel-salt-v1:" + pw);
    const buf = await crypto.subtle.digest("SHA-256", enc);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  // --- 회원가입: 정보 입력 + "로봇이 아닙니다" 체크 확인 ---
  async function submitSignup() {
    authForm.error = "";
    const email = authForm.email.trim().toLowerCase();
    const pw = authForm.password;
    const confirmPw = authForm.confirm;
    if (!EMAIL_RE.test(email)) { authForm.error = t("errInvalidEmail"); render(); return; }
    if (pw.length < 6) { authForm.error = t("errPasswordShort"); render(); return; }
    if (pw !== confirmPw) { authForm.error = t("errPasswordMismatch"); render(); return; }
    if (!authForm.notRobot) { authForm.error = t("errNotRobot"); render(); return; }
    if (users.find((u) => u.email === email && u.verified)) { authForm.error = t("errEmailExists"); render(); return; }

    authBusy = true;
    render();
    const passHash = await hashPassword(pw);
    users = users.filter((u) => u.email !== email);
    users.push({ id: uid(), email, passHash, verified: true });
    await saveUsers();
    authBusy = false;
    currentUser = { email };
    await saveSession();
    authView = null;
    resetAuthForm();
    render();
  }

  async function submitLogin() {
    authForm.error = "";
    const email = authForm.email.trim().toLowerCase();
    const pw = authForm.password;
    const user = users.find((u) => u.email === email && u.verified);
    if (!user) { authForm.error = t("errEmailNotFound"); render(); return; }
    authBusy = true;
    render();
    const passHash = await hashPassword(pw);
    authBusy = false;
    if (passHash !== user.passHash) { authForm.error = t("errWrongPassword"); render(); return; }
    currentUser = { email };
    await saveSession();
    authView = null;
    resetAuthForm();
    render();
  }

  function logout() {
    currentUser = null;
    saveSession();
    render();
  }

  function updateEntry(id, label) {
    const e = entries.find((x) => x.id === id);
    if (!e || !label.trim()) return;
    e.label = label.trim();
    editingId = null;
    saveEntries();
    render();
  }

  function deleteEntry(id) {
    entries = entries.filter((x) => x.id !== id);
    if (entries.length === 0) lastWinner = null;
    saveEntries();
    render();
  }

  // --- 항목 모두 복사: [항목-숫자] 문법을 그대로 써서 나중에 다시 붙여넣어도 가중치가 유지되게 구성 ---
  function entriesToText() {
    return entries
      .map((e) => ((e.weight && e.weight !== 1) ? (e.label + "-" + e.weight) : e.label))
      .join("\n");
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch (e) {
      return false;
    }
  }

  async function copyAllEntries() {
    if (entries.length === 0) return;
    const text = entriesToText();
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (e) {
      ok = false;
    }
    if (!ok) ok = fallbackCopy(text);
    if (ok) {
      copyFeedback = true;
      render();
      setTimeout(() => { copyFeedback = false; render(); }, 1500);
    }
  }

  // --- 전체 삭제 (인앱 확인창 사용: 일부 환경에서 window.confirm이 동작하지 않아 교체) ---
  function requestClearAll() {
    if (entries.length === 0 || spinning) return;
    confirmClearOpen = true;
    render();
  }

  function cancelClearAll() {
    confirmClearOpen = false;
    render();
  }

  function confirmClearAll() {
    entries = [];
    lastWinner = null;
    currentRotation = 0;
    confirmClearOpen = false;
    saveEntries();
    render();
  }

  // --- 회전/팝업 효과 설정만 초기화 (배경·색상 커스텀은 유지) ---
  function resetEffectSettings() {
    if (spinning) return;
    settings.duration = DEFAULT_SETTINGS.duration;
    settings.rounds = DEFAULT_SETTINGS.rounds;
    settings.popupStyle = DEFAULT_SETTINGS.popupStyle;
    settings.effect = DEFAULT_SETTINGS.effect;
    saveSettings();
    render();
  }

  // --- 당첨 팝업에서 해당 항목 바로 삭제 ---
  function deleteWinnerEntry() {
    if (!lastWinner) return;
    const id = lastWinner.id;
    entries = entries.filter((x) => x.id !== id);
    lastWinner = null;
    winnerModalOpen = false;
    stopEffect();
    saveEntries();
    render();
  }

  function updateDuration(raw) {
    const v = clamp(parseFloat(raw), DURATION_MIN, DURATION_MAX);
    settings.duration = Math.round(v * 10) / 10;
    saveSettings();
  }

  function updateRounds(raw) {
    const v = clamp(parseInt(raw, 10), ROUNDS_MIN, ROUNDS_MAX);
    settings.rounds = v;
    saveSettings();
  }

  function updatePopupStyle(val) {
    if (SECRET_POPUP_STYLES.includes(val) && !settings.secretUnlocked) return; // 시크릿 코드 필요
    settings.popupStyle = val;
    saveSettings();
    render();
  }

  function updatePopupFont(val) {
    settings.popupFont = val;
    saveSettings();
    render();
  }

  const SECRET_EFFECTS = ["money", "lightning", "matrix"];
  const SECRET_POPUP_STYLES = ["diamond", "fire", "galaxy"];

  function updateEffect(val) {
    
    if (SECRET_EFFECTS.includes(val) && !settings.secretUnlocked) return; // 시크릿 코드 필요
    settings.effect = val;
    saveSettings();
    render();
  }

  function updateNeonColor(val) {
    settings.neonColor = val;
    saveSettings();
    render();
  }

  function updateLightningColor(val) {
    settings.lightningColor = val;
    saveSettings();
    render();
  }

  function updateMatrixColor(val) {
    settings.matrixColor = val;
    saveSettings();
    render();
  }

  function updateBubbleColor(val) {
    settings.bubbleColor = val;
    saveSettings();
    render();
  }

  function hexToRgb(hex) {
    const h = String(hex || "").replace("#", "");
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const bigint = parseInt(full, 16);
    if (Number.isNaN(bigint)) return "57,255,136";
    return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255].join(",");
  }

  function submitSecretCode() {
    const code = secretCodeInputValue.trim();
    if (code.toLowerCase() === "fwsecret") {
      settings.secretUnlocked = true;
      secretCodeInputValue = "";
      secretCodeError = "";
      saveSettings();
      render();
    } else {
      secretCodeError = t("secretWrongCode");
      render();
    }
  }

  function updateGlitchColor(index, val) {
    
    if (!Array.isArray(settings.glitchColors)) settings.glitchColors = DEFAULT_SETTINGS.glitchColors.slice();
    settings.glitchColors[index] = val;
    saveSettings();
  }

  function updateWeight(id, raw) {
    const e = entries.find((x) => x.id === id);
    if (!e) return;
    e.weight = clamp(Number(raw), 0.000001, WEIGHT_MAX); patChanges=[];
    saveEntries();
    render();
  }

  // --- 로그인한 사용자만 배경/항목 색상/중앙 원 색상을 바꿀 수 있음 ---
  function updateBackground(val) {
    if (spinning) return;
    settings.background = val;
    saveSettings();
    render();
  }

  function updateBackgroundType(val) {
    if (spinning) return;
    settings.backgroundType = val;
    saveSettings();
    render();
  }

  function updateBackgroundImage(file) {
    if (spinning || !file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 1600;
        const scale = Math.min(1, maxW / img.width);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        settings.backgroundImage = canvas.toDataURL("image/jpeg", 0.82);
        saveSettings();
        render();
      };
      img.onerror = function () { /* 이미지를 읽지 못하면 조용히 무시 */ };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function removeBackgroundImage() {
    
    settings.backgroundImage = null;
    saveSettings();
    render();
  }

  function updateHubColor(val) {
    if (spinning) return;
    settings.hubColor = val;
    saveSettings();
    render();
  }

  function updateHubType(val) {
    if (spinning) return;
    settings.hubType = val;
    saveSettings();
    render();
  }

  function updateHubImage(file) {
    if (spinning || !file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const size = 120;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const s = Math.min(img.width, img.height);
        const sx = (img.width - s) / 2;
        const sy = (img.height - s) / 2;
        ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
        settings.hubImage = canvas.toDataURL("image/jpeg", 0.85);
        saveSettings();
        render();
      };
      img.onerror = function () { /* 이미지를 읽지 못하면 조용히 무시 */ };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function removeHubImage() {
    
    settings.hubImage = null;
    saveSettings();
    render();
  }

  function updateWheelBorderColor(val) {
    if (spinning) return;
    settings.wheelBorderColor = val;
    saveSettings();
    render();
  }

  function updateWheelBorderWidth(raw) {
    if (spinning) return;
    const v = clamp(parseInt(raw, 10), BORDER_WIDTH_MIN, BORDER_WIDTH_MAX);
    settings.wheelBorderWidth = v;
    saveSettings();
    render();
  }

  function updateSliceTextColor(val) {
    if (spinning) return;
    settings.sliceTextColor = val;
    saveSettings();
    render();
  }

  function updateSliceBorderColor(val) {
    if (spinning) return;
    settings.sliceBorderColor = val;
    saveSettings();
    render();
  }

  function updateHubShape(val) {
    if (spinning) return;
    settings.hubShape = val;
    saveSettings();
    render();
  }

  function updateWheelShape(val) {
    if (spinning) return;
    settings.wheelShape = val;
    saveSettings();
    render();
  }

  function updateEntryColor(id, val) {
    
    const e = entries.find((x) => x.id === id);
    if (!e) return;
    e.color = val;
    saveEntries();
    render();
  }

  // --- 항목별 사진 업로드 (로그인 필요): 정사각형으로 크롭 후 돌림판 부채꼴에 클립되어 표시됨 ---
  function updateEntryImage(id, file) {
    if (spinning || !file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const size = 320;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const s = Math.min(img.width, img.height);
        const sx = (img.width - s) / 2;
        const sy = (img.height - s) / 2;
        ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
        const e = entries.find((x) => x.id === id);
        if (e) {
          e.image = canvas.toDataURL("image/jpeg", 0.85);
          saveEntries();
          render();
        }
      };
      img.onerror = function () { /* 이미지를 읽지 못하면 조용히 무시 */ };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function removeEntryImage(id) {
    
    const e = entries.find((x) => x.id === id);
    if (!e) return;
    e.image = null;
    saveEntries();
    render();
  }

  // 항목별 weight(크기)를 반영해 부채꼴 각도를 계산. 순서는 entries 배열 순서와 동일.
  const {computeSlices,pickWeightedIndex}=window.FormwheelWeighted;

  function patTransfer(weights, winner, rate, mode) {
    const out=weights.slice();
    const others=out.map((_,i)=>i).filter(i=>i!==winner);
    if(!others.length)return out;
    const up=mode==="plus";
    const capacity=others.map(i=>Math.max(0,up?out[i]-0.000001:10-out[i]));
    const total=capacity.reduce((a,b)=>a+b,0);
    const amount=Math.min(total,Math.max(0,up?10-out[winner]:out[winner]-0.000001),out[winner]*rate/100);
    if(!amount||!total)return out;
    out[winner]+=up?amount:-amount;
    others.forEach((i,j)=>out[i]+=(up?-1:1)*amount*capacity[j]/total);
    return out;
  }
  let patMode="normal", patRate=40, patChanges=[];
  function patActive(){return patMode!=="normal" && multiCount===1 && !settings.excludeMode;}
  function patMarkup(){
    const disabled=spinning||multiCount!==1||settings.excludeMode;
    const total=entries.reduce((sum,e)=>sum+(Number(e.weight)||1),0);
    return '<div class="wa-settings-field"><label for="wa-pat-mode">PAT · '+multiText("확률 방식","Probability mode")+'</label><select class="wa-input" id="wa-pat-mode" '+(disabled?"disabled":"")+'>'+[["normal",multiText("일반 확률","Normal")],["minus","PAT −"],["plus","PAT +"]].map(([v,l])=>optionHtml(v,patMode,l)).join("")+'</select>'+
    (patMode!=="normal"?'<label for="wa-pat-rate">'+multiText("배분율 (%)","Transfer rate (%)")+'</label><input class="wa-input" id="wa-pat-rate" type="number" min="0" max="100" step="1" value="'+patRate+'" '+(disabled?"disabled":"")+'><p class="wa-hint">'+multiText("가중치 0.000001~10 범위에서 총합 보존 · 여유량에 비례해 배분","Conserves total weight within 0.000001–10; capacity-proportional transfer")+'</p><div role="status">'+entries.map(e=>{const w=Number(e.weight)||1;const c=patChanges.find(x=>x.id===e.id&&x.after===w);return '<div>'+escapeHtml(e.label)+' · '+(c?c.before.toFixed(3)+' → ':'')+w.toFixed(3)+' · '+(100*w/total).toFixed(2)+'%</div>';}).join("")+'</div>':'')+
    (disabled&&!spinning?'<p class="wa-hint">'+multiText("PAT는 단일 룰렛 및 제외 모드 OFF에서만 적용됩니다.","PAT applies only to single wheels with exclusion off.")+'</p>':'')+'</div>';
  }
  let multiCount = 1, multiResults = [], multiAllowDuplicates = true;
  let multiSeparate = false, multiLists = [], multiExcluded = new Set();
  function multiKey(e) { return String(e.label).trim().normalize("NFC"); }
  function multiPool() { return entries.filter(e => !(settings.excludeMode && e.excluded)); }
  function multiRaw(i) { return multiLists[i] ?? entries.map(e=>e.label).join("\n"); }
  function multiItems(i) {
    if(!multiSeparate)return multiPool();
    return multiRaw(i).split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map((label,j)=>({label,id:"custom-"+i+"-"+j,weight:1,color:PALETTE[j%PALETTE.length]})).filter(e=>!settings.excludeMode||!multiExcluded.has(i+":"+multiKey(e)));
  }
  function multiMatching(pools, used=new Set()) {
    const owners=new Map();
    function visit(i,seen) {
      for(const e of pools[i]) {
        const k=multiKey(e);if(used.has(k)||seen.has(k))continue;seen.add(k);
        if(!owners.has(k)||visit(owners.get(k),seen)){owners.set(k,i);return true;}
      }
      return false;
    }
    return pools.every((_,i)=>visit(i,new Set()));
  }
  function multiReady() {
    const pools=Array.from({length:multiCount},(_,i)=>multiItems(i));
    return pools.every(p=>p.length>0)&&(multiAllowDuplicates||multiMatching(pools));
  }
  function multiLimit() { return multiReady()?20:0; }
  function multiText(ko,en) { return settings.language === "en" ? en : ko; }
  function multiSettingsMarkup() {
    return '<div class="wa-settings-field"><label for="wa-multi-count">MULTI WHEEL · '+multiText("룰렛 개수","Wheel count")+'</label><select class="wa-input" id="wa-multi-count" '+(spinning?"disabled":"")+'>'+Array.from({length:20},(_,i)=>'<option value="'+(i+1)+'" '+(multiCount===i+1?"selected":"")+'>'+(i+1)+(i===0?multiText(" (일반)"," (Single)"):"")+'</option>').join("")+'</select><label style="margin-top:8px" for="wa-multi-duplicates">'+multiText("중복 당첨","Duplicate winners")+'</label><select class="wa-input" id="wa-multi-duplicates" '+(spinning?"disabled":"")+'><option value="allow" '+(multiAllowDuplicates?"selected":"")+'>'+multiText("허용","Allow")+'</option><option value="deny" '+(!multiAllowDuplicates?"selected":"")+'>'+multiText("방지","Prevent")+'</option></select><label for="wa-multi-content">'+multiText("룰렛 내용","Wheel contents")+'</label><select class="wa-input" id="wa-multi-content" '+(spinning?"disabled":"")+'><option value="shared" '+(!multiSeparate?"selected":"")+' >'+multiText("모두 같게 (공통 목록)","Same (shared list)")+'</option><option value="separate" '+(multiSeparate?"selected":"")+' >'+multiText("각각 다르게","Separate lists")+'</option></select><p class="wa-hint">'+(multiSeparate?multiText("각 룰렛 아래에서 항목을 편집하세요.","Edit items below each wheel."):multiText("현재 추첨 가능한 서로 다른 항목: ","Unique eligible items: ")+new Set(multiPool().map(multiKey)).size)+'</p></div>';
  }
  function multiMarkup() {
    return (multiCount>1?'<div id="wa-multi-grid" style="width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr));gap:12px;">'+Array.from({length:multiCount},(_,i)=>'<div style="min-width:0;text-align:center"><div style="position:relative;aspect-ratio:1;overflow:hidden"><span aria-hidden="true" style="position:absolute;z-index:2;left:calc(50% - 8px);top:0;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:16px solid #e87920"></span><div data-multi-wheel="'+i+'" style="width:100%;height:100%">'+buildWheelSvg(multiItems(i).map((e,j)=>({...e,id:"multi-"+i+"-"+j})))+'</div></div><strong data-multi-result="'+i+'" style="overflow-wrap:anywhere">'+escapeHtml(multiResults[i]||("#"+(i+1)))+'</strong>'+(multiSeparate?'<label style="display:block;margin-top:6px" for="wa-multi-list-'+i+'">'+multiText("항목 (한 줄에 하나)","Items (one per line)")+'</label><textarea class="wa-input" style="width:100%;box-sizing:border-box" rows="4" id="wa-multi-list-'+i+'" data-multi-list="'+i+'" '+(spinning?"disabled":"")+'>'+escapeHtml(multiRaw(i))+'</textarea>':'')+'</div>').join("")+'</div><p role="status" id="wa-multi-status">'+(multiCount>multiLimit()?(multiAllowDuplicates?multiText("추첨 가능한 항목을 하나 이상 추가해 주세요.","Add at least one eligible item."):multiText("각 목록에서 중복 없이 추첨할 수 있도록 항목을 추가해 주세요.","Add items so each wheel can have a unique winner.")):(multiAllowDuplicates?multiText("각 룰렛 독립 추첨 · 중복 허용","Independent draws · duplicates allowed"):multiText("회차 내 중복 당첨 없음","No duplicate winners per round")))+'</p><button type="button" class="wa-icon-btn" id="wa-multi-copy" '+(!multiResults.length||spinning?"disabled":"")+'>'+multiText("결과 복사","Copy results")+'</button>':'');
  }
  function spinMulti() {
    if(spinning || multiCount<2 || multiCount>multiLimit()) return;
    const pools=Array.from({length:multiCount},(_,i)=>multiItems(i)), winners=[], used=new Set();
    for(let i=0;i<multiCount;i++){
      const candidates=multiAllowDuplicates?pools[i]:pools[i].filter(e=>{
        const key=multiKey(e);return !used.has(key)&&multiMatching(pools.slice(i+1),new Set([...used,key]));
      });
      const chosen=candidates[pickWeightedIndex(candidates,false)];
      if(!chosen)return;
      winners.push(chosen);used.add(multiKey(chosen));
    }
    spinning=true; multiResults=[]; lastWinner=null;
    const btn=document.getElementById("wa-spin-btn"); btn.disabled=true; btn.textContent=t("spinning");
    const count=document.getElementById("wa-multi-count"), copy=document.getElementById("wa-multi-copy");
    count.disabled=true; copy.disabled=true;
    setInputsDisabled(true);
    const locked=Array.from(root.querySelectorAll("button,input,select,textarea")).filter(el=>!el.disabled);
    locked.forEach(el=>el.disabled=true);
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let maxTime=0;
    winners.forEach((winner,i)=>{
      const el=root.querySelector('[data-multi-wheel="'+i+'"]'), label=root.querySelector('[data-multi-result="'+i+'"]');
      const time=reduce?0:settings.duration*(0.85+Math.random()*0.3);
      maxTime=Math.max(maxTime,time);
      const angle=(360-computeSlices(pools[i])[pools[i].indexOf(winner)].mid)%360;
      el.style.transition="none"; el.style.transform="rotate(0deg)"; label.textContent="#"+(i+1);
      void el.offsetWidth;
      el.style.transition="transform "+time+"s cubic-bezier(0.16,1,0.3,1)";
      el.style.transform="rotate("+((reduce?0:settings.rounds+Math.floor(Math.random()*2))*360+angle)+"deg)";
      setTimeout(()=>{label.textContent=winner.label;},time*1000);
    });
    setTimeout(()=>{
      multiResults=winners.map(e=>e.label);
      if(settings.excludeMode){if(multiSeparate){winners.forEach((e,i)=>multiExcluded.add(i+":"+multiKey(e)));}else{const keys=new Set(winners.map(multiKey));entries.forEach(e=>{if(keys.has(multiKey(e)))e.excluded=true;});saveEntries();}}
      winners.forEach(e=>recordHistory(e.label));
      spinning=false; setInputsDisabled(false); locked.forEach(el=>el.disabled=false);
      btn.disabled=multiLimit()<multiCount; btn.textContent=t("spinBtn"); count.disabled=false; copy.disabled=false;
      const hint=count.parentElement.querySelector(".wa-hint"); if(hint)hint.textContent=(multiSeparate?multiText("각 룰렛 아래에서 항목을 편집하세요.","Edit items below each wheel."):multiText("현재 추첨 가능한 서로 다른 항목: ","Unique eligible items: ")+new Set(multiPool().map(multiKey)).size);
      playWinSound(settings.soundEffect);
      const status=document.getElementById("wa-multi-status"); if(status)status.textContent=multiResults.join(" · ");
    },maxTime*1000+100);
  }

  function spin() {
    if (multiCount > 1) return spinMulti();
    if (spinning || entries.length === 0) return;
    const activeIndices = entries
      .map((e, i) => i)
      .filter((i) => !(settings.excludeMode && entries[i].excluded));
    if (activeIndices.length === 0) return;
    spinning = true;

    const spinBtn = document.getElementById("wa-spin-btn");
    if (spinBtn) { spinBtn.disabled = true; spinBtn.textContent = t("spinning"); }
    const winnerBox = document.querySelector(".wa-winner");
    if (winnerBox) winnerBox.innerHTML = "";

    setInputsDisabled(true);

    const n = entries.length;
    const slices = computeSlices(entries);
    const winnerIndex=pickWeightedIndex(entries,settings.excludeMode);

    const slice = slices[winnerIndex];
    const jitter = (Math.random() - 0.5) * slice.sliceAngle * 0.6;
    const centerAngle = slice.mid + jitter;
    const fullSpins = settings.rounds + Math.floor(Math.random() * 2);
    const targetMod = (360 - centerAngle + 360) % 360;
    const nextRotation = currentRotation - (currentRotation % 360) + fullSpins * 360 + targetMod;

    scheduleSpinSound(settings.soundEffect, settings.duration);

    const wheelEl = document.getElementById("wa-wheel-el");
    wheelEl.style.transition = "transform " + settings.duration + "s cubic-bezier(0.16, 1, 0.3, 1)";
    void wheelEl.offsetWidth;
    wheelEl.style.transform = "rotate(" + nextRotation + "deg)";
    currentRotation = nextRotation;

    setTimeout(() => {
      spinning = false;
      lastWinner = entries[winnerIndex];
      if (settings.excludeMode) {
        entries[winnerIndex].excluded = true;
        saveEntries();
      }
      if(patActive()){
        const before=entries.map(e=>Number(e.weight)||1);
        if(before.every(w=>Number.isFinite(w)&&w>0&&w<=10)){
          const after=patTransfer(before,winnerIndex,patRate,patMode);
          patChanges=entries.map((e,i)=>({id:e.id,before:before[i],after:after[i]}));
          entries.forEach((e,i)=>e.weight=after[i]);
          saveEntries();
          currentRotation=(360-computeSlices(entries)[winnerIndex].mid)%360;
        }
      }
      recordHistory(lastWinner.label);
      playWinSound(settings.soundEffect);
      winnerModalOpen = true;
      render();
    }, settings.duration * 1000 + 100);
  }

  function closeWinnerModal() {
    winnerModalOpen = false;
    stopEffect();
    render();
  }

  function setInputsDisabled(disabled) {
    ["wa-input-mode", "wa-range-0", "wa-range-1", "wa-range-2", "wa-pat-mode", "wa-pat-rate", "wa-duration-input", "wa-rounds-input", "wa-popup-style-select", "wa-popup-font-select", "wa-effect-select", "wa-clear-btn", "wa-add-btn", "wa-bg-type-select", "wa-bg-input", "wa-bg-image-input", "wa-border-color-input", "wa-border-width-input", "wa-slice-text-color-input", "wa-slice-border-color-input", "wa-wheel-shape-select", "wa-hub-input", "wa-hub-type-select", "wa-hub-shape-select", "wa-hub-image-input", "wa-glitch-color-0", "wa-glitch-color-1", "wa-glitch-color-2", "wa-glitch-color-3", "wa-preset-name-input", "wa-preset-save-btn", "wa-lang-select", "wa-neon-color-input", "wa-lightning-color-input", "wa-matrix-color-input", "wa-bubble-color-input", "wa-secret-code-input", "wa-secret-code-btn", "wa-exclude-mode-input", "wa-reset-excluded-btn", "wa-sound-effect-select", "wa-share-btn", "wa-clear-history-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.disabled = disabled;
    });
  }

  // ---------- 폭죽 / 불꽃놀이 효과 ----------
  function startEffect() {
    if (settings.effect === "none") return;
    
    if (SECRET_EFFECTS.includes(settings.effect) && !settings.secretUnlocked) return; // 시크릿 코드 없이 저장된 값이어도 재생하지 않음
    const canvas = document.getElementById("wa-effect-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    let rafId = null;
    const startTime = performance.now();
    const duration = 3400;

    if (settings.effect === "confetti") {
      const particles = [];
      const count = 150;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * canvas.height * 0.6,
          w: 6 + Math.random() * 6,
          h: 8 + Math.random() * 10,
          color: EFFECT_COLORS[Math.floor(Math.random() * EFFECT_COLORS.length)],
          vy: 2 + Math.random() * 3,
          vx: -1.2 + Math.random() * 2.4,
          rot: Math.random() * 360,
          vr: -6 + Math.random() * 12,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "fireworks") {
      let bursts = [];
      let nextBurstAt = 0;

      function spawnBurst() {
        const bx = canvas.width * (0.18 + Math.random() * 0.64);
        const by = canvas.height * (0.15 + Math.random() * 0.3);
        const color = EFFECT_COLORS[Math.floor(Math.random() * EFFECT_COLORS.length)];
        const parts = [];
        const count = 40;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2;
          const speed = 2 + Math.random() * 3;
          parts.push({
            x: bx, y: by,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color,
          });
        }
        bursts.push(parts);
      }

      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (now >= nextBurstAt && now - startTime < duration - 700 && bursts.length < 6) {
          spawnBurst();
          nextBurstAt = now + 420 + Math.random() * 320;
        }
        bursts.forEach((parts) => {
          parts.forEach((p) => {
            p.vy += 0.035;
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.013;
          });
        });
        bursts = bursts.map((parts) => parts.filter((p) => p.life > 0)).filter((parts) => parts.length > 0);

        bursts.forEach((parts) => {
          parts.forEach((p) => {
            ctx.globalAlpha = Math.max(p.life, 0);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
          });
        });
        ctx.globalAlpha = 1;

        if (now - startTime < duration || bursts.length > 0) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "sparkle") {
      const particles = [];
      const count = 60;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: 12 + Math.random() * 16,
          tw: Math.random() * Math.PI * 2,
          vx: -0.3 + Math.random() * 0.6,
          vy: -0.3 + Math.random() * 0.6,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const life = Math.max(0, 1 - (now - startTime) / duration);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          const alpha = Math.max(0, Math.sin(now / 160 + p.tw)) * life;
          ctx.globalAlpha = alpha;
          ctx.font = p.size + "px serif";
          ctx.fillText("✨", p.x, p.y);
        });
        ctx.globalAlpha = 1;
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "hearts") {
      const hearts = ["❤️", "💛", "💚", "💙", "💜"];
      const particles = [];
      const count = 70;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 20 + Math.random() * canvas.height * 0.4,
          size: 16 + Math.random() * 18,
          char: hearts[Math.floor(Math.random() * hearts.length)],
          vy: -(1.4 + Math.random() * 2),
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 10 + Math.random() * 20,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.y += p.vy;
          const life = Math.max(0, Math.min(1, (canvas.height - p.y) / canvas.height));
          ctx.globalAlpha = Math.max(0, 1 - (now - startTime) / duration + 0.3);
          ctx.font = p.size + "px serif";
          ctx.fillText(p.char, p.x + Math.sin(now / 400 + p.swayPhase) * p.swayAmp, p.y);
        });
        ctx.globalAlpha = 1;
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "glitch") {
      const glitchColors = (Array.isArray(settings.glitchColors) && settings.glitchColors.length)
        ? settings.glitchColors
        : DEFAULT_SETTINGS.glitchColors;
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 0.06;
        ctx.fillStyle = "#000000";
        for (let y = 0; y < canvas.height; y += 4) ctx.fillRect(0, y, canvas.width, 2);
        const barCount = 5 + Math.floor(Math.random() * 7);
        for (let i = 0; i < barCount; i++) {
          const y = Math.random() * canvas.height;
          const h = 4 + Math.random() * 34;
          const xOffset = (Math.random() - 0.5) * 70;
          const color = glitchColors[Math.floor(Math.random() * glitchColors.length)];
          ctx.globalAlpha = 0.45 + Math.random() * 0.45;
          ctx.fillStyle = color;
          ctx.fillRect(xOffset, y, canvas.width, h);
        }
        ctx.globalAlpha = 1;
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "snow") {
      const particles = [];
      const count = 110;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * canvas.height * 0.6,
          size: 2 + Math.random() * 4,
          vy: 0.7 + Math.random() * 1.6,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 8 + Math.random() * 24,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#FFFFFF";
        particles.forEach((p) => {
          p.y += p.vy;
          const x = p.x + Math.sin(now / 900 + p.swayPhase) * p.swayAmp * 0.03;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.arc(x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "balloons") {
      const colors = EFFECT_COLORS;
      const particles = [];
      const count = 22;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 40 + Math.random() * canvas.height * 0.5,
          size: 22 + Math.random() * 20,
          color: colors[Math.floor(Math.random() * colors.length)],
          vy: -(0.8 + Math.random() * 1.4),
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 14 + Math.random() * 22,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.y += p.vy;
          const x = p.x + Math.sin(now / 700 + p.swayPhase) * p.swayAmp * 0.05;
          ctx.globalAlpha = Math.max(0, 1 - (now - startTime) / duration + 0.35);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(x, p.y, p.size * 0.62, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = Math.max(0, (1 - (now - startTime) / duration + 0.35)) * 0.6;
          ctx.beginPath();
          ctx.moveTo(x, p.y + p.size);
          ctx.lineTo(x, p.y + p.size + 26);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "bubbles") {
      const bubbleColor = settings.bubbleColor || DEFAULT_SETTINGS.bubbleColor;
      const particles = [];
      const count = 55;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 20 + Math.random() * canvas.height * 0.5,
          size: 6 + Math.random() * 16,
          vy: -(0.9 + Math.random() * 1.8),
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 6 + Math.random() * 18,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.y += p.vy;
          const x = p.x + Math.sin(now / 500 + p.swayPhase) * p.swayAmp * 0.05;
          const alpha = Math.max(0, 1 - (now - startTime) / duration + 0.3);
          ctx.globalAlpha = alpha * 0.55;
          ctx.strokeStyle = bubbleColor;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(x, p.y, p.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = alpha * 0.25;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(x - p.size * 0.3, p.y - p.size * 0.3, p.size * 0.25, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "money") {
      const bills = ["💵", "💰", "🪙", "💸"];
      const particles = [];
      const count = 70;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * canvas.height * 0.6,
          size: 16 + Math.random() * 16,
          char: bills[Math.floor(Math.random() * bills.length)],
          vy: 1.6 + Math.random() * 2.6,
          rot: Math.random() * 360,
          vr: -5 + Math.random() * 10,
        });
      }
      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.y += p.vy;
          p.rot += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.font = p.size + "px serif";
          ctx.textAlign = "center";
          ctx.fillText(p.char, 0, 0);
          ctx.restore();
        });
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "lightning") {
      const lightningColor = settings.lightningColor || DEFAULT_SETTINGS.lightningColor;
      let bolts = [];
      let nextBoltAt = 0;
      let flashAlpha = 0;

      function spawnBolt() {
        const startX = canvas.width * (0.15 + Math.random() * 0.7);
        let x = startX, y = 0;
        const points = [{ x, y }];
        const segments = 8 + Math.floor(Math.random() * 5);
        for (let i = 0; i < segments; i++) {
          x += (Math.random() - 0.5) * 70;
          y += canvas.height / segments;
          points.push({ x, y });
        }
        bolts.push({ points, life: 1 });
        flashAlpha = 0.55;
      }

      function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (now >= nextBoltAt && now - startTime < duration - 300) {
          spawnBolt();
          nextBoltAt = now + 450 + Math.random() * 650;
        }
        if (flashAlpha > 0) {
          ctx.fillStyle = "rgba(225,230,255," + flashAlpha.toFixed(2) + ")";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          flashAlpha -= 0.05;
        }
        bolts.forEach((b) => { b.life -= 0.12; });
        bolts = bolts.filter((b) => b.life > 0);
        bolts.forEach((b) => {
          ctx.globalAlpha = Math.max(b.life, 0);
          ctx.strokeStyle = lightningColor;
          ctx.lineWidth = 2.4;
          ctx.shadowColor = lightningColor;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          b.points.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
        ctx.globalAlpha = 1;
        if (now - startTime < duration || bolts.length > 0) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    } else if (settings.effect === "matrix") {
      const matrixColor = settings.matrixColor || DEFAULT_SETTINGS.matrixColor;
      const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const fontSize = 16;
      const cols = Math.max(1, Math.floor(canvas.width / fontSize));
      const drops = new Array(cols).fill(0).map(() => Math.random() * (canvas.height / fontSize));
      function frame(now) {
        ctx.fillStyle = "rgba(6,10,8,0.16)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = fontSize + "px 'Courier New', monospace";
        ctx.fillStyle = matrixColor;
        for (let i = 0; i < cols; i++) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          ctx.fillText(ch, x, y);
          if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
          drops[i]++;
        }
        if (now - startTime < duration) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(frame);
    }

    effectCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }

  function stopEffect() {
    if (effectCleanup) {
      effectCleanup();
      effectCleanup = null;
    }
    effectStarted = false;
  }

  // ---------- 효과음 (Web Audio API로 합성, 외부 파일 없음) ----------
  function ensureAudioCtx() {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(ctx, freq, time, dur, type, peak) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(peak || 0.3, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  function createNoiseBuffer(ctx, durationSec) {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  function playNoiseBurst(ctx, time, dur, peak) {
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak || 0.25, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(gain).connect(ctx.destination);
    src.start(time);
  }

  // 회전 중 소리: 감속하는 실제 돌림판 느낌을 내기 위해 간격을 점점 늘려가며 스케줄링
  function scheduleSpinSound(style, durationSec) {
    if (!style || style === "none" || style === "chime") return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    let interval = style === "drumroll" ? 0.045 : (style === "arcade" ? 0.09 : 0.06);
    const maxInterval = style === "drumroll" ? 0.15 : (style === "arcade" ? 0.28 : 0.38);
    const growth = style === "drumroll" ? 1.05 : 1.09;
    let t = 0;
    let idx = 0;
    while (t < durationSec - 0.05) {
      const time = now + t;
      if (style === "classic") {
        playTone(ctx, 900, time, 0.035, "square", 0.18);
      } else if (style === "arcade") {
        playTone(ctx, 320 + Math.min(idx * 6, 500), time, 0.05, "square", 0.16);
      } else if (style === "drumroll") {
        playNoiseBurst(ctx, time, 0.05, 0.16);
      }
      interval = Math.min(interval * growth, maxInterval);
      t += interval;
      idx++;
    }
  }

  function playWinSound(style) {
    if (!style || style === "none") return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    if (style === "classic") {
      playTone(ctx, 880, now, 0.22, "triangle", 0.3);
      playTone(ctx, 1108.73, now + 0.12, 0.3, "triangle", 0.28);
    } else if (style === "arcade") {
      playTone(ctx, 523.25, now, 0.14, "square", 0.25);
      playTone(ctx, 659.25, now + 0.11, 0.14, "square", 0.25);
      playTone(ctx, 783.99, now + 0.22, 0.28, "square", 0.28);
    } else if (style === "drumroll") {
      playNoiseBurst(ctx, now, 0.5, 0.35);
      playTone(ctx, 110, now, 0.5, "sine", 0.3);
    } else if (style === "chime") {
      playTone(ctx, 1046.5, now, 0.9, "sine", 0.22);
      playTone(ctx, 1568, now + 0.05, 0.9, "sine", 0.12);
    }
  }

  function updateSoundEffect(val) {
    settings.soundEffect = val;
    saveSettings();
    render();
  }

  function updateExcludeMode(checked) {
    settings.excludeMode = !!checked;
    saveSettings();
    render();
  }

  function resetExcludedEntries() {
    if(!spinning)multiExcluded.clear();
    entries.forEach((e) => { e.excluded = false; });
    saveEntries();
    render();
  }

  // --- 돌림판 URL 공유: 항목+설정을 URL 해시에 담아 다른 사람도 그대로 열어볼 수 있게 함 ---
  function extractFunSettings(s) {
    return {
      duration: s.duration, rounds: s.rounds,
      popupStyle: s.popupStyle, popupFont: s.popupFont, effect: s.effect, soundEffect: s.soundEffect,
      glitchColors: s.glitchColors, neonColor: s.neonColor,
      lightningColor: s.lightningColor, matrixColor: s.matrixColor, bubbleColor: s.bubbleColor,
      language: s.language,
    };
  }

  async function shareWheelUrl() {
    if (entries.length === 0) return;
    try {
      const payload = {
        entries: JSON.parse(JSON.stringify(entries)),
        style: extractStyleSettings(settings),
        fun: extractFunSettings(settings),
      };
      const encoded = encodeURIComponent(JSON.stringify(payload));
      const url = location.origin + location.pathname + location.search + "#w=" + encoded;
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          ok = true;
        }
      } catch (e) { ok = false; }
      if (!ok) ok = fallbackCopy(url);
      if (ok) {
        shareCopyFeedback = true;
        render();
        setTimeout(() => { shareCopyFeedback = false; render(); }, 1800);
      }
    } catch (e) {
      console.error("공유 링크 생성 실패", e);
    }
  }

  function checkForSharedWheelInUrl() {
    try {
      const hash = location.hash || "";
      if (!hash.startsWith("#w=")) return;
      const raw = decodeURIComponent(hash.slice(3));
      const payload = JSON.parse(raw);
      if (payload && Array.isArray(payload.entries)) {
        importPendingPayload = payload;
      }
    } catch (e) {
      importPendingPayload = null;
    }
  }

  function clearUrlHash() {
    try {
      window.history.replaceState(null, "", location.pathname + location.search);
    } catch (e) { /* 무시 */ }
  }

  function confirmImportSharedWheel() {
    if (!importPendingPayload) return;
    const payload = importPendingPayload;
    entries = Array.isArray(payload.entries) ? payload.entries : [];
    const st = payload.style || {};
    const fn = payload.fun || {};
    settings = {
      ...settings,
      background: st.background !== undefined ? st.background : settings.background,
      backgroundType: st.backgroundType !== undefined ? st.backgroundType : settings.backgroundType,
      backgroundImage: st.backgroundImage !== undefined ? st.backgroundImage : settings.backgroundImage,
      hubType: st.hubType !== undefined ? st.hubType : settings.hubType,
      hubColor: st.hubColor !== undefined ? st.hubColor : settings.hubColor,
      hubImage: st.hubImage !== undefined ? st.hubImage : settings.hubImage,
      hubShape: st.hubShape !== undefined ? st.hubShape : settings.hubShape,
      wheelShape: st.wheelShape !== undefined ? st.wheelShape : settings.wheelShape,
      wheelBorderColor: st.wheelBorderColor !== undefined ? st.wheelBorderColor : settings.wheelBorderColor,
      wheelBorderWidth: st.wheelBorderWidth !== undefined ? st.wheelBorderWidth : settings.wheelBorderWidth,
      sliceTextColor: st.sliceTextColor !== undefined ? st.sliceTextColor : settings.sliceTextColor,
      sliceBorderColor: st.sliceBorderColor !== undefined ? st.sliceBorderColor : settings.sliceBorderColor,
      duration: fn.duration !== undefined ? fn.duration : settings.duration,
      rounds: fn.rounds !== undefined ? fn.rounds : settings.rounds,
      popupStyle: fn.popupStyle !== undefined ? fn.popupStyle : settings.popupStyle,
      popupFont: fn.popupFont !== undefined ? fn.popupFont : settings.popupFont,
      effect: fn.effect !== undefined ? fn.effect : settings.effect,
      soundEffect: fn.soundEffect !== undefined ? fn.soundEffect : settings.soundEffect,
      glitchColors: fn.glitchColors !== undefined ? fn.glitchColors : settings.glitchColors,
      neonColor: fn.neonColor !== undefined ? fn.neonColor : settings.neonColor,
      lightningColor: fn.lightningColor !== undefined ? fn.lightningColor : settings.lightningColor,
      matrixColor: fn.matrixColor !== undefined ? fn.matrixColor : settings.matrixColor,
      bubbleColor: fn.bubbleColor !== undefined ? fn.bubbleColor : settings.bubbleColor,
      language: fn.language !== undefined ? fn.language : settings.language,
    };
    currentRotation = 0;
    lastWinner = null;
    importPendingPayload = null;
    saveEntries();
    saveSettings();
    clearUrlHash();
    render();
  }

  function cancelImportSharedWheel() {
    importPendingPayload = null;
    clearUrlHash();
    render();
  }

  // 다각형 모양 정의: 정n각형의 변 수와 회전각(위쪽 꼭짓점 기준)
  const POLY_SHAPES = {
    square: { sides: 4, rotation: 45 },
    triangle: { sides: 3, rotation: 0 },
    diamond: { sides: 4, rotation: 0 },
    pentagon: { sides: 5, rotation: 0 },
    hexagon: { sides: 6, rotation: 0 },
  };

  function polygonPointsSvg(cx, cy, r, shape) {
    const def = POLY_SHAPES[shape] || POLY_SHAPES.square;
    const pts = [];
    for (let i = 0; i < def.sides; i++) {
      const angle = (def.rotation + (i * 360) / def.sides - 90) * Math.PI / 180;
      pts.push((cx + r * Math.cos(angle)).toFixed(2) + "," + (cy + r * Math.sin(angle)).toFixed(2));
    }
    return pts.join(" ");
  }

  // 돌림판 바깥 테두리용 CSS clip-path (퍼센트 좌표계, 중심 50% 반지름 50%)
  function polygonClipPathCss(shape) {
    const def = POLY_SHAPES[shape] || POLY_SHAPES.square;
    const pts = [];
    for (let i = 0; i < def.sides; i++) {
      const angle = (def.rotation + (i * 360) / def.sides - 90) * Math.PI / 180;
      const x = (50 + 50 * Math.cos(angle)).toFixed(2);
      const y = (50 + 50 * Math.sin(angle)).toFixed(2);
      pts.push(x + "% " + y + "%");
    }
    return "polygon(" + pts.join(", ") + ")";
  }

  function wheelShapeStyle(shape) {
    if (shape === "square") return { borderRadius: "18px", clipPath: "none" };
    if (shape && POLY_SHAPES[shape]) return { borderRadius: "0", clipPath: polygonClipPathCss(shape) };
    return { borderRadius: "50%", clipPath: "none" };
  }

  // 중앙 원 스타일: 단색 / 레인보우(부채꼴로 무지개 근사) / 사진(모양대로 클립) / 없음
  // + 모양: 원 / 사각형 / 삼각형 / 다이아몬드 / 오각형 / 육각형 (로그인 필요)
  function buildHubMarkup(cx, cy, r) {
    const type = settings.hubType || "color";
    if (type === "none") return "";
    const shape = settings.hubShape || "circle";
    const isCircle = shape === "circle" || !POLY_SHAPES[shape];
    const shapeTag = isCircle
      ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"'
      : '<polygon points="' + polygonPointsSvg(cx, cy, r, shape) + '"';
    const outline = shapeTag + ' fill="none" stroke="#242338" stroke-width="4"/>';

    if (type === "image" && settings.hubImage) {
      return (
        '<defs><clipPath id="wa-hub-clip">' + shapeTag + '/></clipPath></defs>' +
        '<image href="' + settings.hubImage + '" x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (r * 2) + '" height="' + (r * 2) + '" clip-path="url(#wa-hub-clip)" preserveAspectRatio="xMidYMid slice"/>' +
        outline
      );
    }
    if (type === "rainbow") {
      const segs = 24;
      let arcs = "";
      for (let i = 0; i < segs; i++) {
        const a1 = (i / segs) * 360;
        const a2 = ((i + 1) / segs) * 360;
        const a1r = (a1 - 90) * Math.PI / 180;
        const a2r = (a2 - 90) * Math.PI / 180;
        const x1 = (cx + r * Math.cos(a1r)).toFixed(2);
        const y1 = (cy + r * Math.sin(a1r)).toFixed(2);
        const x2 = (cx + r * Math.cos(a2r)).toFixed(2);
        const y2 = (cy + r * Math.sin(a2r)).toFixed(2);
        const hue = Math.round((i / segs) * 360);
        arcs += '<path d="M ' + cx + ',' + cy + ' L ' + x1 + ',' + y1 + ' A ' + r + ',' + r + ' 0 0 1 ' + x2 + ',' + y2 + ' Z" fill="hsl(' + hue + ',85%,60%)"/>';
      }
      return (
        '<defs><clipPath id="wa-hub-clip">' + shapeTag + '/></clipPath></defs>' +
        '<g clip-path="url(#wa-hub-clip)">' + arcs + '</g>' +
        outline
      );
    }
    // 기본: 단색
    return shapeTag + ' fill="' + (settings.hubColor || DEFAULT_SETTINGS.hubColor) + '" stroke="#242338" stroke-width="4"/>';
  }

  function wheelSectorPath(cx, cy, r, start, end) {
    const point = angle => {
      const rad=(angle-90)*Math.PI/180;
      return (cx+r*Math.cos(rad))+","+(cy+r*Math.sin(rad));
    };
    const mid=(start+end)/2;
    return "M "+cx+","+cy+" L "+point(start)+" A "+r+","+r+" 0 0 1 "+point(mid)+" A "+r+","+r+" 0 0 1 "+point(end)+" Z";
  }

  function buildWheelSvg(entries) {
    const cx = 160, cy = 160, r = 150, textR = 100;
    const n = entries.length;
    if (n === 0) {
      return '<svg viewBox="0 0 320 320" width="100%" height="100%" role="img" aria-label="항목이 없는 돌림판"><circle cx="160" cy="160" r="150" fill="#F1F4FA" stroke="#D5DAE5" stroke-width="2"/><circle cx="160" cy="160" r="115" fill="none" stroke="#E2E7F0" stroke-width="2" stroke-dasharray="7 9"/><text x="160" y="157" text-anchor="middle" fill="#5E6777" font-size="15" font-weight="700">항목을 추가해 주세요</text><text x="160" y="180" text-anchor="middle" fill="#8A93A2" font-size="11">Wheel</text></svg>';
    }
    let shapes = "";
    let labels = "";
    const textColor = settings.sliceTextColor || DEFAULT_SETTINGS.sliceTextColor;
    const borderColor = settings.sliceBorderColor || DEFAULT_SETTINGS.sliceBorderColor;

    if (n === 1) {
      const color = entries[0].color || PALETTE[0];
      shapes = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '" stroke="' + borderColor + '" stroke-width="1"/>';
      if (entries[0].image) {
        const clipId = "wa-slice-clip-" + entries[0].id;
        shapes +=
          '<defs><clipPath id="' + clipId + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>' +
          '<image href="' + entries[0].image + '" x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (r * 2) + '" height="' + (r * 2) + '" clip-path="url(#' + clipId + ')" preserveAspectRatio="xMidYMid slice"/>' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + borderColor + '" stroke-width="1"/>';
      }
      const label = escapeHtml(truncate(entries[0].label, 16));
      const labelAttrs = entries[0].image
        ? 'stroke="#FFFFFF" stroke-width="3" paint-order="stroke" fill="' + textColor + '"'
        : 'fill="' + textColor + '"';
      labels =
        '<text x="' + cx + '" y="' + (cy - textR) + '" transform="rotate(0 ' + cx + ' ' + cy + ')" ' +
        'text-anchor="middle" font-size="12" font-weight="600" ' + labelAttrs + '>' + label + '</text>';
    } else {
      const slices = computeSlices(entries);
      slices.forEach((slice, i) => {
        const a1 = slice.start;
        const a2 = slice.end;
        const isExcluded = !!(settings.excludeMode && slice.entry.excluded);
        const color = isExcluded ? "#4B4864" : (slice.entry.color || PALETTE[i % PALETTE.length]);
        const pathD = wheelSectorPath(cx, cy, r, a1, a2);
        shapes += '<path d="' + pathD + '" fill="' + color + '" ' + (isExcluded ? 'fill-opacity="0.55" ' : '') + 'stroke="' + borderColor + '" stroke-width="1"/>';
        if (slice.entry.image && !isExcluded) {
          const clipId = "wa-slice-clip-" + slice.entry.id;
          shapes +=
            '<defs><clipPath id="' + clipId + '"><path d="' + pathD + '"/></clipPath></defs>' +
            '<image href="' + slice.entry.image + '" x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (r * 2) + '" height="' + (r * 2) + '" clip-path="url(#' + clipId + ')" preserveAspectRatio="xMidYMid slice"/>' +
            '<path d="' + pathD + '" fill="none" stroke="' + borderColor + '" stroke-width="1"/>';
        }

        const label = escapeHtml(truncate(slice.entry.label, 16));
        const labelAttrs = slice.entry.image && !isExcluded
          ? 'stroke="#FFFFFF" stroke-width="3" paint-order="stroke" fill="' + textColor + '"'
          : 'fill="' + textColor + '" ' + (isExcluded ? 'opacity="0.6"' : '');
        labels +=
          '<text x="' + cx + '" y="' + (cy - textR) + '" transform="rotate(' + slice.mid + ' ' + cx + ' ' + cy + ')" ' +
          'text-anchor="middle" font-size="12" font-weight="600" ' + labelAttrs + '>' + label + '</text>';
      });
    }

    const hub = buildHubMarkup(cx, cy, 11);

    return '<svg viewBox="0 0 320 320" width="100%" height="100%">' + shapes + labels + hub + '</svg>';
  }

  function parseInputToLabels(text) {
    const bracketMatches = [...text.matchAll(/\[([^\[\]]*)\]/g)]
      .map((m) => m[1].trim())
      .filter((s) => s.length > 0);
    if (bracketMatches.length > 0) return bracketMatches;
    return text
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
  }

  // "어쩌고-5"처럼 "-" 뒤가 숫자만 있으면 그 숫자를 초기 가중치(1~10)로 쓰고,
  // "어쩌고-저쩌고"처럼 숫자가 아니면 기존처럼 note(당첨 후 하단에 표시)로 쓴다.
  function parseEntryFromRaw(raw) {
    const idx = raw.indexOf("-");
    if (idx === -1) return { label: raw, note: null, weight: 1 };
    const label = raw.slice(0, idx).trim() || raw;
    const rest = raw.slice(idx + 1).trim();
    if (/^\d+$/.test(rest)) {
      const w = clamp(parseInt(rest, 10), WEIGHT_MIN, WEIGHT_MAX);
      return { label, note: null, weight: w };
    }
    return { label, note: rest || null, weight: 1 };
  }

  function render() {
    const n = entries.length;
    const activeCount = entries.filter((e) => !(settings.excludeMode && e.excluded)).length;
    const userPresets = getUserPresets();
    document.documentElement.lang = (settings.language === "en") ? "en" : "ko";
    if ((settings.backgroundType || "color") === "image" && settings.backgroundImage) {
      document.body.style.background = "#000000 url('" + settings.backgroundImage + "') center center / cover no-repeat fixed";
    } else {
      document.body.style.background = settings.background || DEFAULT_SETTINGS.background;
    }

    root.innerHTML =
      '<div class="wa-wrap">' +
        '<div class="wa-authbar">' +
          '<select class="wa-lang-select" id="wa-lang-select" title="' + t("languageLabel") + '">' +
            '<option value="ko" ' + ((settings.language || "ko") === "ko" ? "selected" : "") + '>한국어</option>' +
            '<option value="en" ' + ((settings.language || "ko") === "en" ? "selected" : "") + '>English</option>' +
          '</select>' +
          (currentUser
            ? '<span class="wa-authbar-email">Formwheel ID · ' + escapeHtml(currentUser.displayName || currentUser.email) + '</span>' +
              '<button class="wa-icon-btn" id="wa-logout-btn">' + t("logout") + '</button>'
            : '<button class="wa-icon-btn" id="wa-open-login">Formwheel ID 로그인</button>') +
        '</div>' +
        '<details class="wa-help"><summary>' + ((settings.language || 'ko') === 'en' ? 'Item input guide' : '항목 입력 방법') + '</summary><p class="wa-sub">' + t("subtitle") + '</p></details>' +
        '<div class="wa-grid">' +
          '<div class="wa-panel wa-wheel-col">' +
            multiMarkup() +
            '<div class="wa-wheel-holder" '+(multiCount>1?'style="display:none"':'')+'>' +
              '<div class="wa-pointer"></div>' +
              (function () {
                const wShape = wheelShapeStyle(settings.wheelShape || "circle");
                return '<div class="wa-wheel" id="wa-wheel-el" style="border-width:' + (settings.wheelBorderWidth != null ? settings.wheelBorderWidth : DEFAULT_SETTINGS.wheelBorderWidth) + 'px;border-color:' + (settings.wheelBorderColor || DEFAULT_SETTINGS.wheelBorderColor) + ';border-radius:' + wShape.borderRadius + ';clip-path:' + wShape.clipPath + ';">' + buildWheelSvg(entries) + '</div>';
              })() +
            '</div>' +
            '<button class="wa-spin-btn" id="wa-spin-btn" ' + (spinning || (multiCount>1 ? !multiReady() : n===0||activeCount===0) ? "disabled" : "") + '>' +
              (spinning ? t("spinning") : t("spinBtn")) +
            '</button>' +
            '<button class="wa-btn wa-edit-jump" id="wa-edit-jump" type="button" ' + (spinning ? "disabled" : "") + '>' + ((settings.language || "ko") === "en" ? "Edit items ↓" : "항목 추가 · 편집 ↓") + '</button>' +
            '<div class="wa-winner">' +
              (lastWinner && !spinning && !winnerModalOpen
                ? '<div class="wa-win-label">' + t("recentWinnerLabel") + '</div><div class="wa-win-text">' + escapeHtml(lastWinner.label) + '</div>'
                : '') +
            '</div>' +
            '<div class="wa-settings-box" style="width:100%;margin-top:10px;">' +
              '<div class="wa-panel-header" style="margin-bottom:8px;">' +
                '<h2>' + t("historyTitle") + '</h2>' +
                (history.length > 0
                  ? '<button class="wa-icon-btn" id="wa-clear-history-btn">' + t("clearHistoryBtn") + '</button>'
                  : '') +
              '</div>' +
              (history.length === 0
                ? '<p class="wa-hint" style="margin:0;">' + t("historyEmpty") + '</p>'
                : '<div class="wa-list" style="max-height:150px;">' +
                    history.slice(0, 12).map((h) => (
                      '<div class="wa-entry" style="padding:6px 10px;">' +
                        '<span class="wa-entry-text" style="font-weight:600;">' + escapeHtml(h.label) + '</span>' +
                        '<span style="font-size:11px;color:var(--muted);flex:none;">' + new Date(h.ts).toLocaleTimeString() + '</span>' +
                      '</div>'
                    )).join("") +
                  '</div>') +
            '</div>' +
          '</div>' +
          '<div class="wa-panel">' +
            '<div class="wa-panel-header">' +
              '<h2>' + t("itemListTitle")(n) + '</h2>' +
              '<div style="display:flex;gap:4px;">' +
                '<button class="wa-icon-btn" id="wa-copy-all-btn" ' + (n === 0 ? "disabled" : "") + '>' + (copyFeedback ? t("copied") : t("copyAll")) + '</button>' +
                '<button class="wa-icon-btn" id="wa-share-btn" ' + (n === 0 ? "disabled" : "") + '>' + (shareCopyFeedback ? t("shareCopied") : t("shareBtn")) + '</button>' +
                '<button class="wa-icon-btn" id="wa-reset-effects-btn" ' + (spinning ? "disabled" : "") + '>' + t("resetEffects") + '</button>' +
                '<button class="wa-icon-btn" id="wa-clear-btn" ' + (n === 0 || spinning ? "disabled" : "") + '>' + t("clearAll") + '</button>' +
              '</div>' +
            '</div>' +
            '<div id="wa-form-slot"></div>' +
            '<div class="wa-list" id="wa-list">' +
              (n === 0
                ? '<div class="wa-empty">' + t("noEntriesYet") + '</div>'
                : entries.map((e, i) => entryRowHtml(e, i)).join("")) +
              '<div class="wa-settings-box">' +
              '<p class="wa-settings-title">' + t("rotationSettingsTitle") + '</p>' +
              multiSettingsMarkup() + patMarkup() +
              '<div class="wa-settings-row">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-duration-input">' + t("durationLabel") + '</label>' +
                  '<input class="wa-input" id="wa-duration-input" type="number" min="' + DURATION_MIN + '" max="' + DURATION_MAX + '" step="0.1" value="' + settings.duration + '" ' + (spinning ? "disabled" : "") + '>' +
                '</div>' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-rounds-input">' + t("roundsLabel") + '</label>' +
                  '<input class="wa-input" id="wa-rounds-input" type="number" min="' + ROUNDS_MIN + '" max="' + ROUNDS_MAX + '" step="1" value="' + settings.rounds + '" ' + (spinning ? "disabled" : "") + '>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="wa-settings-box">' +
              '<p class="wa-settings-title">' + t("excludeModeTitle") + '</p>' +
              '<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;margin-bottom:6px;">' +
                '<input type="checkbox" id="wa-exclude-mode-input" ' + (settings.excludeMode ? "checked" : "") + ' ' + (spinning ? "disabled" : "") + ' style="width:16px;height:16px;cursor:pointer;">' +
                t("excludeModeLabel") +
              '</label>' +
              '<p class="wa-hint" style="margin:0 0 10px;">' + t("excludeModeHint") + '</p>' +
              (settings.excludeMode
                ? '<button class="wa-btn wa-btn-ghost" id="wa-reset-excluded-btn" ' + (spinning ? "disabled" : "") + '>' + t("resetExcludedBtn") + '</button>'
                : '') +
            '</div>' +
            '<div class="wa-settings-box">' +
              '<p class="wa-settings-title">' + t("soundSettingsTitle") + '</p>' +
              '<div class="wa-settings-row">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-sound-effect-select">' + t("soundEffectLabel") + '</label>' +
                  '<select class="wa-input" id="wa-sound-effect-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("classic", settings.soundEffect, t("soundClassic")) +
                    optionHtml("arcade", settings.soundEffect, t("soundArcade")) +
                    optionHtml("drumroll", settings.soundEffect, t("soundDrumroll")) +
                    optionHtml("chime", settings.soundEffect, t("soundChime")) +
                    optionHtml("none", settings.soundEffect, t("soundNone")) +
                  '</select>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="wa-settings-box">' +
              '<p class="wa-settings-title">' + t("popupSettingsTitle") + '</p>' +
              '<div class="wa-settings-row">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-popup-style-select">' + t("popupStyleLabel") + '</label>' +
                  '<select class="wa-input" id="wa-popup-style-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("gold", settings.popupStyle, t("popupStyleGold")) +
                    optionHtml("bold", settings.popupStyle, t("popupStyleBold")) +
                    optionHtml("minimal", settings.popupStyle, t("popupStyleMinimal")) +
                    optionHtml("neon", settings.popupStyle, t("popupStyleNeon")) +
                    optionHtml("retro", settings.popupStyle, t("popupStyleRetro")) +
                    optionHtml("aurora", settings.popupStyle, t("popupStyleAurora")) +
                    optionHtml("paper", settings.popupStyle, t("popupStylePaper")) +
                    optionHtml("royal", settings.popupStyle, t("popupStyleRoyal")) +
                    '<option value="diamond" ' + (settings.popupStyle === "diamond" ? "selected" : "") + (settings.secretUnlocked ? "" : " disabled") + '>' + (settings.secretUnlocked ? t("popupStyleDiamond") : t("popupStyleDiamondLocked")) + '</option>' +
                    '<option value="fire" ' + (settings.popupStyle === "fire" ? "selected" : "") + (settings.secretUnlocked ? "" : " disabled") + '>' + (settings.secretUnlocked ? t("popupStyleFire") : t("popupStyleFireLocked")) + '</option>' +
                    '<option value="galaxy" ' + (settings.popupStyle === "galaxy" ? "selected" : "") + (settings.secretUnlocked ? "" : " disabled") + '>' + (settings.secretUnlocked ? t("popupStyleGalaxy") : t("popupStyleGalaxyLocked")) + '</option>' +
                  '</select>' +
                '</div>' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-effect-select">' + t("effectLabel") + '</label>' +
                  '<select class="wa-input" id="wa-effect-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("confetti", settings.effect, t("effectConfetti")) +
                    optionHtml("fireworks", settings.effect, t("effectFireworks")) +
                    optionHtml("sparkle", settings.effect, t("effectSparkle")) +
                    optionHtml("hearts", settings.effect, t("effectHearts")) +
                    optionHtml("snow", settings.effect, t("effectSnow")) +
                    optionHtml("balloons", settings.effect, t("effectBalloons")) +
                    optionHtml("bubbles", settings.effect, t("effectBubbles")) +
                    '<option value="glitch" ' + (settings.effect === "glitch" ? "selected" : "") +  + '>' + t("effectGlitch") + '</option>' +
                    '<option value="money" ' + (settings.effect === "money" ? "selected" : "") + (settings.secretUnlocked ? "" : " disabled") + '>' + (settings.secretUnlocked ? t("effectMoney") : t("effectMoneyLocked")) + '</option>' +
                    '<option value="lightning" ' + (settings.effect === "lightning" ? "selected" : "") + (settings.secretUnlocked ? "" : " disabled") + '>' + (settings.secretUnlocked ? t("effectLightning") : t("effectLightningLocked")) + '</option>' +
                    '<option value="matrix" ' + (settings.effect === "matrix" ? "selected" : "") + (settings.secretUnlocked ? "" : " disabled") + '>' + (settings.secretUnlocked ? t("effectMatrix") : t("effectMatrixLocked")) + '</option>' +
                    optionHtml("none", settings.effect, t("effectNone")) +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="wa-settings-row" style="margin-top:10px;">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-popup-font-select">' + t("popupFontLabel") + '</label>' +
                  '<select class="wa-input" id="wa-popup-font-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("default", (settings.popupFont || "default"), t("fontDefault")) +
                    optionHtml("sans", (settings.popupFont || "default"), t("fontSans")) +
                    optionHtml("blackhan", (settings.popupFont || "default"), t("fontBlackhan")) +
                    optionHtml("dohyeon", (settings.popupFont || "default"), t("fontDohyeon")) +
                    optionHtml("pen", (settings.popupFont || "default"), t("fontPen")) +
                    optionHtml("mono", (settings.popupFont || "default"), t("fontMono")) +
                  '</select>' +
                '</div>' +
              '</div>' +
              (settings.effect === "glitch"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label>' + t("glitchColorsLabel") + '</label>' +
                      '<div style="display:flex;gap:6px;">' +
                        (Array.isArray(settings.glitchColors) ? settings.glitchColors : DEFAULT_SETTINGS.glitchColors)
                          .map((c, i) => '<input class="wa-color-input" id="wa-glitch-color-' + i + '" type="color" value="' + c + '" ' + (spinning ? "disabled" : "") + '>')
                          .join("") +
                      '</div>' +
                    '</div>' +
                  '</div>'
                : '') +
              (settings.popupStyle === "neon"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-neon-color-input">' + t("neonColorLabel") + '</label>' +
                      '<input class="wa-color-input" id="wa-neon-color-input" type="color" value="' + (settings.neonColor || DEFAULT_SETTINGS.neonColor) + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                  '</div>'
                : '') +
              (settings.effect === "lightning"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-lightning-color-input">' + t("lightningColorLabel") + '</label>' +
                      '<input class="wa-color-input" id="wa-lightning-color-input" type="color" value="' + (settings.lightningColor || DEFAULT_SETTINGS.lightningColor) + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                  '</div>'
                : '') +
              (settings.effect === "matrix"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-matrix-color-input">' + t("matrixColorLabel") + '</label>' +
                      '<input class="wa-color-input" id="wa-matrix-color-input" type="color" value="' + (settings.matrixColor || DEFAULT_SETTINGS.matrixColor) + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                  '</div>'
                : '') +
              (settings.effect === "bubbles"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-bubble-color-input">' + t("bubbleColorLabel") + '</label>' +
                      '<input class="wa-color-input" id="wa-bubble-color-input" type="color" value="' + (settings.bubbleColor || DEFAULT_SETTINGS.bubbleColor) + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                  '</div>'
                : '') +
              '<div class="wa-settings-row" style="margin-top:10px;align-items:flex-end;">' +
                (settings.secretUnlocked
                  ? '<div class="wa-settings-field"><span style="font-size:12px;color:var(--gold);">' + t("secretUnlockedBadge") + '</span></div>'
                  : '<div class="wa-settings-field">' +
                      '<label for="wa-secret-code-input">' + t("secretCodeLabel") + '</label>' +
                      '<input class="wa-input" id="wa-secret-code-input" type="text" placeholder="' + escapeAttr(t("secretCodePlaceholder")) + '" value="' + escapeAttr(secretCodeInputValue) + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                    '<div class="wa-settings-field" style="flex:none;">' +
                      '<button class="wa-btn wa-btn-ghost" id="wa-secret-code-btn" ' + (spinning ? "disabled" : "") + '>' + t("secretUnlockBtn") + '</button>' +
                    '</div>') +
              '</div>' +
              (secretCodeError && !settings.secretUnlocked ? '<p class="wa-auth-error" style="margin:6px 0 0;">' + escapeHtml(secretCodeError) + '</p>' : '') +
            '</div>' +
            '<div class="wa-settings-box">' +
              '<p class="wa-settings-title">' + t("decorateTitle") + '</p>' +
              
              '<div class="wa-settings-row">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-bg-type-select">' + t("bgStyleLabel") + '</label>' +
                  '<select class="wa-input" id="wa-bg-type-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("color", (settings.backgroundType || "color"), t("bgColorOpt")) +
                    optionHtml("image", (settings.backgroundType || "color"), t("bgImageOpt")) +
                  '</select>' +
                '</div>' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-border-color-input">' + t("borderColorLabel") + '</label>' +
                  '<input class="wa-color-input" id="wa-border-color-input" type="color" value="' + settings.wheelBorderColor + '" ' + (spinning ? "disabled" : "") + '>' +
                '</div>' +
              '</div>' +
              ((settings.backgroundType || "color") === "color"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-bg-input">' + t("bgColorLabel") + '</label>' +
                      '<input class="wa-color-input" id="wa-bg-input" type="color" value="' + settings.background + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                  '</div>'
                : '') +
              (settings.backgroundType === "image"
                ? '<div class="wa-settings-row" style="margin-top:10px;align-items:center;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-bg-image-input">' + t("bgImageSelectLabel") + '</label>' +
                      '<input class="wa-input" id="wa-bg-image-input" type="file" accept="image/*" style="padding:5px;" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                    (settings.backgroundImage
                      ? '<div style="flex:none;display:flex;align-items:center;gap:6px;padding-top:14px;">' +
                          '<img src="' + settings.backgroundImage + '" alt="" style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--card-border);">' +
                          '<button class="wa-icon-btn" id="wa-bg-image-remove" ' + (spinning ? "disabled" : "") + '>' + t("removeBtn") + '</button>' +
                        '</div>'
                      : '') +
                  '</div>'
                : '') +
              '<div class="wa-settings-row" style="margin-top:10px;">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-border-width-input">' + t("borderWidthLabel") + '</label>' +
                  '<input class="wa-input" id="wa-border-width-input" type="number" min="' + BORDER_WIDTH_MIN + '" max="' + BORDER_WIDTH_MAX + '" step="1" value="' + settings.wheelBorderWidth + '" ' + (spinning ? "disabled" : "") + '>' +
                '</div>' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-wheel-shape-select">' + t("wheelShapeLabel") + '</label>' +
                  '<select class="wa-input" id="wa-wheel-shape-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("circle", (settings.wheelShape || "circle"), t("shapeCircle")) +
                    optionHtml("square", (settings.wheelShape || "circle"), t("shapeSquare")) +
                    optionHtml("triangle", (settings.wheelShape || "circle"), t("shapeTriangle")) +
                    optionHtml("diamond", (settings.wheelShape || "circle"), t("shapeDiamond")) +
                    optionHtml("pentagon", (settings.wheelShape || "circle"), t("shapePentagon")) +
                    optionHtml("hexagon", (settings.wheelShape || "circle"), t("shapeHexagon")) +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="wa-settings-row" style="margin-top:10px;">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-slice-text-color-input">' + t("sliceTextColorLabel") + '</label>' +
                  '<input class="wa-color-input" id="wa-slice-text-color-input" type="color" value="' + (settings.sliceTextColor || DEFAULT_SETTINGS.sliceTextColor) + '" ' + (spinning ? "disabled" : "") + '>' +
                '</div>' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-slice-border-color-input">' + t("sliceBorderColorLabel") + '</label>' +
                  '<input class="wa-color-input" id="wa-slice-border-color-input" type="color" value="' + (settings.sliceBorderColor || DEFAULT_SETTINGS.sliceBorderColor) + '" ' + (spinning ? "disabled" : "") + '>' +
                '</div>' +
              '</div>' +
              '<div class="wa-settings-row" style="margin-top:10px;">' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-hub-type-select">' + t("hubStyleLabel") + '</label>' +
                  '<select class="wa-input" id="wa-hub-type-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("color", (settings.hubType || "color"), t("hubColorOpt")) +
                    optionHtml("rainbow", (settings.hubType || "color"), t("hubRainbowOpt")) +
                    optionHtml("image", (settings.hubType || "color"), t("hubImageOpt")) +
                    optionHtml("none", (settings.hubType || "color"), t("hubNoneOpt")) +
                  '</select>' +
                '</div>' +
                '<div class="wa-settings-field">' +
                  '<label for="wa-hub-shape-select">' + t("hubShapeLabel") + '</label>' +
                  '<select class="wa-input" id="wa-hub-shape-select" ' + (spinning ? "disabled" : "") + '>' +
                    optionHtml("circle", (settings.hubShape || "circle"), t("shapeCircle")) +
                    optionHtml("square", (settings.hubShape || "circle"), t("shapeSquare")) +
                    optionHtml("triangle", (settings.hubShape || "circle"), t("shapeTriangle")) +
                    optionHtml("diamond", (settings.hubShape || "circle"), t("shapeDiamond")) +
                    optionHtml("pentagon", (settings.hubShape || "circle"), t("shapePentagon")) +
                    optionHtml("hexagon", (settings.hubShape || "circle"), t("shapeHexagon")) +
                  '</select>' +
                '</div>' +
              '</div>' +
              ((settings.hubType || "color") === "color"
                ? '<div class="wa-settings-row" style="margin-top:10px;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-hub-input">' + t("hubColorLabel") + '</label>' +
                      '<input class="wa-color-input" id="wa-hub-input" type="color" value="' + settings.hubColor + '" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                  '</div>'
                : '') +
              (settings.hubType === "image"
                ? '<div class="wa-settings-row" style="margin-top:10px;align-items:center;">' +
                    '<div class="wa-settings-field">' +
                      '<label for="wa-hub-image-input">' + t("hubImageSelectLabel") + '</label>' +
                      '<input class="wa-input" id="wa-hub-image-input" type="file" accept="image/*" style="padding:5px;" ' + (spinning ? "disabled" : "") + '>' +
                    '</div>' +
                    (settings.hubImage
                      ? '<div style="flex:none;display:flex;align-items:center;gap:6px;padding-top:14px;">' +
                          '<img src="' + settings.hubImage + '" alt="" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:1px solid var(--card-border);">' +
                          '<button class="wa-icon-btn" id="wa-hub-image-remove" ' + (spinning ? "disabled" : "") + '>' + t("removeBtn") + '</button>' +
                        '</div>'
                      : '') +
                  '</div>'
                : '') +
            '</div>' +
            '<div class="wa-settings-box">' +
              '<p class="wa-settings-title">' + t("saveWheelTitle") + '</p>' +
              
              '<div class="wa-form-row">' +
                '<input class="wa-input" id="wa-preset-name-input" type="text" placeholder="' + escapeAttr(t("presetNamePlaceholder")) + '" value="' + escapeAttr(presetNameInputValue) + '" ' + (spinning ? "disabled" : "") + '>' +
                '<button class="wa-btn wa-btn-primary" id="wa-preset-save-btn" ' + (spinning || n === 0 ? "disabled" : "") + '>' + t("saveBtn") + '</button>' +
              '</div>' +
              (userPresets.length > 0
                ? '<div class="wa-list" style="max-height:170px;">' + userPresets.map((p) => presetRowHtml(p)).join("") + '</div>'
                : '<p class="wa-hint" style="margin:2px 0 0;">' + t("noPresetsYet") + '</p>') +
            '</div>' +
          '</div>' +
          '</div>' +
        '</div>' +
        '<div class="wa-footer">' + t("footerText") + '</div>' +
        buildNotesFooter() +
      '</div>' +
      (winnerModalOpen && lastWinner ? winnerModalHtml() : "") +
      (confirmClearOpen ? confirmModalHtml() : "") +
      (importPendingPayload ? importModalHtml() : "") +
      (authView ? authModalHtml() : "");

    const wheelEl = document.getElementById("wa-wheel-el");
    if (wheelEl && currentRotation !== 0) {
      wheelEl.style.transition = "none";
      wheelEl.style.transform = "rotate(" + currentRotation + "deg)";
      requestAnimationFrame(() => { wheelEl.style.transition = ""; });
    }

    renderForm();
    const editJump=document.getElementById("wa-edit-jump");
    if(editJump)editJump.addEventListener("click",()=>{
      const target=document.getElementById("wa-new-input")||document.getElementById("wa-range-0")||document.getElementById("wa-input-mode");
      if(target&&!target.disabled){target.focus({preventScroll:true});target.scrollIntoView({block:"center"});}
    });

    const langSelect = document.getElementById("wa-lang-select");
    if (langSelect) langSelect.addEventListener("change", (ev) => updateLanguage(ev.target.value));

    const patSelect=document.getElementById("wa-pat-mode");
    if(patSelect)patSelect.addEventListener("change",()=>{if(!spinning){patMode=patSelect.value;patChanges=[];render();}});
    const patRateInput=document.getElementById("wa-pat-rate");
    if(patRateInput)patRateInput.addEventListener("change",()=>{if(!spinning){patRate=clamp(Number(patRateInput.value),0,100);render();}});
    const contentSelect=document.getElementById("wa-multi-content");
    if(contentSelect)contentSelect.addEventListener("change",()=>{if(!spinning){multiSeparate=contentSelect.value==="separate";multiResults=[];render();}});
    root.querySelectorAll("[data-multi-list]").forEach(el=>el.addEventListener("input",()=>{
      if(spinning)return;
      const i=Number(el.dataset.multiList);multiLists[i]=el.value;multiResults=[];
      const wheel=root.querySelector('[data-multi-wheel="'+i+'"]');wheel.innerHTML=buildWheelSvg(multiItems(i).map((e,j)=>({...e,id:"multi-"+i+"-"+j})));wheel.style.transform="";
      root.querySelectorAll("[data-multi-result]").forEach((label,j)=>label.textContent="#"+(j+1));
      const btn=document.getElementById("wa-spin-btn");if(btn)btn.disabled=!multiReady();
      const copy=document.getElementById("wa-multi-copy");if(copy)copy.disabled=true;
      const status=document.getElementById("wa-multi-status");if(status)status.textContent=multiReady()?multiText("추첨 준비 완료","Ready to spin"):multiText("각 목록의 항목 또는 중복 설정을 확인해 주세요.","Check each list or duplicate settings.");
    }));
    const duplicateSelect=document.getElementById("wa-multi-duplicates");
    if(duplicateSelect)duplicateSelect.addEventListener("change",()=>{if(!spinning){multiAllowDuplicates=duplicateSelect.value==="allow";multiResults=[];render();}});
    const multiSelect=document.getElementById("wa-multi-count");
    if(multiSelect)multiSelect.addEventListener("change",()=>{if(!spinning){multiCount=Number(multiSelect.value);multiResults=[];render();}});
    const multiCopy=document.getElementById("wa-multi-copy");
    if(multiCopy)multiCopy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(multiResults.join("\n"));multiCopy.textContent=t("copied");}catch{document.getElementById("wa-multi-status").textContent=multiResults.join(" · ");}});
    const spinBtn = document.getElementById("wa-spin-btn");
    if (spinBtn) spinBtn.addEventListener("click", spin);

    const clearBtn = document.getElementById("wa-clear-btn");
    if (clearBtn) clearBtn.addEventListener("click", requestClearAll);

    const copyAllBtn = document.getElementById("wa-copy-all-btn");
    if (copyAllBtn) copyAllBtn.addEventListener("click", copyAllEntries);

    const shareBtn = document.getElementById("wa-share-btn");
    if (shareBtn) shareBtn.addEventListener("click", shareWheelUrl);

    const excludeModeInput = document.getElementById("wa-exclude-mode-input");
    if (excludeModeInput) excludeModeInput.addEventListener("change", (ev) => updateExcludeMode(ev.target.checked));

    const resetExcludedBtn = document.getElementById("wa-reset-excluded-btn");
    if (resetExcludedBtn) resetExcludedBtn.addEventListener("click", resetExcludedEntries);

    const soundEffectSelect = document.getElementById("wa-sound-effect-select");
    if (soundEffectSelect) soundEffectSelect.addEventListener("change", (ev) => updateSoundEffect(ev.target.value));

    const clearHistoryBtn = document.getElementById("wa-clear-history-btn");
    if (clearHistoryBtn) clearHistoryBtn.addEventListener("click", clearHistory);

    const resetEffectsBtn = document.getElementById("wa-reset-effects-btn");
    if (resetEffectsBtn) resetEffectsBtn.addEventListener("click", resetEffectSettings);

    const durationInput = document.getElementById("wa-duration-input");
    if (durationInput) durationInput.addEventListener("change", (ev) => updateDuration(ev.target.value));

    const roundsInput = document.getElementById("wa-rounds-input");
    if (roundsInput) roundsInput.addEventListener("change", (ev) => updateRounds(ev.target.value));

    const popupStyleSelect = document.getElementById("wa-popup-style-select");
    if (popupStyleSelect) popupStyleSelect.addEventListener("change", (ev) => updatePopupStyle(ev.target.value));

    const popupFontSelect = document.getElementById("wa-popup-font-select");
    if (popupFontSelect) popupFontSelect.addEventListener("change", (ev) => updatePopupFont(ev.target.value));

    const effectSelect = document.getElementById("wa-effect-select");
    if (effectSelect) effectSelect.addEventListener("change", (ev) => updateEffect(ev.target.value));

    for (let gi = 0; gi < 4; gi++) {
      const glitchColorInput = document.getElementById("wa-glitch-color-" + gi);
      if (glitchColorInput) {
        glitchColorInput.addEventListener("change", ((idx) => (ev) => updateGlitchColor(idx, ev.target.value))(gi));
      }
    }

    const neonColorInput = document.getElementById("wa-neon-color-input");
    if (neonColorInput) neonColorInput.addEventListener("change", (ev) => updateNeonColor(ev.target.value));

    const lightningColorInput = document.getElementById("wa-lightning-color-input");
    if (lightningColorInput) lightningColorInput.addEventListener("change", (ev) => updateLightningColor(ev.target.value));

    const matrixColorInput = document.getElementById("wa-matrix-color-input");
    if (matrixColorInput) matrixColorInput.addEventListener("change", (ev) => updateMatrixColor(ev.target.value));

    const bubbleColorInput = document.getElementById("wa-bubble-color-input");
    if (bubbleColorInput) bubbleColorInput.addEventListener("change", (ev) => updateBubbleColor(ev.target.value));

    const secretCodeInput = document.getElementById("wa-secret-code-input");
    if (secretCodeInput) {
      secretCodeInput.addEventListener("input", (ev) => { secretCodeInputValue = ev.target.value; });
      secretCodeInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") submitSecretCode(); });
    }
    const secretCodeBtn = document.getElementById("wa-secret-code-btn");
    if (secretCodeBtn) secretCodeBtn.addEventListener("click", submitSecretCode);

    const bgTypeSelect = document.getElementById("wa-bg-type-select");
    if (bgTypeSelect) bgTypeSelect.addEventListener("change", (ev) => updateBackgroundType(ev.target.value));

    const bgImageInput = document.getElementById("wa-bg-image-input");
    if (bgImageInput) {
      bgImageInput.addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (file) updateBackgroundImage(file);
      });
    }

    const bgImageRemoveBtn = document.getElementById("wa-bg-image-remove");
    if (bgImageRemoveBtn) bgImageRemoveBtn.addEventListener("click", removeBackgroundImage);

    const bgInput = document.getElementById("wa-bg-input");
    if (bgInput) bgInput.addEventListener("change", (ev) => updateBackground(ev.target.value));

    const borderColorInput = document.getElementById("wa-border-color-input");
    if (borderColorInput) borderColorInput.addEventListener("change", (ev) => updateWheelBorderColor(ev.target.value));

    const borderWidthInput = document.getElementById("wa-border-width-input");
    if (borderWidthInput) borderWidthInput.addEventListener("change", (ev) => updateWheelBorderWidth(ev.target.value));

    const sliceTextColorInput = document.getElementById("wa-slice-text-color-input");
    if (sliceTextColorInput) sliceTextColorInput.addEventListener("change", (ev) => updateSliceTextColor(ev.target.value));

    const sliceBorderColorInput = document.getElementById("wa-slice-border-color-input");
    if (sliceBorderColorInput) sliceBorderColorInput.addEventListener("change", (ev) => updateSliceBorderColor(ev.target.value));

    const hubInput = document.getElementById("wa-hub-input");
    if (hubInput) hubInput.addEventListener("change", (ev) => updateHubColor(ev.target.value));

    const hubTypeSelect = document.getElementById("wa-hub-type-select");
    if (hubTypeSelect) hubTypeSelect.addEventListener("change", (ev) => updateHubType(ev.target.value));

    const hubImageInput = document.getElementById("wa-hub-image-input");
    if (hubImageInput) {
      hubImageInput.addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (file) updateHubImage(file);
      });
    }

    const hubImageRemoveBtn = document.getElementById("wa-hub-image-remove");
    if (hubImageRemoveBtn) hubImageRemoveBtn.addEventListener("click", removeHubImage);

    const hubShapeSelect = document.getElementById("wa-hub-shape-select");
    if (hubShapeSelect) hubShapeSelect.addEventListener("change", (ev) => updateHubShape(ev.target.value));

    const wheelShapeSelect = document.getElementById("wa-wheel-shape-select");
    if (wheelShapeSelect) wheelShapeSelect.addEventListener("change", (ev) => updateWheelShape(ev.target.value));

    const presetNameInput = document.getElementById("wa-preset-name-input");
    if (presetNameInput) presetNameInput.addEventListener("input", (ev) => { presetNameInputValue = ev.target.value; });
    const presetSaveBtn = document.getElementById("wa-preset-save-btn");
    if (presetSaveBtn) presetSaveBtn.addEventListener("click", saveCurrentPreset);
    userPresets.forEach((p) => {
      const loadBtn = document.getElementById("wa-preset-load-" + p.id);
      const delBtn = document.getElementById("wa-preset-del-" + p.id);
      if (loadBtn) loadBtn.addEventListener("click", () => loadPreset(p.id));
      if (delBtn) delBtn.addEventListener("click", () => deletePreset(p.id));
    });

    entries.forEach((e) => {
      const delBtn = document.getElementById("wa-del-" + e.id);
      const editBtn = document.getElementById("wa-edit-" + e.id);
      const weightInput = document.getElementById("wa-weight-" + e.id);
      const colorInput = document.getElementById("wa-color-" + e.id);
      if (delBtn) delBtn.addEventListener("click", () => deleteEntry(e.id));
      if (editBtn) editBtn.addEventListener("click", () => { editingId = e.id; render(); });
      if (weightInput) weightInput.addEventListener("change", (ev) => updateWeight(e.id, ev.target.value));
      if (colorInput) colorInput.addEventListener("change", (ev) => updateEntryColor(e.id, ev.target.value));

      const imageInput = document.getElementById("wa-entry-image-input-" + e.id);
      const imageBtn = document.getElementById("wa-entry-image-btn-" + e.id);
      const imageThumb = document.getElementById("wa-entry-image-thumb-" + e.id);
      const imageRemoveBtn = document.getElementById("wa-entry-image-remove-" + e.id);
      if (imageInput) {
        imageInput.addEventListener("change", (ev) => {
          const file = ev.target.files && ev.target.files[0];
          if (file) updateEntryImage(e.id, file);
        });
      }
      const openImagePicker = () => { if (!spinning && imageInput) imageInput.click(); };
      if (imageBtn) imageBtn.addEventListener("click", openImagePicker);
      if (imageThumb) imageThumb.addEventListener("click", openImagePicker);
      if (imageRemoveBtn) imageRemoveBtn.addEventListener("click", () => removeEntryImage(e.id));
    });

    if (editingId) {
      const saveBtn = document.getElementById("wa-save-edit");
      const cancelBtn = document.getElementById("wa-cancel-edit");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          const label = document.getElementById("wa-edit-label").value;
          updateEntry(editingId, label);
        });
      }
      if (cancelBtn) cancelBtn.addEventListener("click", () => { editingId = null; render(); });
    }

    // 당첨 팝업
    if (winnerModalOpen && lastWinner) {
      const overlay = document.getElementById("wa-winner-overlay");
      const closeBtn = document.getElementById("wa-winner-close");
      const deleteBtn = document.getElementById("wa-winner-delete");
      if (closeBtn) closeBtn.addEventListener("click", closeWinnerModal);
      if (deleteBtn) deleteBtn.addEventListener("click", deleteWinnerEntry);
      if (overlay) overlay.addEventListener("click", (ev) => { if (ev.target === overlay) closeWinnerModal(); });
      if (!effectStarted) {
        effectStarted = true;
        startEffect();
      }
    } else {
      effectStarted = false;
    }

    // 전체 삭제 확인 팝업
    if (confirmClearOpen) {
      const cOverlay = document.getElementById("wa-confirm-overlay");
      const okBtn = document.getElementById("wa-confirm-ok");
      const cancelBtn2 = document.getElementById("wa-confirm-cancel");
      if (okBtn) okBtn.addEventListener("click", confirmClearAll);
      if (cancelBtn2) cancelBtn2.addEventListener("click", cancelClearAll);
      if (cOverlay) cOverlay.addEventListener("click", (ev) => { if (ev.target === cOverlay) cancelClearAll(); });
    }

    // 공유 링크로 불러온 돌림판 가져오기 확인 팝업
    if (importPendingPayload) {
      const iOverlay = document.getElementById("wa-import-overlay");
      const iOk = document.getElementById("wa-import-ok");
      const iCancel = document.getElementById("wa-import-cancel");
      if (iOk) iOk.addEventListener("click", confirmImportSharedWheel);
      if (iCancel) iCancel.addEventListener("click", cancelImportSharedWheel);
      if (iOverlay) iOverlay.addEventListener("click", (ev) => { if (ev.target === iOverlay) cancelImportSharedWheel(); });
    }

    // 로그인/회원가입/인증 팝업
    const openLoginBtn = document.getElementById("wa-open-login");
    if (openLoginBtn) openLoginBtn.addEventListener("click", () => window.dispatchEvent(new Event("fw:wheel:login")));
    const openSignupBtn = document.getElementById("wa-open-signup");
    if (openSignupBtn) openSignupBtn.addEventListener("click", () => window.dispatchEvent(new Event("fw:wheel:login")));
    const logoutBtn = document.getElementById("wa-logout-btn");
    if (logoutBtn) logoutBtn.addEventListener("click", () => window.dispatchEvent(new Event("fw:wheel:logout")));

    if (authView) {
      const overlay = document.getElementById("wa-auth-overlay");
      const cancelBtn = document.getElementById("wa-auth-cancel");
      const submitBtn = document.getElementById("wa-auth-submit");
      const gotoSignup = document.getElementById("wa-auth-goto-signup");
      const gotoLogin = document.getElementById("wa-auth-goto-login");
      const emailInput = document.getElementById("wa-auth-email");
      const pwInput = document.getElementById("wa-auth-password");
      const confirmInput = document.getElementById("wa-auth-confirm");
      const notRobotInput = document.getElementById("wa-auth-notrobot");

      if (emailInput) emailInput.addEventListener("input", (ev) => { authForm.email = ev.target.value; });
      if (pwInput) pwInput.addEventListener("input", (ev) => { authForm.password = ev.target.value; });
      if (confirmInput) confirmInput.addEventListener("input", (ev) => { authForm.confirm = ev.target.value; });
      if (notRobotInput) notRobotInput.addEventListener("change", (ev) => { authForm.notRobot = ev.target.checked; });

      if (cancelBtn) cancelBtn.addEventListener("click", () => { authView = null; resetAuthForm(); render(); });
      if (overlay) overlay.addEventListener("click", (ev) => { if (ev.target === overlay) { authView = null; resetAuthForm(); render(); } });
      if (gotoSignup) gotoSignup.addEventListener("click", () => { authView = "signup"; authForm.error = ""; render(); });
      if (gotoLogin) gotoLogin.addEventListener("click", () => { authView = "login"; authForm.error = ""; render(); });
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (authView === "login") submitLogin();
          else if (authView === "signup") submitSignup();
        });
      }
    }
  }

  function optionHtml(value, current, label) {
    return '<option value="' + value + '" ' + (value === current ? "selected" : "") + '>' + label + '</option>';
  }

  function buildNotesFooter() {
    if (!lastWinner || !lastWinner.note || winnerModalOpen) return "";
    return '<div class="wa-footer-notes">' + escapeHtml(lastWinner.note) + "</div>";
  }

  function winnerModalHtml() {
    const popupFontFamily = POPUP_FONTS[settings.popupFont] || POPUP_FONTS.default;
    let cardStyle = "";
    if (settings.popupStyle === "neon") {
      const neonColor = settings.neonColor || DEFAULT_SETTINGS.neonColor;
      const rgb = hexToRgb(neonColor);
      cardStyle = " style=\"--neon-c:" + neonColor + ";--neon-glow:rgba(" + rgb + ",0.5);\"";
    }
    return (
      '<div class="wa-modal-overlay" id="wa-winner-overlay">' +
        '<canvas class="wa-effect-canvas" id="wa-effect-canvas"></canvas>' +
        '<div class="wa-modal-card wa-modal-' + settings.popupStyle + '"' + cardStyle + '>' +
          '<div class="wa-modal-label">' + t("winnerLabel") + '</div>' +
          '<div class="wa-modal-text" style="font-family:' + popupFontFamily + ';">' + escapeHtml(lastWinner.label) + '</div>' +
          '<div class="wa-modal-actions">' +
            '<button class="wa-btn wa-btn-ghost" id="wa-winner-delete" style="flex:1;">' + t("deleteWinnerBtn") + '</button>' +
            '<button class="wa-btn wa-btn-primary" id="wa-winner-close" style="flex:1;">' + t("confirmBtn") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function confirmModalHtml() {
    return (
      '<div class="wa-modal-overlay" id="wa-confirm-overlay">' +
        '<div class="wa-modal-card wa-modal-minimal wa-confirm-card">' +
          '<p class="wa-confirm-title">' + t("confirmClearTitle") + '</p>' +
          '<p class="wa-confirm-body">' + t("confirmClearBody") + '</p>' +
          '<div class="wa-confirm-actions">' +
            '<button class="wa-btn wa-btn-ghost" id="wa-confirm-cancel" style="flex:1;">' + t("cancelBtn") + '</button>' +
            '<button class="wa-btn wa-btn-primary" id="wa-confirm-ok" style="flex:1;">' + t("clearAll") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function importModalHtml() {
    return (
      '<div class="wa-modal-overlay" id="wa-import-overlay">' +
        '<div class="wa-modal-card wa-modal-minimal wa-confirm-card">' +
          '<p class="wa-confirm-title">' + t("importTitle") + '</p>' +
          '<p class="wa-confirm-body">' + t("importBody") + '</p>' +
          '<div class="wa-confirm-actions">' +
            '<button class="wa-btn wa-btn-ghost" id="wa-import-cancel" style="flex:1;">' + t("cancelBtn") + '</button>' +
            '<button class="wa-btn wa-btn-primary" id="wa-import-ok" style="flex:1;">' + t("importConfirmBtn") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function authModalHtml() {
    let body = "";
    if (authView === "login") {
      body =
        '<p class="wa-confirm-title">' + t("loginTitle") + '</p>' +
        (authForm.error ? '<p class="wa-auth-error">' + escapeHtml(authForm.error) + '</p>' : '') +
        '<div class="wa-auth-field"><label for="wa-auth-email">' + t("emailLabel") + '</label>' +
          '<input class="wa-input" id="wa-auth-email" type="email" value="' + escapeAttr(authForm.email) + '" ' + (authBusy ? "disabled" : "") + '></div>' +
        '<div class="wa-auth-field"><label for="wa-auth-password">' + t("passwordLabel") + '</label>' +
          '<input class="wa-input" id="wa-auth-password" type="password" value="' + escapeAttr(authForm.password) + '" ' + (authBusy ? "disabled" : "") + '></div>' +
        '<div class="wa-confirm-actions">' +
          '<button class="wa-btn wa-btn-ghost" id="wa-auth-cancel" style="flex:1;" ' + (authBusy ? "disabled" : "") + '>' + t("cancelBtn") + '</button>' +
          '<button class="wa-btn wa-btn-primary" id="wa-auth-submit" style="flex:1;" ' + (authBusy ? "disabled" : "") + '>' + t("loginSubmit") + '</button>' +
        '</div>' +
        '<p class="wa-auth-switch">' + t("noAccountText") + '<button id="wa-auth-goto-signup">' + t("signup") + '</button></p>';
    } else if (authView === "signup") {
      body =
        '<p class="wa-confirm-title">' + t("signupTitle") + '</p>' +
        (authForm.error ? '<p class="wa-auth-error">' + escapeHtml(authForm.error) + '</p>' : '') +
        '<div class="wa-auth-field"><label for="wa-auth-email">' + t("emailLabel") + '</label>' +
          '<input class="wa-input" id="wa-auth-email" type="email" value="' + escapeAttr(authForm.email) + '" ' + (authBusy ? "disabled" : "") + '></div>' +
        '<div class="wa-auth-field"><label for="wa-auth-password">' + t("passwordLabelSignup") + '</label>' +
          '<input class="wa-input" id="wa-auth-password" type="password" value="' + escapeAttr(authForm.password) + '" ' + (authBusy ? "disabled" : "") + '></div>' +
        '<div class="wa-auth-field"><label for="wa-auth-confirm">' + t("passwordConfirmLabel") + '</label>' +
          '<input class="wa-input" id="wa-auth-confirm" type="password" value="' + escapeAttr(authForm.confirm) + '" ' + (authBusy ? "disabled" : "") + '></div>' +
        '<div class="wa-captcha-row">' +
          '<input type="checkbox" id="wa-auth-notrobot" ' + (authForm.notRobot ? "checked" : "") + ' ' + (authBusy ? "disabled" : "") + '>' +
          '<label for="wa-auth-notrobot">' + t("notRobotLabel") + '</label>' +
        '</div>' +
        '<div class="wa-confirm-actions">' +
          '<button class="wa-btn wa-btn-ghost" id="wa-auth-cancel" style="flex:1;" ' + (authBusy ? "disabled" : "") + '>' + t("cancelBtn") + '</button>' +
          '<button class="wa-btn wa-btn-primary" id="wa-auth-submit" style="flex:1;" ' + (authBusy ? "disabled" : "") + '>' + t("signupSubmit") + '</button>' +
        '</div>' +
        '<p class="wa-auth-switch">' + t("haveAccountText") + '<button id="wa-auth-goto-login">' + t("login") + '</button></p>';
    }
    return (
      '<div class="wa-modal-overlay" id="wa-auth-overlay">' +
        '<div class="wa-modal-card wa-modal-minimal wa-confirm-card">' + body + '</div>' +
      '</div>'
    );
  }

  function numberRange(start,end,exceptions) {
    const integer=/^[+-]?\d+$/;
    if(!integer.test(start.trim())||!integer.test(end.trim()))throw Error("range");
    const p=Number(start),w=Number(end);
    if(!Number.isSafeInteger(p)||!Number.isSafeInteger(w)||w<p||w-p>=1000)throw Error("range");
    const tokens=exceptions.trim().split(/[\s,]+/).filter(Boolean);
    if(tokens.some(v=>!integer.test(v)||!Number.isSafeInteger(Number(v))))throw Error("exceptions");
    const excluded=new Set(tokens.map(Number));
    return Array.from({length:w-p+1},(_,i)=>p+i).filter(n=>!excluded.has(n));
  }
  let inputMode="normal", rangeDraft=["1","20",""], addFeedback=0, addLockUntil=0;
  function renderForm() {
    const slot=document.getElementById("wa-form-slot");
    if(!slot)return;
    const disabled=spinning?"disabled":"";
    const tr=multiText;
    slot.innerHTML='<label for="wa-input-mode">'+tr("입력 방식","Input mode")+'</label><select class="wa-input" id="wa-input-mode" '+disabled+'>'+optionHtml("normal",inputMode,tr("일반 입력","Text input"))+optionHtml("number",inputMode,tr("숫자 입력","Number range"))+'</select>'+
      (inputMode==="normal"?'<div class="wa-form-row" style="flex-direction:column"><textarea class="wa-input" id="wa-new-input" rows="2" placeholder="'+escapeAttr(t("newInputPlaceholder"))+'" '+disabled+'></textarea></div>':
      '<div class="wa-form-row" style="flex-wrap:wrap">'+[tr("시작 숫자","Start"),tr("끝 숫자","End"),tr("예외 숫자 (쉼표 또는 공백)","Exceptions (comma or space)")].map((label,i)=>'<label style="flex:1;min-width:100px">'+label+'<input class="wa-input" style="width:100%;box-sizing:border-box" id="wa-range-'+i+'" type="text" value="'+escapeAttr(rangeDraft[i])+'" '+disabled+'></label>').join("")+'</div><p class="wa-hint" role="status" id="wa-range-preview"></p>')+
      '<div class="wa-form-row"><button class="wa-btn wa-btn-primary" id="wa-add-btn" style="width:100%" '+disabled+'>'+t("addBtn")+'</button></div>'+
      (inputMode==="normal"?'<p class="wa-hint">'+t("addHint")+'</p>':'')+'<p role="status" aria-live="polite" id="wa-add-feedback" style="font-weight:600;min-height:1.4em">'+(addFeedback?tr("✓ "+addFeedback+"개 추가 완료!","✓ Added "+addFeedback+" items!"):"")+'</p>';
    const mode=document.getElementById("wa-input-mode"),btn=document.getElementById("wa-add-btn"),box=document.getElementById("wa-new-input");
    mode.addEventListener("change",()=>{if(!spinning){inputMode=mode.value;addFeedback=0;renderForm();}});
    function preview(){
      try{
        const nums=numberRange(...rangeDraft);
        document.getElementById("wa-range-preview").textContent=tr("추가 ","Add ")+nums.length+tr("개 · 예외 "," · Excluded ")+(Number(rangeDraft[1])-Number(rangeDraft[0])+1-nums.length)+" · "+nums.slice(0,12).join(", ")+(nums.length>12?" …":"");
        btn.disabled=spinning||!nums.length||Date.now()<addLockUntil;
      }catch{document.getElementById("wa-range-preview").textContent=tr("정수 범위와 예외를 확인하세요 (최대 1,000개).","Check integer range and exceptions (max 1,000).");btn.disabled=true;}
    }
    if(inputMode==="number"){
      rangeDraft.forEach((_,i)=>document.getElementById("wa-range-"+i).addEventListener("input",ev=>{rangeDraft[i]=ev.target.value;addFeedback=0;document.getElementById("wa-add-feedback").textContent="";preview();}));
      preview();
    }
    function doAdd(){
      if(spinning||Date.now()<addLockUntil)return;
      let items;
      if(inputMode==="number"){try{items=numberRange(...rangeDraft).map(n=>({label:String(n),note:null,weight:1}));}catch{return;}}
      else items=parseInputToLabels(box.value).map(parseEntryFromRaw);
      if(!items.length)return;
      items.forEach(item=>entries.push({id:uid(),...item}));
      addFeedback=items.length;addLockUntil=Date.now()+1200;
      if(inputMode==="number")rangeDraft=["","",""];
      saveEntries();render();
      setTimeout(()=>{const current=document.getElementById("wa-add-btn");if(current&&!spinning){if(inputMode==="normal")current.disabled=false;else {try{current.disabled=!numberRange(...rangeDraft).length;}catch{current.disabled=true;}}}},1250);
    }
    if(Date.now()<addLockUntil)btn.disabled=true;
    btn.addEventListener("click",doAdd);
    if(box)box.addEventListener("input",()=>{addFeedback=0;document.getElementById("wa-add-feedback").textContent="";});
    if(box)box.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&(ev.metaKey||ev.ctrlKey))doAdd();});
  }

  function entryRowHtml(e, i) {
    if (editingId === e.id) {
      return (
        '<div class="wa-entry" style="flex-direction:column;align-items:stretch;gap:6px;">' +
          '<input class="wa-input" id="wa-edit-label" value="' + escapeAttr(e.label) + '" />' +
          '<div style="display:flex;gap:6px;">' +
            '<button class="wa-btn wa-btn-primary" id="wa-save-edit" style="flex:1;">' + t("saveBtn") + '</button>' +
            '<button class="wa-btn wa-btn-ghost" id="wa-cancel-edit" style="flex:1;">' + t("cancelBtn") + '</button>' +
          '</div>' +
        '</div>'
      );
    }
    const color = e.color || PALETTE[i % PALETTE.length];
    const canDecorate = !spinning;
    const imageControls = e.image
      ? '<img src="' + e.image + '" alt="" class="wa-entry-image-thumb" id="wa-entry-image-thumb-' + e.id + '" style="width:26px;height:26px;border-radius:6px;object-fit:cover;border:1px solid var(--card-border);flex:none;' + (canDecorate ? 'cursor:pointer;' : '') + '" title="' + escapeAttr(t("entryImageTitle")) + '">' +
        '<button class="wa-icon-btn" id="wa-entry-image-remove-' + e.id + '" ' + (!canDecorate ? "disabled" : "") + ' title="' + escapeAttr(t("entryImageRemoveTitle")) + '">✕</button>'
      : '<button class="wa-icon-btn" id="wa-entry-image-btn-' + e.id + '" ' + (!canDecorate ? "disabled" : "") + ' title="' + escapeAttr(t("entryImageTitle")) + '">🖼</button>';
    return (
      '<div class="wa-entry" style="' + (settings.excludeMode && e.excluded ? "opacity:0.5;" : "") + '">' +
        '<input type="color" class="wa-color-input" id="wa-color-' + e.id + '" value="' + color + '" ' + (spinning ? "disabled" : "") + ' title="' + (t("entryColorTitle")) + '">' +
        '<input type="file" accept="image/*" id="wa-entry-image-input-' + e.id + '" style="display:none;" ' + (!canDecorate ? "disabled" : "") + '>' +
        imageControls +
        '<span class="wa-entry-text">' + escapeHtml(e.label) + '</span>' +
        '<input type="number" class="wa-input wa-weight-input" id="wa-weight-' + e.id + '" min="0.000001" max="' + WEIGHT_MAX + '" step="any" value="' + (e.weight || 1) + '" title="' + escapeAttr(t("weightTitle")) + '" ' + (spinning ? "disabled" : "") + '>' +
        '<span class="wa-entry-actions">' +
          '<button class="wa-icon-btn" id="wa-edit-' + e.id + '" ' + (spinning ? "disabled" : "") + '>' + t("editBtn") + '</button>' +
          '<button class="wa-icon-btn" id="wa-del-' + e.id + '" ' + (spinning ? "disabled" : "") + '>' + t("deleteBtn") + '</button>' +
        '</span>' +
      '</div>'
    );
  }

  function presetRowHtml(p) {
    return (
      '<div class="wa-entry">' +
        '<span class="wa-entry-text">' + escapeHtml(p.name) + ' <span style="opacity:.55;font-weight:400;">' + t("presetCount")(p.entries.length) + '</span></span>' +
        '<span class="wa-entry-actions">' +
          '<button class="wa-icon-btn" id="wa-preset-load-' + p.id + '" ' + (spinning ? "disabled" : "") + '>' + t("loadBtn") + '</button>' +
          '<button class="wa-icon-btn" id="wa-preset-del-' + p.id + '" ' + (spinning ? "disabled" : "") + '>' + t("deleteBtn") + '</button>' +
        '</span>' +
      '</div>'
    );
  }

  function truncate(s, n) { return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  // Called by the opt-in Form live response bridge; preserve Wheel preferences.
  window.FormwheelLiveBridge = {
    update(nextEntries) {
      if (spinning) return false;
      if (!Array.isArray(nextEntries)) return false;
      entries = nextEntries.map((entry, index) => ({
        id: 'formlive-' + index,
        label: String(entry.label || '').slice(0, 200),
        weight: Math.min(1000000, Math.max(0.000001, Number(entry.weight) || 1)),
        excluded: false
      })).filter(entry => entry.label);
      lastWinner = null;
      currentRotation = 0;
      saveEntries();
      render();
      return true;
    },
    isSpinning() { return spinning; }
  };

  window.addEventListener('fw:wheel:auth', event => {
    const detail = event.detail || {};
    currentUser = detail.uid && !detail.anonymous
      ? { email: 'uid:' + detail.uid, displayName: detail.displayName || '회원' }
      : null;
    authView = null;
    if (root) render();
  });

  async function init() {
    await loadSettings();
    await loadEntries();
    // The legacy device-local accounts are intentionally not loaded.
    currentUser = null;
    await loadPresetsStore();
    await loadHistory();
    checkForSharedWheelInUrl();
    // Formwheel ID auth state is supplied by Firebase Auth bridge.
    render();
  }

  init();
})();
