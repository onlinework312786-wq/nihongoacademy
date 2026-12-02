/**
 * NIHONGO ACADEMY - Vocabulary & Chapter Quiz Engine
 * Developed & Designed By NIHONGO ACADEMY
 * 
 * Features:
 * 1. Level-wise (JFT-A2, JLPT N5, N4, N3, N2, N1) & Lesson-wise dropdown controls
 * 2. Prominent, large vocabulary word typography with kanji companion & native audio
 * 3. Bilingual formatting: 'অধ্যায়-১' when Bangla, 'LESSON-1' when English
 * 4. Interactive 3D Flashcard Practice Mode
 * 5. Chapter-wise Bilingual Quiz (Bangla & English options) with applause & sad sound feedback
 * 6. Instant search across Kanji, Kana, Romaji, Bangla and English meanings
 */

const VocabEngine = (function () {
  // Engine State
  const state = {
    currentLevel: "JLPT N5",
    currentLesson: 1,
    searchQuery: "",
    activeView: "list", // "list" | "flashcard" | "quiz"
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardItems: [],
    // Quiz state
    quiz: {
      isActive: false,
      isCompleted: false,
      optionLang: (typeof AppState !== "undefined" && AppState.currentLang === "en") ? "en" : "bn", // "bn" | "en" | "both"
      questionCount: 10,
      questions: [],
      currentIndex: 0,
      score: 0,
      wrongCount: 0,
      userAnswers: []
    }
  };

  // --------------------------------------------------------------------------
  // Core Data Access Helpers
  // --------------------------------------------------------------------------
  function getLevelConfig(level) {
    return VOCAB_LEVELS_CONFIG[level] || VOCAB_LEVELS_CONFIG["JLPT N5"];
  }

  function getAvailableLessons(level) {
    const config = getLevelConfig(level);
    return config.lessons || [];
  }

  function getLessonWords(level, lessonId) {
    return VOCAB_DATA.filter(item => {
      return item.level === level && String(item.lesson) === String(lessonId);
    });
  }

  function getFilteredWords() {
    let words = getLessonWords(state.currentLevel, state.currentLesson);
    const q = state.searchQuery.trim().toLowerCase();

    if (q) {
      // If user is searching, expand search to current level if current lesson has no matches
      const lessonMatches = words.filter(item => matchWord(item, q));
      if (lessonMatches.length > 0) {
        return lessonMatches;
      }
      // Level-wide search fallback
      return VOCAB_DATA.filter(item => item.level === state.currentLevel && matchWord(item, q));
    }

    return words;
  }

  function matchWord(item, q) {
    return (
      (item.word && item.word.toLowerCase().includes(q)) ||
      (item.kanji && item.kanji.toLowerCase().includes(q)) ||
      (item.furigana && item.furigana.toLowerCase().includes(q)) ||
      (item.romaji && item.romaji.toLowerCase().includes(q)) ||
      (item.meaningBn && item.meaningBn.toLowerCase().includes(q)) ||
      (item.meaningEn && item.meaningEn.toLowerCase().includes(q))
    );
  }

  // --------------------------------------------------------------------------
  // Initialization & Main Layout Routing
  // --------------------------------------------------------------------------
  function initInterface() {
    const container = document.getElementById("vocab-main-container");
    if (!container) return;

    if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
      window.Analytics.trackFeature("kanji_study", "Vocabulary Tab");
    }

    renderMainLayout();
  }

  function renderMainLayout() {
    const container = document.getElementById("vocab-main-container");
    if (!container) return;

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const availableLessons = getAvailableLessons(state.currentLevel);
    const currentLessonObj = availableLessons.find(l => String(l.id) === String(state.currentLesson)) || availableLessons[0] || { labelBn: "অধ্যায়-১", labelEn: "LESSON-1" };

    const words = getFilteredWords();

    container.innerHTML = `
      <div class="vocab-page-wrapper">
        
        <!-- Hero Header -->
        <div class="vocab-hero-card">
          <div class="vocab-hero-info">
            <div class="vocab-badge-pill">
              <span class="icon">🎌</span>
              <span>${isBn ? "লেসনভিত্তিক শব্দভাণ্ডার ও কুইজ" : "Lesson-wise Vocabulary & Quiz"}</span>
            </div>
            <h2 class="vocab-hero-title">
              <span class="icon">📚</span> ${isBn ? "জাপানি শব্দভাণ্ডার (Vocabulary)" : "Japanese Vocabulary Master"}
            </h2>
            <p class="vocab-hero-desc">
              ${isBn 
                ? "JLPT N5 থেকে N1 এবং JFT-A2 এর সকল অধ্যায়ের জাপানি শব্দ, হিরাগানা, কাঞ্জি, বাংলা ও ইংরেজি অর্থ, অডিও উচ্চারণ এবং প্রতিটি অধ্যায়ের ইন্টারেক্টিভ কুইজ।" 
                : "Comprehensive Japanese vocabulary for JLPT N5-N1 & JFT-A2 with Kanji, audio, dual-language translations and chapter-wise quizzes."}
            </p>
          </div>

          <div class="vocab-hero-stats">
            <div class="vocab-stat-box">
              <span class="stat-number" id="vocab-total-words-count">${words.length}</span>
              <span class="stat-label">${isBn ? "বর্তমান শব্দ" : "Current Words"}</span>
            </div>
            <div class="vocab-stat-box">
              <span class="stat-number">${availableLessons.length}</span>
              <span class="stat-label">${isBn ? "মোট অধ্যায়" : "Total Lessons"}</span>
            </div>
          </div>
        </div>


        <!-- Dynamic Content Body (List / Flashcard / Quiz) -->
        <div id="vocab-content-viewport" class="vocab-viewport-container">
          <!-- Rendered by renderActiveView() -->
        </div>

      </div>
    `;

    renderActiveView();
  }

  function renderActiveView() {
    const viewport = document.getElementById("vocab-content-viewport");
    if (!viewport) return;

    if (state.activeView === "list") {
      renderWordListView(viewport);
    } else if (state.activeView === "flashcard") {
      renderFlashcardView(viewport);
    } else if (state.activeView === "quiz") {
      renderQuizView(viewport);
    }
  }

  // --------------------------------------------------------------------------
  // View 1: Word List / Card Grid View
  // --------------------------------------------------------------------------
  function renderWordListView(viewport) {
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const words = getFilteredWords();
    const availableLessons = getAvailableLessons(state.currentLevel);
    const currentLessonObj = availableLessons.find(l => String(l.id) === String(state.currentLesson)) || { labelBn: "অধ্যায়-১", labelEn: "LESSON-1" };

    if (words.length === 0) {
      viewport.innerHTML = `
        <div class="vocab-empty-card">
          <div class="empty-icon">📂</div>
          <h3 class="empty-title">
            ${state.searchQuery 
              ? (isBn ? "কোনো শব্দ খুঁজে পাওয়া যায়নি" : "No vocabulary matching your search")
              : (isBn ? `${isBn ? currentLessonObj.labelBn : currentLessonObj.labelEn} এর শব্দভাণ্ডার শীঘ্রই যুক্ত করা হবে!` : "Vocabulary for this lesson will be added soon!")}
          </h3>
          <p class="empty-desc">
            ${state.searchQuery 
              ? (isBn ? "দয়া করে বানান পরীক্ষা করুন অথবা অন্য কোনো শব্দ দিয়ে অনুসন্ধান করুন।" : "Please check your spelling or search for another keyword.")
              : (isBn ? "আমরা নিয়মিতভাবে প্রতিটি লেসনের শব্দ যুক্ত করছি। আপনি অন্য কোনো লেসন নির্বাচন করতে পারেন।" : "We are continuously expanding lessons. Please feel free to select another lesson.")}
          </p>
          ${state.searchQuery ? `
            <button class="btn-primary" onclick="VocabEngine.clearSearch()">
              🔄 ${isBn ? "অনুসন্ধান রিসেট করুন" : "Reset Search"}
            </button>
          ` : `
            <button class="btn-primary" onclick="VocabEngine.selectLesson(1)">
              📖 ${isBn ? "অধ্যায়-১ এ যান" : "Go to LESSON-1"}
            </button>
          `}
        </div>
      `;
      return;
    }

    viewport.innerHTML = `
      <div class="vocab-list-header-row">
        <div class="lesson-headline">
          <h3 class="lesson-main-title">
            <span class="icon">📌</span> ${isBn ? currentLessonObj.labelBn : currentLessonObj.labelEn}
          </h3>
          <span class="lesson-words-badge">${words.length} ${isBn ? "টি শব্দ উপলব্ধ" : "words available"}</span>
        </div>
        <div class="lesson-actions">
          <button type="button" class="btn-toggle-all-examples" onclick="VocabEngine.toggleAllExamples()" title="${isBn ? 'সকল উদাহরণ বাক্য একসাথে খুলুন বা বন্ধ করুন' : 'Toggle all examples'}">
            💬 <span id="toggle-all-ex-label">${isBn ? "সকল বাক্য খুলুন" : "Expand All"}</span>
          </button>
          <button class="btn-lesson-quiz-quick" onclick="VocabEngine.switchView('quiz')">
            🎯 ${isBn ? "এই অধ্যায়ের কুইজ দিন" : "Take Lesson Quiz"}
          </button>
        </div>
      </div>

      <div class="vocab-cards-grid">
        ${words.map((item, idx) => {
          const typeBadgeText = isBn ? (item.wordTypeBn || item.wordType) : (item.wordTypeEn || item.wordType);
          const hasKanji = item.kanji && item.kanji !== item.word;

          return `
            <div class="vocab-card-item">
              
              <!-- Card Header: Large Vocabulary Word, Kanji Companion & Audio -->
              <div class="v-card-top">
                <div class="v-word-presentation">
                  <div class="v-word-main-row">
                    <span class="v-vocab-word-text notranslate" translate="no">${item.word}</span>
                    ${hasKanji ? `<span class="v-kanji-badge notranslate" translate="no">【${item.kanji}】</span>` : ""}
                    <button class="v-audio-play-btn" onclick="VocabEngine.speakWord('${escapeJsString(item.furigana || item.reading || item.word || item.kanji)}')" title="${isBn ? "উচ্চারণ শুনুন" : "Listen pronunciation"}">
                      🔊
                    </button>
                  </div>
                  <div class="v-romaji-sub notranslate" translate="no">${item.romaji || ""}</div>
                </div>

                <div class="v-type-badge-col">
                  <span class="v-type-pill ${item.wordType || "noun"}">${typeBadgeText}</span>
                  <span class="v-index-tag">#${idx + 1}</span>
                </div>
              </div>

              <!-- Meanings Row (Dynamic: Shows ONLY selected language) -->
              <div class="v-card-meanings">
                ${isBn ? `
                  <div class="meaning-item bangla">
                    <span class="lang-flag">🇧🇩</span>
                    <span class="meaning-text bangla-meaning"><strong>${item.meaningBn || ""}</strong></span>
                  </div>
                ` : `
                  <div class="meaning-item english">
                    <span class="lang-flag">🇬🇧</span>
                    <span class="meaning-text english-meaning"><strong>${item.meaningEn || ""}</strong></span>
                  </div>
                `}
              </div>

              <!-- Collapsible Example Sentences Dropdown (3-5 Examples with Audio) -->
              ${(() => {
                const exList = (Array.isArray(item.examples) && item.examples.length > 0)
                  ? item.examples
                  : (item.exampleJp ? [{ jp: item.exampleJp, romaji: item.exampleRomaji, bn: item.exampleBn, en: item.exampleEn }] : []);
                
                if (exList.length === 0) return "";
                
                return `
                  <details class="v-examples-dropdown">
                    <summary class="v-examples-summary">
                      <div class="summary-left">
                        <span class="summary-icon">💬</span>
                        <span class="summary-title">${isBn ? `উদাহরণ বাক্যসমূহ (${exList.length}টি)` : `Example Sentences (${exList.length})`}</span>
                      </div>
                      <div class="summary-toggle-btn">
                        <span class="toggle-text-closed">${isBn ? "দেখুন" : "Show"}</span>
                        <span class="toggle-text-open">${isBn ? "লুকান" : "Hide"}</span>
                        <span class="summary-chevron">▾</span>
                      </div>
                    </summary>
                    <div class="v-example-sentence-box">
                      <div class="ex-sentences-list">
                        ${exList.map((ex, exIdx) => `
                          <div class="ex-sentence-item">
                            <div class="ex-jp-row">
                              <span class="ex-num-badge notranslate" translate="no">#${exIdx + 1}</span>
                              <span class="ex-jp notranslate" translate="no">${ex.jp || ""}</span>
                              <button type="button" class="v-audio-sentence-btn" data-sentence="${escapeHtml(ex.jp || '')}" onclick="VocabEngine.speakWord(this.getAttribute('data-sentence'))" title="${isBn ? 'সম্পূর্ণ বাক্য শুনুন' : 'Listen Full Sentence'}" aria-label="${isBn ? 'সম্পূর্ণ বাক্য শুনুন' : 'Listen Full Sentence'}">
                                🔊
                              </button>
                            </div>
                            <div class="ex-romaji notranslate" translate="no">${ex.romaji || ""}</div>
                            ${isBn ? `
                              <div class="ex-meaning-bn"><span class="lang-flag-sm">🇧🇩</span> ${ex.bn || ""}</div>
                            ` : `
                              <div class="ex-meaning-en"><span class="lang-flag-sm">🇬🇧</span> ${ex.en || ""}</div>
                            `}
                          </div>
                        `).join("")}
                      </div>
                    </div>
                  </details>
                `;
              })()}

            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 2: Interactive 3D Flashcard Practice Mode
  // --------------------------------------------------------------------------
  function renderFlashcardView(viewport) {
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const words = getFilteredWords();

    if (words.length === 0) {
      renderWordListView(viewport);
      return;
    }

    state.flashcardItems = words;
    if (state.flashcardIndex >= words.length) state.flashcardIndex = 0;
    const current = words[state.flashcardIndex];
    const total = words.length;
    const progressPercent = Math.round(((state.flashcardIndex + 1) / total) * 100);
    const hasKanji = current.kanji && current.kanji !== current.word;

    viewport.innerHTML = `
      <div class="flashcard-container-view">
        
        <!-- Controls Top -->
        <div class="flashcard-status-bar">
          <div class="fc-counter-badge">
            <span class="icon">🗂️</span> ${isBn ? "কার্ড" : "Card"} <strong>${state.flashcardIndex + 1}</strong> / ${total}
          </div>
          <div class="fc-progress-track">
            <div class="fc-progress-fill" style="width: ${progressPercent}%;"></div>
          </div>
          <button class="btn-fc-shuffle" onclick="VocabEngine.shuffleFlashcards()" title="${isBn ? "শাফল করুন" : "Shuffle"}">
            🔀 ${isBn ? "শাফল" : "Shuffle"}
          </button>
        </div>

        <!-- 3D Interactive Flip Card -->
        <div class="flashcard-scene" onclick="VocabEngine.flipFlashcard()">
          <div class="flashcard-3d-box ${state.flashcardFlipped ? "is-flipped" : ""}">
            
            <!-- Front Face: Large Vocabulary Word, Romaji & Native Pronunciation -->
            <div class="fc-face fc-front">
              <div class="fc-face-badge">
                <span>${current.wordTypeBn || current.wordType}</span>
                <span class="tap-hint">👆 ${isBn ? "অর্থ ও বাক্য দেখতে চাপুন" : "Click to flip"}</span>
              </div>
              <div class="fc-center-content">
                <div class="fc-vocab-word notranslate" translate="no">${current.word}</div>
                ${hasKanji ? `<div class="fc-kanji-sub">【${current.kanji}】</div>` : ""}
                <div class="fc-romaji">${current.romaji}</div>
              </div>
              <div class="fc-bottom-audio" onclick="event.stopPropagation(); VocabEngine.speakWord('${escapeJsString(current.furigana || current.reading || current.word || current.kanji)}')">
                <button class="btn-fc-audio">🔊 ${isBn ? "শব্দের উচ্চারণ শুনুন" : "Listen Pronunciation"}</button>
              </div>
            </div>

            <!-- Back Face: Meanings & Example Sentence Audio -->
            <div class="fc-face fc-back">
              <div class="fc-face-badge">
                <span>${isBn ? "বাংলা অর্থ" : "English Meaning"}</span>
                <span class="tap-hint">🔄 ${isBn ? "সামনে যেতে চাপুন" : "Click to flip back"}</span>
              </div>
              <div class="fc-center-content back-details">
                ${isBn ? `
                  <div class="fc-meaning-bn">🇧🇩 <strong>${current.meaningBn || ""}</strong></div>
                ` : `
                  <div class="fc-meaning-en">🇬🇧 <strong>${current.meaningEn || ""}</strong></div>
                `}
                
                ${(() => {
                  const fcList = (Array.isArray(current.examples) && current.examples.length > 0)
                    ? current.examples
                    : (current.exampleJp ? [{ jp: current.exampleJp, romaji: current.exampleRomaji, bn: current.exampleBn, en: current.exampleEn }] : []);
                  
                  if (fcList.length === 0) return "";
                  
                  return `
                    <details class="fc-examples-dropdown" onclick="event.stopPropagation()">
                      <summary class="fc-examples-summary">
                        <span>💬 ${isBn ? `উদাহরণ বাক্যসমূহ (${fcList.length}টি)` : `Example Sentences (${fcList.length})`}</span>
                        <span class="fc-summary-chevron">▾</span>
                      </summary>
                      <div class="fc-examples-container">
                        ${fcList.map((ex, exIdx) => `
                          <div class="fc-example-card">
                            <div class="fc-ex-top">
                              <span class="fc-ex-badge notranslate" translate="no">#${exIdx + 1}</span>
                              <div class="fc-ex-jp notranslate" translate="no">${ex.jp || ""}</div>
                              <button type="button" class="btn-ex-speak-mini" data-sentence="${escapeHtml(ex.jp || '')}" onclick="event.stopPropagation(); VocabEngine.speakWord(this.getAttribute('data-sentence'))" title="${isBn ? 'বাক্য শুনুন' : 'Listen sentence'}">
                                🔊
                              </button>
                            </div>
                            <div class="fc-ex-romaji notranslate" translate="no">${ex.romaji || ""}</div>
                            ${isBn ? `
                              <div class="fc-ex-bn">🇧🇩 ${ex.bn || ""}</div>
                            ` : `
                              <div class="fc-ex-en">🇬🇧 ${ex.en || ""}</div>
                            `}
                          </div>
                        `).join("")}
                      </div>
                    </details>
                  `;
                })()}
              </div>

              <!-- Back Audio: Plays Example Sentence as requested! -->
              <div class="fc-bottom-audio" onclick="event.stopPropagation(); VocabEngine.speakWord('${escapeJsString(current.exampleJp || current.word || current.kanji)}')">
                <button class="btn-fc-audio sentence-audio-btn">
                  🔊 ${current.exampleJp ? (isBn ? "বাক্যের উচ্চারণ শুনুন" : "Listen Sentence") : (isBn ? "উচ্চারণ শুনুন" : "Listen Audio")}
                </button>
              </div>
            </div>

          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="flashcard-nav-controls">
          <button class="btn-fc-nav" onclick="VocabEngine.prevFlashcard()">
            ⬅ ${isBn ? "আগের কার্ড" : "Previous"}
          </button>
          <button class="btn-fc-flip-btn" onclick="VocabEngine.flipFlashcard()">
            🔄 ${isBn ? "কার্ড উল্টান (Flip)" : "Flip Card"}
          </button>
          <button class="btn-fc-nav primary" onclick="VocabEngine.nextFlashcard()">
            ${isBn ? "পরের কার্ড" : "Next"} ➔
          </button>
        </div>

      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 3: Chapter-wise Bilingual Quiz Engine (বাংলা ও ইংরেজি অপশন সহ)
  // --------------------------------------------------------------------------
  function renderQuizView(viewport) {
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const words = getFilteredWords();

    if (words.length < 4) {
      viewport.innerHTML = `
        <div class="vocab-empty-card">
          <div class="empty-icon">⚠️</div>
          <h3 class="empty-title">${isBn ? "কুইজের জন্য পর্যাপ্ত শব্দ নেই" : "Not Enough Words for Quiz"}</h3>
          <p class="empty-desc">
            ${isBn ? "কুইজ শুরু করার জন্য এই লেসনে কমপক্ষে ৪টি শব্দ প্রয়োজন। দয়া করে অধ্যায়-১ বা অন্য কোনো সক্রিয় লেসন নির্বাচন করুন।" : "At least 4 words are required to generate a quiz. Please select Lesson 1 or another completed lesson."}
          </p>
          <button class="btn-primary" onclick="VocabEngine.selectLesson(1)">
            📖 ${isBn ? "অধ্যায়-১ এ যান" : "Go to LESSON-1"}
          </button>
        </div>
      `;
      return;
    }

    // If quiz is not active, render Quiz Setup Screen
    if (!state.quiz.isActive && !state.quiz.isCompleted) {
      renderQuizSetupScreen(viewport, words, isBn);
      return;
    }

    // If quiz is completed, render Results Screen
    if (state.quiz.isCompleted) {
      renderQuizResultsScreen(viewport, isBn);
      return;
    }

    // Otherwise render Active Quiz Question
    renderActiveQuizQuestion(viewport, isBn);
  }

  function renderQuizSetupScreen(viewport, words, isBn) {
    const availableLessons = getAvailableLessons(state.currentLevel);
    const currentLessonObj = availableLessons.find(l => String(l.id) === String(state.currentLesson)) || { labelBn: "অধ্যায়-১", labelEn: "LESSON-1" };

    viewport.innerHTML = `
      <div class="v-quiz-setup-card">
        
        <div class="v-quiz-setup-header">
          <div class="setup-icon-badge">🎯</div>
          <h2 class="v-quiz-setup-title">
            ${isBn ? `${currentLessonObj.labelBn} এর শব্দভাণ্ডার কুইজ` : `${currentLessonObj.labelEn} Vocabulary Quiz`}
          </h2>
          <p class="v-quiz-setup-subtitle">
            ${isBn 
              ? "এই অধ্যায়ের শব্দগুলো যাচাই করুন। সঠিক উত্তরে হাততালি ও XP পয়েন্ট পাবেন!" 
              : "Test your retention of this lesson's vocabulary. Earn XP and celebrate correct answers!"}
          </p>
        </div>

        <div class="v-quiz-config-grid">
          
          <!-- Language Option Selector (বাংলা / ইংরেজি / উভয়ই) -->
          <div class="config-box">
            <label class="config-label">
              🌐 ${isBn ? "কুইজের অপশন ভাষা নির্বাচন করুন:" : "Select Option Language Mode:"}
            </label>
            <div class="lang-mode-picker">
              <button class="lang-chip-btn ${state.quiz.optionLang === "both" ? "selected" : ""}" onclick="VocabEngine.setQuizLangMode('both')">
                <span class="flag">🌐</span>
                <span class="txt">${isBn ? "উভয়ই (বাংলা + English)" : "Bilingual (Bangla + English)"}</span>
              </button>
              <button class="lang-chip-btn ${state.quiz.optionLang === "bn" ? "selected" : ""}" onclick="VocabEngine.setQuizLangMode('bn')">
                <span class="flag">🇧🇩</span>
                <span class="txt">${isBn ? "শুধুমাত্র বাংলা অর্থ" : "Bangla Only"}</span>
              </button>
              <button class="lang-chip-btn ${state.quiz.optionLang === "en" ? "selected" : ""}" onclick="VocabEngine.setQuizLangMode('en')">
                <span class="flag">🇬🇧</span>
                <span class="txt">${isBn ? "শুধুমাত্র English Meaning" : "English Only"}</span>
              </button>
            </div>
          </div>

          <!-- Question Count Selector -->
          <div class="config-box">
            <label class="config-label">
              📝 ${isBn ? "প্রশ্নের সংখ্যা:" : "Number of Questions:"}
            </label>
            <div class="q-count-picker">
              ${[5, 10, Math.min(20, words.length)].map(count => {
                const isSel = state.quiz.questionCount === count;
                return `
                  <button class="count-chip-btn ${isSel ? "selected" : ""}" onclick="VocabEngine.setQuizQuestionCount(${count})">
                    ${count} ${isBn ? "টি প্রশ্ন" : "Questions"}
                  </button>
                `;
              }).join("")}
            </div>
          </div>

        </div>

        <div class="v-quiz-setup-footer">
          <button class="btn-start-v-quiz" onclick="VocabEngine.startQuiz()">
            🚀 ${isBn ? "কুইজ শুরু করুন" : "Start Chapter Quiz"}
          </button>
        </div>

      </div>
    `;
  }

  function startQuiz() {
    const words = getFilteredWords();
    if (words.length < 4) return;

    // Shuffle pool
    const shuffled = [...words].sort(() => 0.5 - Math.random());
    const count = Math.min(state.quiz.questionCount, shuffled.length);
    const selected = shuffled.slice(0, count);

    // Generate 4-choice questions
    state.quiz.questions = selected.map((target, idx) => {
      // Pick 3 distractors from same level
      const otherWords = VOCAB_DATA.filter(w => w.id !== target.id).sort(() => 0.5 - Math.random()).slice(0, 3);
      const options = [target, ...otherWords].sort(() => 0.5 - Math.random());
      
      // Question type alternating:
      // Type 1: Show Japanese -> Pick meaning
      // Type 2: Show meaning -> Pick Japanese
      const isReverse = idx % 2 === 1;

      return {
        target,
        options,
        isReverse,
        correctIndex: options.findIndex(o => o.id === target.id)
      };
    });

    state.quiz.isActive = true;
    state.quiz.isCompleted = false;
    state.quiz.currentIndex = 0;
    state.quiz.score = 0;
    state.quiz.wrongCount = 0;
    state.quiz.userAnswers = [];

    if (window.sound) window.sound.playClick();
    renderActiveView();
  }

  function renderActiveQuizQuestion(viewport, isBn) {
    const q = state.quiz.questions[state.quiz.currentIndex];
    if (!q) return;

    const total = state.quiz.questions.length;
    const currentNum = state.quiz.currentIndex + 1;
    const progressPercent = Math.round((currentNum / total) * 100);

    const target = q.target;
    const isReverse = q.isReverse;
    const langMode = state.quiz.optionLang;

    // Construct prompt
    let promptTitle = "";
    let promptWord = "";
    let promptSub = "";

    if (!isReverse) {
      promptTitle = isBn ? "নিচের জাপানি শব্দটির সঠিক অর্থ নির্বাচন করুন:" : "Choose the correct translation for the Japanese word:";
      promptWord = target.word;
      promptSub = (target.kanji && target.kanji !== target.word) ? `【${target.kanji}】 ${target.romaji}` : target.romaji;
    } else {
      promptTitle = isBn ? "নিচের অর্থের সঠিক জাপানি শব্দটি নির্বাচন করুন:" : "Choose the correct Japanese word for this meaning:";
      if (langMode === "bn") {
        promptWord = target.meaningBn;
      } else if (langMode === "en") {
        promptWord = target.meaningEn;
      } else {
        promptWord = `${target.meaningBn} (${target.meaningEn})`;
      }
      promptSub = target.wordTypeBn || target.wordType;
    }

    viewport.innerHTML = `
      <div class="v-quiz-active-card">
        
        <!-- Status Bar -->
        <div class="v-quiz-status-bar">
          <div class="status-left">
            <span class="icon">🎯</span> ${isBn ? "প্রশ্ন" : "Question"} <strong>${currentNum}</strong> / ${total}
          </div>
          <div class="v-quiz-pills">
            <span class="pill correct">✔ ${state.quiz.score}</span>
            <span class="pill wrong">✖ ${state.quiz.wrongCount}</span>
          </div>
        </div>

        <div class="v-quiz-progress-track">
          <div class="v-quiz-progress-fill" style="width: ${progressPercent}%;"></div>
        </div>

        <!-- Question Box -->
        <div class="v-quiz-prompt-box">
          <div class="prompt-instruction">${promptTitle}</div>
          <div class="prompt-main-word">
            <span class="word-text">${promptWord}</span>
            ${!isReverse ? `
              <button class="btn-prompt-audio" onclick="VocabEngine.speakWord('${escapeJsString(target.furigana || target.reading || target.word || target.kanji)}')">
                🔊
              </button>
            ` : ""}
          </div>
          <div class="prompt-sub-text">${promptSub}</div>
        </div>

        <!-- 4 Options Grid -->
        <div class="v-quiz-options-grid" id="v-quiz-options-group">
          ${q.options.map((opt, optIdx) => {
            let optionText = "";
            let optionSub = "";

            if (!isReverse) {
              if (langMode === "bn") {
                optionText = opt.meaningBn;
              } else if (langMode === "en") {
                optionText = opt.meaningEn;
              } else {
                optionText = opt.meaningBn;
                optionSub = opt.meaningEn;
              }
            } else {
              optionText = opt.word;
              optionSub = (opt.kanji && opt.kanji !== opt.word) ? `【${opt.kanji}】 ${opt.romaji}` : opt.romaji;
            }

            return `
              <button class="v-quiz-opt-btn" onclick="VocabEngine.selectQuizOption(${optIdx}, '${opt.id}')">
                <span class="opt-key-circle">${String.fromCharCode(65 + optIdx)}</span>
                <div class="opt-text-wrap">
                  <div class="opt-main-text">${optionText}</div>
                  ${optionSub ? `<div class="opt-sub-text">${optionSub}</div>` : ""}
                </div>
              </button>
            `;
          }).join("")}
        </div>

        <!-- Feedback Bar -->
        <div id="v-quiz-feedback-bar" class="v-quiz-feedback-bar" style="display: none;"></div>

      </div>
    `;
  }

  function selectQuizOption(optIdx, chosenId) {
    const q = state.quiz.questions[state.quiz.currentIndex];
    if (!q) return;

    const isCorrect = chosenId === q.target.id;
    const buttons = document.querySelectorAll(".v-quiz-opt-btn");

    // Disable all options to prevent double-click
    buttons.forEach(b => b.disabled = true);

    // Highlight correct & wrong options
    buttons.forEach((btn, idx) => {
      const opt = q.options[idx];
      if (opt.id === q.target.id) {
        btn.classList.add("correct-highlight");
      } else if (idx === optIdx && !isCorrect) {
        btn.classList.add("wrong-highlight");
      }
    });

    state.quiz.userAnswers.push({
      question: q.target,
      chosen: q.options[optIdx],
      isCorrect: isCorrect
    });

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const feedbackBar = document.getElementById("v-quiz-feedback-bar");

    if (isCorrect) {
      state.quiz.score++;
      if (window.sound && typeof window.sound.playCorrect === "function") {
        window.sound.playCorrect(); // Authentic Clapping/Applause sound!
      }
      if (window.celebration && typeof window.celebration.fire === "function") {
        window.celebration.fire("confetti", 20);
      }
      if (window.progress && typeof window.progress.addXP === "function") {
        window.progress.addXP(15);
      }

      if (feedbackBar) {
        feedbackBar.className = "v-quiz-feedback-bar correct-bar";
        feedbackBar.innerHTML = `
          <div class="feedback-msg">
            <span class="icon">👏</span> <strong>${isBn ? "দারুণ! সঠিক উত্তর!" : "Bravo! Correct Answer!"}</strong>
          </div>
          <button class="btn-feedback-next" onclick="VocabEngine.advanceQuiz()">${isBn ? "পরের প্রশ্ন ➔" : "Next Question ➔"}</button>
        `;
        feedbackBar.style.display = "flex";
      }
    } else {
      state.quiz.wrongCount++;
      if (window.sound && typeof window.sound.playWrong === "function") {
        window.sound.playWrong(); // Sad trombone wah-wah sound!
      }

      if (feedbackBar) {
        feedbackBar.className = "v-quiz-feedback-bar wrong-bar";
        feedbackBar.innerHTML = `
          <div class="feedback-msg">
            <span class="icon">💡</span> <strong>${isBn ? "ভুল হয়েছে!" : "Not quite!"}</strong> 
            ${isBn ? `সঠিক উত্তর: <strong>${q.target.word}</strong> (${q.target.meaningBn})` : `Correct: <strong>${q.target.word}</strong> (${q.target.meaningEn})`}
          </div>
          <button class="btn-feedback-next" onclick="VocabEngine.advanceQuiz()">${isBn ? "পরের প্রশ্ন ➔" : "Next Question ➔"}</button>
        `;
        feedbackBar.style.display = "flex";
      }
    }

    // Auto advance after 2.2 seconds if user doesn't click next
    setTimeout(() => {
      if (state.quiz.isActive && !state.quiz.isCompleted && document.getElementById("v-quiz-feedback-bar")) {
        advanceQuiz();
      }
    }, 2200);
  }

  function advanceQuiz() {
    if (!state.quiz.isActive) return;

    if (state.quiz.currentIndex < state.quiz.questions.length - 1) {
      state.quiz.currentIndex++;
      renderActiveView();
    } else {
      // Completed!
      state.quiz.isActive = false;
      state.quiz.isCompleted = true;
      if (window.sound && typeof window.sound.playFanfare === "function") {
        window.sound.playFanfare();
      }
      renderActiveView();
    }
  }

  function renderQuizResultsScreen(viewport, isBn) {
    const total = state.quiz.questions.length;
    const score = state.quiz.score;
    const percent = Math.round((score / total) * 100);
    const xpEarned = score * 15;

    let gradeTitle = "";
    let gradeIcon = "";

    if (percent >= 90) {
      gradeTitle = isBn ? "অসাধারণ ফলাফল! আপনি একজন ভোকাবুলারি মাস্টার!" : "Outstanding! You are a Vocabulary Master!";
      gradeIcon = "🏆";
    } else if (percent >= 70) {
      gradeTitle = isBn ? "খুব ভালো হয়েছে! আর একটু রিভিশন করলেই পূর্ণ নম্বর পাবেন!" : "Great job! A quick revision will make it perfect!";
      gradeIcon = "🌟";
    } else {
      gradeTitle = isBn ? "অনুশীলন চালিয়ে যান! ফ্ল্যাশকার্ড দেখে আবার কুইজ দিন!" : "Keep practicing! Review flashcards and retry!";
      gradeIcon = "💪";
    }

    viewport.innerHTML = `
      <div class="v-quiz-results-card">
        
        <div class="results-hero">
          <div class="results-icon">${gradeIcon}</div>
          <h2 class="results-title">${gradeTitle}</h2>
          <p class="results-subtitle">
            ${isBn ? `আপনি ${total}টি প্রশ্নের মধ্যে ${score}টি সঠিক উত্তর দিয়েছেন।` : `You scored ${score} out of ${total} questions correctly.`}
          </p>
        </div>

        <div class="results-metrics-grid">
          <div class="res-metric-pill">
            <span class="res-val">${percent}%</span>
            <span class="res-lbl">${isBn ? "সফলতার হার" : "Accuracy"}</span>
          </div>
          <div class="res-metric-pill correct">
            <span class="res-val">✔ ${score}</span>
            <span class="res-lbl">${isBn ? "সঠিক উত্তর" : "Correct"}</span>
          </div>
          <div class="res-metric-pill wrong">
            <span class="res-val">✖ ${state.quiz.wrongCount}</span>
            <span class="res-lbl">${isBn ? "ভুল উত্তর" : "Wrong"}</span>
          </div>
          <div class="res-metric-pill xp">
            <span class="res-val">+${xpEarned}</span>
            <span class="res-lbl">${isBn ? "XP অর্জিত" : "XP Earned"}</span>
          </div>
        </div>

        <!-- Review Mistakes / Answers List -->
        <div class="results-review-card">
          <h3 class="review-title">📋 ${isBn ? "উত্তর পর্যালোচনা (Answer Review):" : "Answer Review:"}</h3>
          <div class="review-items-list">
            ${state.quiz.userAnswers.map((ans, idx) => {
              const q = ans.question;
              return `
                <div class="review-row ${ans.isCorrect ? "correct" : "wrong"}">
                  <span class="review-status-badge">${ans.isCorrect ? "✔" : "✖"}</span>
                  <div class="review-content">
                    <div class="review-word-jp">
                      <strong>${q.word}</strong> ${(q.kanji && q.kanji !== q.word) ? `【${q.kanji}】` : ""} — <em>${q.romaji}</em>
                    </div>
                    <div class="review-meanings">
                      <span>🇧🇩 ${q.meaningBn}</span> | <span>🇬🇧 ${q.meaningEn}</span>
                    </div>
                  </div>
                  <button class="review-audio-btn" onclick="VocabEngine.speakWord('${escapeJsString(q.furigana || q.reading || q.word || q.kanji)}')">
                    🔊
                  </button>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="results-actions-row">
          <button class="btn-primary" onclick="VocabEngine.startQuiz()">
            🔄 ${isBn ? "পুনরায় কুইজ দিন" : "Retake Quiz"}
          </button>
          <button class="btn-secondary-vocab" onclick="VocabEngine.switchView('list')">
            📖 ${isBn ? "শব্দ তালিকায় ফিরুন" : "Back to Word List"}
          </button>
          <button class="btn-secondary-vocab" onclick="VocabEngine.switchView('flashcard')">
            🗂️ ${isBn ? "ফ্ল্যাশকার্ড প্র্যাকটিস" : "Practice Flashcards"}
          </button>
        </div>

      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Flashcard Interactivity Helpers
  // --------------------------------------------------------------------------
  function flipFlashcard() {
    state.flashcardFlipped = !state.flashcardFlipped;
    const card3d = document.querySelector(".flashcard-3d-box");
    if (card3d) {
      card3d.classList.toggle("is-flipped", state.flashcardFlipped);
    }
    if (window.sound) window.sound.playClick();
  }

  function nextFlashcard() {
    state.flashcardFlipped = false;
    state.flashcardIndex = (state.flashcardIndex + 1) % state.flashcardItems.length;
    renderActiveView();
    if (window.sound) window.sound.playClick();
  }

  function prevFlashcard() {
    state.flashcardFlipped = false;
    state.flashcardIndex = (state.flashcardIndex - 1 + state.flashcardItems.length) % state.flashcardItems.length;
    renderActiveView();
    if (window.sound) window.sound.playClick();
  }

  function shuffleFlashcards() {
    state.flashcardFlipped = false;
    state.flashcardItems.sort(() => 0.5 - Math.random());
    state.flashcardIndex = 0;
    renderActiveView();
    if (window.sound) window.sound.playClick();
  }

  // --------------------------------------------------------------------------
  // Audio & Helper Functions (Native Japanese Pronunciation)
  // --------------------------------------------------------------------------
  function speakWord(text) {
    if (!text) return;
    if (window.sound && typeof window.sound.speakJapanese === "function") {
      window.sound.speakJapanese(text);
    }
    if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
      window.Analytics.trackFeature("pronunciation_audio");
    }
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeJsString(str) {
    if (!str) return "";
    return str.replace(/'/g, "\\'").replace(/"/g, '\\"');
  }

  // --------------------------------------------------------------------------
  // User Actions (Level, Lesson, Search, View, Language Toggle)
  // --------------------------------------------------------------------------
  function selectLevel(levelKey) {
    state.currentLevel = levelKey;
    allExamplesExpanded = false;
    const available = getAvailableLessons(levelKey);
    state.currentLesson = available.length > 0 ? available[0].id : 1;
    state.searchQuery = "";
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    state.quiz.isActive = false;
    state.quiz.isCompleted = false;

    if (window.sound) window.sound.playClick();
    renderMainLayout();
  }

  function selectLesson(lessonId) {
    state.currentLesson = lessonId;
    allExamplesExpanded = false;
    state.searchQuery = "";
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    state.quiz.isActive = false;
    state.quiz.isCompleted = false;

    if (window.sound) window.sound.playClick();
    renderMainLayout();
  }

  function switchView(viewName) {
    state.activeView = viewName;
    state.flashcardFlipped = false;
    if (viewName !== "quiz") {
      state.quiz.isActive = false;
      state.quiz.isCompleted = false;
    }
    if (window.sound) window.sound.playClick();
    renderMainLayout();
  }

  let allExamplesExpanded = false;

  function toggleAllExamples() {
    allExamplesExpanded = !allExamplesExpanded;
    if (window.sound) window.sound.playClick();
    const detailsList = document.querySelectorAll(".v-examples-dropdown");
    detailsList.forEach(d => {
      d.open = allExamplesExpanded;
    });
    const label = document.getElementById("toggle-all-ex-label");
    if (label) {
      const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
      label.textContent = allExamplesExpanded
        ? (isBn ? "সকল বাক্য লুকান" : "Collapse All")
        : (isBn ? "সকল বাক্য খুলুন" : "Expand All");
    }
  }

  function onSearchInput(val) {
    state.searchQuery = val;
    renderActiveView();
    const countEl = document.getElementById("vocab-total-words-count");
    if (countEl) {
      countEl.textContent = getFilteredWords().length;
    }
  }

  function clearSearch() {
    state.searchQuery = "";
    const input = document.getElementById("vocab-search-input");
    if (input) input.value = "";
    renderActiveView();
    const countEl = document.getElementById("vocab-total-words-count");
    if (countEl) {
      countEl.textContent = getFilteredWords().length;
    }
  }

  function setQuizLangMode(mode) {
    state.quiz.optionLang = mode;
    if (window.sound) window.sound.playClick();
    renderActiveView();
  }

  function setQuizQuestionCount(count) {
    state.quiz.questionCount = count;
    if (window.sound) window.sound.playClick();
    renderActiveView();
  }

  function onLanguageChange() {
    state.quiz.optionLang = (typeof AppState !== "undefined" && AppState.currentLang === "en") ? "en" : "bn";
    renderMainLayout();
  }

  // Expose Public API
  return {
    init: initInterface,
    selectLevel,
    selectLesson,
    switchView,
    onSearchInput,
    clearSearch,
    toggleAllExamples,
    flipFlashcard,
    nextFlashcard,
    prevFlashcard,
    shuffleFlashcards,
    speakWord,
    setQuizLangMode,
    setQuizQuestionCount,
    startQuiz,
    selectQuizOption,
    advanceQuiz,
    onLanguageChange
  };
})();

// Global window hook for tab switching
window.initVocabularyInterface = function () {
  VocabEngine.init();
};
