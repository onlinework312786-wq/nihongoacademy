/**
 * NIHONGO ACADEMY - Home Hub, Universal Navigation, Flashcard Kanji & Level Dashboard
 * Developed & Designed By NIHONGO ACADEMY
 */

// Universal Navigation History & Page Router
const NavigationManager = (function() {
  let navStack = [{ type: 'home' }];

  function current() {
    return navStack[navStack.length - 1] || { type: 'home' };
  }

  function push(state) {
    const cur = current();
    if (cur.type === state.type && JSON.stringify(cur.data || {}) === JSON.stringify(state.data || {})) {
      return;
    }
    navStack.push(state);
  }

  function goBack() {
    if (window.sound) window.sound.playClick();

    const cur = current();

    // 0. If currently viewing Dedicated JFT Mock Test or general Mock Test
    const mockSec = document.getElementById("section-mock-test");
    const isMockVis = mockSec && mockSec.style.display !== "none";
    if (cur.type === 'jft-mock' || (typeof MockTestState !== "undefined" && isMockVis)) {
      if (typeof MockTestState !== "undefined") {
        if (MockTestState.isActive) {
          if (!confirm(AppState.currentLang === "bn" ? "আপনি কি পরীক্ষা থেকে প্রস্থান করতে চান?" : "Exit current mock exam?")) {
            return;
          }
          clearInterval(MockTestState.timerInterval);
          MockTestState.isActive = false;
          if (typeof initMockTestInterface === "function") {
            initMockTestInterface();
            return;
          }
        }
        MockTestState.isDedicatedJft = false;
      }
      if (cur.type === 'jft-mock') {
        if (navStack.length > 1) navStack.pop();
        HomeHub.openLevelHub('JFT-A2');
        return;
      }
    }

    // 0.1 If currently in Quiz Exam section (handles: active question -> prev question -> setup -> home)
    const quizSec = document.getElementById("section-quiz-exam");
    const isQuizVis = quizSec && quizSec.style.display !== "none";
    if ((cur.type === 'section' && cur.data && cur.data.sectionKey === 'quiz') || isQuizVis) {
      if (typeof QuizState !== "undefined") {
        // A. If an active quiz is running:
        if (QuizState.isActive) {
          if (QuizState.currentQuestionIndex > 0) {
            // Step back to previous question!
            if (typeof prevQuizQuestion === "function") {
              prevQuizQuestion();
              return;
            }
          } else {
            // On Question 1 (index 0) -> return to Quiz Setup (previous step)!
            if (typeof exitQuizToSetup === "function") {
              exitQuizToSetup();
              return;
            } else {
              QuizState.isActive = false;
              if (typeof renderQuizSetup === "function") renderQuizSetup();
              return;
            }
          }
        }

        // B. If viewing Quiz Results breakdown card: return to Quiz Setup screen!
        const resultsCard = document.querySelector(".quiz-results-card");
        if (resultsCard) {
          QuizState.isActive = false;
          if (typeof renderQuizSetup === "function") {
            renderQuizSetup();
            return;
          }
        }
      }

      // C. If already on Quiz Setup screen: return to previous page (Home Hub)!
      if (navStack.length > 1) {
        navStack.pop();
        const target = navStack[navStack.length - 1];
        restoreState(target);
      } else {
        goHome();
      }
      return;
    }

    // 1. If currently viewing a specific Kanji detail in Learn & Practice, return to Level Hub's Kanji Flashcards Grid!
    const learnSection = document.getElementById("section-learn-practice");
    const isLearnVisible = learnSection && learnSection.style.display !== "none";
    if (cur.type === 'kanji-detail' || isLearnVisible) {
      const targetLevel = (cur.data && cur.data.level) ? cur.data.level : HomeHub.getActiveLevel();
      if (navStack.length > 1) navStack.pop();
      HomeHub.openLevelHub(targetLevel);
      HomeHub.setSubTab('kanji');
      return;
    }

    // 2. If currently viewing a Vocabulary lesson, return to Level Hub's Vocab list or active JFT book!
    const vocabSection = document.getElementById("section-vocabulary");
    const isVocabVisible = vocabSection && vocabSection.style.display !== "none";
    if (cur.type === 'vocab-lesson' || isVocabVisible) {
      const targetLevel = (cur.data && cur.data.level) ? cur.data.level : HomeHub.getActiveLevel();
      const jftBook = (cur.data && cur.data.jftBook) ? cur.data.jftBook : null;
      if (navStack.length > 1) navStack.pop();
      HomeHub.openLevelHub(targetLevel, jftBook);
      HomeHub.setSubTab('vocab');
      return;
    }

    // 3. If currently inside a JFT active book's lessons view, backing up means returning to the 3 Books + Kanji selection
    if (typeof HomeHub !== "undefined" && HomeHub.getActiveLevel() === "JFT-A2" && HomeHub.getActiveJftBook()) {
      if (navStack.length > 1 && navStack[navStack.length - 1].type === 'jft-book') {
        navStack.pop();
      }
      HomeHub.closeJftBook();
      return;
    }

    // 4. If currently in Level Hub, backing up takes user cleanly to the Home Page!
    const levelSection = document.getElementById("section-level-hub");
    const isLevelVisible = levelSection && levelSection.style.display !== "none";
    if (cur.type === 'level' || isLevelVisible) {
      goHome();
      return;
    }

    // 5. If stack has history, pop and restore previous view
    if (navStack.length > 1) {
      navStack.pop();
      const target = navStack[navStack.length - 1];
      restoreState(target);
    } else {
      goHome();
    }
  }

  function goHome() {
    if (window.sound) window.sound.playClick();
    navStack = [{ type: 'home' }];
    if (typeof HomeHub !== "undefined") {
      HomeHub.closeJftBook();
    }
    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-home-hub");
    } else {
      showFallbackSection("section-home-hub");
    }
    if (typeof HomeHub !== "undefined" && typeof HomeHub.renderHomeHub === "function") {
      HomeHub.renderHomeHub();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restoreState(state) {
    if (!state || state.type === 'home') {
      goHome();
      return;
    }
    
    if (state.type === 'level') {
      if (typeof HomeHub !== "undefined") {
        HomeHub.openLevelHub(state.data.level, state.data.jftBook || null);
        if (state.data.subTab) {
          HomeHub.setSubTab(state.data.subTab);
        }
      }
    } else if (state.type === 'jft-book') {
      if (typeof HomeHub !== "undefined") {
        HomeHub.openLevelHub('JFT-A2', state.data.jftBook);
      }
    } else if (state.type === 'kanji-detail') {
      if (state.data.kanjiId && typeof window.openSpecificKanji === "function") {
        window.openSpecificKanji(state.data.kanjiId);
      }
      if (typeof window.showExclusiveSection === "function") {
        window.showExclusiveSection("section-learn-practice");
      }
    } else if (state.type === 'vocab-lesson') {
      if (typeof window.showExclusiveSection === "function") {
        window.showExclusiveSection("section-vocabulary");
      }
      if (typeof VocabEngine !== "undefined") {
        VocabEngine.selectLevel(state.data.level);
        VocabEngine.selectLesson(state.data.lesson);
      }
    } else if (state.type === 'section') {
      const secMap = {
        mock: "section-mock-test",
        quiz: "section-quiz-exam",
                leaderboard: "section-leaderboard",
        feedback: "section-feedback",
        analytics: "section-analytics",
        learn: "section-learn-practice",
        vocab: "section-vocabulary",
        home: "section-home-hub"
      };
      const targetId = secMap[state.data.sectionKey] || "section-home-hub";
      if (typeof window.showExclusiveSection === "function") {
        window.showExclusiveSection(targetId);
      }
      if (state.data.sectionKey === 'quiz' && typeof window.initQuizInterface === "function") window.initQuizInterface();
            if (state.data.sectionKey === 'mock' && typeof window.initMockTestInterface === "function") window.initMockTestInterface();
      if (state.data.sectionKey === 'leaderboard' && typeof window.initLeaderboardInterface === "function") window.initLeaderboardInterface();
      if (state.data.sectionKey === 'feedback' && typeof window.initFeedbackInterface === "function") window.initFeedbackInterface();
      if (state.data.sectionKey === 'analytics' && typeof window.initAnalyticsInterface === "function") window.initAnalyticsInterface();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showFallbackSection(targetId) {
    const all = [
      "section-home-hub", "section-level-hub", "section-learn-practice",
      "section-vocabulary", "section-quiz-exam", "section-mock-test",
      "section-leaderboard", "section-feedback", "section-analytics"
    ];
    all.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = (id === targetId) ? "block" : "none";
    });
  }

  return {
    push,
    goBack,
    goHome,
    current
  };
})();
window.NavigationManager = NavigationManager;

// Home Hub & Level Dashboard Controller
const HomeHub = (function() {
  let activeLevel = "JLPT N5";
  let activeSubTab = "vocab"; // "kanji", "vocab", "grammar", "renshuu"
  let activeJftBook = null;   // null = 3 books + kanji overview; 'starter' | 'elem1' | 'elem2'

  const LEVEL_CARDS_DATA = [
    {
      id: "JLPT N5",
      type: "level",
      title: "JLPT N5",
      subtitleBn: "মৌলিক লেভেল • ১২৭টি কানজি",
      subtitleEn: "Basic Level • 127 Kanji",
      descBn: "১২৭টি কানজি ফ্ল্যাশ কার্ড (সিরিয়াল ১-১২৭), শব্দভাণ্ডার ও প্র্যাকটিস",
      descEn: "127 Kanji Flashcards (#1-#127), Vocabulary & Practice",
      gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
      glowColor: "rgba(16, 185, 129, 0.35)",
      icon: "⛩️",
      badge: "১২৭টি কানজি",
      badgeBn: "১২৭টি কানজি",
      badgeEn: "127 Kanji"
    },
    {
      id: "JLPT N4",
      type: "level",
      title: "JLPT N4",
      subtitleBn: "প্রাথমিক উচ্চতর • ২৩৫টি কানজি",
      subtitleEn: "Elementary • 235 Kanji",
      descBn: "২৩৫টি কানজি ফ্ল্যাশ কার্ড (সিরিয়াল ১-২৩৫), ১০০০+ শব্দভাণ্ডার",
      descEn: "235 Kanji Flashcards (#1-#235), 1000+ Words",
      gradient: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
      glowColor: "rgba(99, 102, 241, 0.35)",
      icon: "🗻",
      badge: "২৩৫টি কানজি",
      badgeBn: "২৩৫টি কানজি",
      badgeEn: "235 Kanji"
    },
    {
      id: "JLPT N3",
      type: "level",
      title: "JLPT N3",
      subtitleBn: "ইন্টারমিডিয়েট • ৩৬৭টি কানজি",
      subtitleEn: "Intermediate • 367 Kanji",
      descBn: "৩৬৭টি কানজি ফ্ল্যাশ কার্ড (সিরিয়াল ১-৩৬৭), শব্দভাণ্ডার ও প্র্যাকটিস",
      descEn: "367 Kanji Flashcards (#1-#367), Vocabulary & Practice",
      gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
      glowColor: "rgba(245, 158, 11, 0.35)",
      icon: "🏯",
      badge: "৩৬৭টি কানজি",
      badgeBn: "৩৬৭টি কানজি",
      badgeEn: "367 Kanji"
    },
    {
      id: "JLPT N2",
      type: "level",
      title: "JLPT N2",
      subtitleBn: "উচ্চতর মধ্যবর্তী • ৩৬৭টি কানজি",
      subtitleEn: "Upper Intermediate • 367 Kanji",
      descBn: "৩৬৭টি কানজি ফ্ল্যাশ কার্ড (সিরিয়াল ১-৩৬৭), শব্দভাণ্ডার ও প্র্যাকটিস",
      descEn: "367 Kanji Flashcards (#1-#367), Vocabulary & Practice",
      gradient: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
      glowColor: "rgba(139, 92, 246, 0.35)",
      icon: "🎎",
      badge: "৩৬৭টি কানজি",
      badgeBn: "৩৬৭টি কানজি",
      badgeEn: "367 Kanji"
    },
    {
      id: "JLPT N1",
      type: "level",
      title: "JLPT N1",
      subtitleBn: "প্রফেশনাল মাস্টার • ১২৩১টি কানজি",
      subtitleEn: "Advanced Master • 1231 Kanji",
      descBn: "১২৩১টি কানজি ফ্ল্যাশ কার্ড (সিরিয়াল ১-১২৩১), ৩০০০+ শব্দভাণ্ডার ও প্র্যাকটিস",
      descEn: "1231 Kanji Flashcards (#1-#1231), 3000+ Words & Practice",
      gradient: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
      glowColor: "rgba(239, 68, 68, 0.35)",
      icon: "🐉",
      badge: "১২৩১টি কানজি",
      badgeBn: "১২৩১টি কানজি",
      badgeEn: "1231 Kanji"
    },
    {
      id: "JFT-A2",
      type: "level",
      title: "JFT-A2",
      subtitleBn: "ইরোডোরি: ৩টি বই ও ৪৫১টি কানজি",
      subtitleEn: "Irodori Japanese • 3 Books & 451 Kanji",
      descBn: "৪৫১টি কানজি ফ্ল্যাশ কার্ড (সিরিয়াল ১-৪৫১), ৩টি বই ও শব্দভাণ্ডার",
      descEn: "451 Kanji Flashcards (#1-#451), 3 Books & Vocab",
      gradient: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
      glowColor: "rgba(14, 165, 233, 0.35)",
      icon: "🌸",
      badge: "৪৫১টি কানজি",
      badgeBn: "৪৫১টি কানজি",
      badgeEn: "451 Kanji"
    },
    {
      id: "mock",
      type: "feature",
      title: "JLPT & JFT-A2 MOCK TEST",
      subtitleBn: "অনলাইন সিমুলেটর মক টেস্ট",
      subtitleEn: "Real Exam Simulator",
      descBn: "JLPT ও JFT-Basic A2 এর সকল বাস্তব পরীক্ষার মক টেস্ট",
      descEn: "Timed Official Simulation & Scorecard",
      gradient: "linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)",
      glowColor: "rgba(168, 85, 247, 0.35)",
      icon: "⏱️",
      badge: "পরীক্ষা সিমুলেটর",
      badgeBn: "পরীক্ষা সিমুলেটর",
      badgeEn: "Mock Simulator"
    },
    {
      id: "quiz",
      type: "feature",
      title: "QUIZ EXAM",
      subtitleBn: "অধ্যায়ভিত্তিক কুইজ পরীক্ষা",
      subtitleEn: "Chapter-wise Quiz Practice",
      descBn: "তাত্ক্ষণিক স্কোর, ফিডব্যাক ও XP বোনাস",
      descEn: "Instant Evaluation, Streaks & XP",
      gradient: "linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)",
      glowColor: "rgba(234, 179, 8, 0.35)",
      icon: "🏆",
      badge: "কুইজ চ্যালেঞ্জ",
      badgeBn: "কুইজ চ্যালেঞ্জ",
      badgeEn: "Quiz Challenge"
    },
    {
      id: "skilltest",
      type: "feature",
      title: "SSW SKILL TEST",
      subtitleBn: "জাপান নির্দিষ্ট দক্ষতা মূল্যায়ন পরীক্ষা",
      subtitleEn: "Japan Specified Skilled Worker Test",
      descBn: "কৃষিকাজ (পশুপালন ও ফসল চাষ), নার্সিং, খাদ্য সেবা সহ ১২টি সেক্টরের অফিসিয়াল প্রশ্নব্যাংক ও প্রস্তুতি",
      descEn: "Official test bank & preparation for Japan SSW exams including Agriculture, Nursing, Food Service & more",
      gradient: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
      glowColor: "rgba(16, 185, 129, 0.35)",
      icon: "🌾",
      badge: "নতুন প্রশ্নব্যাংক",
      badgeBn: "নতুন প্রশ্নব্যাংক",
      badgeEn: "New Test Bank",
      actionTextBn: "টেস্ট শুরু করুন ➔",
      actionTextEn: "Start Test ➔"
    },
    {
      id: "leaderboard",
      type: "feature",
      title: "LEADER BOARD",
      subtitleBn: "শীর্ষ শিক্ষার্থী ও র‍্যাঙ্কিং",
      subtitleEn: "Hall of Fame & Rankings",
      descBn: "স্ট্রিক, XP লিডারবোর্ড ও চ্যাম্পিয়ন মেডেল",
      descEn: "Streaks, XP Badges & Medals",
      gradient: "linear-gradient(135deg, #F97316 0%, #C2410C 100%)",
      glowColor: "rgba(249, 115, 22, 0.35)",
      icon: "🥇",
      badge: "র‍্যাঙ্ক হল অব ফেম",
      badgeBn: "র‍্যাঙ্ক হল অব ফেম",
      badgeEn: "Hall of Fame"
    },
    {
      id: "feedback",
      type: "feature",
      title: "OPINION & REVIEWS",
      subtitleBn: "শিক্ষার্থী মতামত ও রিভিউ",
      subtitleEn: "Student Feedback & Ratings",
      descBn: "স্টার রেটিং, রিভিউ ও মন্তব্য দেয়াল",
      descEn: "Star Ratings & Community Voices",
      gradient: "linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)",
      glowColor: "rgba(20, 184, 166, 0.35)",
      icon: "💬",
      badge: "রিভিউ ও পরামর্শ",
      badgeBn: "রিভিউ ও পরামর্শ",
      badgeEn: "Feedback & Reviews"
    }
  ];

  const JFT_BOOKS_INFO = {
    starter: {
      key: "starter",
      prefix: "starter_",
      title: "Starter (X-Book)",
      labelBn: "স্টার্টার",
      labelEn: "Starter",
      icon: "📘",
      wordCount: "১২৭৭",
      badge: "Book 1",
      gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
      descBn: "১২৭৭টি শব্দভাণ্ডার • জাপানি ভাষার বর্ণমালা, প্রাথমিক সম্ভাষণ, পরিচয় ও দৈনন্দিন শিষ্টাচার।",
      descEn: "1277 Vocabulary words • Japanese alphabets, essential greetings, self-introduction and everyday etiquette."
    },
    elem1: {
      key: "elem1",
      prefix: "elem1_",
      title: "Elementary 1 (Y-Book)",
      labelBn: "এলিমেন্টারি ১",
      labelEn: "Elementary 1",
      icon: "📗",
      wordCount: "১১৮৬",
      badge: "Book 2",
      gradient: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
      descBn: "১১৮৬টি শব্দভাণ্ডার • কেনাকাটা, রেস্তোরাঁয় খাবার অর্ডার, বাসা-বাড়ি ও ছুটির দিনের কথোপকথন।",
      descEn: "1186 Vocabulary words • Shopping, restaurant dining, housing, holidays & daily communication."
    },
    elem2: {
      key: "elem2",
      prefix: "elem2_",
      title: "Elementary 2 (Z-Book)",
      labelBn: "এলিমেন্টারি ২",
      labelEn: "Elementary 2",
      icon: "📕",
      wordCount: "১৭৩৩",
      badge: "Book 3",
      gradient: "linear-gradient(135deg, #F43F5E 0%, #BE123C 100%)",
      descBn: "১৭৩৩টি শব্দভাণ্ডার • কর্মক্ষেত্রের কথোপকথন, স্বাস্থ্য ও হাসপাতাল, ভ্রমণ ও কার্যকর যোগাযোগ।",
      descEn: "1733 Vocabulary words • Workplace conversations, healthcare, travel & communication skills."
    }
  };

  function updateUserGreeting() {
    const greetingEl = document.getElementById("home-user-greeting");
    if (!greetingEl) return;
    const user = (typeof AuthManager !== "undefined") ? AuthManager.getCurrentUser() : null;
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    if (user && user.name) {
      greetingEl.innerHTML = isBn 
        ? `স্বাগতম, <span class="highlight-user-name">${escapeHtml(user.name)}</span>! 🌸 আপনি আজ কোন লেভেল বা বিষয়ে অনুশীলন করতে চান?`
        : `Welcome, <span class="highlight-user-name">${escapeHtml(user.name)}</span>! 🌸 Which level would you like to study today?`;
    } else {
      greetingEl.innerHTML = isBn 
        ? `স্বাগতম শিক্ষার্থী! 🌸 নিচের রঙিন কার্ড থেকে আপনার পছন্দের লেভেল বেছে নিন:`
        : `Welcome learner! 🌸 Please select a study card below:`;
    }
  }

  function renderHomeHub() {
    // Permanently ensure main taskbar is hidden
    const mainTaskbar = document.getElementById("main-taskbar") || document.querySelector(".main-taskbar");
    if (mainTaskbar) mainTaskbar.style.display = "none";

    const container = document.getElementById("home-hub-cards-container");
    if (!container) return;

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    container.innerHTML = LEVEL_CARDS_DATA.map((card, idx) => `
      <div class="home-flashcard-item" 
           style="--card-gradient: ${card.gradient}; --card-glow: ${card.glowColor}; animation-delay: ${idx * 0.05}s;"
           onclick="HomeHub.handleCardClick('${card.id}', '${card.type}')">
        
        <div class="hfc-glow-layer"></div>
        <div class="hfc-inner-card">
          <div class="hfc-header-row">
            <span class="hfc-icon-wrap">${card.icon}</span>
            <span class="hfc-badge-pill">${isBn ? (card.badgeBn || card.badge) : (card.badgeEn || card.badge)}</span>
          </div>

          <div class="hfc-body-content">
            <h3 class="hfc-title">${card.title}</h3>
            <p class="hfc-subtitle">${isBn ? card.subtitleBn : card.subtitleEn}</p>
            <p class="hfc-desc">${isBn ? card.descBn : card.descEn}</p>
          </div>

          <div class="hfc-footer-action">
            <span class="hfc-action-text">${card.isComingSoon ? (isBn ? (card.actionTextBn || 'কাজ চলমান ⏳') : (card.actionTextEn || 'In Progress ⏳')) : (card.type === 'level' ? (isBn ? 'লেভেলে প্রবেশ করুন' : 'Enter Level') : (isBn ? 'শুরু করুন' : 'Start'))}</span>
            <span class="hfc-arrow-btn">${card.isComingSoon ? '⏳' : '➔'}</span>
          </div>
        </div>

      </div>
    `).join("");

    updateUserGreeting();
  }

  function handleCardClick(id, type) {
    if (window.sound) window.sound.playClick();

    if (type === "feature") {
      NavigationManager.push({ type: 'section', data: { sectionKey: id } });
      const secMap = {
        mock: "section-mock-test",
        quiz: "section-quiz-exam",
        leaderboard: "section-leaderboard",
        feedback: "section-feedback",
        skilltest: "section-ssw-skill-test"
      };
      const targetId = secMap[id];
      if (targetId) {
        if (typeof window.showExclusiveSection === "function") {
          window.showExclusiveSection(targetId);
        }
        if (id === "skilltest") {
          if (typeof window.initSswInterface === "function") window.initSswInterface();
        }
        if (id === "mock") {
          if (typeof MockTestState !== "undefined") {
            MockTestState.isDedicatedJft = false;
            if (MockTestState.selectedLevel === "JFT-A2") {
              MockTestState.selectedLevel = "JLPT N4";
            }
          }
          if (typeof window.initMockTestInterface === "function") window.initMockTestInterface();
        }
        if (id === "quiz" && typeof window.initQuizInterface === "function") window.initQuizInterface();
        if (id === "leaderboard" && typeof window.initLeaderboardInterface === "function") window.initLeaderboardInterface();
        if (id === "feedback" && typeof window.initFeedbackInterface === "function") window.initFeedbackInterface();
      }
    } else {
      openLevelHub(id);
    }
  }

  function openLevelHub(levelId, bookId = null) {
    activeLevel = levelId;
    activeJftBook = bookId;
    activeSubTab = activeSubTab || "vocab";

    NavigationManager.push({ type: 'level', data: { level: levelId, jftBook: bookId, subTab: activeSubTab } });

    if (typeof AppState !== "undefined") {
      AppState.currentLevel = levelId;
    }

    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-level-hub");
    } else {
      const all = [
        "section-home-hub", "section-level-hub", "section-learn-practice",
        "section-vocabulary", "section-quiz-exam", "section-mock-test",
        "section-leaderboard", "section-feedback", "section-analytics"
      ];
      all.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = (id === "section-level-hub") ? "block" : "none";
      });
    }

    const mainTaskbar = document.getElementById("main-taskbar") || document.querySelector(".main-taskbar");
    if (mainTaskbar) mainTaskbar.style.display = "none";

    renderLevelHubContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToHomeHub() {
    NavigationManager.goHome();
  }

  function openJftBook(bookKey) {
    if (window.sound) window.sound.playClick();
    activeJftBook = bookKey;
    activeSubTab = "vocab";
    NavigationManager.push({ type: 'jft-book', data: { level: 'JFT-A2', jftBook: bookKey } });
    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-level-hub");
    }
    renderLevelHubContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeJftBook() {
    if (window.sound) window.sound.playClick();
    activeJftBook = null;
    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-level-hub");
    }
    renderLevelHubContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setSubTab(tabName) {
    activeSubTab = tabName;
    if (window.sound) window.sound.playClick();
    renderLevelHubContent();
  }

  function renderLevelHubContent() {
    const levelSection = document.getElementById("section-level-hub");
    if (!levelSection) return;

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const cardInfo = LEVEL_CARDS_DATA.find(c => c.id === activeLevel) || LEVEL_CARDS_DATA[0];

    const currentBadgeText = (activeLevel === 'JFT-A2' && activeJftBook && JFT_BOOKS_INFO[activeJftBook])
      ? `${activeLevel} • ${JFT_BOOKS_INFO[activeJftBook].title}`
      : activeLevel;

    const kanjiCountForLevel = (typeof KANJI_DATA !== "undefined")
      ? KANJI_DATA.filter(k => k.level === activeLevel).length
      : 0;

    levelSection.innerHTML = `
      <div class="level-hub-container">
        
        <!-- Universal Navigation Row: পেছনে ও হোম পেজ -->
        <div class="level-hub-topbar universal-nav-topbar">
          <div class="univ-nav-left">
            <button class="univ-back-btn" onclick="NavigationManager.goBack()" title="${isBn ? 'পূর্বের পেজে ফিরুন' : 'Go Back'}">
              <span class="icon">⬅</span>
              <span data-i18n="btnBack">${isBn ? 'পেছনে' : 'Back'}</span>
            </button>
            <button class="univ-home-btn" onclick="NavigationManager.goHome()" title="${isBn ? 'মেইন হোম পেজে সরাসরি ফিরুন' : 'Back to Home'}">
              <span class="icon">🏠</span>
              <span data-i18n="btnHome">${isBn ? 'হোম পেজ' : 'Home Page'}</span>
            </button>
          </div>
          
          <div class="level-hub-current-badge" style="background: ${cardInfo.gradient};">
            <span>${cardInfo.icon}</span>
            <strong>${currentBadgeText}</strong>
          </div>
        </div>

        <!-- Level Hero Banner -->
        <div class="level-hub-hero" style="--level-banner-bg: ${cardInfo.gradient};">
          <div class="level-hub-hero-inner">
            <div class="level-hero-icon">${cardInfo.icon}</div>
            <div class="level-hero-info">
              <span class="level-hero-pill">${isBn ? (cardInfo.badgeBn || cardInfo.badge) : (cardInfo.badgeEn || cardInfo.badge)}</span>
              <h2 class="level-hero-title">${activeLevel} • ${isBn ? cardInfo.subtitleBn : cardInfo.subtitleEn}</h2>
              <p class="level-hero-desc">
                ${isBn 
                  ? "কানজি ফ্ল্যাশ কার্ড, শব্দভাণ্ডার, ব্যাকরণ এবং অনুশীলন রেনশুর সমন্বিত মডিউল।" 
                  : "Comprehensive modules for Kanji Flashcards, Vocabulary, Grammar, and Renshuu exercises."}
              </p>
            </div>
          </div>
        </div>

        <!-- 4 Sub-Module Navigation Cards -->
        <div class="level-subtabs-bar">
          <button class="level-subtab-btn ${activeSubTab === 'vocab' ? 'active' : ''}" onclick="HomeHub.setSubTab('vocab')">
            <span class="icon">📚</span>
            <span class="txt">${isBn ? (activeLevel === 'JFT-A2' ? "পাঠ্যবই ও শব্দভাণ্ডার" : "ভোকাবুলারি (লেসন ভিত্তিক)") : "Vocabulary"}</span>
          </button>
          <button class="level-subtab-btn ${activeSubTab === 'kanji' ? 'active' : ''}" onclick="HomeHub.setSubTab('kanji')">
            <span class="icon">⛩️</span>
            <span class="txt">${isBn ? `কানজি ফ্ল্যাশ কার্ড (${kanjiCountForLevel}টি)` : `Kanji Cards (${kanjiCountForLevel})`}</span>
          </button>
          <button class="level-subtab-btn ${activeSubTab === 'grammar' ? 'active' : ''}" onclick="HomeHub.setSubTab('grammar')">
            <span class="icon">📖</span>
            <span class="txt">${isBn ? "গ্রামার রুলস" : "Grammar Rules"}</span>
          </button>
          <button class="level-subtab-btn ${activeSubTab === 'renshuu' ? 'active' : ''}" onclick="HomeHub.setSubTab('renshuu')">
            <span class="icon">✍️</span>
            <span class="txt">${isBn ? "রেনশু অনুশীলন" : "Renshuu Practice"}</span>
          </button>
        </div>

        <!-- Tab Content Viewport -->
        <div class="level-tab-viewport" id="level-tab-viewport">
          ${renderSubTabContent(activeSubTab, isBn)}
        </div>

      </div>
    `;
  }

  function renderSubTabContent(tab, isBn) {
    if (tab === "kanji") {
      return renderKanjiSubModule(isBn);
    } else if (tab === "vocab") {
      return renderVocabSubModule(isBn);
    } else if (tab === "grammar") {
      return renderGrammarSubModule(isBn);
    } else if (tab === "renshuu") {
      return renderRenshuuSubModule(isBn);
    }
    return "";
  }

  // 1. KANJI SUB-MODULE: Direct Flashcards Grid (No Dropdown Menu!)
  function renderKanjiSubModule(isBn) {
    let kanjiList = [];
    if (typeof KANJI_DATA !== "undefined") {
      kanjiList = KANJI_DATA.filter(k => k.level === activeLevel);
    }

    return `
      <div class="kanji-grid-wrapper">
        
        <!-- Kanji Grid Top Header with Search & Count -->
        <div class="kanji-grid-header">
          <div class="kanji-grid-title-box">
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 6px;">
              <h3 style="margin: 0;">⛩️ ${activeLevel} ${isBn ? "কানজি ফ্ল্যাশ কার্ড শব্দকোষ" : "Kanji Flashcards Directory"}</h3>
              <span class="kanji-total-count-pill">
                ${isBn ? `মোট ${kanjiList.length}টি কানজি (সিরিয়াল #১ - #${kanjiList.length})` : `Total ${kanjiList.length} Kanji (#1 - #${kanjiList.length})`}
              </span>
            </div>
            <p>${isBn 
              ? `এই লেভেলে ১ থেকে ${kanjiList.length} পর্যন্ত সকল কানজি ক্রমানুসারে সাজানো হয়েছে। প্রতিটি ফ্ল্যাশ কার্ডের ওপর লাল ব্যাজে সিরিয়াল নম্বর দেওয়া আছে:` 
              : `All Kanji in this level are numbered sequentially from #1 to #${kanjiList.length}. Serial numbers are clearly badged on each card:`}</p>
          </div>

          <div class="kanji-search-wrap">
            <input type="text" 
                   class="kanji-search-input" 
                   id="kanji-hub-search-input" 
                   placeholder="${isBn ? '🔍 কানজি, অর্থ বা উচ্চারণ দিয়ে খুঁজুন...' : '🔍 Search kanji, meaning or reading...'}"
                   oninput="HomeHub.filterKanjiGrid(this.value)">
          </div>
        </div>

        <!-- Kanji Flashcards Grid -->
        <div class="kanji-flashcards-grid" id="kanji-hub-cards-grid">
          ${renderKanjiCardsHtml(kanjiList, isBn)}
        </div>

      </div>
    `;
  }

  function renderKanjiCardsHtml(kanjiList, isBn) {
    if (!kanjiList || kanjiList.length === 0) {
      return `<p class="empty-hint" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        ${isBn ? 'এই ফিল্টারে কোনো কানজি পাওয়া যায়নি।' : 'No Kanji found matching your search.'}
      </p>`;
    }

    return kanjiList.map((k, idx) => `
      <div class="kanji-flashcard-box" onmouseenter="HomeHub.preloadKanji('${escapeJsString(k.id)}')" ontouchstart="HomeHub.preloadKanji('${escapeJsString(k.id)}')" onclick="HomeHub.selectAndOpenKanji('${k.id}')">
        <div class="kfc-top-row">
          <span class="kfc-serial-badge notranslate" translate="no">#${idx + 1} <span class="serial-total">/ ${kanjiList.length}</span></span>
          <div class="kfc-top-right">
            <button type="button" class="kfc-speaker-btn" onclick="event.stopPropagation(); HomeHub.speakKanji('${escapeJsString(k.id)}')" title="${isBn ? 'উচ্চারণ শুনুন' : 'Listen pronunciation'}" aria-label="${isBn ? 'উচ্চারণ শুনুন' : 'Listen pronunciation'}">
              🔊
            </button>
            ${k.lesson ? `<span class="kfc-lesson-badge notranslate" translate="no">${k.lesson.replace('Lesson ', 'L')}</span>` : ''}
            <span class="kfc-stroke-badge notranslate" translate="no">${k.strokeCount}画</span>
          </div>
        </div>
        <div class="kfc-char notranslate" translate="no">${k.kanji}</div>
        <div class="kfc-meaning">${escapeHtml(isBn ? k.meaningBn : (k.meaningEn || k.meaningBn))}</div>
        <div class="kfc-readings notranslate" translate="no">
          <div class="kfc-reading-row"><span class="lbl notranslate" translate="no">音:</span> ${escapeHtml(k.onyomi ? (Array.isArray(k.onyomi) ? k.onyomi.join(', ') : (k.onyomi.kana || '-')) : '-')}</div>
          <div class="kfc-reading-row"><span class="lbl notranslate" translate="no">訓:</span> ${escapeHtml(k.kunyomi ? (Array.isArray(k.kunyomi) ? k.kunyomi.join(', ') : (k.kunyomi.kana || '-')) : '-')}</div>
        </div>
        <div class="kfc-footer-action">
          <span>${isBn ? 'অ্যানিমেশন ও ড্রয়িং' : 'Animation & Drawing'}</span>
          <span>➔</span>
        </div>
      </div>
    `).join("");
  }

  function filterKanjiGrid(query) {
    const grid = document.getElementById("kanji-hub-cards-grid");
    if (!grid) return;
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const q = (query || "").trim().toLowerCase();

    let kanjiList = [];
    if (typeof KANJI_DATA !== "undefined") {
      kanjiList = KANJI_DATA.filter(k => k.level === activeLevel);
    }

    if (q) {
      kanjiList = kanjiList.filter(k => {
        return (k.kanji && k.kanji.includes(q)) ||
               (k.meaningBn && k.meaningBn.toLowerCase().includes(q)) ||
               (k.meaningEn && k.meaningEn.toLowerCase().includes(q)) ||
               (k.onyomi && k.onyomi.kana && k.onyomi.kana.includes(q)) ||
               (k.onyomi && k.onyomi.romaji && k.onyomi.romaji.toLowerCase().includes(q)) ||
               (k.kunyomi && k.kunyomi.kana && k.kunyomi.kana.includes(q)) ||
               (k.kunyomi && k.kunyomi.romaji && k.kunyomi.romaji.toLowerCase().includes(q));
      });
    }

    grid.innerHTML = renderKanjiCardsHtml(kanjiList, isBn);
  }

  function selectAndOpenKanji(kanjiId) {
    if (window.sound) window.sound.playClick();
    
    NavigationManager.push({ type: 'kanji-detail', data: { level: activeLevel, kanjiId: kanjiId } });

    if (typeof window.openSpecificKanji === "function") {
      window.openSpecificKanji(kanjiId);
    }

    // Exclusively show Learn & Practice (Kanji detail) and hide every other section!
    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-learn-practice");
    } else {
      const tabLearn = document.getElementById("tab-learn");
      if (tabLearn) tabLearn.click();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 2. VOCABULARY SUB-MODULE
  function renderVocabSubModule(isBn) {
    if (activeLevel === "JFT-A2") {
      if (!activeJftBook) {
        return renderJftBooksAndKanjiOverview(isBn);
      }
      return renderJftActiveBookLessons(activeJftBook, isBn);
    }

    // For JLPT N5 (Lessons 1-25) & JLPT N4 (Lessons 26-50), etc.
    let lessons = [];
    if (typeof VOCAB_LEVELS_CONFIG !== "undefined" && VOCAB_LEVELS_CONFIG[activeLevel]) {
      lessons = VOCAB_LEVELS_CONFIG[activeLevel].lessons || [];
    }

    return `
      <div class="submod-vocab-wrapper">
        <div class="submod-section-header">
          <h3>📖 ${activeLevel} ${isBn ? "লেসনভিত্তিক শব্দভাণ্ডার (ফ্লাস কার্ড স্টাইল)" : "Lesson-wise Vocabulary Cards"}</h3>
          <p>${isBn 
            ? "পছন্দের লেসন কার্ডে ক্লিক করে সরাসরি শব্দ, কাঞ্জি, অডিও এবং কুইজে অংশ নিন:" 
            : "Click on any lesson card to explore words with furigana, audio, and example sentences:"}</p>
        </div>

        <div class="lesson-flashcards-grid">
          ${renderLessonCardsList(lessons, null, isBn)}
        </div>
      </div>
    `;
  }

  // JFT-A2: 3 BOOKS + KANJI OVERVIEW
  function renderJftBooksAndKanjiOverview(isBn) {
    return `
      <div class="jft-overview-wrapper">
        <div class="submod-section-header">
          <h3>🌸 ${isBn ? "JFT-A2 পাঠ্যবই ও লেসন নির্বাচন করুন" : "Select JFT-A2 Textbook & Lessons"}</h3>
          <p>${isBn 
            ? "১৮টি লেসনের শব্দভাণ্ডার অনুশীলনের জন্য আপনার কাঙ্ক্ষিত বইটি বেছে নিন:" 
            : "Select your desired textbook below to explore its 18 lessons:"}</p>
        </div>

        <div class="jft-main-cards-grid">
          
          <!-- Book 1: Starter (X-Book) -->
          <div class="jft-book-card card-starter" onclick="HomeHub.openJftBook('starter')">
            <div class="jft-card-inner">
              <div class="jft-card-top">
                <span class="jft-book-icon">📘</span>
                <span class="jft-pill-badge" style="background: rgba(59, 130, 246, 0.15); color: #2563EB;">Book 1</span>
              </div>
              <h4 class="jft-book-title">Starter (X-Book)</h4>
              <div class="jft-book-sub">${isBn ? "স্টার্টার • ১৮টি লেসন" : "Starter • 18 Lessons"}</div>
              <p class="jft-book-desc">
                ${isBn 
                  ? "১২৭৭টি শব্দভাণ্ডার • জাপানি ভাষার বর্ণমালা, প্রাথমিক সম্ভাষণ, পরিচয় ও দৈনন্দিন শিষ্টাচার।" 
                  : "1277 Words • Japanese alphabets, essential greetings, self-introduction and everyday etiquette."}
              </p>
              <div class="jft-book-footer">
                <span>${isBn ? "১৮টি লেসন দেখুন" : "Explore 18 Lessons"}</span>
                <span class="arrow">➔</span>
              </div>
            </div>
          </div>

          <!-- Book 2: Elementary 1 (Y-Book) -->
          <div class="jft-book-card card-elem1" onclick="HomeHub.openJftBook('elem1')">
            <div class="jft-card-inner">
              <div class="jft-card-top">
                <span class="jft-book-icon">📗</span>
                <span class="jft-pill-badge" style="background: rgba(16, 185, 129, 0.15); color: #059669;">Book 2</span>
              </div>
              <h4 class="jft-book-title">Elementary 1 (Y-Book)</h4>
              <div class="jft-book-sub">${isBn ? "এলিমেন্টারি ১ • ১৮টি লেসন" : "Elementary 1 • 18 Lessons"}</div>
              <p class="jft-book-desc">
                ${isBn 
                  ? "১১৮৬টি শব্দভাণ্ডার • কেনাকাটা, রেস্তোরাঁয় খাওয়া, বাসা-বাড়ি ও ছুটির দিনের কথোপকথন।" 
                  : "1186 Words • Shopping, restaurant dining, housing, holidays & daily communication."}
              </p>
              <div class="jft-book-footer">
                <span>${isBn ? "১৮টি লেসন দেখুন" : "Explore 18 Lessons"}</span>
                <span class="arrow">➔</span>
              </div>
            </div>
          </div>

          <!-- Book 3: Elementary 2 (Z-Book) -->
          <div class="jft-book-card card-elem2" onclick="HomeHub.openJftBook('elem2')">
            <div class="jft-card-inner">
              <div class="jft-card-top">
                <span class="jft-book-icon">📕</span>
                <span class="jft-pill-badge" style="background: rgba(244, 63, 94, 0.15); color: #E11D48;">Book 3</span>
              </div>
              <h4 class="jft-book-title">Elementary 2 (Z-Book)</h4>
              <div class="jft-book-sub">${isBn ? "এলিমেন্টারি ২ • ১৮টি লেসন" : "Elementary 2 • 18 Lessons"}</div>
              <p class="jft-book-desc">
                ${isBn 
                  ? "১৭৩৩টি শব্দভাণ্ডার • কর্মক্ষেত্রের কথোপকথন, স্বাস্থ্য ও হাসপাতাল, ভ্রমণ ও কার্যকর যোগাযোগ।" 
                  : "1733 Words • Workplace conversations, healthcare, travel & communication skills."}
              </p>
              <div class="jft-book-footer">
                <span>${isBn ? "১৮টি লেসন দেখুন" : "Explore 18 Lessons"}</span>
                <span class="arrow">➔</span>
              </div>
            </div>
          </div>

          </div>

        </div>
      </div>
    `;
  }

  // JFT-A2: ACTIVE BOOK'S 18 LESSONS VIEW
  function renderJftActiveBookLessons(bookKey, isBn) {
    const book = JFT_BOOKS_INFO[bookKey] || JFT_BOOKS_INFO.starter;
    let allLessons = [];
    if (typeof VOCAB_LEVELS_CONFIG !== "undefined" && VOCAB_LEVELS_CONFIG["JFT-A2"]) {
      allLessons = VOCAB_LEVELS_CONFIG["JFT-A2"].lessons || [];
    }
    const bookLessons = allLessons.filter(l => String(l.id).startsWith(book.prefix));

    return `
      <div class="submod-vocab-wrapper">
        
        <!-- Active Book Bar with Quick Back to Books -->
        <div class="jft-book-active-header">
          <button class="jft-back-to-books-btn" onclick="HomeHub.closeJftBook()">
            <span class="icon">⬅</span>
            <span>${isBn ? "৩টি বই ও কানজি তালিকায় ফিরুন" : "Back to 3 Books & Kanji"}</span>
          </button>
          
          <div class="jft-book-active-info">
            <span class="icon">${book.icon}</span>
            <span class="title"><strong>${book.title}</strong> • ${isBn ? book.labelBn : book.labelEn}</span>
            <span class="badge-chip">${bookLessons.length} ${isBn ? 'টি লেসন' : 'Lessons'} • ${book.wordCount} ${isBn ? 'শব্দ' : 'Words'}</span>
          </div>
        </div>

        <div class="lesson-flashcards-grid">
          ${renderLessonCardsList(bookLessons, book.gradient, isBn)}
        </div>
      </div>
    `;
  }

  function renderLessonCardsList(lessonsList, customGradient, isBn) {
    if (!lessonsList || lessonsList.length === 0) {
      return `<p class="empty-hint">${isBn ? "এই লেভেলে কোনো লেসন কনফিগারেশন নেই।" : "No lessons found."}</p>`;
    }

    const gradients = [
      "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
      "linear-gradient(135deg, #10B981 0%, #059669 100%)",
      "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
      "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
      "linear-gradient(135deg, #EC4899 0%, #DB2777 100%)",
      "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)"
    ];

    return lessonsList.map((les, idx) => {
      const grad = customGradient || gradients[idx % gradients.length];
      const count = getLessonWordCount(activeLevel, les.id);
      return `
        <div class="lesson-flashcard-box" style="--les-grad: ${grad};" onclick="HomeHub.launchVocabLesson('${activeLevel}', '${les.id}')">
          <div class="les-card-glow"></div>
          <div class="les-card-inner">
            <div class="les-card-top">
              <span class="les-badge">LEP #${idx + 1}</span>
              <span class="les-word-count">📊 ${count} ${isBn ? 'শব্দ' : 'Words'}</span>
            </div>
            <h4 class="les-card-title">${isBn ? les.labelBn : les.labelEn}</h4>
            <div class="les-card-action">
              <span>${isBn ? 'শব্দগুলো পড়ুন' : 'Study Words'}</span>
              <span class="les-arrow">➔</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function getLessonWordCount(lvl, lesId) {
    if (typeof VOCAB_DATA === "undefined") return 0;
    return VOCAB_DATA.filter(item => item.level === lvl && String(item.lesson) === String(lesId)).length;
  }

  // 3. GRAMMAR SUB-MODULE: Shows "কাজ চলমান" (Per User Request)
  function renderGrammarSubModule(isBn) {
    return `
      <div class="submod-wip-card">
        <div class="wip-inner">
          <div class="wip-icon-circle">🚧</div>
          <h2 class="wip-title">${isBn ? "কাজ চলমান" : "Work in Progress"}</h2>
          <div class="wip-badge">${activeLevel} • ${isBn ? "গ্রামার ও ব্যাকরণ রুলস" : "Grammar Rules"}</div>
          <p class="wip-desc">
            ${isBn 
              ? "এই মডিউলটির ব্যাকরণ রুলস ও লেকচার নোট তৈরির কাজ বর্তমানে চলমান রয়েছে। খুব শীঘ্রই সম্পূর্ণ কনটেন্ট শিক্ষার্থীদের জন্য উন্মুক্ত করা হবে।" 
              : "Development of this Grammar module is currently in progress. Complete grammar notes will be available soon."}
          </p>
          <div class="wip-status-pill">
            <span class="live-pulse-dot"></span>
            <span>${isBn ? "উন্নয়ন কাজ প্রক্রিয়াধীন..." : "Under Active Development..."}</span>
          </div>
        </div>
      </div>
    `;
  }

  // 4. RENSHUU SUB-MODULE: Shows "কাজ চলমান" (Per User Request)
  function renderRenshuuSubModule(isBn) {
    return `
      <div class="submod-wip-card">
        <div class="wip-inner">
          <div class="wip-icon-circle">🚧</div>
          <h2 class="wip-title">${isBn ? "কাজ চলমান" : "Work in Progress"}</h2>
          <div class="wip-badge">${activeLevel} • ${isBn ? "রেনশু অনুশীলন পরীক্ষা" : "Renshuu Practice"}</div>
          <p class="wip-desc">
            ${isBn 
              ? "এই মডিউলটির ইন্টারঅ্যাক্টিভ অনুশীলন প্রশ্নব্যাংক তৈরির কাজ বর্তমানে চলমান রয়েছে। খুব শীঘ্রই সম্পূর্ণ এক্সারসাইজ ও কুইজ উন্মুক্ত করা হবে।" 
              : "Development of interactive Renshuu exercise bank is currently in progress. Interactive questions will be available soon."}
          </p>
          <div class="wip-status-pill">
            <span class="live-pulse-dot"></span>
            <span>${isBn ? "উন্নয়ন কাজ প্রক্রিয়াধীন..." : "Under Active Development..."}</span>
          </div>
        </div>
      </div>
    `;
  }

  function launchKanjiBoard(lvl) {
    if (window.sound) window.sound.playClick();
    NavigationManager.push({ type: 'kanji-detail', data: { level: lvl } });
    if (typeof AppState !== "undefined") {
      AppState.currentLevel = lvl;
    }
    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-learn-practice");
    } else {
      const tabLearn = document.getElementById("tab-learn");
      if (tabLearn) tabLearn.click();
    }
    const levelSelect = document.getElementById("level-select");
    if (levelSelect) {
      levelSelect.value = lvl;
      levelSelect.dispatchEvent(new Event("change"));
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function launchVocabLesson(lvl, lesId) {
    if (window.sound) window.sound.playClick();
    NavigationManager.push({ 
      type: 'vocab-lesson', 
      data: { level: lvl, lesson: lesId, jftBook: activeJftBook } 
    });

    if (typeof window.showExclusiveSection === "function") {
      window.showExclusiveSection("section-vocabulary");
    } else {
      const tabVocab = document.getElementById("tab-vocab");
      if (tabVocab) tabVocab.click();
    }

    if (typeof VocabEngine !== "undefined") {
      VocabEngine.selectLevel(lvl);
      VocabEngine.selectLesson(lesId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeJsString(str) {
    if (!str) return "";
    return String(str).replace(/'/g, "\'").replace(/"/g, '\"');
  }

  function launchJftMockTest(testId = 'series') {
    if (typeof NavigationManager !== "undefined") {
      NavigationManager.push({ type: 'jft-mock', data: { level: 'JFT-A2' } });
    }
    if (typeof MockTestState !== "undefined") {
      MockTestState.isDedicatedJft = true;
      MockTestState.selectedLevel = "JFT-A2";
    }
    if (typeof window.startJftMockTestDirectly === "function") {
      window.startJftMockTestDirectly(testId);
    } else {
      if (typeof switchAppTab === "function") {
        switchAppTab("mock");
      }
      if (typeof selectMockLevel === "function") {
        selectMockLevel("JFT-A2");
      }
    }
  }

  function preloadKanji(idOrKanji) {
    if (!idOrKanji || typeof KANJI_DATA === "undefined" || typeof window.preloadKanjiImage !== "function") return;
    const found = KANJI_DATA.find(x => x.id === idOrKanji) ||
      KANJI_DATA.find(x => x.level === activeLevel && x.kanji === idOrKanji);
    if (found) window.preloadKanjiImage(found);
  }

  function speakKanji(textOrKanji) {
    if (!textOrKanji) return;
    if (typeof window !== "undefined" && window.sound) {
      if (typeof textOrKanji === 'string' && typeof KANJI_DATA !== 'undefined') {
        const found = KANJI_DATA.find(x => x.id === textOrKanji) ||
          KANJI_DATA.find(x => x.level === activeLevel && x.kanji === textOrKanji) ||
          KANJI_DATA.find(x => x.kanji === textOrKanji);
        if (found && typeof window.sound.speakKanji === "function") {
          window.sound.speakKanji(found);
          return;
        }
      }
      if (typeof window.sound.speakKanji === "function" && typeof textOrKanji === 'object') {
        window.sound.speakKanji(textOrKanji);
        return;
      }
      if (typeof window.sound.speakJapanese === "function") {
        window.sound.speakJapanese(textOrKanji);
        return;
      }
    }
  }

  return {
    renderHomeHub,
    openLevelHub,
    backToHomeHub,
    openJftBook,
    closeJftBook,
    setSubTab,
    handleCardClick,
    launchKanjiBoard,
    launchVocabLesson,
    launchJftMockTest,
    selectAndOpenKanji,
    preloadKanji,
    speakKanji,
    filterKanjiGrid,
    updateUserGreeting,
    renderLevelHubContent,
    getActiveLevel: () => activeLevel,
    getActiveJftBook: () => activeJftBook
  };
})();
window.HomeHub = HomeHub;

// Auto-render safeguard: ensure cards always render even if DOMContentLoaded already fired
if (typeof document !== "undefined") {
  const tryRenderHome = () => {
    const container = document.getElementById("home-hub-cards-container");
    if (container && container.children.length === 0 && typeof HomeHub !== "undefined" && typeof HomeHub.renderHomeHub === "function") {
      HomeHub.renderHomeHub();
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tryRenderHome);
  } else {
    tryRenderHome();
  }
}
