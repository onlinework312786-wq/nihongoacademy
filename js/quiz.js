/**
 * NIHONGO ACADEMY - Interactive Quiz Exam Engine (Kanji & Vocabulary)
 * Developed & Designed By NIHONGO ACADEMY
 */

const QuizState = {
  // Category: "kanji" or "vocab"
  category: "kanji",

  // --- 1. Kanji Quiz State (Preserved exactly) ---
  selectedLevels: ["JLPT N5"], // array of selected level strings
  quizMode: "kanji-to-meaning", // "kanji-to-meaning" or "meaning-to-kanji"

  // --- 2. Vocabulary Quiz State (Level & Lesson based) ---
  vocabLevel: "JLPT N5", // "JLPT N5", "JLPT N4", "JFT-A2", "ALL"
  vocabLesson: "all",    // "all" or specific number/id (e.g. 1, 2... 25)
  vocabMode: "word-to-meaning", // "word-to-meaning" or "meaning-to-word"

  // --- Shared Execution State ---
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  wrongCount: 0,
  totalQuestions: 10,
  userAnswers: [], // { question, chosen, correct, isCorrect }
  isActive: false,
  isEvaluating: false,
  isAdvancing: false,
  timerEnabled: false,
  timerSeconds: 15,
  timerInterval: null,
  autoAdvanceTimer: null
};

function initQuizInterface() {
  renderQuizSetup();
}

function selectQuizCategory(cat) {
  QuizState.category = cat;
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}

function renderQuizSetup() {
  const container = document.getElementById("quiz-main-container");
  if (!container) return;

  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

  container.innerHTML = `
    <div class="quiz-setup-card">
      <!-- Watermark stamp -->
      <div class="setup-header">
        <h2 class="setup-title">
          <span class="icon">🏆</span> ${isBn ? "কুইজ পরীক্ষার প্রস্তুতি" : "Quiz Exam Setup"}
        </h2>
        <p class="setup-subtitle">
          ${isBn ? "কানজি অথবা ভোকাবুলারি পরীক্ষা নির্বাচন করে আপনার দক্ষতা যাচাই করুন" : "Choose Kanji or Vocabulary Quiz to test your Japanese mastery"}
        </p>
      </div>

      <!-- Main Category Selector: Kanji Quiz vs Vocabulary Quiz -->
      <div class="quiz-category-nav">
        <button class="quiz-cat-btn ${QuizState.category === "kanji" ? "active" : ""}" onclick="selectQuizCategory('kanji')">
          <span class="cat-icon">🈁</span>
          <div class="cat-text-wrap">
            <div class="cat-title">${isBn ? "কানজি কুইজ" : "Kanji Quiz"}</div>
            <div class="cat-desc">${isBn ? "লেভেলভিত্তিক কানজি পরীক্ষা" : "Level-based Kanji Exam"}</div>
          </div>
        </button>

        <button class="quiz-cat-btn ${QuizState.category === "vocab" ? "active" : ""}" onclick="selectQuizCategory('vocab')">
          <span class="cat-icon">📖</span>
          <div class="cat-text-wrap">
            <div class="cat-title">${isBn ? "ভোকাবুলারি কুইজ" : "Vocabulary Quiz"}</div>
            <div class="cat-desc">${isBn ? "লেভেল ও অধ্যায়ভিত্তিক শব্দ পরীক্ষা" : "Level & Lesson Based Vocab"}</div>
          </div>
        </button>
      </div>

      ${QuizState.category === "kanji" ? renderKanjiSetupHtml(isBn) : renderVocabSetupHtml(isBn)}

      <!-- Question Count Selector -->
      <div class="setup-group">
        <label class="group-label">
          <strong>${isBn ? (QuizState.category === "kanji" ? "৩. প্রশ্নের সংখ্যা:" : "৪. প্রশ্নের সংখ্যা:") : "Number of Questions:"}</strong>
        </label>
        <div class="count-selector">
          <button class="count-pill ${QuizState.totalQuestions === 5 ? "active" : ""}" onclick="setQuestionCount(5)">${isBn ? "৫ টি" : "5 Qs"}</button>
          <button class="count-pill ${QuizState.totalQuestions === 10 ? "active" : ""}" onclick="setQuestionCount(10)">${isBn ? "১০ টি" : "10 Qs"}</button>
          <button class="count-pill ${QuizState.totalQuestions === 20 ? "active" : ""}" onclick="setQuestionCount(20)">${isBn ? "২০ টি" : "20 Qs"}</button>
          <button class="count-pill ${QuizState.totalQuestions === 999 ? "active" : ""}" onclick="setQuestionCount(999)">${isBn ? "সবগুলি" : "All"}</button>
        </div>
      </div>

      <!-- Start Button -->
      <div class="setup-action">
        <button class="start-quiz-btn" onclick="startQuiz()">
          <span class="icon">🚀</span> ${isBn ? (QuizState.category === "kanji" ? "কানজি পরীক্ষা শুরু করুন" : "ভোকাবুলারি পরীক্ষা শুরু করুন") : "Start Exam Now"}
        </button>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// KANJI SETUP HTML (Preserved exactly as existing)
// -------------------------------------------------------------
function renderKanjiSetupHtml(isBn) {
  // Ordered strictly: JLPT N5 first, followed by N4, N3, N2, and JFT-A2 at the very end!
  const levels = [
    { id: "JLPT N5", label: "JLPT N5" },
    { id: "JLPT N4", label: "JLPT N4" },
    { id: "JLPT N3", label: "JLPT N3" },
    { id: "JLPT N2", label: "JLPT N2" },
    { id: "JFT-A2", label: "JFT-A2" }
  ];

  const counts = {};
  levels.forEach(lvl => {
    counts[lvl.id] = (typeof KANJI_DATA !== "undefined")
      ? KANJI_DATA.filter(k => k.level === lvl.id || (lvl.id === "JLPT N2" && k.level === "JLPT N1") || (k.tags && k.tags.includes(lvl.id))).length
      : 0;
  });

  const totalKanji = Object.values(counts).reduce((a, b) => a + b, 0);

  return `
    <!-- 1. Select Kanji Levels (Multiple Allowed) -->
    <div class="setup-group">
      <label class="group-label">
        <strong>${isBn ? "১. কানজি লেভেল নির্বাচন করুন (একাধিক নির্বাচন করা যাবে):" : "1. Select Kanji Levels (Multiple Allowed):"}</strong>
      </label>

      <!-- Desktop PC Checkbox Layout (2 Parallel Symmetrical Lines: Line 1 = 3 items, Line 2 = 2 items) -->
      <div class="pc-kanji-level-wrap">
        <div class="pc-level-row pc-level-row-1">
          <!-- Item 1: JLPT N5 -->
          <label class="level-chip ${QuizState.selectedLevels.includes('JLPT N5') ? "checked" : ""}">
            <input type="checkbox" value="JLPT N5" ${QuizState.selectedLevels.includes('JLPT N5') ? "checked" : ""} onchange="handleLevelCheckChange(this)">
            <span class="chip-name">JLPT N5</span>
            <span class="chip-count">(${counts['JLPT N5']} ${isBn ? "কানজি" : "Kanji"})</span>
          </label>
          <!-- Item 2: JLPT N4 -->
          <label class="level-chip ${QuizState.selectedLevels.includes('JLPT N4') ? "checked" : ""}">
            <input type="checkbox" value="JLPT N4" ${QuizState.selectedLevels.includes('JLPT N4') ? "checked" : ""} onchange="handleLevelCheckChange(this)">
            <span class="chip-name">JLPT N4</span>
            <span class="chip-count">(${counts['JLPT N4']} ${isBn ? "কানজি" : "Kanji"})</span>
          </label>
          <!-- Item 3: JLPT N3 -->
          <label class="level-chip ${QuizState.selectedLevels.includes('JLPT N3') ? "checked" : ""}">
            <input type="checkbox" value="JLPT N3" ${QuizState.selectedLevels.includes('JLPT N3') ? "checked" : ""} onchange="handleLevelCheckChange(this)">
            <span class="chip-name">JLPT N3</span>
            <span class="chip-count">(${counts['JLPT N3']} ${isBn ? "কানজি" : "Kanji"})</span>
          </label>
        </div>

        <div class="pc-level-row pc-level-row-2">
          <!-- Item 4: JLPT N2 -->
          <label class="level-chip ${QuizState.selectedLevels.includes('JLPT N2') ? "checked" : ""}">
            <input type="checkbox" value="JLPT N2" ${QuizState.selectedLevels.includes('JLPT N2') ? "checked" : ""} onchange="handleLevelCheckChange(this)">
            <span class="chip-name">JLPT N2</span>
            <span class="chip-count">(${counts['JLPT N2']} ${isBn ? "কানজি" : "Kanji"})</span>
          </label>
          <!-- Item 5: JFT-A2 (End Option) -->
          <label class="level-chip ${QuizState.selectedLevels.includes('JFT-A2') ? "checked" : ""}">
            <input type="checkbox" value="JFT-A2" ${QuizState.selectedLevels.includes('JFT-A2') ? "checked" : ""} onchange="handleLevelCheckChange(this)">
            <span class="chip-name">JFT-A2</span>
            <span class="chip-count">(${counts['JFT-A2']} ${isBn ? "কানজি" : "Kanji"})</span>
          </label>
        </div>
      </div>

      <!-- Mobile Version Dropdown Menu (Appears ONLY on Mobile) -->
      <div class="mobile-kanji-level-wrap">
        <div class="mobile-select-container">
          <select id="mobile-kanji-level-select" class="custom-select quiz-mobile-dropdown" onchange="handleMobileKanjiLevelChange(this.value)">
            <option value="JLPT N5" ${QuizState.selectedLevels.length === 1 && QuizState.selectedLevels[0] === 'JLPT N5' ? "selected" : ""}>
              JLPT N5 (${counts['JLPT N5']} ${isBn ? "টি কানজি" : "Kanji"})
            </option>
            <option value="JLPT N4" ${QuizState.selectedLevels.length === 1 && QuizState.selectedLevels[0] === 'JLPT N4' ? "selected" : ""}>
              JLPT N4 (${counts['JLPT N4']} ${isBn ? "টি কানজি" : "Kanji"})
            </option>
            <option value="JLPT N3" ${QuizState.selectedLevels.length === 1 && QuizState.selectedLevels[0] === 'JLPT N3' ? "selected" : ""}>
              JLPT N3 (${counts['JLPT N3']} ${isBn ? "টি কানজি" : "Kanji"})
            </option>
            <option value="JLPT N2" ${QuizState.selectedLevels.length === 1 && QuizState.selectedLevels[0] === 'JLPT N2' ? "selected" : ""}>
              JLPT N2 (${counts['JLPT N2']} ${isBn ? "টি কানজি" : "Kanji"})
            </option>
            <option value="JFT-A2" ${QuizState.selectedLevels.length === 1 && QuizState.selectedLevels[0] === 'JFT-A2' ? "selected" : ""}>
              JFT-A2 (${counts['JFT-A2']} ${isBn ? "টি কানজি" : "Kanji"})
            </option>
            <option value="ALL" ${QuizState.selectedLevels.length >= 4 ? "selected" : ""}>
              ✨ ${isBn ? "সকল লেভেল একসাথে (All Levels Combined)" : "All Levels Combined"} (${totalKanji} ${isBn ? "কানজি" : "Kanji"})
            </option>
            <option value="N5+N4" ${QuizState.selectedLevels.length === 2 && QuizState.selectedLevels.includes('JLPT N5') && QuizState.selectedLevels.includes('JLPT N4') ? "selected" : ""}>
              ⭐ JLPT N5 + N4 (${counts['JLPT N5'] + counts['JLPT N4']} ${isBn ? "কানজি" : "Kanji"})
            </option>
            <option value="N5+JFT" ${QuizState.selectedLevels.length === 2 && QuizState.selectedLevels.includes('JLPT N5') && QuizState.selectedLevels.includes('JFT-A2') ? "selected" : ""}>
              🌸 JLPT N5 + JFT-A2 (${counts['JLPT N5'] + counts['JFT-A2']} ${isBn ? "কানজি" : "Kanji"})
            </option>
            <option value="N4+JFT" ${QuizState.selectedLevels.length === 2 && QuizState.selectedLevels.includes('JLPT N4') && QuizState.selectedLevels.includes('JFT-A2') ? "selected" : ""}>
              🌸 JLPT N4 + JFT-A2 (${counts['JLPT N4'] + counts['JFT-A2']} ${isBn ? "কানজি" : "Kanji"})
            </option>
          </select>
          <span class="custom-select-chevron">▾</span>
        </div>
      </div>
    </div>

    <!-- 2. Choose Questions Format -->
    <div class="setup-group">
      <label class="group-label">
        <strong>${isBn ? "২. প্রশ্নের ধরন নির্বাচন করুন:" : "2. Choose Question Format:"}</strong>
      </label>

      <!-- Desktop PC Question Format Cards -->
      <div class="pc-kanji-mode-wrap">
        <div class="mode-cards-grid">
          <div class="mode-card ${QuizState.quizMode === "kanji-to-meaning" ? "selected" : ""}" onclick="selectQuizMode('kanji-to-meaning')">
            <div class="mode-badge">${isBn ? "মোড ১: কানজি ➔ অর্থ" : "Mode 1: Kanji ➔ Meaning"}</div>
            <div class="mode-title">${isBn ? "কানজি ➜ উচ্চারণ ও বাংলা অর্থ" : "Kanji ➜ Reading & Meaning"}</div>
            <div class="mode-desc">${isBn ? "উপরে কানজি থাকবে, ৪টি অপশনে হিরাগানা/কাতাকানা ও বাংলা অর্থ থাকবে।" : "Kanji displayed on top, choose correct reading & meaning from 4 options."}</div>
          </div>
          <div class="mode-card ${QuizState.quizMode === "meaning-to-kanji" ? "selected" : ""}" onclick="selectQuizMode('meaning-to-kanji')">
            <div class="mode-badge">${isBn ? "মোড ২: অর্থ ➔ কানজি" : "Mode 2: Meaning ➔ Kanji"}</div>
            <div class="mode-title">${isBn ? "বাংলা অর্থ ➜ সঠিক কানজি" : "Meaning ➜ Kanji"}</div>
            <div class="mode-desc">${isBn ? "উপরে অর্থ থাকবে, নিচে ৪টি অপশন থেকে সঠিক কানজি নির্বাচন করুন।" : "Meaning shown on top, select the matching Kanji."}</div>
          </div>
        </div>
      </div>

      <!-- Mobile Version Dropdown Menu for Question Format -->
      <div class="mobile-kanji-mode-wrap">
        <div class="mobile-select-container">
          <select id="mobile-kanji-mode-select" class="custom-select quiz-mobile-dropdown" onchange="selectQuizMode(this.value)">
            <option value="kanji-to-meaning" ${QuizState.quizMode === "kanji-to-meaning" ? "selected" : ""}>
              ${isBn ? "মোড ১: কানজি ➔ উচ্চারণ ও অর্থ (Kanji ➔ Meaning)" : "Mode 1: Kanji ➔ Reading & Meaning"}
            </option>
            <option value="meaning-to-kanji" ${QuizState.quizMode === "meaning-to-kanji" ? "selected" : ""}>
              ${isBn ? "মোড ২: বাংলা অর্থ ➔ সঠিক কানজি (Meaning ➔ Kanji)" : "Mode 2: Meaning ➔ Correct Kanji"}
            </option>
          </select>
          <span class="custom-select-chevron">▾</span>
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// VOCABULARY SETUP HTML (Level & Lesson Based)
// -------------------------------------------------------------
function renderVocabSetupHtml(isBn) {
  const vocabLevels = [
    { id: "JLPT N5", label: isBn ? "JLPT N5 (লেসন ১ - ২৫)" : "JLPT N5 (Lesson 1-25)" },
    { id: "JLPT N4", label: isBn ? "JLPT N4 (লেসন ২৬ - ৫০)" : "JLPT N4 (Lesson 26-50)" },
    { id: "JLPT N3", label: isBn ? "JLPT N3 (লেসন ৫১ - ৭৫)" : "JLPT N3 (Lesson 51-75)" },
    { id: "JLPT N2", label: isBn ? "JLPT N2 (লেসন ৭৬ - ১০০)" : "JLPT N2 (Lesson 76-100)" },
    { id: "JLPT N1", label: isBn ? "JLPT N1 (লেসন ১০১ - ১২৫)" : "JLPT N1 (Lesson 101-125)" },
    { id: "JFT-A2", label: isBn ? "JFT-A2 (ইরোডোরি / মারুগোতো)" : "JFT-A2 (Irodori/Marugoto)" },
    { id: "ALL", label: isBn ? "সকল লেভেল (All Levels)" : "All Levels" }
  ];

  // Get distinct lessons for the currently selected level
  const lessons = getLessonsForVocabLevel(QuizState.vocabLevel);

  // Count available words for current filter
  const poolCount = getVocabPoolCount(QuizState.vocabLevel, QuizState.vocabLesson);

  return `
    <!-- 1. Vocab Level Selection -->
    <div class="setup-group">
      <label class="group-label">
        <strong>${isBn ? "১. ভোকাবুলারি লেভেল নির্বাচন করুন:" : "1. Select Vocabulary Level:"}</strong>
      </label>
      <div class="vocab-level-chips-grid">
        ${vocabLevels.map(lvl => `
          <button class="vocab-lvl-chip ${QuizState.vocabLevel === lvl.id ? "active" : ""}" onclick="selectVocabLevel('${lvl.id}')">
            <span>${lvl.label}</span>
          </button>
        `).join("")}
      </div>
    </div>

    <!-- 2. Vocab Lesson Selection -->
    <div class="setup-group">
      <div class="group-label-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <label class="group-label" style="margin: 0;">
          <strong>${isBn ? "২. অধ্যায় / লেসন নির্বাচন করুন:" : "2. Choose Lesson / Chapter:"}</strong>
        </label>
        <span class="vocab-pool-badge">
          ✨ ${isBn ? `উপলব্ধ শব্দ: ${poolCount} টি` : `${poolCount} Words Available`}
        </span>
      </div>

      <div class="vocab-lesson-select-wrap">
        <select class="custom-select vocab-lesson-dropdown" onchange="selectVocabLesson(this.value)">
          <option value="all" ${QuizState.vocabLesson === "all" ? "selected" : ""}>
            ${isBn ? "📚 সকল অধ্যায় (All Lessons Combined)" : "📚 All Lessons Combined"}
          </option>
          ${lessons.map(ls => `
            <option value="${ls.id}" ${String(QuizState.vocabLesson) === String(ls.id) ? "selected" : ""}>
              ${ls.label} (${ls.count} ${isBn ? "শব্দ" : "words"})
            </option>
          `).join("")}
        </select>
      </div>
    </div>

    <!-- 3. Vocab Question Format -->
    <div class="setup-group">
      <label class="group-label">
        <strong>${isBn ? "৩. প্রশ্নের ধরন নির্বাচন করুন:" : "3. Choose Question Format:"}</strong>
      </label>
      <div class="mode-cards-grid">
        <div class="mode-card ${QuizState.vocabMode === "word-to-meaning" ? "selected" : ""}" onclick="selectVocabMode('word-to-meaning')">
          <div class="mode-badge">${isBn ? "মোড ১: শব্দ ➔ অর্থ" : "Mode 1: Word ➔ Meaning"}</div>
          <div class="mode-title">${isBn ? "জাপানি শব্দ ➜ উচ্চারণ ও বাংলা অর্থ" : "Word ➜ Reading & Meaning"}</div>
          <div class="mode-desc">${isBn ? "উপরে জাপানি শব্দ ও ভয়েস থাকবে, ৪টি অপশন থেকে সঠিক বাংলা অর্থ নির্বাচন করুন।" : "Japanese word & voice displayed on top, choose correct meaning from 4 options."}</div>
        </div>
        <div class="mode-card ${QuizState.vocabMode === "meaning-to-word" ? "selected" : ""}" onclick="selectVocabMode('meaning-to-word')">
          <div class="mode-badge">${isBn ? "মোড ২: অর্থ ➔ শব্দ" : "Mode 2: Meaning ➔ Word"}</div>
          <div class="mode-title">${isBn ? "বাংলা অর্থ ➜ সঠিক জাপানি শব্দ" : "Meaning ➜ Japanese Word"}</div>
          <div class="mode-desc">${isBn ? "উপরে বাংলা অর্থ থাকবে, নিচে ৪টি অপশন থেকে সঠিক জাপানি শব্দ নির্বাচন করুন।" : "Meaning shown on top, select the matching Japanese word."}</div>
        </div>
      </div>
    </div>
  `;
}

function getLessonsForVocabLevel(level) {
  if (typeof VOCAB_DATA === "undefined" || !Array.isArray(VOCAB_DATA)) return [];
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

  let pool = VOCAB_DATA;
  if (level !== "ALL") {
    pool = pool.filter(v => v.level === level);
  }

  const map = new Map();
  pool.forEach(v => {
    if (v.lesson !== undefined && v.lesson !== null) {
      const key = String(v.lesson);
      if (!map.has(key)) {
        map.set(key, {
          id: key,
          num: typeof v.lesson === "number" ? v.lesson : 999,
          titleBn: v.lessonTitleBn || `অধ্যায় ${v.lesson}`,
          titleEn: v.lessonTitleEn || `Lesson ${v.lesson}`,
          count: 0
        });
      }
      map.get(key).count++;
    }
  });

  const list = Array.from(map.values()).sort((a, b) => a.num - b.num);
  return list.map(item => ({
    id: item.id,
    label: isBn ? (item.titleBn || `অধ্যায় ${item.id}`) : (item.titleEn || `Lesson ${item.id}`),
    count: item.count
  }));
}

function getVocabPoolCount(level, lesson) {
  if (typeof VOCAB_DATA === "undefined" || !Array.isArray(VOCAB_DATA)) return 0;
  let pool = VOCAB_DATA;
  if (level !== "ALL") {
    pool = pool.filter(v => v.level === level);
  }
  if (lesson !== "all") {
    pool = pool.filter(v => String(v.lesson) === String(lesson));
  }
  return pool.length;
}

function selectVocabLevel(lvl) {
  QuizState.vocabLevel = lvl;
  QuizState.vocabLesson = "all"; // Reset lesson on level change
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}

function selectVocabLesson(lesson) {
  QuizState.vocabLesson = lesson;
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}

function selectVocabMode(mode) {
  QuizState.vocabMode = mode;
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}


function handleMobileKanjiLevelChange(val) {
  if (val === "ALL") {
    QuizState.selectedLevels = ["JLPT N5", "JLPT N4", "JLPT N3", "JLPT N2", "JLPT N1", "JFT-A2"];
  } else if (val === "N5+N4") {
    QuizState.selectedLevels = ["JLPT N5", "JLPT N4"];
  } else if (val === "N5+JFT") {
    QuizState.selectedLevels = ["JLPT N5", "JFT-A2"];
  } else if (val === "N4+JFT") {
    QuizState.selectedLevels = ["JLPT N4", "JFT-A2"];
  } else {
    QuizState.selectedLevels = [val];
  }
  if (window.sound) window.sound.playClick();

  // Sync checkboxes if rendered
  document.querySelectorAll(".level-chip input[type='checkbox']").forEach(cb => {
    cb.checked = QuizState.selectedLevels.includes(cb.value);
    const parentChip = cb.closest(".level-chip");
    if (parentChip) parentChip.classList.toggle("checked", cb.checked);
  });
}

window.handleMobileKanjiLevelChange = handleMobileKanjiLevelChange;

function handleLevelCheckChange(checkbox) {
  const val = checkbox.value;
  if (checkbox.checked) {
    if (!QuizState.selectedLevels.includes(val)) {
      QuizState.selectedLevels.push(val);
    }
  } else {
    QuizState.selectedLevels = QuizState.selectedLevels.filter(l => l !== val);
    if (QuizState.selectedLevels.length === 0) {
      QuizState.selectedLevels = ["JLPT N5"];
      checkbox.checked = true;
    }
  }
  checkbox.parentElement.classList.toggle("checked", checkbox.checked);
  if (window.sound) window.sound.playClick();
}

function selectQuizMode(mode) {
  QuizState.quizMode = mode;
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}

function setQuestionCount(count) {
  QuizState.totalQuestions = count;
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}

// -------------------------------------------------------------
// START QUIZ DISPATCHER
// -------------------------------------------------------------
function startQuiz() {
  if (QuizState.category === "kanji") {
    startKanjiQuiz();
  } else {
    startVocabQuiz();
  }
}

// --- Kanji Quiz Execution ---
function startKanjiQuiz() {
  if (typeof KANJI_DATA === "undefined" || !Array.isArray(KANJI_DATA)) {
    alert("Kanji data is loading, please try again.");
    return;
  }

  let pool = KANJI_DATA.filter(k => 
    QuizState.selectedLevels.includes(k.level) || 
    (QuizState.selectedLevels.includes("JLPT N2") && k.level === "JLPT N1") ||
    (k.tags && k.tags.some(t => QuizState.selectedLevels.includes(t)))
  );

  if (pool.length === 0) {
    alert(AppState.currentLang === "bn" ? "নির্বাচিত লেভেলে এখনও কোনো কানজি যুক্ত করা হয়নি! দয়া করে অন্য লেভেল নির্বাচন করুন।" : "No Kanji available in the selected level(s). Please choose another level.");
    return;
  }

  pool = [...pool].sort(() => Math.random() - 0.5);
  const numQuestions = Math.min(QuizState.totalQuestions, pool.length);
  const selectedPool = pool.slice(0, numQuestions);

  QuizState.questions = selectedPool.map(targetKanji => {
    const otherKanji = KANJI_DATA.filter(k => k.id !== targetKanji.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [targetKanji, ...otherKanji].sort(() => Math.random() - 0.5);

    return {
      type: "kanji",
      target: targetKanji,
      options: options,
      mode: QuizState.quizMode
    };
  });

  initQuizRun();
}

// --- Vocabulary Quiz Execution (Level & Lesson Based) ---
function startVocabQuiz() {
  if (typeof VOCAB_DATA === "undefined" || !Array.isArray(VOCAB_DATA)) {
    alert("Vocabulary data is loading, please try again.");
    return;
  }

  let pool = VOCAB_DATA;
  if (QuizState.vocabLevel !== "ALL") {
    pool = pool.filter(v => v.level === QuizState.vocabLevel);
  }
  if (QuizState.vocabLesson !== "all") {
    pool = pool.filter(v => String(v.lesson) === String(QuizState.vocabLesson));
  }

  if (pool.length === 0) {
    alert(AppState.currentLang === "bn" ? "নির্বাচিত অধ্যায়ে এখনও কোনো শব্দ পাওয়া যায়নি! দয়া করে অন্য অধ্যায় নির্বাচন করুন।" : "No words found in the selected lesson. Please choose another lesson.");
    return;
  }

  pool = [...pool].sort(() => Math.random() - 0.5);
  const numQuestions = Math.min(QuizState.totalQuestions, pool.length);
  const selectedPool = pool.slice(0, numQuestions);

  QuizState.questions = selectedPool.map(targetWord => {
    // Distractors preferably from the same pool or VOCAB_DATA
    const candidateDistractors = pool.length >= 4 
      ? pool.filter(v => v.id !== targetWord.id)
      : VOCAB_DATA.filter(v => v.id !== targetWord.id);

    const otherWords = [...candidateDistractors].sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [targetWord, ...otherWords].sort(() => Math.random() - 0.5);

    return {
      type: "vocab",
      target: targetWord,
      options: options,
      mode: QuizState.vocabMode
    };
  });

  initQuizRun();
}

function initQuizRun() {
  QuizState.currentQuestionIndex = 0;
  QuizState.score = 0;
  QuizState.wrongCount = 0;
  QuizState.userAnswers = [];
  QuizState.isActive = true;

  if (window.sound) window.sound.playClick();
  renderActiveQuestion();
}

// -------------------------------------------------------------
// RENDER ACTIVE QUESTION (Supports Kanji & Vocabulary)
// -------------------------------------------------------------
function renderActiveQuestion() {
  const container = document.getElementById("quiz-main-container");
  if (!container || !QuizState.isActive) return;

  // Reset evaluation and debounce locks on new question render
  QuizState.isEvaluating = false;
  QuizState.isAdvancing = false;
  if (QuizState.autoAdvanceTimer) {
    clearTimeout(QuizState.autoAdvanceTimer);
    QuizState.autoAdvanceTimer = null;
  }

  if (QuizState.currentQuestionIndex >= QuizState.questions.length) {
    showQuizResults();
    return;
  }

  const q = QuizState.questions[QuizState.currentQuestionIndex];
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const progressPercent = ((QuizState.currentQuestionIndex) / QuizState.questions.length) * 100;

  let questionPromptHtml = "";
  let optionsHtml = "";

  if (q.type === "kanji") {
    // --- KANJI QUESTION ---
    if (q.mode === "kanji-to-meaning") {
      questionPromptHtml = `
        <div class="question-kanji-card">
          <div class="question-badge">${q.target.level}</div>
          <div class="question-kanji-char notranslate" translate="no">${q.target.kanji}</div>
          <button class="sound-prompt-btn" onclick="sound.speakKanji(QuizState.questions[QuizState.currentQuestionIndex].target)" title="উচ্চারণ শুনুন">
            🔊
          </button>
          <div class="question-prompt-text">${isBn ? "এই কানজিটির সঠিক উচ্চারণ ও অর্থ কোনটি?" : "What is the correct reading & meaning of this Kanji?"}</div>
        </div>
      `;

      optionsHtml = q.options.map((opt, i) => `
        <button class="quiz-option-btn" onclick="handleOptionSelect(${i}, '${opt.id}')">
          <div class="option-marker">${String.fromCharCode(65 + i)}</div>
          <div class="option-content">
            <div class="option-reading notranslate" translate="no">
              <span class="kana-badge">${opt.onyomi ? opt.onyomi.kana : ""}</span>
              <span class="kana-badge secondary">${opt.kunyomi ? opt.kunyomi.kana : ""}</span>
              <span class="romaji-label">(${opt.onyomi ? opt.onyomi.romaji : ""})</span>
            </div>
            <div class="option-meaning">${isBn ? opt.meaningBn : opt.meaningEn}</div>
          </div>
        </button>
      `).join("");
    } else {
      questionPromptHtml = `
        <div class="question-kanji-card">
          <div class="question-badge">${q.target.level}</div>
          <div class="question-meaning-header" style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); margin: 12px 0;">${isBn ? q.target.meaningBn : q.target.meaningEn}</div>
          <div class="question-prompt-text">${isBn ? "উপরের অর্থের সঠিক কানজি কোনটি নির্বাচন করুন:" : "Select the correct Kanji for this meaning:"}</div>
        </div>
      `;

      optionsHtml = q.options.map((opt, i) => `
        <button class="quiz-option-btn kanji-option" onclick="handleOptionSelect(${i}, '${opt.id}')">
          <div class="option-marker">${String.fromCharCode(65 + i)}</div>
          <div class="option-content-kanji" style="display: flex; align-items: center; justify-content: center; width: 100%;">
            <div class="option-kanji-char notranslate" translate="no" style="font-size: 2.3rem; font-weight: 900; line-height: 1.2;">${opt.kanji}</div>
          </div>
        </button>
      `).join("");
    }
  } else {
    // --- VOCABULARY QUESTION ---
    const lessonBadgeText = q.target.lesson ? (isBn ? `অধ্যায়-${q.target.lesson}` : `Lesson-${q.target.lesson}`) : "";

    if (q.mode === "word-to-meaning") {
      questionPromptHtml = `
        <div class="question-kanji-card question-vocab-card">
          <div class="question-badges-row">
            <span class="question-badge">${q.target.level}</span>
            ${lessonBadgeText ? `<span class="question-badge badge-lesson">${lessonBadgeText}</span>` : ""}
          </div>
          <div class="question-vocab-word notranslate" translate="no">${q.target.word}</div>
          <div class="question-vocab-reading notranslate" translate="no">
            ${q.target.furigana && q.target.furigana !== q.target.word ? `<span class="kana-badge">${q.target.furigana}</span>` : ""}
            <span class="romaji-label">(${q.target.romaji})</span>
          </div>
          <button class="sound-prompt-btn" onclick="sound.speakJapanese(QuizState.questions[QuizState.currentQuestionIndex].target.furigana || QuizState.questions[QuizState.currentQuestionIndex].target.word)" title="উচ্চারণ শুনুন">
            🔊
          </button>
          <div class="question-prompt-text">${isBn ? "এই জাপানি শব্দটির সঠিক বাংলা অর্থ কোনটি?" : "What is the correct meaning of this Japanese word?"}</div>
        </div>
      `;

      optionsHtml = q.options.map((opt, i) => `
        <button class="quiz-option-btn" onclick="handleOptionSelect(${i}, '${opt.id}')">
          <div class="option-marker">${String.fromCharCode(65 + i)}</div>
          <div class="option-content">
            <div class="option-meaning" style="font-size: 1.05rem; font-weight: 700;">${isBn ? opt.meaningBn : opt.meaningEn}</div>
            <div class="option-reading notranslate" translate="no" style="font-size: 0.84rem; color: var(--text-muted); margin-top: 2px;">
              ${opt.wordTypeBn ? `<span class="word-type-chip">${isBn ? opt.wordTypeBn : opt.wordTypeEn}</span>` : ""}
            </div>
          </div>
        </button>
      `).join("");
    } else {
      questionPromptHtml = `
        <div class="question-kanji-card question-vocab-card">
          <div class="question-badges-row">
            <span class="question-badge">${q.target.level}</span>
            ${lessonBadgeText ? `<span class="question-badge badge-lesson">${lessonBadgeText}</span>` : ""}
          </div>
          <div class="question-meaning-header" style="font-size: 1.65rem; color: var(--text-main); font-weight: 800; margin: 10px 0;">${isBn ? q.target.meaningBn : q.target.meaningEn}</div>
          <div class="question-reading-sub notranslate" translate="no">
            ${q.target.wordTypeBn ? `<span class="word-type-chip">${isBn ? q.target.wordTypeBn : q.target.wordTypeEn}</span>` : ""}
          </div>
          <div class="question-prompt-text">${isBn ? "উপরের অর্থের সঠিক জাপানি শব্দটি নির্বাচন করুন:" : "Select the correct Japanese word for this meaning:"}</div>
        </div>
      `;

      optionsHtml = q.options.map((opt, i) => {
        const kanaText = opt.furigana || opt.word;
        return `
        <button class="quiz-option-btn" onclick="handleOptionSelect(${i}, '${opt.id}')">
          <div class="option-marker">${String.fromCharCode(65 + i)}</div>
          <div class="option-content" style="display: flex; align-items: center; justify-content: center; width: 100%;">
            <div class="option-reading notranslate" translate="no" style="font-size: 1.35rem; font-weight: 800; color: var(--primary);">
              ${kanaText}
            </div>
          </div>
        </button>
      `;
      }).join("");
    }
  }

  container.innerHTML = `
    <div class="quiz-exam-card">
      <!-- Watermark stamp -->
      <!-- Progress Bar & Stats -->
      <div class="exam-status-bar">
        <div class="status-counter">
          ${q.type === "vocab" ? "📖 " : "🈁 "}
          ${isBn ? "প্রশ্ন" : "Question"} <strong>${QuizState.currentQuestionIndex + 1}</strong> / ${QuizState.questions.length}
        </div>
        <div class="status-controls-group">
          ${QuizState.currentQuestionIndex > 0 ? `
            <button type="button" class="quiz-prev-q-btn" onclick="prevQuizQuestion()" title="${isBn ? 'পূর্বের প্রশ্নে ফিরুন' : 'Go to Previous Question'}">
              ⬅ ${isBn ? "পূর্বের প্রশ্ন" : "Prev"}
            </button>
          ` : `
            <button type="button" class="quiz-exit-setup-btn" onclick="exitQuizToSetup()" title="${isBn ? 'কুইজ বন্ধ করে সেটআপে ফিরুন' : 'Exit to Setup'}">
              ↩ ${isBn ? "সেটআপে ফিরুন" : "Setup"}
            </button>
          `}
        </div>
        <div class="status-score-pills">
          <span class="score-pill correct">✔ ${QuizState.score}</span>
          <span class="score-pill wrong">✖ ${QuizState.wrongCount}</span>
        </div>
      </div>

      <div class="exam-progress-track">
        <div class="exam-progress-fill" style="width: ${progressPercent}%;"></div>
      </div>

      <!-- Question Prompt -->
      ${questionPromptHtml}

      <!-- Options Grid -->
      <div class="quiz-options-grid" id="quiz-options-group">
        ${optionsHtml}
      </div>

      <!-- Feedback / Next Bar -->
      <div id="quiz-feedback-bar" class="quiz-feedback-bar" style="display: none;"></div>
    </div>
  `;
}

function handleOptionSelect(btnIndex, chosenId) {
  // CRITICAL GUARD: strictly prevent multiple clicks, race conditions, or skipping
  if (!QuizState.isActive || QuizState.isEvaluating || QuizState.isAdvancing) return;
  QuizState.isEvaluating = true;

  if (QuizState.autoAdvanceTimer) {
    clearTimeout(QuizState.autoAdvanceTimer);
    QuizState.autoAdvanceTimer = null;
  }

  const q = QuizState.questions[QuizState.currentQuestionIndex];
  const isCorrect = chosenId === q.target.id;
  const buttons = document.querySelectorAll(".quiz-option-btn");

  // Disable all options and turn off pointer events immediately
  buttons.forEach(b => {
    b.disabled = true;
    b.style.pointerEvents = "none";
  });

  buttons.forEach((btn, idx) => {
    const opt = q.options[idx];
    if (opt.id === q.target.id) {
      btn.classList.add("correct-highlight");
    } else if (idx === btnIndex && !isCorrect) {
      btn.classList.add("wrong-highlight");
    }
  });

  QuizState.userAnswers.push({
    question: q.target,
    chosen: q.options[btnIndex],
    isCorrect: isCorrect,
    type: q.type
  });

  const feedbackBar = document.getElementById("quiz-feedback-bar");
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

  if (isCorrect) {
    QuizState.score++;
    if (window.sound) window.sound.playCorrect();
    if (window.celebration) window.celebration.fire("confetti", 25);
    if (window.progress && typeof window.progress.addXP === "function") {
      window.progress.addXP(20);
    }
    if (typeof updateGamificationUI === "function") updateGamificationUI();

    if (feedbackBar) {
      feedbackBar.className = "quiz-feedback-bar correct-bar";
      feedbackBar.innerHTML = `
        <div class="feedback-msg">
          <span class="icon">✨</span> <strong>${isBn ? "অসাধারণ! সঠিক উত্তর!" : "Excellent! Correct Answer!"}</strong>
        </div>
        <div class="feedback-actions-row" style="display:flex;gap:8px;align-items:center;">
          ${QuizState.currentQuestionIndex > 0 ? `<button type="button" class="quiz-prev-q-btn" onclick="prevQuizQuestion()" style="padding:6px 12px;">⬅ ${isBn ? "পূর্বের প্রশ্ন" : "Prev"}</button>` : ""}
          <button class="next-q-btn" onclick="advanceQuizQuestion()">${isBn ? "পরের প্রশ্ন ➡" : "Next Question ➡"}</button>
        </div>
      `;
      feedbackBar.style.display = "flex";
    }
  } else {
    QuizState.wrongCount++;
    if (window.sound) window.sound.playWrong();

    let correctText = "";
    if (q.type === "kanji") {
      correctText = isBn 
        ? `সঠিক উত্তর: <strong>${q.target.kanji}</strong> (${q.target.meaningBn})`
        : `Correct: <strong>${q.target.kanji}</strong> (${q.target.meaningEn})`;
    } else {
      correctText = isBn
        ? `সঠিক উত্তর: <strong>${q.target.word}</strong> (${q.target.meaningBn})`
        : `Correct: <strong>${q.target.word}</strong> (${q.target.meaningEn})`;
    }

    if (feedbackBar) {
      feedbackBar.className = "quiz-feedback-bar wrong-bar";
      feedbackBar.innerHTML = `
        <div class="feedback-msg">
          <span class="icon">💡</span> <strong>${isBn ? "ভুল হয়েছে!" : "Not quite!"}</strong> ${correctText}
        </div>
        <div class="feedback-actions-row" style="display:flex;gap:8px;align-items:center;">
          ${QuizState.currentQuestionIndex > 0 ? `<button type="button" class="quiz-prev-q-btn" onclick="prevQuizQuestion()" style="padding:6px 12px;">⬅ ${isBn ? "পূর্বের প্রশ্ন" : "Prev"}</button>` : ""}
          <button class="next-q-btn" onclick="advanceQuizQuestion()">${isBn ? "পরের প্রশ্ন ➡" : "Next Question ➡"}</button>
        </div>
      `;
      feedbackBar.style.display = "flex";
    }
  }

  // Auto advance after 2.6 seconds if still active on this question
  if (QuizState.autoAdvanceTimer) {
    clearTimeout(QuizState.autoAdvanceTimer);
  }
  QuizState.autoAdvanceTimer = setTimeout(() => {
    if (QuizState.isActive && QuizState.isEvaluating && !QuizState.isAdvancing && document.getElementById("quiz-feedback-bar")) {
      advanceQuizQuestion();
    }
  }, 2600);
}


function exitQuizToSetup() {
  if (QuizState.autoAdvanceTimer) {
    clearTimeout(QuizState.autoAdvanceTimer);
    QuizState.autoAdvanceTimer = null;
  }
  QuizState.isActive = false;
  if (window.sound) window.sound.playClick();
  renderQuizSetup();
}

function prevQuizQuestion() {
  if (!QuizState.isActive || QuizState.isAdvancing) return;

  if (QuizState.currentQuestionIndex <= 0) {
    exitQuizToSetup();
    return;
  }
  QuizState.isAdvancing = true;

  if (QuizState.autoAdvanceTimer) {
    clearTimeout(QuizState.autoAdvanceTimer);
    QuizState.autoAdvanceTimer = null;
  }
  QuizState.isEvaluating = false;

  const navBtns = document.querySelectorAll(".next-q-btn, .quiz-prev-q-btn");
  navBtns.forEach(b => {
    b.disabled = true;
    b.style.pointerEvents = "none";
  });

  // Revert recorded answer if any for the current or previous step
  if (QuizState.userAnswers.length > 0) {
    const lastAns = QuizState.userAnswers.pop();
    if (lastAns) {
      if (lastAns.isCorrect) {
        QuizState.score = Math.max(0, QuizState.score - 1);
        if (window.progress && typeof window.progress.addXP === "function") {
          window.progress.addXP(-20);
        }
      } else {
        QuizState.wrongCount = Math.max(0, QuizState.wrongCount - 1);
      }
      if (typeof updateGamificationUI === "function") updateGamificationUI();
    }
  }

  QuizState.currentQuestionIndex--;
  if (window.sound) window.sound.playClick();
  renderActiveQuestion();
}

window.exitQuizToSetup = exitQuizToSetup;
window.prevQuizQuestion = prevQuizQuestion;

function advanceQuizQuestion() {
  // CRITICAL GUARD: debounce lock prevents multiple clicks from skipping 2-3 questions
  if (!QuizState.isActive || QuizState.isAdvancing) return;
  QuizState.isAdvancing = true;

  if (QuizState.autoAdvanceTimer) {
    clearTimeout(QuizState.autoAdvanceTimer);
    QuizState.autoAdvanceTimer = null;
  }

  // Disable next button immediately
  const nextBtns = document.querySelectorAll(".next-q-btn, .quiz-prev-q-btn");
  nextBtns.forEach(b => {
    b.disabled = true;
    b.style.pointerEvents = "none";
  });

  QuizState.currentQuestionIndex++;
  renderActiveQuestion();
}

// -------------------------------------------------------------
// SHOW RESULTS
// -------------------------------------------------------------
function showQuizResults() {
  QuizState.isActive = false;
  const container = document.getElementById("quiz-main-container");
  if (!container) return;

  if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
    window.Analytics.trackFeature(QuizState.category === "kanji" ? "quiz_exam_kanji" : "quiz_exam_vocab");
  }

  const total = QuizState.questions.length;
  const accuracy = Math.round((QuizState.score / total) * 100);
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

  if (window.sound) window.sound.playFanfare();
  if (window.celebration) window.celebration.fire("sakura", 80);

  let gradeText = "";
  if (accuracy === 100) gradeText = isBn ? "👑 নিখুঁত পারফরম্যান্স! আপনি সত্যিকারের নিহোঙ্গো মাষ্টার!" : "👑 Perfect Score! True Japanese Master!";
  else if (accuracy >= 80) gradeText = isBn ? "🌟 অসাধারণ দক্ষতা! চমৎকার ফলাফল!" : "🌟 Excellent Job! Great mastery!";
  else if (accuracy >= 60) gradeText = isBn ? "👍 ভালো হয়েছে! আরো একটু অনুশীলনে আপনি সেরা হবেন!" : "👍 Good job! Keep practicing to master it!";
  else gradeText = isBn ? "💪 নিয়মিত অনুশীলনেই সাফল্য আসবে! আবার চেষ্টা করুন!" : "💪 Keep learning! Practice makes perfect!";

  container.innerHTML = `
    <div class="quiz-results-card">
      <!-- Watermark stamp -->
      <div class="results-header">
        <div class="trophy-icon">🏆</div>
        <h2 class="results-title">${isBn ? (QuizState.category === "kanji" ? "কানজি কুইজ পরীক্ষার ফলাফল" : "ভোকাবুলারি কুইজ পরীক্ষার ফলাফল") : "Quiz Exam Results"}</h2>
        <div class="grade-badge">${gradeText}</div>
      </div>

      <!-- Scoreboard grid -->
      <div class="results-stats-grid">
        <div class="stat-box">
          <div class="stat-number score-green">${QuizState.score}</div>
          <div class="stat-label">${isBn ? "সঠিক উত্তর" : "Correct"}</div>
        </div>
        <div class="stat-box">
          <div class="stat-number score-red">${QuizState.wrongCount}</div>
          <div class="stat-label">${isBn ? "ভুল উত্তর" : "Wrong"}</div>
        </div>
        <div class="stat-box">
          <div class="stat-number score-blue">${accuracy}%</div>
          <div class="stat-label">${isBn ? "নির্ভুলতার হার" : "Accuracy"}</div>
        </div>
        <div class="stat-box">
          <div class="stat-number score-gold">+${QuizState.score * 20}</div>
          <div class="stat-label">${isBn ? "অর্জিত XP" : "Earned XP"}</div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="results-actions">
        <button class="retake-quiz-btn" onclick="initQuizInterface()">
          🔄 ${isBn ? "আবার পরীক্ষা দিন" : "Retake Quiz"}
        </button>
        ${QuizState.category === "kanji" ? `
          <button class="back-learn-btn" onclick="document.getElementById('tab-learn').click()">
            📖 ${isBn ? "কানজি প্র্যাকটিসে ফিরে যান" : "Back to Kanji Practice"}
          </button>
        ` : `
          <button class="back-learn-btn" onclick="document.getElementById('tab-vocab').click()">
            📚 ${isBn ? "ভোকাবুলারি তালিকায় যান" : "Go to Vocabulary Hub"}
          </button>
        `}
      </div>

      <!-- Question Review Breakdown -->
      <div class="results-review-section">
        <h3 class="review-title">
          📋 ${isBn ? "প্রশ্নোত্তর পর্যালোচনা (Review Breakdown)" : "Question Review Breakdown"}
        </h3>
        <div class="review-items-list">
          ${QuizState.userAnswers.map((ans, idx) => {
            const isKanji = ans.type === "kanji";
            const mainText = isKanji ? ans.question.kanji : (ans.question.furigana || ans.question.word);
            const meaning = isBn ? ans.question.meaningBn : ans.question.meaningEn;
            const reading = isKanji 
              ? (ans.question.onyomi ? `${ans.question.onyomi.kana} / ${ans.question.kunyomi.kana}` : "")
              : (ans.question.romaji ? `(${ans.question.romaji})` : "");
            
            const chosenWordText = ans.chosen ? (ans.chosen.furigana || ans.chosen.word) : "";
            const chosenText = ans.chosen 
              ? (isKanji ? `${ans.chosen.kanji} (${isBn ? ans.chosen.meaningBn : ans.chosen.meaningEn})` : `${chosenWordText} (${isBn ? ans.chosen.meaningBn : ans.chosen.meaningEn})`)
              : "";

            return `
              <div class="review-item ${ans.isCorrect ? "review-correct" : "review-wrong"}">
                <div class="review-num">#${idx + 1}</div>
                <div class="review-kanji notranslate" translate="no">${mainText}</div>
                <div class="review-details">
                  <div class="review-meaning">
                    <strong>${meaning}</strong> 
                    <span class="reading">(${reading})</span>
                    <button class="audio-btn-sm" style="margin-left: 6px; padding: 2px 6px;" onclick="sound.speakJapanese('${mainText}')" title="উচ্চারণ শুনুন">🔊</button>
                  </div>
                  <div class="review-chosen">
                    ${ans.isCorrect 
                      ? `<span class="tag-correct">✔ ${isBn ? "আপনার উত্তর সঠিক ছিল" : "Your answer was correct"}</span>`
                      : `<span class="tag-wrong">✖ ${isBn ? "আপনি বেছে নিয়েছিলেন:" : "You chose:"} ${chosenText}</span>`
                    }
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function onQuizLanguageChange() {
  const container = document.getElementById("quiz-main-container");
  if (!container) return;

  if (QuizState.isActive) {
    renderActiveQuestion();
  } else {
    renderQuizSetup();
  }
}

window.onQuizLanguageChange = onQuizLanguageChange;
window.QuizEngine = {
  init: initQuizInterface,
  onLanguageChange: onQuizLanguageChange
};

window.QuizState = QuizState;
