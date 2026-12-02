/**
 * NIHONGO ACADEMY - Core Application Logic
 * Developed & Designed By NIHONGO ACADEMY
 */

// Global Application State
const savedAppLang = (function() {
  try {
    const s = localStorage.getItem("mauns_nihongo_lang");
    return (s === "en" || s === "bn") ? s : "bn";
  } catch (e) {
    return "bn";
  }
})();

const AppState = {
  currentLang: savedAppLang, // "bn" or "en" (persisted in localStorage)
  currentLevel: "JLPT N5",
  filteredKanjiList: [],
  currentIndex: 0,
  currentKanji: null,
  isAnimating: false,
  animationSpeed: 1, // 1x normal speed
  watermarkVisible: true,
  brushColor: "#1E293B",
  brushSize: 7,
  isErasing: false,
  furiganaEnabled: localStorage.getItem("nihongo_furigana_enabled") !== "false",
  romajiEnabled: localStorage.getItem("nihongo_romaji_enabled") !== "false",
  viewMode: localStorage.getItem("mna_view_mode") || "learner"
};
window.AppState = AppState;
window.toggleLanguage = toggleLanguage;
window.applyLanguage = applyLanguage;

function toggleFurigana() {
  AppState.furiganaEnabled = !AppState.furiganaEnabled;
  try {
    localStorage.setItem("nihongo_furigana_enabled", AppState.furiganaEnabled);
  } catch (e) {}
  applyFuriganaState();
  applyRomajiState();
  if (window.sound && typeof window.sound.playClick === "function") {
    window.sound.playClick();
  }
}
window.toggleFurigana = toggleFurigana;


  // Runtime cleanup of static watermark stamp
  document.querySelectorAll(".page-watermark-stamp, [class*='watermark-stamp']").forEach(el => el.remove());

function applyFuriganaState() {
  const isEnabled = AppState.furiganaEnabled !== false;
  document.body.classList.toggle("furigana-hidden", !isEnabled);

  const isBn = AppState.currentLang === "bn";
  const labelText = isEnabled ? (isBn ? "ফুরিগানা: চালু" : "Furigana: ON") : (isBn ? "ফুরিগানা: বন্ধ" : "Furigana: OFF");
  const titleText = isEnabled ? (isBn ? "ফুরিগানা বন্ধ করতে ক্লিক করুন" : "Click to hide Furigana") : (isBn ? "ফুরিগানা চালু করতে ক্লিক করুন" : "Click to show Furigana");

  document.querySelectorAll(".btn-toggle-furigana, .furigana-toggle-pill").forEach(btn => {
    btn.classList.toggle("active", isEnabled);
    btn.title = titleText;
    const txtEl = btn.querySelector(".furigana-btn-text");
    if (txtEl) txtEl.textContent = labelText;
  });
}
window.applyFuriganaState = applyFuriganaState;

function toggleRomaji() {
  AppState.romajiEnabled = !AppState.romajiEnabled;
  try {
    localStorage.setItem("nihongo_romaji_enabled", AppState.romajiEnabled);
  } catch (e) {}
  applyRomajiState();
  if (window.sound && typeof window.sound.playClick === "function") {
    window.sound.playClick();
  }
}
window.toggleRomaji = toggleRomaji;

function applyRomajiState() {
  const isEnabled = AppState.romajiEnabled !== false;
  document.body.classList.toggle("romaji-hidden", !isEnabled);

  const isBn = AppState.currentLang === "bn";
  const labelText = isEnabled ? (isBn ? "রোমাজি: চালু" : "Romaji: ON") : (isBn ? "রোমাজি: বন্ধ" : "Romaji: OFF");
  const titleText = isEnabled ? (isBn ? "রোমাজি বন্ধ করতে ক্লিক করুন" : "Click to hide Romaji") : (isBn ? "রোমাজি চালু করতে ক্লিক করুন" : "Click to show Romaji");

  document.querySelectorAll(".btn-toggle-romaji, .romaji-toggle-pill").forEach(btn => {
    btn.classList.toggle("active", isEnabled);
    btn.title = titleText;
    const txtEl = btn.querySelector(".romaji-btn-text");
    if (txtEl) txtEl.textContent = labelText;
  });
}
window.applyRomajiState = applyRomajiState;

// --------------------------------------------------------------------------
// View Mode Engine: Learner Mode (শিক্ষার্থী) vs Owner Mode (মালিক)
// --------------------------------------------------------------------------
function applyViewMode(mode) {
  if (!mode || (mode !== "owner" && mode !== "learner")) {
    mode = "learner";
  }
  AppState.viewMode = mode;
  try {
    localStorage.setItem("mna_view_mode", mode);
  } catch (e) {}

  document.documentElement.setAttribute("data-view-mode", mode);
  document.body.setAttribute("data-view-mode", mode);

  // Check if current user is owner (Maun Bischas / usr_demo)
  const currentUser = (typeof AuthManager !== "undefined" && typeof AuthManager.getCurrentUser === "function") 
    ? AuthManager.getCurrentUser() 
    : null;
  const isOwnerUser = currentUser && (
    currentUser.id === "usr_demo" || 
    currentUser.email === "maun@nihongo.academy" || 
    currentUser.phone === "01581055310" || 
    currentUser.role === "owner"
  );

  const ownerHeaderControls = document.getElementById("owner-header-controls");
  const tabAnalytics = document.getElementById("tab-analytics");
  const navOwnerCrown = document.getElementById("nav-owner-crown");
  const npdOwnerSection = document.getElementById("npd-owner-section");
  const npdOwnerDivider = document.getElementById("npd-owner-divider");
  const npdTrafficSection = document.getElementById("npd-traffic-section");
  const npdRoleTag = document.getElementById("npd-role-tag");
  const npdModeText = document.getElementById("npd-mode-text");
  const npdModeIcon = document.getElementById("npd-mode-icon");

  if (mode === "owner") {
    // OWNER / ADMIN MODE
    if (ownerHeaderControls) ownerHeaderControls.style.display = "inline-flex";
    if (tabAnalytics) tabAnalytics.style.display = "";
    if (navOwnerCrown) navOwnerCrown.style.display = "inline-block";
    if (npdOwnerSection) npdOwnerSection.style.display = "block";
    if (npdOwnerDivider) npdOwnerDivider.style.display = "block";
    if (npdTrafficSection) npdTrafficSection.style.display = "block";

    if (npdRoleTag) {
      npdRoleTag.className = "npd-role-tag owner";
      npdRoleTag.textContent = "👑 সাইট ওনার ও অ্যাডমিন";
    }
    if (npdModeText) npdModeText.textContent = "🎓 শিক্ষার্থী মোডে প্রিভিউ দেখুন";
    if (npdModeIcon) npdModeIcon.textContent = "🎓";
  } else {
    // LEARNER MODE (Default) - Clean, minimal header, traffic strictly hidden
    if (ownerHeaderControls) ownerHeaderControls.style.display = "none";
    if (tabAnalytics) tabAnalytics.style.display = "none";
    if (navOwnerCrown) navOwnerCrown.style.display = "none";
    if (npdTrafficSection) npdTrafficSection.style.display = "none";

    if (npdRoleTag) {
      npdRoleTag.className = "npd-role-tag";
      npdRoleTag.textContent = "🎓 শিক্ষার্থী মোড";
    }

    // Only allow mode switch toggle if user is owner
    if (isOwnerUser) {
      if (npdOwnerSection) npdOwnerSection.style.display = "block";
      if (npdOwnerDivider) npdOwnerDivider.style.display = "block";
      if (npdModeText) npdModeText.textContent = "👑 মালিক মোডে পরিবর্তন করুন";
      if (npdModeIcon) npdModeIcon.textContent = "👑";
    } else {
      if (npdOwnerSection) npdOwnerSection.style.display = "none";
      if (npdOwnerDivider) npdOwnerDivider.style.display = "none";
    }
  }

  updateProfileDropdownUser();
}
window.applyViewMode = applyViewMode;

function toggleViewMode() {
  const newMode = (AppState.viewMode === "owner") ? "learner" : "owner";
  applyViewMode(newMode);

  const isBn = AppState.currentLang === "bn";
  const msg = (newMode === "owner") 
    ? (isBn ? "👑 সাইটের মালিক মোড সক্রিয় হয়েছে" : "👑 Owner Mode Activated")
    : (isBn ? "🎓 শিক্ষার্থী ভিউ সক্রিয় হয়েছে (ক্লিন হেডার)" : "🎓 Learner View Activated");

  if (typeof showToast === "function") showToast(msg);
  if (window.sound && typeof window.sound.playClick === "function") window.sound.playClick();
}
window.toggleViewMode = toggleViewMode;

// --------------------------------------------------------------------------
// Navigation Profile Icon & Dropdown Controller
// --------------------------------------------------------------------------
function initProfileDropdown() {
  const profileBtn = document.getElementById("nav-profile-icon-btn");
  const dropdown = document.getElementById("nav-profile-dropdown");
  if (!profileBtn || !dropdown) return;

  profileBtn.onclick = (e) => {
    e.stopPropagation();
    const isHidden = dropdown.style.display === "none" || !dropdown.classList.contains("show");
    if (isHidden) {
      dropdown.style.display = "flex";
      dropdown.classList.add("show");
      profileBtn.setAttribute("aria-expanded", "true");
      profileBtn.classList.add("active");
      updateGamificationUI();
      updateProfileDropdownUser();
    } else {
      closeProfileDropdown();
    }
    if (window.sound && typeof window.sound.playClick === "function") window.sound.playClick();
  };

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (dropdown.classList.contains("show") && !dropdown.contains(e.target) && !profileBtn.contains(e.target)) {
      closeProfileDropdown();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dropdown.classList.contains("show")) {
      closeProfileDropdown();
    }
  });

  // Traffic Link inside dropdown
  const trafficLink = document.getElementById("npd-traffic-link");
  if (trafficLink) {
    trafficLink.onclick = () => {
      closeProfileDropdown();
      if (typeof window.switchSection === "function") {
        window.switchSection("analytics");
      } else {
        const tabAnalytics = document.getElementById("tab-analytics");
        if (tabAnalytics) tabAnalytics.click();
      }
    };
  }

  // Header Traffic Button
  const navTrafficBtn = document.getElementById("nav-traffic-btn");
  if (navTrafficBtn) {
    navTrafficBtn.onclick = () => {
      if (typeof window.switchSection === "function") {
        window.switchSection("analytics");
      } else {
        const tabAnalytics = document.getElementById("tab-analytics");
        if (tabAnalytics) tabAnalytics.click();
      }
    };
  }
}
window.initProfileDropdown = initProfileDropdown;

function closeProfileDropdown() {
  const dropdown = document.getElementById("nav-profile-dropdown");
  const profileBtn = document.getElementById("nav-profile-icon-btn");
  if (dropdown) {
    dropdown.style.display = "none";
    dropdown.classList.remove("show");
  }
  if (profileBtn) {
    profileBtn.setAttribute("aria-expanded", "false");
    profileBtn.classList.remove("active");
  }
}
window.closeProfileDropdown = closeProfileDropdown;

function updateProfileDropdownUser() {
  const currentUser = (typeof AuthManager !== "undefined" && typeof AuthManager.getCurrentUser === "function") 
    ? AuthManager.getCurrentUser() 
    : null;
  const isBn = AppState.currentLang === "bn";

  const nameEl = document.getElementById("npd-user-name");
  const avatarEl = document.getElementById("npd-avatar-icon");
  const navAvatarEl = document.getElementById("nav-avatar-circle");
  const logoutBtn = document.getElementById("npd-logout-btn");
  const logoutText = document.getElementById("npd-logout-text");

  if (currentUser) {
    if (nameEl) nameEl.textContent = currentUser.name || "মাহন বিশ্বাস";
    const initial = (currentUser.name && currentUser.name.trim().length > 0) 
      ? currentUser.name.trim()[0] 
      : "👤";
    if (avatarEl) avatarEl.textContent = initial;
    if (navAvatarEl) navAvatarEl.textContent = initial;
    if (logoutText) logoutText.textContent = isBn ? "লগ-আউট" : "Logout";
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        closeProfileDropdown();
        if (typeof AuthManager !== "undefined" && typeof AuthManager.logout === "function") {
          AuthManager.logout();
        }
      };
    }
  } else {
    if (nameEl) nameEl.textContent = isBn ? "অতিথি শিক্ষার্থী" : "Guest Learner";
    if (avatarEl) avatarEl.textContent = "👤";
    if (navAvatarEl) navAvatarEl.textContent = "👤";
    if (logoutText) logoutText.textContent = isBn ? "লগইন / একাউন্ট" : "Login / Account";
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        closeProfileDropdown();
        if (typeof AuthManager !== "undefined" && typeof AuthManager.showAuthModal === "function") {
          AuthManager.showAuthModal("login");
        }
      };
    }
  }
}
window.updateProfileDropdownUser = updateProfileDropdownUser;



// UI Translations Dictionary
const TRANSLATIONS = {
  bn: {
    siteTitle: "NIHONGO ACADEMY",
    subtitle: "এসো সহজে জাপানি ভাষা শিখি, কানজি মাষ্টার",
    tabLearn: "পড়া ও প্র্যাকটিস",
    tabVocab: "শব্দভাণ্ডার",
    tabQuiz: "কুইজ পরীক্ষা",
    tabMock: "JLPT & JFT-A2 MOCK TEST",
    tabLeaderboard: "লিডারবোর্ড",
    levelLabel: "কানজি লেভেল:",
    kanjiListLabel: "কানজি তালিকা:",
    searchPlaceholder: "কানজি, অর্থ বা উচ্চারণ খুঁজুন...",
    globalSearchPlaceholder: "কানজি বা ভোকাবুলারি সার্চ করুন (যেমন: わたし, 日, 私, বই, book...)",
    vocabSearchPlaceholder: "শব্দ, কানজি, অর্থ বা রোমাজি দিয়ে খুঁজুন...",
    searchBtn: "খুঁজুন",
    playAnimBtn: "অ্যানিমেশন চালান",
    pauseAnimBtn: "থামুন",
    replayAnimBtn: "পুনরায় চালান",
    resetAnimBtn: "রিসেট",
    prevKanji: "⬅ আগের কানজি",
    nextKanji: "পরের কানজি ➡",
    part1Title: "১. কানজির বিবরণ ও চিত্ররূপ",
    part2Title: "২. স্ট্রোক অর্ডার অ্যানিমেশন",
    part3Title: "৩. প্র্যাকটিস বোর্ড (অনুশীলন ঘর)",
    part4Title: "৪. মূল তথ্য ও বুশু (Radical)",
    onyomi: "音読み (ওনিয়োমি):",
    kunyomi: "訓読み (কুনিয়োমি):",
    meaning: "বাংলা অর্থ:",
    mnemonic: "💡 মনে রাখার সহজ কৌশল:",
    strokeNumbers: "স্ট্রোক নম্বর:",
    toggleNumbers: "নম্বর লুকান/দেখান",
    watermarkToggle: "জলছাপ অন/অফ",
    clearCanvas: "পরিষ্কার করুন",
    undoCanvas: "আগের ধাপ",
    verifyCanvas: "আঁকা সম্পন্ন (XP নিন)",
    totalStrokes: "মোট স্ট্রোক:",
    radicalTitle: "মূল বুশু (Radical):",
    section2Title: "৫টি গুরুত্বপূর্ণ শব্দ ও বাক্য উদাহরণ",
    section3Title: "ধাপে ধাপে স্ট্রোক ক্রম (Step-by-Step)",
    footerGreeting: "জাপানি ভাষা ও সংস্কৃতি জয়ের পথে আপনার যাত্রা সুন্দর ও সফল হোক! প্রতিদিনের অনুশীলন আপনাকে করবে আত্মবিশ্বাসী কানজি মাষ্টার।",
    footerHotlineLabel: "২৪ ঘণ্টা হটলাইন (WhatsApp):",
    footerHotlineStatus: "২৪ ঘণ্টা খোলা • মেসেজ করুন ➔",
    footerDev: "Developed & Designed By NIHONGO ACADEMY",
    allLevels: "সকল লেভেল",
    xpText: "XP পয়েন্ট",
    streakText: "দিনের স্ট্রিক",
    listenAudio: "উচ্চারণ শুনুন",
    tabFeedback: "মতামত ও রিভিউ",
    tabAnalytics: "ট্রাফিক",
    tabHome: "হোম ড্যাশবোর্ড",
    onlineText: "অনলাইন",
    themeTitle: "পছন্দের থিম নির্বাচন করুন",
    themeBtn: "থিম",
    btnBack: "পেছনে",
    btnHome: "হোম পেজ",
    kanjiPracticeBadge: "কানজি প্র্যাকটিস বোর্ড",
    vocabBadge: "শব্দভাণ্ডার স্টাডি হাব",
    quizBadge: "কুইজ পরীক্ষা",
    mockBadge: "JLPT & JFT-A2 MOCK TEST",
    leaderboardBadge: "র‍্যাঙ্কিং ও লিডারবোর্ড",
    feedbackBadge: "মতামত ও রিভিউ",
        analyticsBadge: "ট্রাফিক",
    cellSerial: "সিরিয়াল",
    cellMeaning: "অর্থ",
    cellStrokes: "স্ট্রোক",
    animHeader: "অ্যানিমেশন ভিউ",
    practiceHeader: "প্র্যাকটিস বক্স (হাত দিয়ে লিখুন)",
    watermarkOn: "ছায়া কাঞ্জি: অন",
    watermarkOff: "ছায়া কাঞ্জি: অফ",
    statSerialTitle: "সিরিয়াল নম্বর",
    statStrokesTitle: "স্ট্রোক সংখ্যা",
    statReadingsTitle: "উচ্চারণ",
    statRadicalTitle: "মূল বুশু (Radical)",
    homeHubBadge: "⛩️ NIHONGO ACADEMY • ড্যাশবোর্ড",
    homeHubTitle: "জাপানি ভাষা ও পরীক্ষার প্রস্তুতি হাব",
    kanjiDetailsHeader: "漢字 বিবরণ",
    userRankDefault: "শিক্ষানবিস (Novice)",
    npdDays: "দিন",
    npdStreakLabel: "দিনের স্ট্রিক",
    langSwitchTitle: "ভাষা পরিবর্তন (Language)"
  },
  en: {
    siteTitle: "NIHONGO ACADEMY",
    subtitle: "Learn Japanese Easily, Master Kanji",
    tabLearn: "Learn & Practice",
    tabVocab: "Vocabulary",
    tabQuiz: "Quiz Exam",
    tabMock: "JLPT & JFT-A2 MOCK TEST",
    tabLeaderboard: "Leaderboard",
    tabFeedback: "Feedback & Reviews",
    tabAnalytics: "Traffic & Insights",
    tabHome: "Home Dashboard",
    onlineText: "Online",
    themeTitle: "Select Preferred Theme",
    themeBtn: "Theme",
    btnBack: "Back",
    btnHome: "Home Page",
    kanjiPracticeBadge: "Kanji Practice Board",
    vocabBadge: "Vocabulary Study Hub",
    quizBadge: "Quiz Exam",
    mockBadge: "JLPT & JFT-A2 MOCK TEST",
    leaderboardBadge: "Ranking & Leaderboard",
    feedbackBadge: "Feedback & Reviews",
        analyticsBadge: "Traffic",
    cellSerial: "Serial",
    cellMeaning: "Meaning",
    cellStrokes: "Strokes",
    animHeader: "Animation View",
    practiceHeader: "Practice Canvas (Handwriting)",
    watermarkOn: "Ghost Kanji: ON",
    watermarkOff: "Ghost Kanji: OFF",
    statSerialTitle: "Serial Number",
    statStrokesTitle: "Stroke Count",
    statReadingsTitle: "Readings",
    statRadicalTitle: "Radical (部首)" ,
    levelLabel: "Kanji Level:",
    kanjiListLabel: "Kanji List:",
    searchPlaceholder: "Search Kanji, meaning or reading...",
    globalSearchPlaceholder: "Search Kanji or Vocabulary (e.g. わたし, 日, 私, book, water...)",
    vocabSearchPlaceholder: "Search word, kanji, meaning or romaji...",
    searchBtn: "Search",
    playAnimBtn: "Play Animation",
    pauseAnimBtn: "Pause",
    replayAnimBtn: "Replay",
    resetAnimBtn: "Reset",
    prevKanji: "⬅ Previous Kanji",
    nextKanji: "Next Kanji ➡",
    part1Title: "1. Kanji Overview & Mnemonic",
    part2Title: "2. Stroke Order Animation",
    part3Title: "3. Practice Board (Drawing Area)",
    part4Title: "4. Key Info & Radical (Bushu)",
    onyomi: "音読み (Onyomi):",
    kunyomi: "訓読み (Kunyomi):",
    meaning: "English Meaning:",
    mnemonic: "💡 Memory Mnemonic:",
    strokeNumbers: "Stroke Numbers:",
    toggleNumbers: "Toggle Numbers",
    watermarkToggle: "Watermark ON/OFF",
    clearCanvas: "Clear Canvas",
    undoCanvas: "Undo",
    verifyCanvas: "Complete (Earn XP)",
    totalStrokes: "Total Strokes:",
    radicalTitle: "Main Radical (Bushu):",
    section2Title: "5 Essential Vocabulary & Sample Sentences",
    section3Title: "Step-by-Step Stroke Breakdown",
    footerGreeting: "May Your Journey In Conquering The Japanese Language Be Successful And Joyful! Consistent Daily Practice Creates True Kanji Masters.",
    footerHotlineLabel: "24/7 Hotline (WhatsApp):",
    footerHotlineStatus: "Open 24 Hours • Message Us ➔",
    footerDev: "Developed & Designed By NIHONGO ACADEMY",
    allLevels: "All Levels",
    xpText: "XP Points",
    streakText: "Day Streak",
    listenAudio: "Listen Audio",
    homeHubBadge: "⛩️ NIHONGO ACADEMY • Dashboard",
    homeHubTitle: "Japanese Language & Exam Preparation Hub",
    kanjiDetailsHeader: "漢字 Details",
    userRankDefault: "Novice Learner",
    npdDays: "Days",
    npdStreakLabel: "Day Streak",
    langSwitchTitle: "Change Language"
  }
};

// Canvas drawing history for undo
let practiceHistory = [];
let isDrawing = false;
let canvas, ctx;

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  initDOMElements();
  initCanvas();
  populateLevelDropdown();
  updateFilteredList();
  renderCurrentKanji();
  updateGamificationUI();
  setupEventListeners();
  applyLanguage(AppState.currentLang);
  applyFuriganaState();
  initProfileDropdown();
  applyViewMode(AppState.viewMode);

  // Initialize Authentication & Home Hub View
  if (typeof AuthManager !== "undefined" && typeof AuthManager.init === "function") {
    AuthManager.init();
  }
  if (typeof HomeHub !== "undefined" && typeof HomeHub.renderHomeHub === "function") {
    HomeHub.renderHomeHub();
  }

  // Ensure EXCLUSIVE single-page display on startup:
  // ONLY section-home-hub is displayed, all other 8 sections are strictly hidden!
  if (typeof window.showExclusiveSection === "function") {
    window.showExclusiveSection("section-home-hub");
  }

  // Ensure main taskbar is hidden on initial Home Hub view
  const mainTaskbar = document.getElementById("main-taskbar") || document.querySelector(".main-taskbar");
  if (mainTaskbar) {
    mainTaskbar.style.display = "none";
  }
}

function initDOMElements() {
  // Elements referenced globally
}

function populateLevelDropdown() {
  const levelSelect = document.getElementById("level-select");
  if (!levelSelect) return;
  levelSelect.innerHTML = "";

  const levels = (typeof KANJI_LEVELS !== "undefined" && Array.isArray(KANJI_LEVELS)) ? KANJI_LEVELS : [
    { id: "JFT-A2", label: "JFT-A2" },
    { id: "JLPT N5", label: "JLPT N5" },
    { id: "JLPT N4", label: "JLPT N4" },
    { id: "JLPT N3", label: "JLPT N3" },
    { id: "JLPT N2", label: "JLPT N2" },
    { id: "JLPT N1", label: "JLPT N1" }
  ];

  const isBn = AppState.currentLang === "bn";
  levels.forEach(lvl => {
    const opt = document.createElement("option");
    opt.value = lvl.id;
    const count = (typeof KANJI_DATA !== "undefined") ? KANJI_DATA.filter(k => k.level === lvl.id).length : 0;
    opt.textContent = count > 0 ? `${lvl.label} (${count} ${isBn ? "টি কানজি" : "Kanji"})` : lvl.label;
    if (lvl.id === AppState.currentLevel) opt.selected = true;
    levelSelect.appendChild(opt);
  });
}

function updateFilteredList(keepSelection = false) {
  const prevId = (keepSelection && AppState.currentKanji) ? AppState.currentKanji.id : null;
  AppState.filteredKanjiList = KANJI_DATA.filter(k => k.level === AppState.currentLevel);

  const kanjiSelect = document.getElementById("kanji-select");
  if (!kanjiSelect) return;
  kanjiSelect.innerHTML = "";

  if (AppState.filteredKanjiList.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = AppState.currentLang === "bn" ? "(এই লেভেলে কোনো কানজি এখনও যুক্ত করা হয়নি)" : "(No Kanji in this level yet)";
    kanjiSelect.appendChild(opt);
    AppState.currentIndex = -1;
    AppState.currentKanji = null;
    return;
  }

  const total = AppState.filteredKanjiList.length;
  AppState.filteredKanjiList.forEach((k, idx) => {
    const opt = document.createElement("option");
    opt.value = k.id;
    const meaning = AppState.currentLang === "bn" ? k.meaningBn : (k.meaningEn || k.meaningBn);
    const lessonStr = k.lesson ? ` (${k.lesson})` : "";
    opt.textContent = `[#${idx + 1}/${total}] ${k.kanji} — ${meaning}${lessonStr}`;
    kanjiSelect.appendChild(opt);
  });

  if (prevId) {
    const matchIdx = AppState.filteredKanjiList.findIndex(k => k.id === prevId);
    if (matchIdx !== -1) {
      AppState.currentIndex = matchIdx;
      AppState.currentKanji = AppState.filteredKanjiList[matchIdx];
      kanjiSelect.value = prevId;
      return;
    }
  }

  AppState.currentIndex = 0;
  AppState.currentKanji = AppState.filteredKanjiList[0];
  if (AppState.currentKanji) {
    kanjiSelect.value = AppState.currentKanji.id;
  }
}

function renderCurrentKanji() {
  const k = AppState.currentKanji;
  if (!k) {
    const kanjiSelect = document.getElementById("kanji-select");
    if (kanjiSelect && kanjiSelect.value !== "") kanjiSelect.value = "";

    const levelBadge = document.getElementById("level-badge-text");
    if (levelBadge) {
      const formattedLvl = AppState.currentLevel.replace(/[\s-]/g, '_');
      levelBadge.textContent = `Level: ${formattedLvl}`;
    }

    const charDisplay = document.getElementById("kanji-large-char");
    if (charDisplay) charDisplay.textContent = "—";

    const visualBox = document.getElementById("mnemonic-visual-box");
    if (visualBox) {
      visualBox.innerHTML = `<div style="padding: 40px 15px; text-align: center; color: var(--text-muted); font-size: 0.95rem;">
        <i class="fa-solid fa-folder-open" style="font-size: 2.2rem; margin-bottom: 12px; color: var(--border-color); display: block;"></i>
        ${AppState.currentLang === "bn" ? "এই লেভেলে এখনও কোনো কানজি যুক্ত করা হয়নি। খুব শীঘ্রই কানজি যোগ করা হবে।" : "No Kanji in this level yet. Kanji will be added soon."}
      </div>`;
    }

    const headlineReading = document.getElementById("headline-reading");
    if (headlineReading) headlineReading.textContent = "—";

    const headlineMeaning = document.getElementById("headline-meaning");
    if (headlineMeaning) headlineMeaning.textContent = AppState.currentLang === "bn" ? "তথ্য উপলব্ধ নয়" : "No data available";

    const onyomiEl = document.getElementById("onyomi-display");
    if (onyomiEl) onyomiEl.textContent = "-";

    const kunyomiEl = document.getElementById("kunyomi-display");
    if (kunyomiEl) kunyomiEl.textContent = "-";

    const meaningEl = document.getElementById("meaning-display");
    if (meaningEl) meaningEl.textContent = "-";

    const radicalTableEl = document.getElementById("radical-table-display");
    if (radicalTableEl) radicalTableEl.textContent = "-";

    const strokeTableEl = document.getElementById("stroke-table-display");
    if (strokeTableEl) strokeTableEl.textContent = "-";

    const strokeContainer = document.getElementById("stroke-order-container");
    if (strokeContainer) {
      strokeContainer.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 30px;">${AppState.currentLang === "bn" ? "কোনো স্ট্রোক ডেটা নেই" : "No stroke data"}</div>`;
    }

    const statStrokesCount = document.getElementById("stat-strokes-count");
    if (statStrokesCount) statStrokesCount.textContent = "-";

    const statReadingsText = document.getElementById("stat-readings-text");
    if (statReadingsText) statReadingsText.textContent = "-";

    const statMeaningText = document.getElementById("stat-meaning-text");
    if (statMeaningText) statMeaningText.textContent = "-";

    const statRadicalSymbol = document.getElementById("stat-radical-symbol");
    if (statRadicalSymbol) statRadicalSymbol.textContent = "-";

    const statRadicalName = document.getElementById("stat-radical-name");
    if (statRadicalName) statRadicalName.textContent = "";

    const vocabList = document.getElementById("vocabulary-list");
    if (vocabList) vocabList.innerHTML = `<div style="text-align:center; padding: 20px; color: var(--text-muted); font-size: 0.9rem;">${AppState.currentLang === "bn" ? "কোনো শব্দভাণ্ডার ডেটা নেই" : "No vocabulary data"}</div>`;

    const breakdownContainer = document.getElementById("step-by-step-container");
    if (breakdownContainer) breakdownContainer.innerHTML = "";

    clearPracticeCanvas();
    return;
  }

  // Update Kanji dropdown selection
  const kanjiSelect = document.getElementById("kanji-select");
  if (kanjiSelect && kanjiSelect.value !== k.id) {
    kanjiSelect.value = k.id;
  }

  // Always keep Level Dropdown in sync with the current Kanji!
  const levelSelect = document.getElementById("level-select");
  if (levelSelect && levelSelect.value !== k.level) {
    levelSelect.value = k.level;
  }

  const total = AppState.filteredKanjiList.length;
  const serial = AppState.currentIndex + 1;
  const isBn = AppState.currentLang === "bn";

  // Level Badge (shows level, serial number and total count)
  const levelBadge = document.getElementById("level-badge-text");
  if (levelBadge) {
    levelBadge.innerHTML = `<span>${k.level}</span> • <span class="serial-pill-badge" style="background: rgba(239, 68, 68, 0.15); color: var(--primary, #DC2626); padding: 3px 10px; border-radius: 999px; font-weight: 800;">${isBn ? `কানজি #${serial} / ${total}` : `Kanji #${serial} of ${total}`}</span>`;
  }

  // Right Sidebar Stat: Serial Number
  const statSerial = document.getElementById("stat-serial-count");
  if (statSerial) {
    statSerial.textContent = `#${serial} / ${total}`;
  }



  // Column 1: Kanji Character & Direct Pronunciation Binding
  const charDisplay = document.getElementById("kanji-large-char");
  if (charDisplay) charDisplay.textContent = k.kanji;

  const speakKanjiBtn = document.getElementById("speak-kanji-btn");
  if (speakKanjiBtn) {
    const primaryReading = (window.sound && typeof window.sound.getKanjiPrimaryText === "function")
      ? window.sound.getKanjiPrimaryText(k)
      : ((k.primaryReading && k.primaryReading.kana) || k.kanji);
    speakKanjiBtn.setAttribute("onclick", `sound.speakJapanese(decodeURIComponent('${encodeURIComponent(primaryReading)}'));`);
  }

  // Column 1: Visual Box (Direct Google Drive CDN + Instant Preloading)
  const visualBox = document.getElementById("mnemonic-visual-box");
  if (visualBox) {
    const drivePrimary = getKanjiDriveImageUrl(k, 800);
    const driveThumb = getKanjiDriveThumbUrl(k, 1000);
    const localAsset = k.imageAsset
      ? (k.imageAsset.startsWith("http") ? k.imageAsset : `${encodeURI(k.imageAsset)}?v=5.0.0`)
      : "";
    const primarySrc = drivePrimary || localAsset;

    if (primarySrc) {
      const modalSrc = getKanjiDriveImageUrl(k, 1200) || primarySrc;
      const escKanji = String(k.kanji || "").replace(/'/g, "\\'");
      visualBox.innerHTML = `<img src="${primarySrc}" data-thumb="${driveThumb}" data-modal-src="${modalSrc}" alt="${k.kanji}" class="k-asset-img" loading="eager" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" title="ক্লিক করে বড় করে দেখুন" onclick="showImageModal(this.dataset.modalSrc || this.src, '${escKanji}')" onerror="handleKanjiImageError(this)" />`;
      visualBox._fallbackSvg = k.svgVisual || "";
      preloadAdjacentKanjiImages();
    } else {
      visualBox.innerHTML = k.svgVisual || "";
    }
  }

  // Column 1: Headline Bar (Uses conventional primaryReading when set)
  const headlineReading = document.getElementById("headline-reading");
  if (headlineReading) {
    let leadKana = "";
    let leadRomaji = "";
    if (k.primaryReading && k.primaryReading.kana && k.primaryReading.kana !== "-") {
      leadKana = k.primaryReading.kana;
      leadRomaji = k.primaryReading.romaji || "";
    } else if (k.kunyomi) {
      if (typeof k.kunyomi === "object" && !Array.isArray(k.kunyomi)) {
        leadKana = k.kunyomi.kana || "";
        leadRomaji = k.kunyomi.romaji || "";
      } else if (Array.isArray(k.kunyomi)) {
        leadKana = k.kunyomi.join(", ");
      } else if (typeof k.kunyomi === "string") {
        leadKana = k.kunyomi;
      }
    }
    if ((!leadKana || leadKana === "-") && k.onyomi) {
      if (typeof k.onyomi === "object" && !Array.isArray(k.onyomi)) {
        leadKana = k.onyomi.kana || "";
        leadRomaji = k.onyomi.romaji || "";
      } else if (Array.isArray(k.onyomi)) {
        leadKana = k.onyomi.join(", ");
      } else if (typeof k.onyomi === "string") {
        leadKana = k.onyomi;
      }
    }
    const romajiStr = (leadRomaji && leadRomaji !== "-") ? ` <span class="romaji-text notranslate" translate="no">(${leadRomaji})</span>` : "";
    headlineReading.innerHTML = `${(leadKana && leadKana !== "-") ? leadKana : k.kanji}${romajiStr}`;
  }
  const headlineMeaning = document.getElementById("headline-meaning");
  if (headlineMeaning) {
    headlineMeaning.textContent = AppState.currentLang === "bn" ? k.meaningBn : k.meaningEn;
  }

  // Column 1: Table Details
  const onyomiEl = document.getElementById("onyomi-display");
  if (onyomiEl) {
    let onDisplay = "-";
    if (k.onyomi) {
      if (typeof k.onyomi === "object" && !Array.isArray(k.onyomi)) {
        onDisplay = k.onyomi.kana || "-";
      } else if (Array.isArray(k.onyomi)) {
        onDisplay = k.onyomi.join(", ");
      } else if (typeof k.onyomi === "string") {
        onDisplay = k.onyomi;
      }
    }
    onyomiEl.textContent = onDisplay;
    if (onyomiEl.parentElement) {
      onyomiEl.parentElement.style.cursor = onDisplay !== "-" ? "pointer" : "default";
      onyomiEl.parentElement.onclick = () => {
        if (onDisplay !== "-" && window.sound) window.sound.speakJapanese(onDisplay.split(/[,、]/)[0].trim());
      };
      onyomiEl.parentElement.title = onDisplay !== "-" ? "অন'য়োমি উচ্চারণ শুনুন" : "";
    }
  }

  const kunyomiEl = document.getElementById("kunyomi-display");
  if (kunyomiEl) {
    let kunDisplay = "-";
    if (k.kunyomi) {
      if (typeof k.kunyomi === "object" && !Array.isArray(k.kunyomi)) {
        kunDisplay = k.kunyomi.kana || "-";
      } else if (Array.isArray(k.kunyomi)) {
        kunDisplay = k.kunyomi.join(", ");
      } else if (typeof k.kunyomi === "string") {
        kunDisplay = k.kunyomi;
      }
    }
    kunyomiEl.textContent = kunDisplay;
    if (kunyomiEl.parentElement) {
      kunyomiEl.parentElement.style.cursor = kunDisplay !== "-" ? "pointer" : "default";
      kunyomiEl.parentElement.onclick = () => {
        if (kunDisplay !== "-" && window.sound) window.sound.speakJapanese(kunDisplay.split(/[,、]/)[0].trim());
      };
      kunyomiEl.parentElement.title = kunDisplay !== "-" ? "কুন'য়োমি উচ্চারণ শুনুন" : "";
    }
  }

  const meaningEl = document.getElementById("meaning-display");
  if (meaningEl) {
    meaningEl.textContent = AppState.currentLang === "bn" ? k.meaningBn : k.meaningEn;
  }

  const radicalTableEl = document.getElementById("radical-table-display");
  if (radicalTableEl) {
    const rMeaning = (k.radical && k.radical.meaningBn) ? ` (${k.radical.meaningBn.split(' ')[0].replace(/[\(\)]/g, '')})` : "";
    radicalTableEl.textContent = `${(k.radical && k.radical.symbol) || k.kanji}${rMeaning}`;
  }

  const strokeTableEl = document.getElementById("stroke-table-display");
  if (strokeTableEl) {
    strokeTableEl.textContent = `${k.strokeCount} 画 (টি)`;
  }

  // Column 2: Stroke Animation Canvas/SVG
  renderStrokeOrderDisplay(k);

  // Column 3: Practice Board Watermark & Clear Canvas for fresh practice
  renderPracticeWatermark(k);
  setTimeout(() => {
    if (typeof setupCanvasDimensions === "function") setupCanvasDimensions();
    clearPracticeCanvas();
  }, 40);

  // Column 4: Right Sidebar Stats
  const statStrokesCount = document.getElementById("stat-strokes-count");
  if (statStrokesCount) {
    statStrokesCount.textContent = `${k.strokeCount} 画`;
  }

  const statReadingsText = document.getElementById("stat-readings-text");
  if (statReadingsText) {
    let kunKana = "";
    let kunRomaji = "";
    if (k.kunyomi) {
      if (typeof k.kunyomi === "object" && !Array.isArray(k.kunyomi)) {
        kunKana = k.kunyomi.kana || "";
        kunRomaji = k.kunyomi.romaji || "";
      } else if (Array.isArray(k.kunyomi)) {
        kunKana = k.kunyomi.join(", ");
      } else if (typeof k.kunyomi === "string") {
        kunKana = k.kunyomi;
      }
    }

    let onKana = "";
    let onRomaji = "";
    if (k.onyomi) {
      if (typeof k.onyomi === "object" && !Array.isArray(k.onyomi)) {
        onKana = k.onyomi.kana || "";
        onRomaji = k.onyomi.romaji || "";
      } else if (Array.isArray(k.onyomi)) {
        onKana = k.onyomi.join(", ");
      } else if (typeof k.onyomi === "string") {
        onKana = k.onyomi;
      }
    }

    const hasKun = kunKana && kunKana !== "-";
    const hasOn = onKana && onKana !== "-";
    const kunStr = hasKun ? `${kunKana}${(kunRomaji && kunRomaji !== "-") ? ` <span class="romaji-text notranslate" translate="no">(${kunRomaji})</span>` : ""}` : "";
    const onStr = hasOn ? `${onKana}${(onRomaji && onRomaji !== "-") ? ` <span class="romaji-text notranslate" translate="no">(${onRomaji.toLowerCase()})</span>` : ""}` : "";
    if (kunStr && onStr) {
      statReadingsText.innerHTML = `${kunStr} / ${onStr}`;
    } else {
      statReadingsText.innerHTML = kunStr || onStr || "-";
    }
  }

  const statMeaningText = document.getElementById("stat-meaning-text");
  if (statMeaningText) {
    statMeaningText.textContent = `— ${AppState.currentLang === "bn" ? k.meaningBn : k.meaningEn}`;
  }

  const statRadicalSymbol = document.getElementById("stat-radical-symbol");
  if (statRadicalSymbol) {
    statRadicalSymbol.textContent = (k.radical && k.radical.symbol) || k.kanji;
  }

  const statRadicalName = document.getElementById("stat-radical-name");
  if (statRadicalName) {
    const rMeaning = (k.radical && k.radical.meaningBn) ? `(${k.radical.meaningBn.split(' ')[0].replace(/[\(\)]/g, '')})` : "";
    statRadicalName.textContent = rMeaning;
  }

  // Section 2: 5 Important Vocabulary & Sentences
  renderVocabularySection(k);

  // Section 3: Step-by-Step Breakdown
  renderStepByStepSection(k);

  // Mark as viewed / progress
  if (window.progress) {
    window.progress.markKanjiLearned(k.id);
    updateGamificationUI();
  }

  // Analytics tracking
  if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
    window.Analytics.trackFeature("kanji_study", k.kanji);
  }
}

// -------------------------------------------------------------
// Stroke Order Animation Engine (Matching Demo Video Flow)
// -------------------------------------------------------------
let animationTimer = null;
let currentStrokeIndex = 0;

const STROKE_COLORS = [
  "#E53E3E", // 1: Red
  "#2563EB", // 2: Blue
  "#D97706", // 3: Orange / Ochre
  "#16A34A", // 4: Green
  "#7C3AED", // 5: Purple
  "#EA580C", // 6: Amber / Orange
  "#334155", // 7: Dark Slate / Navy
  "#0D9488", // 8: Teal
  "#DB2777", // 9: Pink
  "#78350F", // 10: Brown
  "#0284C7", // 11: Sky Blue
  "#9333EA"  // 12: Violet
];

function renderStrokeOrderDisplay(k) {
  const container = document.getElementById("stroke-anim-container");
  if (!container) return;

  stopStrokeAnimation();

  let ghostHtml = "";
  let strokesHtml = "";
  let numbersHtml = "";

  if (k && k.strokes && k.strokes.length > 0) {
    k.strokes.forEach((path, i) => {
      // 1. Uniform Light Gray Ghost Kanji (visible in background during animation)
      ghostHtml += `<path class="ghost-anim-path" d="${path}" fill="none" stroke="#CBD5E1" stroke-width="4.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.65" />`;

      // 2. Active Animated Strokes (each in its distinct color)
      const color = STROKE_COLORS[i % STROKE_COLORS.length];
      strokesHtml += `<path id="anim-stroke-${i}" class="stroke-path" d="${path}" style="stroke: ${color}; stroke-width: 4.0px; fill: none; stroke-linecap: round; stroke-linejoin: round;" />`;
    });

    if (k.strokeCoords) {
      k.strokeCoords.forEach(c => {
        const color = STROKE_COLORS[(c.num - 1) % STROKE_COLORS.length];
        numbersHtml += `<text id="stroke-num-${c.num - 1}" class="stroke-number" x="${c.x}" y="${c.y}" fill="${color}" font-weight="900" font-size="8.5">${c.num}</text>`;
      });
    }
  } else if (k) {
    strokesHtml = `<text x="54.5" y="75" font-size="70" text-anchor="middle" font-family="'Noto Serif JP', serif" fill="#1E293B">${k.kanji}</text>`;
  }

  container.innerHTML = `
    <svg id="stroke-svg" viewBox="0 0 109 109" class="stroke-svg japanese-pink-grid-svg">
      <!-- Authentic Japanese 8-Section Pink Dashed Guideline Grid -->
      <g class="pink-guidelines" stroke="#F472B6" stroke-width="0.75" stroke-dasharray="2.5,2.5">
        <line x1="54.5" y1="0" x2="54.5" y2="109" />
        <line x1="0" y1="54.5" x2="109" y2="54.5" />
        <line x1="0" y1="0" x2="109" y2="109" stroke="#FDA4AF" />
        <line x1="109" y1="0" x2="0" y2="109" stroke="#FDA4AF" />
        <line x1="0" y1="27.25" x2="109" y2="27.25" stroke="#FCE7F3" opacity="0.6" />
        <line x1="0" y1="81.75" x2="109" y2="81.75" stroke="#FCE7F3" opacity="0.6" />
        <line x1="27.25" y1="0" x2="27.25" y2="109" stroke="#FCE7F3" opacity="0.6" />
        <line x1="81.75" y1="0" x2="81.75" y2="109" stroke="#FCE7F3" opacity="0.6" />
      </g>
      <!-- Ghost Background Kanji Template -->
      <g class="ghost-strokes">
        ${ghostHtml}
      </g>
      <!-- Active Drawn Strokes -->
      <g id="animated-strokes-group">
        ${strokesHtml}
      </g>
      <!-- Stroke Numbers -->
      <g id="stroke-numbers-group" class="stroke-numbers-layer">
        ${numbersHtml}
      </g>
    </svg>
  `;

  resetStrokesToStatic();
}

function updateAllPlayAnimButtons(htmlContent) {
  const buttons = document.querySelectorAll(".play-anim-trigger, #play-anim-btn, #play-anim-btn-top, #play-anim-btn-demo");
  buttons.forEach(btn => {
    btn.innerHTML = htmlContent;
  });
}

function resetStrokesToStatic() {
  const k = AppState.currentKanji;
  if (!k || !k.strokes) return;

  if (animationTimer) {
    clearTimeout(animationTimer);
    animationTimer = null;
  }
  AppState.isAnimating = false;

  k.strokes.forEach((_, i) => {
    const path = document.getElementById(`anim-stroke-${i}`);
    if (path) {
      path.style.transition = "none";
      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";
      path.style.opacity = "1";
      path.style.stroke = STROKE_COLORS[i % STROKE_COLORS.length];
    }
    const num = document.getElementById(`stroke-num-${i}`);
    if (num) {
      num.style.opacity = "1";
    }
  });

  updateAllPlayAnimButtons(`<span class="icon">▶</span> ${TRANSLATIONS[AppState.currentLang].playAnimBtn}`);
}

function resetStrokeAnimation() {
  stopStrokeAnimation();
  resetStrokesToStatic();
  if (window.sound && typeof window.sound.playClick === "function") {
    window.sound.playClick();
  }
}

function playStrokeAnimation() {
  const k = AppState.currentKanji;
  if (!k || !k.strokes || k.strokes.length === 0) return;

  if (AppState.isAnimating) {
    stopStrokeAnimation();
    return;
  }

  if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
    window.Analytics.trackFeature("stroke_animation");
  }

  if (animationTimer) {
    clearTimeout(animationTimer);
    animationTimer = null;
  }

  AppState.isAnimating = true;
  updateAllPlayAnimButtons(`<span class="icon">⏸</span> ${TRANSLATIONS[AppState.currentLang].pauseAnimBtn}`);

  // Instant reset of all stroke paths without animation glitch
  k.strokes.forEach((_, i) => {
    const path = document.getElementById(`anim-stroke-${i}`);
    if (path) {
      path.style.transition = "none";
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = length;
      path.style.stroke = STROKE_COLORS[i % STROKE_COLORS.length];
      path.style.opacity = "1";
      path.getBoundingClientRect(); // Force browser layout reflow
    }
    const num = document.getElementById(`stroke-num-${i}`);
    if (num) num.style.opacity = "0";
  });

  currentStrokeIndex = 0;

  // Begin drawing from stroke 0 cleanly
  animationTimer = setTimeout(() => {
    if (AppState.isAnimating) {
      animateNextStroke();
    }
  }, 60);
}

function animateNextStroke() {
  const k = AppState.currentKanji;
  if (!AppState.isAnimating || !k || !k.strokes) return;

  if (currentStrokeIndex >= k.strokes.length) {
    AppState.isAnimating = false;
    updateAllPlayAnimButtons(`<span class="icon">🔄</span> ${TRANSLATIONS[AppState.currentLang].replayAnimBtn}`);
    if (window.sound) window.sound.playCorrect();
    return;
  }

  const path = document.getElementById(`anim-stroke-${currentStrokeIndex}`);
  const num = document.getElementById(`stroke-num-${currentStrokeIndex}`);
  if (!path) return;

  // Reveal current stroke's number immediately (matching the video)
  if (num) {
    num.style.opacity = "1";
    num.style.fontWeight = "900";
  }

  if (window.sound) window.sound.playStroke();

  const length = path.getTotalLength();
  const duration = (750 / AppState.animationSpeed);

  path.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
  path.style.strokeDashoffset = "0";

  animationTimer = setTimeout(() => {
    currentStrokeIndex++;
    animateNextStroke();
  }, duration + 100);
}

function stopStrokeAnimation() {
  AppState.isAnimating = false;
  if (animationTimer) clearTimeout(animationTimer);
  updateAllPlayAnimButtons(`<span class="icon">▶</span> ${TRANSLATIONS[AppState.currentLang].playAnimBtn}`);
}

// -------------------------------------------------------------
// Interactive Practice Board (Watermark SVG & HTML5 Canvas Drawing)
// -------------------------------------------------------------
function renderPracticeWatermark(k) {
  const ghostGroup = document.getElementById("practice-ghost-strokes");
  if (!ghostGroup) return;
  ghostGroup.innerHTML = "";

  if (k && k.strokes && k.strokes.length > 0) {
    let ghostHtml = "";
    k.strokes.forEach((path) => {
      ghostHtml += `<path class="ghost-stroke-path" d="${path}" fill="none" stroke="#FDA4AF" stroke-width="4.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.38" />`;
    });

    if (k.strokeCoords) {
      k.strokeCoords.forEach((c) => {
        ghostHtml += `<text class="ghost-stroke-num" x="${c.x}" y="${c.y}" fill="#F472B6" font-family="'Zen Maru Gothic', sans-serif" font-size="8" font-weight="900" opacity="0.75">${c.num}</text>`;
      });
    }
    ghostGroup.innerHTML = ghostHtml;
  } else if (k) {
    ghostGroup.innerHTML = `<text x="54.5" y="75" font-size="70" text-anchor="middle" font-family="'Noto Serif JP', serif" fill="#FDA4AF" opacity="0.3">${k.kanji}</text>`;
  }

  ghostGroup.style.display = AppState.watermarkVisible ? "inline" : "none";
}

function toggleWatermark() {
  AppState.watermarkVisible = !AppState.watermarkVisible;
  const ghostGroup = document.getElementById("practice-ghost-strokes");
  if (ghostGroup) {
    ghostGroup.style.display = AppState.watermarkVisible ? "inline" : "none";
  }
  const btn = document.getElementById("toggle-watermark-btn");
  if (btn) {
    btn.classList.toggle("active", AppState.watermarkVisible);
    btn.innerHTML = AppState.watermarkVisible ? "👁️ ছায়া কাঞ্জি: অন" : "👁️ ছায়া কাঞ্জি: অফ";
  }
  if (window.sound) window.sound.playClick();
}

let lastDrawPos = null;

function ensureCanvasDimensions() {
  if (!canvas) canvas = document.getElementById("practice-canvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const dpr = window.devicePixelRatio || 1;
  const targetW = Math.round(rect.width * dpr);
  const targetH = Math.round(rect.height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    setupCanvasDimensions();
  }
}

function initCanvas() {
  canvas = document.getElementById("practice-canvas");
  if (!canvas) return;
  ctx = canvas.getContext("2d");

  setupCanvasDimensions();
  setTimeout(setupCanvasDimensions, 80);
  setTimeout(setupCanvasDimensions, 250);

  window.addEventListener("resize", () => {
    setupCanvasDimensions();
  });

  // Unified Pointer Events (Modern Standard: Mouse, Touch, Stylus Pen)
  if (window.PointerEvent) {
    canvas.addEventListener("pointerdown", handlePointerDown, { passive: false });
    canvas.addEventListener("pointermove", handlePointerMove, { passive: false });
    canvas.addEventListener("pointerup", handlePointerUp, { passive: false });
    canvas.addEventListener("pointercancel", handlePointerUp, { passive: false });
    window.addEventListener("pointerup", handlePointerUp);
  } else {
    // Touch Events for Legacy Mobile / Tablet
    canvas.addEventListener("touchstart", handleTouchStart, { passive: false });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: false });
    canvas.addEventListener("touchcancel", handleTouchEnd, { passive: false });

    // Mouse Events for Legacy PC
    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  }
}

function setupCanvasDimensions() {
  if (!canvas) canvas = document.getElementById("practice-canvas");
  if (!canvas) return;
  ctx = canvas.getContext("2d");

  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  let width = Math.round(rect.width);
  let height = Math.round(rect.height);

  if (width === 0 || height === 0) {
    if (canvas.parentElement) {
      const pRect = canvas.parentElement.getBoundingClientRect();
      width = Math.round(pRect.width);
      height = Math.round(pRect.height || pRect.width);
    }
  }

  if (width === 0 || height === 0) return;

  // Preserve drawing if canvas already has content
  let tempCanvas = null;
  if (canvas.width > 0 && canvas.height > 0) {
    tempCanvas = document.createElement("canvas");
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.drawImage(canvas, 0, 0);
  }

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);

  if (tempCanvas) {
    ctx.drawImage(tempCanvas, 0, 0, width, height);
  }
}

function getPos(e) {
  if (!canvas) return { x: 0, y: 0 };
  const rect = canvas.getBoundingClientRect();
  let clientX, clientY;
  if (e.touches && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else if (e.changedTouches && e.changedTouches.length > 0) {
    clientX = e.changedTouches[0].clientX;
    clientY = e.changedTouches[0].clientY;
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  return {
    x: Math.max(0, Math.min(rect.width, clientX - rect.left)),
    y: Math.max(0, Math.min(rect.height, clientY - rect.top))
  };
}

function startDrawingAt(pos) {
  ensureCanvasDimensions();
  isDrawing = true;
  lastDrawPos = { x: pos.x, y: pos.y };

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (AppState.isErasing) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 26;
  } else {
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = AppState.brushColor || "#1E293B";
    ctx.fillStyle = AppState.brushColor || "#1E293B";
    ctx.lineWidth = AppState.brushSize || 7;
  }

  // Draw initial dot for taps / single clicks
  ctx.beginPath();
  const radius = AppState.isErasing ? 13 : ((AppState.brushSize || 7) / 2);
  ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
  ctx.fill();

  if (window.sound && typeof window.sound.playStroke === "function") {
    window.sound.playStroke();
  }
}

function drawToPos(pos) {
  if (!isDrawing || !lastDrawPos) return;

  ctx.beginPath();
  ctx.moveTo(lastDrawPos.x, lastDrawPos.y);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();

  lastDrawPos = { x: pos.x, y: pos.y };
}

function stopDrawingSession() {
  isDrawing = false;
  lastDrawPos = null;
}

// Pointer Events Handlers
function handlePointerDown(e) {
  if (e.button && e.button !== 0) return;
  e.preventDefault();
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  const pos = getPos(e);
  startDrawingAt(pos);
}

function handlePointerMove(e) {
  if (!isDrawing) return;
  e.preventDefault();
  const pos = getPos(e);
  drawToPos(pos);
}

function handlePointerUp(e) {
  if (isDrawing) {
    try { if (e && e.pointerId && canvas) canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    stopDrawingSession();
  }
}

// Mouse / Touch Fallbacks
function handleMouseDown(e) {
  if (e.button && e.button !== 0) return;
  const pos = getPos(e);
  startDrawingAt(pos);
}

function handleMouseMove(e) {
  if (!isDrawing) return;
  const pos = getPos(e);
  drawToPos(pos);
}

function handleMouseUp() {
  stopDrawingSession();
}

function handleTouchStart(e) {
  e.preventDefault();
  const pos = getPos(e);
  startDrawingAt(pos);
}

function handleTouchMove(e) {
  e.preventDefault();
  if (!isDrawing) return;
  const pos = getPos(e);
  drawToPos(pos);
}

function handleTouchEnd(e) {
  e.preventDefault();
  stopDrawingSession();
}

function clearPracticeCanvas() {
  if (!canvas) canvas = document.getElementById("practice-canvas");
  if (!canvas) return;
  ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.width / dpr;
  const height = canvas.height / dpr;
  ctx.clearRect(0, 0, width, height);
  if (window.sound && typeof window.sound.playClick === "function") {
    window.sound.playClick();
  }
}

function verifyPracticeDrawing() {
  if (window.sound) window.sound.playFanfare();
  if (window.celebration) window.celebration.fire("sakura", 50);

  if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
    window.Analytics.trackFeature("stroke_practice", AppState.currentKanji ? AppState.currentKanji.kanji : null);
  }

  if (window.progress) {
    window.progress.addXP(25);
    updateGamificationUI();
  }

  showToast(
    AppState.currentLang === "bn"
      ? "🎉 চমৎকার অনুশীলন! আপনি +২৫ XP অর্জন করেছেন!"
      : "🎉 Great Practice! You earned +25 XP!"
  );
}

// -------------------------------------------------------------
// Section 2: 5 Important Vocabulary & Sentences
// -------------------------------------------------------------
function renderVocabularySection(k) {
  const container = document.getElementById("vocabulary-cards-container");
  if (!container) return;
  container.innerHTML = "";

  if (!k.examples || k.examples.length === 0) return;

  const isBn = AppState.currentLang === "bn";
  k.examples.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "vocab-card";
    const meaningText = isBn ? item.meaningBn : (item.meaningEn || item.meaningBn);
    const sentenceMeaning = isBn ? item.sentenceBn : (item.sentenceEn || item.sentenceBn);

    card.innerHTML = `
      <div class="vocab-header">
        <div class="vocab-number">${idx + 1}</div>
        <div class="vocab-word-info">
          <div class="vocab-word notranslate" translate="no">${item.word}</div>
          <div class="vocab-reading notranslate" translate="no">
            <span class="furigana-pill notranslate" translate="no">${item.reading}</span>
            <span class="romaji-text notranslate" translate="no">(${item.romaji})</span>
          </div>
        </div>
        <button class="audio-btn" onclick="sound.speakJapanese(decodeURIComponent('${encodeURIComponent(item.reading || item.word)}'))" title="${TRANSLATIONS[AppState.currentLang].listenAudio}">
          🔊
        </button>
      </div>

      <div class="vocab-meaning">
        <span class="label-tag">${isBn ? "অর্থ" : "Meaning"}:</span> ${meaningText}
      </div>

      <div class="vocab-sentence-box">
        <div class="sentence-jp notranslate" translate="no">
          <span class="furigana-ruby notranslate" translate="no">${item.sentenceFurigana || item.sentence}</span>
          <button class="audio-btn-sm" onclick="sound.speakJapanese(decodeURIComponent('${encodeURIComponent(item.sentenceFurigana || item.sentence)}'))" title="${TRANSLATIONS[AppState.currentLang].listenAudio}">
            🔊
          </button>
        </div>
        <div class="sentence-romaji notranslate" translate="no">${item.sentenceRomaji}</div>
        <div class="sentence-bn">
          <span class="bullet">➤</span> ${sentenceMeaning}
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// -------------------------------------------------------------
// Section 3: Step-by-Step Breakdown (Thumbnail steps)
// -------------------------------------------------------------
function renderStepByStepSection(k) {
  const container = document.getElementById("step-cards-container");
  if (!container) return;
  container.innerHTML = "";

  if (!k.strokes || k.strokes.length === 0) return;

  k.strokes.forEach((stroke, idx) => {
    const card = document.createElement("div");
    card.className = "step-card";

    // Accumulated strokes up to this step
    let accumulatedPaths = "";
    for (let i = 0; i <= idx; i++) {
      const isLatest = i === idx;
      const strokeColor = isLatest ? "#DC2626" : "#334155";
      const strokeWidth = isLatest ? "4" : "3.5";
      accumulatedPaths += `<path d="${k.strokes[i]}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
    }

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const badgeText = isBn ? `ধাপ ${idx + 1} (${idx + 1}画)` : `Step ${idx + 1} (${idx + 1} strokes)`;
    const actionText = isBn
      ? (idx === 0 ? "প্রথম স্ট্রোক" : `+${idx + 1}ম স্ট্রোক যোগ`)
      : (idx === 0 ? "Initial stroke" : `+Add stroke #${idx + 1}`);
    card.innerHTML = `
      <div class="step-badge notranslate" translate="no">${badgeText}</div>
      <div class="step-svg-box">
        <svg viewBox="0 0 109 109" class="step-svg">
          <g stroke="#E2E8F0" stroke-width="0.7" stroke-dasharray="2,2">
            <line x1="0" y1="54.5" x2="109" y2="54.5" />
            <line x1="54.5" y1="0" x2="54.5" y2="109" />
          </g>
          ${accumulatedPaths}
        </svg>
      </div>
      <div class="step-action-desc">${actionText}</div>
    `;
    container.appendChild(card);
  });
}

// -------------------------------------------------------------
// Navigation & Controls
// -------------------------------------------------------------
function nextKanji() {
  if (AppState.filteredKanjiList.length === 0) return;
  AppState.currentIndex = (AppState.currentIndex + 1) % AppState.filteredKanjiList.length;
  AppState.currentKanji = AppState.filteredKanjiList[AppState.currentIndex];
  renderCurrentKanji();
  if (window.sound) window.sound.playClick();
}

function prevKanji() {
  if (AppState.filteredKanjiList.length === 0) return;
  AppState.currentIndex = (AppState.currentIndex - 1 + AppState.filteredKanjiList.length) % AppState.filteredKanjiList.length;
  AppState.currentKanji = AppState.filteredKanjiList[AppState.currentIndex];
  renderCurrentKanji();
  if (window.sound) window.sound.playClick();
}

function searchKanji() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  if (!query) return;

  if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
    window.Analytics.trackFeature("search", query);
  }

  const found = KANJI_DATA.find(k => {
    if (!k) return false;
    const kanjiMatch = k.kanji && k.kanji.toLowerCase() === query;
    const meanBnMatch = k.meaningBn && k.meaningBn.toLowerCase().includes(query);
    const meanEnMatch = (k.meaningEn || k.meaning) && (k.meaningEn || k.meaning).toLowerCase().includes(query);
    const onRomajiMatch = k.onyomi && k.onyomi.romaji && k.onyomi.romaji.toLowerCase().includes(query);
    const kunRomajiMatch = k.kunyomi && k.kunyomi.romaji && k.kunyomi.romaji.toLowerCase().includes(query);
    const onKanaMatch = k.onyomi && k.onyomi.kana && k.onyomi.kana.includes(query);
    const kunKanaMatch = k.kunyomi && k.kunyomi.kana && k.kunyomi.kana.includes(query);
    return kanjiMatch || meanBnMatch || meanEnMatch || onRomajiMatch || kunRomajiMatch || onKanaMatch || kunKanaMatch;
  });

  if (found) {
    AppState.currentLevel = found.level;
    document.getElementById("level-select").value = found.level;
    updateFilteredList();

    const idx = AppState.filteredKanjiList.findIndex(item => item.id === found.id);
    AppState.currentIndex = idx !== -1 ? idx : 0;
    AppState.currentKanji = found;
    renderCurrentKanji();
    if (window.sound) window.sound.playCorrect();
    showToast(AppState.currentLang === "bn" ? `খুঁজে পাওয়া গেছে: ${found.kanji}` : `Found: ${found.kanji}`);
  } else {
    if (window.sound) window.sound.playWrong();
    showToast(AppState.currentLang === "bn" ? "দুঃখিত, কোনো কানজি খুঁজে পাওয়া যায়নি!" : "No Kanji found!");
  }
}

// Global helper to open a specific Kanji directly without dropdowns
window.openSpecificKanji = function(kanjiId) {
  if (typeof KANJI_DATA === "undefined") return;
  const found = KANJI_DATA.find(k => k.id === kanjiId);
  if (!found) return;

  AppState.currentLevel = found.level;

  // Sync Level dropdown
  const levelSelect = document.getElementById("level-select");
  if (levelSelect && levelSelect.value !== found.level) {
    levelSelect.value = found.level;
  }

  updateFilteredList();

  const idx = AppState.filteredKanjiList.findIndex(k => k.id === kanjiId);
  if (idx !== -1) {
    AppState.currentIndex = idx;
    AppState.currentKanji = AppState.filteredKanjiList[idx];
  } else {
    AppState.currentKanji = found;
  }

  // Sync Kanji dropdown
  const kanjiSelect = document.getElementById("kanji-select");
  if (kanjiSelect && kanjiSelect.value !== found.id) {
    kanjiSelect.value = found.id;
  }

  renderCurrentKanji();
  if (typeof clearPracticeCanvas === "function") clearPracticeCanvas();
  if (typeof startStrokeAnimation === "function") startStrokeAnimation();
};

// -------------------------------------------------------------
// Language & Theme Management
// -------------------------------------------------------------
window.toggleLanguage = toggleLanguage;
window.applyLanguage = applyLanguage;
function toggleLanguage() {
  AppState.currentLang = AppState.currentLang === "bn" ? "en" : "bn";
  try {
    localStorage.setItem("mauns_nihongo_lang", AppState.currentLang);
  } catch (e) {}
  applyLanguage(AppState.currentLang);
  if (window.sound) window.sound.playClick();
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  const t = TRANSLATIONS[lang] || TRANSLATIONS.bn;

  // 1. Update all static [data-i18n] text elements
  try {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (t && t[key]) el.textContent = t[key];
    });
  } catch (e) {
    console.warn("Error updating [data-i18n] elements:", e);
  }

  // 2. Dual-Segmented Language Switcher Update
  try {
    const pillBn = document.getElementById("lang-pill-bn");
    const pillEn = document.getElementById("lang-pill-en");
    if (pillBn && pillEn) {
      if (lang === "bn") {
        pillBn.classList.add("active");
        pillEn.classList.remove("active");
      } else {
        pillEn.classList.add("active");
        pillBn.classList.remove("active");
      }
    }
    const npdBn = document.getElementById("npd-lang-bn");
    const npdEn = document.getElementById("npd-lang-en");
    if (npdBn && npdEn) {
      npdBn.classList.toggle("active", lang === "bn");
      npdEn.classList.toggle("active", lang === "en");
    }
    if (typeof updateProfileDropdownUser === "function") updateProfileDropdownUser();
    if (typeof applyViewMode === "function" && typeof AppState !== "undefined") applyViewMode(AppState.viewMode);
        const mobileLangSelect = document.getElementById("mobile-lang-select");
    if (mobileLangSelect && mobileLangSelect.value !== lang) {
      mobileLangSelect.value = lang;
    }
    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
      langBtn.textContent = lang === "bn" ? "English" : "বাংলা";
      langBtn.title = lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন";
    }
  } catch (e) {
    console.warn("Error updating language switcher:", e);
  }

  // 3. Search inputs & dynamic navigation buttons
  try {
        const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;
    const globalSearchInput = document.getElementById("home-global-search-input");
    if (globalSearchInput) globalSearchInput.placeholder = t.globalSearchPlaceholder || (lang === "bn" ? "কানজি বা ভোকাবুলারি সার্চ করুন (যেমন: わたし, 日, 私, বই, book...)" : "Search Kanji or Vocabulary (e.g. わたし, 日, 私, book, water...)");
    const vocabSearchInput = document.getElementById("vocab-search-input");
    if (vocabSearchInput) vocabSearchInput.placeholder = t.vocabSearchPlaceholder || (lang === "bn" ? "শব্দ, কানজি, অর্থ বা রোমাজি দিয়ে খুঁজুন..." : "Search word, kanji, meaning or romaji...");
    const prevBtn = document.getElementById("prev-kanji-btn");
    if (prevBtn) prevBtn.textContent = t.prevKanji;
    const nextBtn = document.getElementById("next-kanji-btn");
    if (nextBtn) nextBtn.textContent = t.nextKanji;
  } catch (e) {
    console.warn("Error updating search/nav buttons:", e);
  }

  // 4. Update Learn & Practice Board
  try {
    if (typeof populateLevelDropdown === "function") populateLevelDropdown();
    if (typeof updateFilteredList === "function") updateFilteredList(true);
    if (typeof renderCurrentKanji === "function") renderCurrentKanji();
  } catch (e) {
    console.warn("Error updating Learn & Practice board:", e);
  }

  // 5. Update Gamification UI & Auth Widget
  try {
    if (typeof updateGamificationUI === "function") updateGamificationUI();
    if (typeof AuthManager !== "undefined" && typeof AuthManager.updateNavAuthWidget === "function") {
      AuthManager.updateNavAuthWidget();
    }
  } catch (e) {
    console.warn("Error updating Gamification/Auth:", e);
  }

  // 6. Update Theme Manager Translations
  try {
    if (typeof ThemeManager !== "undefined" && typeof ThemeManager.updateTranslations === "function") {
      ThemeManager.updateTranslations();
    }
  } catch (e) {
    console.warn("Error updating Theme Manager translations:", e);
  }

  // 7. Update Home Hub & Level Hub (including all subtabs!)
  try {
    if (typeof HomeHub !== "undefined") {
      if (typeof HomeHub.updateUserGreeting === "function") HomeHub.updateUserGreeting();
      if (typeof HomeHub.renderHomeHub === "function") HomeHub.renderHomeHub();
      if (typeof HomeHub.renderLevelHubContent === "function") HomeHub.renderLevelHubContent();
    }
  } catch (e) {
    console.warn("Error updating Home/Level Hub:", e);
  }

  // 8. Update Vocabulary Module
  try {
    if (typeof VocabEngine !== "undefined" && typeof VocabEngine.onLanguageChange === "function") {
      VocabEngine.onLanguageChange();
    }
  } catch (e) {
    console.warn("Error updating VocabEngine:", e);
  }

  // 9. Update Mock Test Module
  try {
    if (typeof window.onMockLanguageChange === "function") {
      window.onMockLanguageChange();
    } else if (typeof MockTestEngine !== "undefined" && typeof MockTestEngine.onLanguageChange === "function") {
      MockTestEngine.onLanguageChange();
    }
  } catch (e) {
    console.warn("Error updating MockTestEngine:", e);
  }

  // 10. Update Quiz Module
  try {
    if (typeof window.onQuizLanguageChange === "function") {
      window.onQuizLanguageChange();
    } else if (typeof QuizEngine !== "undefined" && typeof QuizEngine.onLanguageChange === "function") {
      QuizEngine.onLanguageChange();
    }
  } catch (e) {
    console.warn("Error updating QuizEngine:", e);
  }

  // 11. Update Leaderboard Module
  try {
    if (typeof renderLeaderboard === "function") {
      renderLeaderboard();
    }
  } catch (e) {
    console.warn("Error updating Leaderboard:", e);
  }

  // Update reading toggle button texts
  try {
    applyFuriganaState(); // Update toggle texts on lang change
    applyRomajiState();
  } catch (e) {}

  // 12. Update Feedback Module
  try {
    if (typeof FeedbackSystem !== "undefined" && typeof FeedbackSystem.onLanguageChange === "function") {
      FeedbackSystem.onLanguageChange();
    }
  } catch (e) {
    console.warn("Error updating FeedbackSystem:", e);
  }

  // 13. Update Analytics Module
  try {
    if (typeof Analytics !== "undefined" && typeof Analytics.onLanguageChange === "function") {
      Analytics.onLanguageChange();
    }
  } catch (e) {
    console.warn("Error updating Analytics:", e);
  }
}

function updateGamificationUI() {
  if (!window.progress) return;
  const info = window.progress.getLevelInfo();

  const xpEl = document.getElementById("user-xp-badge");
  if (xpEl) {
    xpEl.innerHTML = `⭐ <strong>${window.progress.state.xp}</strong> XP`;
  }

  const streakEl = document.getElementById("user-streak-badge");
  if (streakEl) {
    streakEl.innerHTML = `🔥 <strong>${window.progress.state.streak}</strong> ${TRANSLATIONS[AppState.currentLang].streakText}`;
  }

  const rankEl = document.getElementById("user-rank-badge");
  if (rankEl) {
    rankEl.textContent = AppState.currentLang === "bn" ? info.titleBn : info.titleEn;
  }

  // Sync with Profile Dropdown Menu
  const npdStreak = document.getElementById("npd-streak-val");
  if (npdStreak) {
    npdStreak.textContent = (window.progress.state && window.progress.state.streak) ? window.progress.state.streak : 1;
  }
  const npdXp = document.getElementById("npd-xp-val");
  if (npdXp) {
    npdXp.textContent = (window.progress.state && window.progress.state.xp) ? window.progress.state.xp : 0;
  }
  const npdLevel = document.getElementById("npd-level-label");
  if (npdLevel) {
    const isBn = AppState.currentLang === "bn";
    npdLevel.textContent = isBn ? `${info.titleBn} • লেভেল ${info.level}` : `${info.titleEn} • Level ${info.level}`;
  }
}

function showToast(msg) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "app-toast";
    toast.className = "app-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}
window.showToast = showToast;

// -------------------------------------------------------------
// Event Listeners Setup
// -------------------------------------------------------------
function setupEventListeners() {
  // Level dropdown change
  const levelSelect = document.getElementById("level-select");
  if (levelSelect) {
    levelSelect.addEventListener("change", (e) => {
      AppState.currentLevel = e.target.value;
      updateFilteredList();
      renderCurrentKanji();
      if (window.sound) window.sound.playClick();
    });
  }

  // Kanji list dropdown change
  const kanjiSelect = document.getElementById("kanji-select");
  if (kanjiSelect) {
    kanjiSelect.addEventListener("change", (e) => {
      const selected = AppState.filteredKanjiList.find(k => k.id === e.target.value);
      if (selected) {
        AppState.currentIndex = AppState.filteredKanjiList.indexOf(selected);
        AppState.currentKanji = selected;
        renderCurrentKanji();
        if (window.sound) window.sound.playClick();
      }
    });
  }

  // Navigation Prev / Next
  const prevBtn = document.getElementById("prev-kanji-btn");
  if (prevBtn) prevBtn.addEventListener("click", prevKanji);

  const nextBtn = document.getElementById("next-kanji-btn");
  if (nextBtn) nextBtn.addEventListener("click", nextKanji);

  // Search
  const searchBtn = document.getElementById("search-btn");
  if (searchBtn) searchBtn.addEventListener("click", searchKanji);

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchKanji();
    });
  }

  // Animation Buttons (both top controls and showcase bottom)
  const playAnimBtns = document.querySelectorAll(".play-anim-trigger, #play-anim-btn, #play-anim-btn-top, #play-anim-btn-demo");
  playAnimBtns.forEach(btn => {
    btn.addEventListener("click", playStrokeAnimation);
  });

  // Reset Animation Buttons
  const resetAnimBtns = document.querySelectorAll(".reset-anim-trigger, #reset-anim-btn, #reset-anim-btn-top, #reset-anim-btn-demo");
  resetAnimBtns.forEach(btn => {
    btn.addEventListener("click", resetStrokeAnimation);
  });

  // Practice tools
  const toggleWatermarkBtn = document.getElementById("toggle-watermark-btn");
  if (toggleWatermarkBtn) toggleWatermarkBtn.addEventListener("click", toggleWatermark);

  const clearCanvasBtn = document.getElementById("clear-canvas-btn");
  if (clearCanvasBtn) clearCanvasBtn.addEventListener("click", clearPracticeCanvas);

  const verifyCanvasBtn = document.getElementById("verify-canvas-btn");
  if (verifyCanvasBtn) verifyCanvasBtn.addEventListener("click", verifyPracticeDrawing);

  // Brush controls
  const colorBtns = document.querySelectorAll(".color-dot");
  colorBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      colorBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      AppState.brushColor = btn.getAttribute("data-color");
      AppState.isErasing = false;
    });
  });

  const eraserBtn = document.getElementById("eraser-btn");
  if (eraserBtn) {
    eraserBtn.addEventListener("click", () => {
      AppState.isErasing = !AppState.isErasing;
      eraserBtn.classList.toggle("active", AppState.isErasing);
    });
  }

  // =========================================================================
  // Strict Single-Page View Isolation & Exclusive Section Routing
  // =========================================================================
  const ALL_PAGE_SECTIONS = [
    "section-home-hub",
    "section-level-hub",
    "section-learn-practice",
    "section-vocabulary",
    "section-quiz-exam",
    "section-mock-test",
    "section-leaderboard",
    "section-feedback",
    "section-analytics",
    "section-ssw-skill-test"
  ];

  window.showExclusiveSection = function(targetSectionId) {
    ALL_PAGE_SECTIONS.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) {
        if (secId === targetSectionId) {
          el.style.display = "block";
        } else {
          el.style.display = "none";
        }
      }
    });

    if (targetSectionId === "section-learn-practice") {
      setTimeout(() => {
        if (typeof setupCanvasDimensions === "function") setupCanvasDimensions();
      }, 40);
    }

    // Permanently ensure main taskbar remains hidden
    const mainTaskbar = document.getElementById("main-taskbar") || document.querySelector(".main-taskbar");
    if (mainTaskbar) {
      mainTaskbar.style.display = "none";
    }

    // Smoothly scroll to top on every view transition
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Tab switching: (১) হোম ড্যাশবোর্ড vs (২) পড়া ও প্র্যাকটিস vs (৩) শব্দভাণ্ডার vs (৪) কুইজ পরীক্ষা vs (৫) মক টেস্ট vs (৬) লিডারবোর্ড vs (৭) মন্তব্য vs (৮) ট্রাফিক
  const tabHome = document.getElementById("tab-home");
  const tabLearn = document.getElementById("tab-learn");
  const tabVocab = document.getElementById("tab-vocab");
  const tabQuiz = document.getElementById("tab-quiz");
  const tabMock = document.getElementById("tab-mock");
  const tabLeaderboard = document.getElementById("tab-leaderboard");
  const tabFeedback = document.getElementById("tab-feedback");
  const tabAnalytics = document.getElementById("tab-analytics");

  const allTabs = [
    { 
      btn: tabHome, 
      secId: "section-home-hub", 
      onOpen: () => { 
        if (typeof HomeHub !== "undefined" && typeof HomeHub.renderHomeHub === "function") {
          HomeHub.renderHomeHub();
        }
      } 
    },
    { 
      btn: tabLearn, 
      secId: "section-learn-practice", 
      onOpen: () => {} 
    },
    { 
      btn: tabVocab, 
      secId: "section-vocabulary", 
      onOpen: () => { 
        if (typeof window.initVocabularyInterface === "function") window.initVocabularyInterface(); 
      } 
    },
    { 
      btn: tabQuiz, 
      secId: "section-quiz-exam", 
      onOpen: () => { 
        if (typeof window.initQuizInterface === "function") window.initQuizInterface(); 
      } 
    },
    { 
      btn: tabMock, 
      secId: "section-mock-test", 
      onOpen: () => { 
        if (typeof MockTestState !== "undefined" && !MockTestState.isActive) {
          // Bottom tab opens Universal Mock Test Center ("সকল মক টেস্ট")
          MockTestState.isDedicatedJft = false;
        }
        if (typeof window.initMockTestInterface === "function") window.initMockTestInterface(); 
      } 
    },
    { 
      btn: tabLeaderboard, 
      secId: "section-leaderboard", 
      onOpen: () => { 
        if (typeof window.initLeaderboardInterface === "function") window.initLeaderboardInterface(); 
      } 
    },
    { 
      btn: tabFeedback, 
      secId: "section-feedback", 
      onOpen: () => { 
        if (typeof window.initFeedbackInterface === "function") window.initFeedbackInterface(); 
      } 
    },
    { 
      btn: tabAnalytics, 
      secId: "section-analytics", 
      onOpen: () => { 
        if (typeof window.initAnalyticsInterface === "function") window.initAnalyticsInterface(); 
      } 
    }
  ];

  allTabs.forEach(t => {
    if (t.btn) {
      t.btn.addEventListener("click", () => {
        allTabs.forEach(other => {
          if (other.btn) other.btn.classList.remove("active");
        });
        t.btn.classList.add("active");

        window.showExclusiveSection(t.secId);

        if (window.sound) window.sound.playClick();
        if (t.onOpen) t.onOpen();
      });
    }
  });

  // Top nav brand click -> return to Home Hub anytime
  const topNavBrand = document.getElementById("top-nav-brand");
  if (topNavBrand) {
    topNavBrand.addEventListener("click", () => {
      if (typeof NavigationManager !== "undefined") {
        NavigationManager.goHome();
      } else {
        window.showExclusiveSection("section-home-hub");
      }
    });
  }

  // Global switchSection helper for direct cross-tab navigation
  window.switchSection = function(tabKey) {
    const secMap = {
      home: "section-home-hub",
      learn: "section-learn-practice",
      vocab: "section-vocabulary",
      quiz: "section-quiz-exam",
      mock: "section-mock-test",
      leaderboard: "section-leaderboard",
      feedback: "section-feedback",
      analytics: "section-analytics"
    };
    const targetSecId = secMap[tabKey];
    if (targetSecId) {
      window.showExclusiveSection(targetSecId);
      if (tabKey === "home" && typeof HomeHub !== "undefined") HomeHub.renderHomeHub();
      if (tabKey === "vocab" && typeof window.initVocabularyInterface === "function") window.initVocabularyInterface();
      if (tabKey === "quiz" && typeof window.initQuizInterface === "function") window.initQuizInterface();
      if (tabKey === "mock" && typeof window.initMockTestInterface === "function") window.initMockTestInterface();
      if (tabKey === "leaderboard" && typeof window.initLeaderboardInterface === "function") window.initLeaderboardInterface();
      if (tabKey === "feedback" && typeof window.initFeedbackInterface === "function") window.initFeedbackInterface();
      if (tabKey === "analytics" && typeof window.initAnalyticsInterface === "function") window.initAnalyticsInterface();
    }
  };

  // Language toggle
  const langToggleBtn = document.getElementById("lang-toggle-btn");
  if (langToggleBtn) langToggleBtn.addEventListener("click", toggleLanguage);

  // Sound speak button handled via global speakCurrentKanji
}

window.speakCurrentKanji = function() {
  const btn = document.getElementById("speak-kanji-btn");
  if (AppState.currentKanji && window.sound) {
    if (typeof window.sound.speakKanji === "function") {
      window.sound.speakKanji(AppState.currentKanji);
    } else {
      window.sound.speakJapanese(AppState.currentKanji.kanji);
    }
    if (btn) {
      btn.setAttribute("data-last-spoken", AppState.currentKanji.kanji || "");
      btn.classList.add("speaking");
      setTimeout(() => btn.classList.remove("speaking"), 700);
    }
    if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
      window.Analytics.trackFeature("pronunciation_audio");
    }
  } else if (btn) {
    btn.setAttribute("data-last-spoken", "MISSING_STATE");
  }
};

// Direct Google Drive CDN Helpers & Instant Background Preloader
const _preloadedDriveUrls = new Set();

function extractDriveFileId(k) {
  if (!k) return "";
  const raw = k.driveEmbedUrl || k.driveUrl || "";
  if (!raw) return "";
  const dMatch = raw.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (dMatch && dMatch[1]) return dMatch[1];
  const idMatch = raw.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return (idMatch && idMatch[1]) ? idMatch[1] : "";
}

function getKanjiDriveImageUrl(k, width = 800) {
  if (!k) return "";
  const fid = extractDriveFileId(k);
  if (fid) return `https://lh3.googleusercontent.com/d/${fid}=w${width}`;
  return k.driveEmbedUrl || "";
}

function getKanjiDriveThumbUrl(k, width = 1000) {
  const fid = extractDriveFileId(k);
  return fid ? `https://drive.google.com/thumbnail?id=${fid}&sz=w${width}` : "";
}

function preloadKanjiImage(k) {
  const url = getKanjiDriveImageUrl(k, 800);
  if (!url || _preloadedDriveUrls.has(url)) return;
  _preloadedDriveUrls.add(url);
  if (_preloadedDriveUrls.size > 150) {
    const first = _preloadedDriveUrls.values().next().value;
    _preloadedDriveUrls.delete(first);
  }
  const img = new Image();
  img.referrerPolicy = "no-referrer";
  img.decoding = "async";
  img.src = url;
}
window.preloadKanjiImage = preloadKanjiImage;

function preloadAdjacentKanjiImages() {
  const list = AppState.filteredKanjiList || [];
  if (list.length <= 1) return;
  const offsets = [1, 2, 3, -1, -2];
  offsets.forEach(off => {
    const idx = (AppState.currentIndex + off + list.length) % list.length;
    if (list[idx]) preloadKanjiImage(list[idx]);
  });
}

function handleKanjiImageError(imgEl) {
  if (!imgEl) return;
  const thumb = imgEl.dataset ? imgEl.dataset.thumb : "";
  if (thumb && !imgEl.dataset.triedThumb) {
    imgEl.dataset.triedThumb = "1";
    imgEl.src = thumb;
    return;
  }
  const parent = imgEl.parentElement;
  if (parent && parent._fallbackSvg) {
    parent.innerHTML = parent._fallbackSvg;
  }
}
window.handleKanjiImageError = handleKanjiImageError;

// Lightbox Modal for Kanji Visual Illustrations
window.showImageModal = function(imgSrc, kanji) {
  let modal = document.getElementById("img-preview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "img-preview-modal";
    modal.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(15,23,42,0.85);backdrop-filter:blur(5px);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:99999;cursor:pointer;padding:16px;";
    modal.onclick = () => modal.remove();
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div style="position:relative;max-width:92vw;max-height:88vh;background:#fff;padding:14px;border-radius:16px;box-shadow:0 24px 48px rgba(0,0,0,0.45);text-align:center;cursor:default;" onclick="event.stopPropagation()">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid #E2E8F0;padding-bottom:8px;">
        <span style="font-size:1.15rem;font-weight:800;color:#1E293B;font-family:sans-serif;">চিত্ররূপ: ${kanji}</span>
        <button onclick="document.getElementById('img-preview-modal').remove()" style="background:#F1F5F9;border:none;border-radius:50%;width:32px;height:32px;font-size:1.4rem;cursor:pointer;color:#64748B;display:flex;align-items:center;justify-content:center;">&times;</button>
      </div>
      <img src="${imgSrc}" referrerpolicy="no-referrer" alt="${kanji}" style="max-width:88vw;max-height:76vh;object-fit:contain;border-radius:10px;display:block;margin:0 auto;" />
    </div>
  `;
};

