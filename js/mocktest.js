/**
 * NIHONGO ACADEMY - JLPT & JFT Real-Simulator Mock Test Engine
 * Developed & Designed By NIHONGO ACADEMY
 */

const MockTestState = {
  selectedLevel: "JLPT N4", // "JLPT N5", "JLPT N4", "ALL", "JFT-A2"
  selectedJftMockId: "mock-1", // "mock-1", "mock-2", "mock-6"
  activeJftTest: null,
  isDedicatedJft: false, // true when entered from JFT-A2 view
  questionCount: 25,
  durationMinutes: 25,
  timeRemaining: 25 * 60,
  timerInterval: null,
  isPaused: false,
  questions: [],
  currentIndex: 0,
  userAnswers: {}, // { [index]: selectedOptionIndex }
  flagged: {}, // { [index]: true/false }
  isActive: false,
  isCompleted: false,
  startTime: null,
  result: null,
  reviewFilter: "all", // "all", "incorrect", "flagged"
  listeningAudioPlaying: false,
  activeListeningIdx: null,
  furiOn: true
};

// -------------------------------------------------------------
// Listening Audio Engine (Japanese Web Speech TTS & Transcripts)
// -------------------------------------------------------------
const MOCK_SPEAKER_PROFILE = {
  'A': { pitch: 1.0, rate: 0.88, voiceIdx: 0 },
  'B': { pitch: 1.4, rate: 0.92, voiceIdx: 1 },
  'C': { pitch: 0.7, rate: 0.85, voiceIdx: 2 },
  'D': { pitch: 1.7, rate: 0.95, voiceIdx: 0 },
  '女': { pitch: 1.45, rate: 0.95, voiceIdx: 0 },
  '男': { pitch: 0.65, rate: 0.88, voiceIdx: 1 },
  'アナウンス': { pitch: 1.05, rate: 0.90, voiceIdx: 0 }
};

let cachedJpVoices = [];
let listeningCancelToken = 0;

function getJapaneseVoices() {
  if (typeof window === "undefined" || !('speechSynthesis' in window)) return [];
  if (cachedJpVoices.length > 0) return cachedJpVoices;
  try {
    const all = window.speechSynthesis.getVoices() || [];
    cachedJpVoices = all.filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('ja'));
  } catch (e) {
    console.warn("Error getting speech voices:", e);
  }
  return cachedJpVoices;
}

if (typeof window !== "undefined" && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedJpVoices = (window.speechSynthesis.getVoices() || []).filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('ja'));
    };
  } catch (e) {}
}

function playQuestionListening(qIdx) {
  const q = (MockTestState.questions && MockTestState.questions[qIdx]) ? MockTestState.questions[qIdx] : null;
  if (!q || !q.script || q.script.length === 0) return;

  // Toggle stop if already playing this question
  if (MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === qIdx) {
    stopListeningAudio();
    return;
  }

  // Stop any active audio
  stopListeningAudio();

  if (typeof window === "undefined" || !('speechSynthesis' in window)) {
    const isBn = typeof AppState !== "undefined" && AppState.currentLang === "bn";
    alert(isBn 
      ? 'আপনার ব্রাউজারে জাপানি Text-to-Speech (TTS) সমর্থিত নয়।' 
      : 'Japanese Text-to-Speech is not supported in your browser.');
    return;
  }

  MockTestState.listeningAudioPlaying = true;
  MockTestState.activeListeningIdx = qIdx;
  const currentToken = ++listeningCancelToken;

  updateListeningAudioUI(qIdx, true);

  (async () => {
    try {
      const jpVoices = getJapaneseVoices();
      for (let i = 0; i < q.script.length; i++) {
        if (listeningCancelToken !== currentToken) break;
        const [spk, text] = q.script[i];
        await speakListeningLine(text, spk, jpVoices, currentToken);
        if (listeningCancelToken !== currentToken) break;
        await new Promise(r => setTimeout(r, 380));
      }
    } catch (err) {
      console.warn("TTS playback error:", err);
    } finally {
      if (listeningCancelToken === currentToken) {
        MockTestState.listeningAudioPlaying = false;
        MockTestState.activeListeningIdx = null;
        updateListeningAudioUI(qIdx, false);
      }
    }
  })();
}

let cachedMockAudio = null;

function speakListeningLine(text, spk, jpVoices, token) {
  return new Promise(resolve => {
    if (listeningCancelToken !== token || typeof window === "undefined") {
      resolve();
      return;
    }
    const cleanText = (window.sound && typeof window.sound.cleanText === "function")
      ? window.sound.cleanText(text)
      : String(text || "").replace(/<ruby>[^<]*<rt>([^<]+)<\/rt><\/ruby>/gi, "$1").replace(/<[^>]+>/g, "").trim();

    if (!cleanText) {
      resolve();
      return;
    }

    const fallbackToWebSpeech = () => {
      if (listeningCancelToken !== token || !('speechSynthesis' in window)) {
        resolve();
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(cleanText);
        u.lang = 'ja-JP';
        const prof = MOCK_SPEAKER_PROFILE[spk] || { pitch: 1.0, rate: 1.0, voiceIdx: 0 };
        u.rate = 1.0;
        u.pitch = prof.pitch;
        if (jpVoices && jpVoices.length > 0) {
          u.voice = jpVoices[prof.voiceIdx % jpVoices.length];
        }
        u.onend = () => resolve();
        u.onerror = () => resolve();
        window.speechSynthesis.speak(u);
      } catch (e) {
        resolve();
      }
    };

    try {
      if (!cachedMockAudio) {
        cachedMockAudio = new Audio();
        try { cachedMockAudio.referrerPolicy = "no-referrer"; } catch (e) {}
      }
      cachedMockAudio.pause();
      cachedMockAudio.currentTime = 0;
      const encoded = encodeURIComponent(cleanText);
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      cachedMockAudio.onended = finish;
      cachedMockAudio.onerror = () => {
        if (done) return;
        done = true;
        fallbackToWebSpeech();
      };
      cachedMockAudio.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q=${encoded}`;
      const p = cachedMockAudio.play();
      if (p !== undefined) {
        p.catch(() => {
          if (done) return;
          done = true;
          fallbackToWebSpeech();
        });
      }
    } catch (e) {
      fallbackToWebSpeech();
    }
  });
}

function stopListeningAudio() {
  listeningCancelToken++;
  MockTestState.listeningAudioPlaying = false;
  const prevIdx = MockTestState.activeListeningIdx;
  MockTestState.activeListeningIdx = null;
  if (cachedMockAudio) {
    try {
      cachedMockAudio.onended = null;
      cachedMockAudio.onerror = null;
      cachedMockAudio.pause();
      cachedMockAudio.currentTime = 0;
    } catch (e) {}
  }
  if (typeof window !== "undefined" && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  if (prevIdx !== null && prevIdx !== undefined) {
    updateListeningAudioUI(prevIdx, false);
  }
}

function updateListeningAudioUI(qIdx, isPlaying) {
  const isBn = typeof AppState !== "undefined" && AppState.currentLang === "bn";
  // Active test player button
  const activeBtn = document.getElementById(`btn-mock-listening-play-${qIdx}`);
  if (activeBtn) {
    if (isPlaying) {
      activeBtn.classList.add("playing");
      const label = activeBtn.querySelector(".play-label");
      const icon = activeBtn.querySelector(".play-icon");
      if (label) label.textContent = isBn ? "অডিও থামান (Stop)" : "Stop Audio";
      if (icon) icon.textContent = "⏹️";
    } else {
      activeBtn.classList.remove("playing");
      const label = activeBtn.querySelector(".play-label");
      const icon = activeBtn.querySelector(".play-icon");
      if (label) label.textContent = isBn ? "লিসেনিং অডিও শুনুন" : "Play Listening Audio";
      if (icon) icon.textContent = "▶️";
    }
  }

  // Review player button
  const reviewBtn = document.getElementById(`btn-review-audio-${qIdx}`);
  if (reviewBtn) {
    if (isPlaying) {
      reviewBtn.classList.add("playing");
      reviewBtn.innerHTML = `<span>⏹️</span> <span>${isBn ? "থামান" : "Stop"}</span>`;
    } else {
      reviewBtn.classList.remove("playing");
      reviewBtn.innerHTML = `<span>▶️</span> <span>${isBn ? "অডিও শুনুন" : "Play Audio"}</span>`;
    }
  }
}

function toggleTranscriptCollapse(qIdx) {
  const body = document.getElementById(`transcript-body-${qIdx}`);
  const btn = document.getElementById(`btn-toggle-transcript-${qIdx}`);
  if (!body) return;
  const isHidden = body.style.display === "none";
  body.style.display = isHidden ? "flex" : "none";
  if (btn) {
    const isBn = typeof AppState !== "undefined" && AppState.currentLang === "bn";
    btn.innerHTML = isHidden 
      ? `<span>📖</span> <span>${isBn ? "স্ক্রিপ্ট লুকান" : "Hide Script"}</span>` 
      : `<span>📖</span> <span>${isBn ? "স্ক্রিপ্ট দেখুন" : "View Script"}</span>`;
  }
}

// -------------------------------------------------------------
// Furigana, Translation & Section Navigation Engine
// -------------------------------------------------------------
function toggleMockFurigana() {
  MockTestState.furiOn = !MockTestState.furiOn;
  applyMockFurigana();
}

function applyMockFurigana() {
  const container = document.getElementById("mock-main-container");
  if (!container) return;
  container.classList.toggle("mock-furi-off", !MockTestState.furiOn);
  const btn = document.getElementById("btn-mock-furi-toggle");
  if (btn) {
    btn.classList.toggle("active", MockTestState.furiOn);
    btn.innerHTML = `<span class="icon">あ</span> <span>${MockTestState.furiOn ? 'ふりがな ON' : 'ふりがな OFF'}</span>`;
  }
}

function jumpToMockSection(secKey) {
  if (!MockTestState.questions) return;
  const idx = MockTestState.questions.findIndex(q => q.section === secKey);
  if (idx !== -1) {
    jumpToMockQuestion(idx);
  }
}

function toggleQuestionTranslation(qIdx) {
  const box = document.getElementById(`q-tr-box-${qIdx}`);
  const btn = document.getElementById(`btn-toggle-tr-${qIdx}`);
  if (!box) return;
  const isHidden = box.style.display === "none";
  box.style.display = isHidden ? "block" : "none";
  if (btn) {
    const isBn = typeof AppState !== "undefined" && AppState.currentLang === "bn";
    const label = btn.querySelector(".label");
    if (label) {
      label.textContent = isHidden 
        ? (isBn ? "অনুবাদ লুকান" : "Hide Translation") 
        : (isBn ? "বাংলা অনুবাদ ও রোমাজি দেখুন" : "Show Translation & Romaji");
    }
    btn.classList.toggle("active", isHidden);
  }
}

function renderTranslationBoxHtml(tr, isBn) {
  if (!tr) return "";
  let h = "";
  if (tr.plines && tr.plines.length) {
    h += `<div class="tr-section-title">📖 ${isBn ? "অনুচ্ছেদ (লাইন বাই লাইন অনুবাদ)" : "Passage Translation"}</div>`;
    tr.plines.forEach(l => {
      h += `
        <div class="tr-line-row">
          <div class="tr-jp">${l.jp}</div>
          ${l.rm ? `<div class="tr-rm"><b>${isBn ? "রোমাজি" : "Romaji"}:</b> ${l.rm}</div>` : ""}
          ${l.bn ? `<div class="tr-bn"><b>${isBn ? "বাংলা" : "Bengali"}:</b> ${l.bn}</div>` : ""}
        </div>
      `;
    });
  }
  if (tr.lines && tr.lines.length) {
    h += `<div class="tr-section-title">📌 ${isBn ? "প্রশ্ন বাক্য (লাইন বাই লাইন অনুবাদ)" : "Sentence Translation"}</div>`;
    tr.lines.forEach(l => {
      h += `
        <div class="tr-line-row">
          <div class="tr-jp">${l.jp}</div>
          ${l.rm ? `<div class="tr-rm"><b>${isBn ? "রোমাজি" : "Romaji"}:</b> ${l.rm}</div>` : ""}
          ${l.bn ? `<div class="tr-bn"><b>${isBn ? "বাংলা" : "Bengali"}:</b> ${l.bn}</div>` : ""}
        </div>
      `;
    });
  }
  if (tr.opts && tr.opts.length) {
    h += `<div class="tr-section-title">📌 ${isBn ? "অপশনগুলোর অর্থ" : "Options Translation"}</div>`;
    tr.opts.forEach((o, i) => {
      const label = o.label || String.fromCharCode(65 + i);
      h += `
        <div class="tr-line-row opt-row">
          <div class="tr-jp"><span class="tr-opt-badge">${label}.</span> ${o.jp}</div>
          ${o.rm ? `<div class="tr-rm"><b>${isBn ? "রোমাজি" : "Romaji"}:</b> ${o.rm}</div>` : ""}
          ${o.bn ? `<div class="tr-bn"><b>${isBn ? "বাংলা" : "Bengali"}:</b> ${o.bn}</div>` : ""}
        </div>
      `;
    });
  }
  return h;
}


function initMockTestInterface() {
  if (MockTestState.isActive && !MockTestState.isCompleted) {
    renderMockTestActive();
  } else if (MockTestState.isCompleted && MockTestState.result) {
    renderMockTestResult();
  } else {
    renderMockTestSetup();
  }
}

// -------------------------------------------------------------
// 1. Setup Screen
// -------------------------------------------------------------
function renderMockTestSetup() {
  const container = document.getElementById("mock-main-container");
  if (!container) return;

  const isBn = AppState.currentLang === "bn";
  const n5Count = KANJI_DATA.filter(k => k.level === "JLPT N5").length;
  const n4Count = KANJI_DATA.filter(k => k.level === "JLPT N4").length;
  const isJftDedicated = !!MockTestState.isDedicatedJft;
  const isJft = isJftDedicated || MockTestState.selectedLevel === "JFT-A2";

  // Ensure activeJftTest is up-to-date
  const activeJftTest = (typeof getJftMockTest === "function")
    ? getJftMockTest(MockTestState.selectedJftMockId || "mock-1")
    : (typeof JFT_MOCK_TEST_1 !== "undefined" ? JFT_MOCK_TEST_1 : null);
  MockTestState.activeJftTest = activeJftTest;

  // -----------------------------------------------------------------
  // VIEW 1: DEDICATED JFT-A2 MOCK TEST (Work in Progress per launch plan)
  // -----------------------------------------------------------------
  if (isJftDedicated) {
    container.innerHTML = `
      <div class="mock-setup-card">
        <div class="submod-wip-card">
          <div class="wip-inner">
            <div class="wip-icon-circle">🚧</div>
            <h2 class="wip-title">${isBn ? "কাজ চলমান" : "Work in Progress"}</h2>
            <div class="wip-badge">JFT-A2 • ${isBn ? "অফিসিয়াল মক টেস্ট" : "Official Mock Test"}</div>
            <p class="wip-desc">
              ${isBn
                ? "JFT-Basic A2 অফিসিয়াল মক টেস্ট মডিউলটি বর্তমানে আপডেট ও যাচাইয়ের কাজ চলমান রয়েছে। খুব শীঘ্রই এটি সবার জন্য উন্মুক্ত করা হবে।"
                : "The JFT-Basic A2 Official Mock Test module is currently under development and verification. It will be live soon."}
            </p>
            <div class="wip-status-pill">
              <span class="live-pulse-dot"></span>
              <span>${isBn ? "উন্নয়ন কাজ প্রক্রিয়াধীন..." : "Under Active Development..."}</span>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // -----------------------------------------------------------------
  // VIEW 2: UNIVERSAL MOCK TEST CENTER (Opened from Main Home Page / Bottom Tab)
  // "সকল মক টেস্ট" - ALL EXAM LEVELS AVAILABLE HERE (JLPT N5, N4, ALL, JFT-A2)
  // -----------------------------------------------------------------
  container.innerHTML = `
    <div class="mock-setup-card">
      <div class="setup-header">
        <div class="setup-badge">⏱️ JLPT & JFT-A2 REAL SIMULATOR</div>
        <h2 class="setup-title">
          ${isBn ? "JLPT & JFT-A2 অফিসিয়াল মক টেস্ট সেন্টার" : "JLPT & JFT-A2 Official Mock Test Center"}
        </h2>
        <p class="setup-subtitle">
          ${isBn 
            ? "JLPT (N5, N4) ও JFT-Basic A2 এর বাস্তব পরীক্ষার মক টেস্ট • আসল সময়সীমা, কাউন্টডাউন টাইমার ও পূর্ণাঙ্গ ফলাফল" 
            : "Simulate real JLPT (N5, N4) exams with official timers, question palettes, and diagnostic analytics."}
        </p>
      </div>

      <!-- Level & Category Selector (All Levels on Main Page) -->
      <div class="setup-group">
        <label class="group-label">
          <strong>${isBn ? "১. পরীক্ষার লেভেল ও ধরন নির্বাচন করুন:" : "1. Select Exam Level & Category:"}</strong>
        </label>
        <div class="mock-level-grid" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));">
          
          <!-- JLPT N5 -->
          <div class="mock-level-option ${MockTestState.selectedLevel === "JLPT N5" ? "active" : ""}" onclick="selectMockLevel('JLPT N5')">
            <div class="level-top">
              <span class="level-tag">JLPT N5</span>
              <span class="count-badge">${n5Count} ${isBn ? "কানজি" : "Kanji"}</span>
            </div>
            <div class="level-desc">${isBn ? "প্রাথমিক ব্যাকরণ ও বর্ণমালা দক্ষতা" : "Basic Kanji & Essential Vocabulary"}</div>
          </div>

          <!-- JLPT N4 -->
          <div class="mock-level-option ${MockTestState.selectedLevel === "JLPT N4" ? "active" : ""}" onclick="selectMockLevel('JLPT N4')">
            <div class="level-top">
              <span class="level-tag">JLPT N4</span>
              <span class="count-badge">${n4Count} ${isBn ? "কানজি" : "Kanji"}</span>
            </div>
            <div class="level-desc">${isBn ? "দৈনন্দিন ও ব্যবহারিক জাপানি দক্ষতা" : "Intermediate Daily Life Kanji & Context"}</div>
          </div>

          <!-- JFT-A2 -->
          <div class="mock-level-option ${MockTestState.selectedLevel === "JFT-A2" ? "active" : ""}" onclick="selectMockLevel('JFT-A2')">
            <div class="level-top">
              <span class="level-tag">JFT-A2</span>
              <span class="count-badge">${isBn ? "কাজ চলমান" : "In Progress"}</span>
            </div>
            <div class="level-desc">${isBn ? "অফিসিয়াল মক টেস্ট (কাজ চলমান)" : "Official Mock Test (Work in Progress)"}</div>
          </div>

          <!-- ALL (N5 + N4) -->
          <div class="mock-level-option ${MockTestState.selectedLevel === "ALL" ? "active" : ""}" onclick="selectMockLevel('ALL')">
            <div class="level-top">
              <span class="level-tag">${isBn ? "সম্মিলিত (N5 + N4)" : "Combined (N5 + N4)"}</span>
              <span class="count-badge">${KANJI_DATA.length} ${isBn ? "কানজি" : "Kanji"}</span>
            </div>
            <div class="level-desc">${isBn ? "উভয় লেভেলের মিশ্রিত চ্যালেঞ্জ" : "All Available Curated Kanji in Academy"}</div>
          </div>

        </div>
      </div>

      <!-- If JFT-A2 is chosen on the Main Mock Test Page, show "কাজ চলমান" notice -->
      ${isJft ? `
        <div class="submod-wip-card" style="margin-top: 18px;">
          <div class="wip-inner">
            <div class="wip-icon-circle">🚧</div>
            <h2 class="wip-title">${isBn ? "কাজ চলমান" : "Work in Progress"}</h2>
            <div class="wip-badge">JFT-A2 • ${isBn ? "অফিসিয়াল মক টেস্ট" : "Official Mock Test"}</div>
            <p class="wip-desc">
              ${isBn
                ? "JFT-Basic A2 এর অফিসিয়াল মক টেস্ট মডিউলটি আপাতত অনলাইন করা হচ্ছে না; বর্তমানে উন্নয়ন ও যাচাইয়ের কাজ চলমান রয়েছে। খুব শীঘ্রই এটি সবার জন্য উন্মুক্ত করা হবে।"
                : "The JFT-Basic A2 Official Mock Test is not online yet. Development is currently in progress and will be available soon."}
            </p>
            <div class="wip-status-pill">
              <span class="live-pulse-dot"></span>
              <span>${isBn ? "উন্নয়ন কাজ প্রক্রিয়াধীন..." : "Under Active Development..."}</span>
            </div>
          </div>
        </div>
      ` : `
        <!-- Question Count & Time Setup (for JLPT) -->
        <div class="setup-group">
          <label class="group-label">
            <strong>${isBn ? "২. পরীক্ষার আকার ও সময় নির্বাচন করুন:" : "2. Select Test Length & Time:"}</strong>
          </label>
          <div class="mock-preset-grid">
            <div class="mock-preset-chip ${MockTestState.questionCount === 15 ? "active" : ""}" onclick="selectMockPreset(15, 15)">
              <span class="preset-name">⚡ ${isBn ? "কুইক ড্রিল" : "Quick Drill"}</span>
              <span class="preset-details">১৫ ${isBn ? "প্রশ্ন" : "Qs"} • ১৫ ${isBn ? "মিনিট" : "mins"}</span>
            </div>
            <div class="mock-preset-chip ${MockTestState.questionCount === 25 ? "active" : ""}" onclick="selectMockPreset(25, 25)">
              <span class="preset-name">🎯 ${isBn ? "আসল JLPT স্ট্যান্ডার্ড" : "Official JLPT Standard"}</span>
              <span class="preset-details">২৫ ${isBn ? "প্রশ্ন" : "Qs"} • ২৫ ${isBn ? "মিনিট" : "mins"}</span>
            </div>
            <div class="mock-preset-chip ${MockTestState.questionCount === 40 ? "active" : ""}" onclick="selectMockPreset(40, 35)">
              <span class="preset-name">🔥 ${isBn ? "মাস্টার চ্যালেঞ্জ" : "Master Challenge"}</span>
              <span class="preset-details">৪০ ${isBn ? "প্রশ্ন" : "Qs"} • ৩৫ ${isBn ? "মিনিট" : "mins"}</span>
            </div>
          </div>
        </div>

        <!-- Exam Rules Info Box -->
        <div class="mock-rules-box">
          <div class="rules-title">📌 ${isBn ? "পরীক্ষার নিয়মাবলী ও মূল্যায়ন পদ্ধতি:" : "Exam Rules & Instructions:"}</div>
          <ul class="rules-list">
            <li>${isBn ? "প্রতিটি প্রশ্নের ৪টি বিকল্প থাকবে। শুধুমাত্র ১টি সঠিক উত্তর বেছে নিন।" : "Each question has 4 choices. Select the single best answer."}</li>
            <li>${isBn ? "সন্দেহজনক প্রশ্নের ক্ষেত্রে '🚩 Mark for Review' চেপে রেখে পরবর্তীতে প্যালেট থেকে পুনরায় দেখতে পারবেন।" : "Use 'Mark for Review' to easily return to tricky questions from the navigation grid."}</li>
            <li>${isBn ? "JLPT নিয়ম অনুযায়ী ৬০% বা তার বেশি পেলে পাস হিসেবে গণ্য হবে।" : "Scoring 60% or higher is considered a Pass (合格)."}</li>
            <li>${isBn ? "পরীক্ষা সফলভাবে সম্পন্ন করলে আপনার অ্যাকাউন্টে এক্সট্রা XP যোগ হবে যা লিডারবোর্ডে যুক্ত হবে!" : "Passing awards bonus XP boosting your ranking on the Academy Leaderboard!"}</li>
          </ul>
        </div>

        <!-- Start Button -->
        <div class="setup-actions">
          <button class="btn-start-mock" onclick="startMockTest()">
            <span class="icon">🚀</span>
            <span>${isBn ? "মক টেস্ট শুরু করুন" : "Start Mock Test"}</span>
          </button>
        </div>
      `}
    </div>
  `;
}

function selectJftMockTest(testId) {
  const testData = (typeof getJftMockTest === "function") ? getJftMockTest(testId) : null;
  if (!testData) return;
  MockTestState.selectedJftMockId = testData.id;
  MockTestState.activeJftTest = testData;
  MockTestState.questionCount = testData.questions.length;
  MockTestState.durationMinutes = testData.defaultDurationMinutes || 60;
  renderMockTestSetup();
  if (window.sound) window.sound.playClick();
}

function selectMockLevel(level) {
  MockTestState.selectedLevel = level;
  if (level === "JFT-A2") {
    const testData = (typeof getJftMockTest === "function") 
      ? getJftMockTest(MockTestState.selectedJftMockId || "mock-1") 
      : null;
    MockTestState.activeJftTest = testData;
    MockTestState.questionCount = testData ? testData.questions.length : 38;
    MockTestState.durationMinutes = testData ? (testData.defaultDurationMinutes || 60) : 60;
  } else {
    MockTestState.questionCount = 25;
    MockTestState.durationMinutes = 25;
  }
  renderMockTestSetup();
  if (window.sound) window.sound.playClick();
}

function selectMockPreset(count, mins) {
  MockTestState.questionCount = count;
  MockTestState.durationMinutes = mins;
  renderMockTestSetup();
  if (window.sound) window.sound.playClick();
}

// -------------------------------------------------------------
// 2. Question Generation Engine
// -------------------------------------------------------------
function generateMockQuestions() {
  if (MockTestState.selectedLevel === "JFT-A2") {
    const testData = (typeof getJftMockTest === "function")
      ? getJftMockTest(MockTestState.selectedJftMockId || "mock-1")
      : (typeof JFT_MOCK_TEST_1 !== "undefined" ? JFT_MOCK_TEST_1 : null);
    if (testData && testData.questions) {
      MockTestState.activeJftTest = testData;
      return JSON.parse(JSON.stringify(testData.questions));
    }
  }

  let pool = KANJI_DATA;
  if (MockTestState.selectedLevel === "JLPT N5") {
    pool = KANJI_DATA.filter(k => k.level === "JLPT N5");
  } else if (MockTestState.selectedLevel === "JLPT N4") {
    pool = KANJI_DATA.filter(k => k.level === "JLPT N4");
  }

  if (pool.length === 0) pool = KANJI_DATA;

  // Shuffle pool
  const shuffledPool = [...pool].sort(() => 0.5 - Math.random());
  const selectedKanji = shuffledPool.slice(0, Math.min(MockTestState.questionCount, shuffledPool.length));

  const questions = [];
  const questionTypes = ["reading", "orthography", "context", "meaning"];

  selectedKanji.forEach((k, idx) => {
    const qType = questionTypes[idx % questionTypes.length];
    let qObj = null;

    if (qType === "reading") {
      qObj = createReadingQuestion(k, pool, idx + 1);
    } else if (qType === "orthography") {
      qObj = createOrthographyQuestion(k, pool, idx + 1);
    } else if (qType === "context") {
      qObj = createContextQuestion(k, pool, idx + 1);
    } else {
      qObj = createMeaningQuestion(k, pool, idx + 1);
    }

    if (!qObj) {
      qObj = createReadingQuestion(k, pool, idx + 1);
    }
    questions.push(qObj);
  });

  return questions;
}

// Type 1: 漢字読み (Kanji Reading)
function createReadingQuestion(k, pool, qNum) {
  const example = (k.examples && k.examples.length > 0) ? k.examples[0] : null;
  const word = example ? example.word : k.kanji;
  let fallbackReading = "";
  if (window.sound && typeof window.sound.extractPrimaryReading === "function") {
    fallbackReading = window.sound.extractPrimaryReading(k.kunyomi) || window.sound.extractPrimaryReading(k.onyomi) || k.kanji;
  } else {
    const kunStr = Array.isArray(k.kunyomi) ? k.kunyomi[0] : (k.kunyomi && k.kunyomi.kana ? k.kunyomi.kana.split(/[,、]/)[0] : "");
    const onStr = Array.isArray(k.onyomi) ? k.onyomi[0] : (k.onyomi && k.onyomi.kana ? k.onyomi.kana.split(/[,、]/)[0] : "");
    fallbackReading = (kunStr && kunStr !== "-") ? kunStr.replace(/\./g, "") : (onStr || k.kanji);
  }
  const reading = example ? example.reading : fallbackReading;
  const sentence = example ? example.sentence : `この漢字は【${word}】です。`;
  const sentenceBn = example ? example.sentenceBn : "";

  // Highlight word in sentence with 【...】
  let displaySentence = sentence;
  if (!displaySentence.includes("【")) {
    displaySentence = displaySentence.replace(word, `【${word}】`);
  }

  // Generate 3 distractors
  const distractors = new Set();
  const variations = generateReadingDistractors(reading);
  variations.forEach(v => {
    if (v !== reading) distractors.add(v);
  });

  let attempts = 0;
  while (distractors.size < 3 && attempts < 30) {
    attempts++;
    const randomK = pool[Math.floor(Math.random() * pool.length)];
    if (randomK.examples && randomK.examples[0] && randomK.examples[0].reading !== reading) {
      distractors.add(randomK.examples[0].reading);
    }
  }

  const options = [reading, ...Array.from(distractors).slice(0, 3)].sort(() => 0.5 - Math.random());
  const correctIndex = options.indexOf(reading);

  return {
    qNum,
    type: "reading",
    points: 6,
    typeBadge: "問題 1: 漢字読み (কাঞ্জি পঠন)",
    instruction: "【　】の言葉の読み方として最もよいものを一つ選びなさい。",
    instructionBn: "বন্ধনীভুক্ত 【 】 কাঞ্জি শব্দটির সঠিক হিরাগানা উচ্চারণ নির্বাচন করুন:",
    sentenceJp: displaySentence,
    sentenceBn: sentenceBn,
    target: word,
    options: options,
    correctIndex: correctIndex,
    correctText: reading,
    explanation: `সঠিক উত্তর: <strong>${reading}</strong>। '${word}' শব্দের অর্থ হলো '${example ? example.meaningBn : k.meaningBn}'।`,
    kanjiChar: k.kanji
  };
}

// Type 2: 表記 (Orthography / Kanji Selection)
function createOrthographyQuestion(k, pool, qNum) {
  const example = (k.examples && k.examples.length > 0) ? k.examples[0] : null;
  const word = example ? example.word : k.kanji;
  const reading = example ? example.reading : "ことば";
  const sentence = example ? example.sentence : `これは${word}です。`;
  const sentenceBn = example ? example.sentenceBn : "";

  let displaySentence = sentence.replace(word, `【${reading}】`);

  const distractors = new Set();
  let attempts = 0;
  while (distractors.size < 3 && attempts < 40) {
    attempts++;
    const randomK = pool[Math.floor(Math.random() * pool.length)];
    if (randomK.kanji !== k.kanji) {
      const otherWord = (randomK.examples && randomK.examples[0]) ? randomK.examples[0].word : randomK.kanji;
      if (otherWord !== word) distractors.add(otherWord);
    }
  }

  const options = [word, ...Array.from(distractors).slice(0, 3)].sort(() => 0.5 - Math.random());
  const correctIndex = options.indexOf(word);

  return {
    qNum,
    type: "orthography",
    points: 6,
    typeBadge: "問題 2: 表記 (কাঞ্জি লিখন ও নির্বাচন)",
    instruction: "【　】の言葉を漢字で書くとき、最もよいものを一つ選びなさい。",
    instructionBn: "বন্ধনীভুক্ত হিরাগানা শব্দটিকে কাঞ্জিতে প্রকাশের ক্ষেত্রে সঠিক কাঞ্জিটি বাছাই করুন:",
    sentenceJp: displaySentence,
    sentenceBn: sentenceBn,
    target: reading,
    options: options,
    correctIndex: correctIndex,
    correctText: word,
    explanation: `সঠিক কাঞ্জি: <strong>${word}</strong> (উচ্চারণ: ${reading})। অর্থ: ${example ? example.meaningBn : k.meaningBn}।`,
    kanjiChar: k.kanji
  };
}

// Type 3: 文脈規定 (Contextual Vocabulary Blank)
function createContextQuestion(k, pool, qNum) {
  const example = (k.examples && k.examples.length > 0) ? k.examples[0] : null;
  const word = example ? example.word : k.kanji;
  const sentence = example ? example.sentence : `毎日の生活で${word}を使います。`;
  const sentenceBn = example ? example.sentenceBn : "";

  const blankSentence = sentence.replace(word, ` (　_____　) `);

  const distractors = new Set();
  let attempts = 0;
  while (distractors.size < 3 && attempts < 40) {
    attempts++;
    const randomK = pool[Math.floor(Math.random() * pool.length)];
    if (randomK.kanji !== k.kanji) {
      const otherWord = (randomK.examples && randomK.examples[0]) ? randomK.examples[0].word : randomK.kanji;
      if (otherWord !== word) distractors.add(otherWord);
    }
  }

  const options = [word, ...Array.from(distractors).slice(0, 3)].sort(() => 0.5 - Math.random());
  const correctIndex = options.indexOf(word);

  return {
    qNum,
    type: "context",
    points: 6,
    typeBadge: "問題 3: 文脈規定 (প্রাসঙ্গিক শূন্যস্থান পূরণ)",
    instruction: "(　) に入れるのに最もよいものを一つ選びなさい。",
    instructionBn: "বাক্যের শূন্যস্থানে অর্থের সঙ্গতি অনুযায়ী সবচেয়ে উপযুক্ত শব্দটি নির্বাচন করুন:",
    sentenceJp: blankSentence,
    sentenceBn: sentenceBn,
    target: word,
    options: options,
    correctIndex: correctIndex,
    correctText: word,
    explanation: `সঠিক উত্তর: <strong>${word}</strong> (${example ? example.reading : ""})। বাক্যটির অর্থ: "${sentenceBn}"।`,
    kanjiChar: k.kanji
  };
}

// Type 4: 意味 (Kanji & Word Meaning)
function createMeaningQuestion(k, pool, qNum) {
  const meaning = k.meaningBn;
  const word = (k.examples && k.examples[0]) ? k.examples[0].word : k.kanji;
  const reading = (k.examples && k.examples[0]) ? k.examples[0].reading : "";

  const distractors = new Set();
  let attempts = 0;
  while (distractors.size < 3 && attempts < 40) {
    attempts++;
    const randomK = pool[Math.floor(Math.random() * pool.length)];
    if (randomK.kanji !== k.kanji && randomK.meaningBn !== meaning) {
      distractors.add(randomK.meaningBn);
    }
  }

  const options = [meaning, ...Array.from(distractors).slice(0, 3)].sort(() => 0.5 - Math.random());
  const correctIndex = options.indexOf(meaning);

  return {
    qNum,
    type: "meaning",
    points: 6,
    typeBadge: "問題 4: 語意 (শব্দার্থ ও ভাবার্থ)",
    instruction: "次の漢字または言葉の意味として最もふさわしいものを選びなさい。",
    instructionBn: "নিচের কাঞ্জি বা শব্দটির সঠিক বাংলা অর্থ কোনটি?",
    sentenceJp: `【 ${word} 】 (${reading})`,
    sentenceBn: "",
    target: word,
    options: options,
    correctIndex: correctIndex,
    correctText: meaning,
    explanation: `সঠিক অর্থ: <strong>${meaning}</strong>। '${word}' (${reading}) শব্দের সঠিক অর্থ এটিই।`,
    kanjiChar: k.kanji
  };
}

function generateReadingDistractors(reading) {
  const result = [];
  if (reading.endsWith("う")) {
    result.push(reading.slice(0, -1) + "お");
    result.push(reading.slice(0, -1));
  } else {
    result.push(reading + "う");
  }
  if (reading.includes("っ")) {
    result.push(reading.replace("っ", "つ"));
  } else if (reading.length >= 3) {
    result.push(reading[0] + "っ" + reading.slice(2));
  }
  if (reading.includes("じ")) result.push(reading.replace("じ", "ち"));
  if (reading.includes("ず")) result.push(reading.replace("ず", "す"));
  if (reading.includes("ば")) result.push(reading.replace("ば", "は"));
  if (reading.includes("だ")) result.push(reading.replace("だ", "た"));
  return result;
}

// -------------------------------------------------------------
// 3. Start & Active Exam Execution
// -------------------------------------------------------------
function startMockTest() {
  stopListeningAudio();
  if (MockTestState.selectedLevel === "JFT-A2" || MockTestState.isDedicatedJft) {
    renderMockTestSetup();
    if (typeof showToast === "function") {
      showToast(AppState.currentLang === "bn" ? "JFT-A2 অফিসিয়াল মক টেস্টের কাজ চলমান রয়েছে।" : "JFT-A2 Official Mock Test is under development.");
    }
    return;
  }

  MockTestState.questions = generateMockQuestions();
  MockTestState.currentIndex = 0;
  MockTestState.userAnswers = {};
  MockTestState.flagged = {};
  MockTestState.isActive = true;
  MockTestState.isCompleted = false;
  MockTestState.isPaused = false;
  MockTestState.timeRemaining = MockTestState.durationMinutes * 60;
  MockTestState.startTime = new Date();
  MockTestState.result = null;

  if (MockTestState.timerInterval) clearInterval(MockTestState.timerInterval);
  MockTestState.timerInterval = setInterval(tickMockTimer, 1000);

  if (window.sound) window.sound.playClick();
  renderMockTestActive();
}

function tickMockTimer() {
  if (MockTestState.isPaused || !MockTestState.isActive) return;

  MockTestState.timeRemaining--;

  const timerEl = document.getElementById("mock-timer-display");
  if (timerEl) {
    const mins = Math.floor(MockTestState.timeRemaining / 60);
    const secs = MockTestState.timeRemaining % 60;
    timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    // Urgent warning pulsing when under 2 minutes
    if (MockTestState.timeRemaining <= 120) {
      timerEl.classList.add("timer-urgent");
    } else {
      timerEl.classList.remove("timer-urgent");
    }
  }

  // Time is up!
  if (MockTestState.timeRemaining <= 0) {
    clearInterval(MockTestState.timerInterval);
    submitMockTest(true);
  }
}

function renderMockTestActive() {
  const container = document.getElementById("mock-main-container");
  if (!container) return;

  if (MockTestState.activeListeningIdx !== null && MockTestState.activeListeningIdx !== MockTestState.currentIndex) {
    stopListeningAudio();
  }

  const q = MockTestState.questions[MockTestState.currentIndex];
  if (!q) return;

  const total = MockTestState.questions.length;
  const currentNum = MockTestState.currentIndex + 1;
  const isBn = AppState.currentLang === "bn";
  const isJft = MockTestState.selectedLevel === "JFT-A2";

  const answeredCount = Object.keys(MockTestState.userAnswers).length;
  const flaggedCount = Object.values(MockTestState.flagged).filter(Boolean).length;
  const remainingCount = total - answeredCount;

  const mins = Math.floor(MockTestState.timeRemaining / 60);
  const secs = MockTestState.timeRemaining % 60;
  const timerStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const isFlagged = !!MockTestState.flagged[MockTestState.currentIndex];
  const selectedOption = MockTestState.userAnswers[MockTestState.currentIndex];

  container.innerHTML = `
    <div class="mock-active-layout">
      
      <!-- Top Exam Bar -->
      <div class="mock-top-bar">
        <div class="exam-info-pill">
          <span class="icon">${isJft ? "🌸" : "⛩️"}</span>
          <strong>${isJft ? `${MockTestState.activeJftTest ? (isBn ? MockTestState.activeJftTest.titleBn : MockTestState.activeJftTest.title) : "JFT-A2 মক টেস্ট"} (${MockTestState.activeJftTest ? MockTestState.activeJftTest.totalPoints : 250} নম্বর)` : (`${MockTestState.selectedLevel} ${isBn ? "মক টেস্ট" : "Mock Exam"}`)}</strong>
          <span class="exam-progress-chip">${currentNum} / ${total}</span>
        </div>

        <div class="timer-badge-container">
          <span class="timer-icon">⏱️</span>
          <span id="mock-timer-display" class="timer-clock ${MockTestState.timeRemaining <= 120 ? "timer-urgent" : ""}">${timerStr}</span>
          <button class="btn-pause-exam" onclick="togglePauseMockTest()" title="${MockTestState.isPaused ? "পরীক্ষা পুনরায় চালান" : "সাময়িক বিরতি"}">
            ${MockTestState.isPaused ? "▶" : "⏸"}
          </button>
          <button id="btn-mock-furi-toggle" class="btn-mock-furi-toggle ${MockTestState.furiOn ? "active" : ""}" onclick="toggleMockFurigana()" title="${isBn ? "ফুরিগানা উচ্চারণ অন/অফ" : "Toggle Furigana Readings"}">
            <span class="icon">あ</span>
            <span>${MockTestState.furiOn ? "ふりがな ON" : "ふりがな OFF"}</span>
          </button>
        </div>

        <div class="exam-submit-wrap">
          <button class="btn-submit-exam" onclick="confirmSubmitMockTest()">
            ${isBn ? "পরীক্ষা জমা দিন" : "Submit Exam"} ➔
          </button>
        </div>
      </div>

      <!-- JFT 4-Section Indicator & Navigation Tabs -->
      ${isJft ? `
        <div class="jft-sections-tab-bar">
          <button class="jft-sec-pill ${q.section === 'vocab' ? 'active' : ''}" onclick="jumpToMockSection('vocab')">
            <span class="sec-dot"></span>
            <span>第1部: 文字・語彙 (${isBn ? "১-১৪" : "1-14"})</span>
          </button>
          <button class="jft-sec-pill ${q.section === 'grammar' ? 'active' : ''}" onclick="jumpToMockSection('grammar')">
            <span class="sec-dot"></span>
            <span>第2部: 会話・表現 (${isBn ? "১৫-২৯" : "15-29"})</span>
          </button>
          <button class="jft-sec-pill ${q.section === 'listening' ? 'active' : ''}" onclick="jumpToMockSection('listening')">
            <span class="sec-dot"></span>
            <span>第3部: 聴解 (${isBn ? "৩০-৩৯" : "30-39"})</span>
          </button>
          <button class="jft-sec-pill ${q.section === 'reading' ? 'active' : ''}" onclick="jumpToMockSection('reading')">
            <span class="sec-dot"></span>
            <span>第4部: 読解 (${isBn ? "৪০-৪৯" : "40-49"})</span>
          </button>
        </div>
      ` : ""}

      <!-- Main Columns: Question Area + Palette -->
      <div class="mock-main-grid">
        
        <!-- Left: Question Card -->
        <div class="mock-question-card">
          <div class="question-header">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span class="question-type-badge">${q.typeBadge || (q.sectionNameBn || "প্রশ্ন")}</span>
              ${q.points ? `<span class="q-points-chip">${q.points} ${isBn ? "নম্বর" : "pts"}</span>` : ""}
            </div>
            <button class="btn-flag-toggle ${isFlagged ? "flagged" : ""}" onclick="toggleFlagQuestion(${MockTestState.currentIndex})">
              <span>${isFlagged ? "🚩" : "🏳️"}</span>
              <span>${isFlagged ? (isBn ? "রিভিউ চিহ্নিত" : "Flagged") : (isBn ? "রিভিউয়ের জন্য মার্ক" : "Mark for Review")}</span>
            </button>
          </div>

          <div class="question-instruction">
            <div class="instruction-jp">${q.instruction}</div>
            ${q.instructionBn ? `<div class="instruction-bn">${q.instructionBn}</div>` : ""}
          </div>

          <!-- Interactive Question Translation Toggle Button -->
          ${q.tr ? `
            <div class="mock-question-tr-wrap">
              <button id="btn-toggle-tr-${MockTestState.currentIndex}" class="btn-toggle-tr" onclick="toggleQuestionTranslation(${MockTestState.currentIndex})">
                <span class="icon">🈳</span>
                <span class="label">${isBn ? "বাংলা অনুবাদ ও রোমাজি দেখুন" : "Show Translation & Romaji"}</span>
              </button>
              <div id="q-tr-box-${MockTestState.currentIndex}" class="question-tr-box" style="display: none;">
                ${renderTranslationBoxHtml(q.tr, isBn)}
              </div>
            </div>
          ` : ""}

          <!-- Listening Audio Player Card (Active Question) -->
          ${(q.isListening || (q.script && q.script.length > 0)) ? `
            <div class="mock-listening-player-box">
              <div class="listening-box-top">
                <div class="listening-badge-tag">
                  <span class="pulse-audio-dot"></span>
                  <span>🎧 聴解 (${isBn ? "লিসেনিং পরীক্ষা" : "Listening Audio"}) ${q.audioTrack ? `| Track ${q.audioTrack}` : ""}</span>
                </div>
                <span class="listening-tag-subtitle">
                  ${isBn ? "জাপানি অডিও কথোপকথন" : "Japanese Dialogue Audio"}
                </span>
              </div>
              <div class="listening-box-main">
                <button id="btn-mock-listening-play-${MockTestState.currentIndex}" class="btn-mock-listening-play ${MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === MockTestState.currentIndex ? "playing" : ""}" onclick="playQuestionListening(${MockTestState.currentIndex})">
                  <span class="play-icon">${MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === MockTestState.currentIndex ? "⏹️" : "▶️"}</span>
                  <span class="play-label">${MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === MockTestState.currentIndex ? (isBn ? "অডিও থামান (Stop)" : "Stop Audio") : (isBn ? "লিসেনিং অডিও শুনুন" : "Play Listening Audio")}</span>
                  <span class="audio-waves-container">
                    <span class="bar bar-1"></span>
                    <span class="bar bar-2"></span>
                    <span class="bar bar-3"></span>
                    <span class="bar bar-4"></span>
                  </span>
                </button>
                <div class="listening-hint-text">
                  <span class="hint-icon">💡</span>
                  <span>${isBn ? "কথোপকথনটি মনোযোগ দিয়ে শুনুন এবং সঠিক অপশন নির্বাচন করুন। প্রয়োজনে একাধিকবার শুনতে পারেন।" : "Listen attentively to the dialogue and choose your answer. You can replay anytime."}</span>
                </div>
              </div>
            </div>
          ` : ""}

          <!-- Question Media (Illustration / Listening Card) -->
          ${(q.mediaImg || (q.media && q.media.image) || q.image) ? `
            <div class="mock-question-media">
              <img src="${q.mediaImg || (q.media && q.media.image) || q.image}" alt="Question illustration" class="mock-media-img" />
            </div>
          ` : ""}

          <!-- Reading Comprehension Passage -->
          ${q.passageJp ? `
            <div class="mock-reading-box">
              ${q.passageTitle ? `<div class="passage-box-header">📖 ${q.passageTitle}</div>` : ""}
              <div class="passage-content-jp notranslate" translate="no">${q.passageJp.replace(/\n/g, '<br>')}</div>
              ${q.passageBn ? `<div class="passage-content-bn">➤ ${q.passageBn.replace(/\n/g, '<br>')}</div>` : ""}
            </div>
          ` : ""}

          <!-- Dialogue Box (Conversations) -->
          ${q.dialogue ? `
            <div class="mock-dialogue-box">
              ${q.dialogue.map(d => `
                <div class="dialogue-bubble-row ${d.speaker === 'A' || d.speaker === '田中' || d.speaker === 'みちこ' ? 'speaker-a' : 'speaker-b'}">
                  <span class="dialogue-avatar">${d.speaker === 'A' || d.speaker === '田中' || d.speaker === 'みちこ' ? '👤' : '👥'}</span>
                  <div class="dialogue-bubble">
                    <span class="dialogue-name">${d.speaker}</span>
                    <span class="dialogue-text">${d.text}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ""}

          <!-- Sentence Display -->
          ${q.sentenceJp ? `
            <div class="question-sentence-box">
              <div class="sentence-text notranslate" translate="no">${q.sentenceJp.replace(/\n/g, '<br>')}</div>
              ${q.sentenceBn ? `<div class="sentence-sub-bn">➤ ${q.sentenceBn}</div>` : ""}
            </div>
          ` : ""}

          <!-- Options 1 to 4 -->
          <div class="mock-options-list">
            ${q.options.map((opt, optIdx) => `
              <div class="mock-option-card ${selectedOption === optIdx ? "selected" : ""}" onclick="selectMockAnswer(${MockTestState.currentIndex}, ${optIdx})">
                <div class="option-number">${optIdx + 1}</div>
                <div class="option-label notranslate" translate="no">${opt}</div>
                <div class="option-radio">
                  <div class="radio-dot"></div>
                </div>
              </div>
            `).join("")}
          </div>

          <!-- Bottom Navigation Controls -->
          <div class="question-nav-footer">
            <button class="btn-mock-nav" onclick="prevMockQuestion()" ${MockTestState.currentIndex === 0 ? "disabled" : ""}>
              ← ${isBn ? "পূর্ববর্তী" : "Previous"}
            </button>
            <div class="nav-center-status">
              ${isBn ? `প্রশ্ন ${currentNum} এর ${total}` : `Question ${currentNum} of ${total}`}
            </div>
            <button class="btn-mock-nav primary" onclick="nextMockQuestion()">
              ${MockTestState.currentIndex === total - 1 ? (isBn ? "শেষ প্রশ্ন (জমা দিন)" : "Finish Exam") : (isBn ? "পরবর্তী ➔" : "Next ➔")}
            </button>
          </div>
        </div>

        <!-- Right: Interactive Question Palette Grid -->
        <div class="mock-palette-card">
          <div class="palette-header">
            <div class="palette-title">
              <span class="icon">📋</span> ${isBn ? "প্রশ্ন নির্দেশিকা প্যালেট" : "Question Palette"}
            </div>
          </div>

          <div class="palette-stats-summary">
            <div class="stat-pill answered">
              <span class="dot"></span>
              <span>${isBn ? "উত্তর সম্পন্ন" : "Answered"}: <strong>${answeredCount}</strong></span>
            </div>
            <div class="stat-pill remaining">
              <span class="dot"></span>
              <span>${isBn ? "বাকি" : "Remaining"}: <strong>${remainingCount}</strong></span>
            </div>
            <div class="stat-pill flagged">
              <span class="dot"></span>
              <span>${isBn ? "রিভিউ" : "Flagged"}: <strong>${flaggedCount}</strong></span>
            </div>
          </div>

          <!-- 1 to N Grid -->
          <div class="palette-grid">
            ${MockTestState.questions.map((_, idx) => {
              const isAns = MockTestState.userAnswers[idx] !== undefined;
              const isFlg = !!MockTestState.flagged[idx];
              const isCurr = idx === MockTestState.currentIndex;
              
              let classNames = ["palette-chip"];
              if (isCurr) classNames.push("current");
              if (isAns) classNames.push("answered");
              if (isFlg) classNames.push("flagged");

              return `
                <button class="${classNames.join(" ")}" onclick="jumpToMockQuestion(${idx})">
                  ${idx + 1}
                  ${isFlg ? `<span class="flag-icon">🚩</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>

          <div class="palette-footer-legend">
            <div class="legend-item"><span class="legend-color current"></span> ${isBn ? "বর্তমান" : "Current"}</div>
            <div class="legend-item"><span class="legend-color answered"></span> ${isBn ? "উত্তর সম্পন্ন" : "Answered"}</div>
            <div class="legend-item"><span class="legend-color flagged"></span> ${isBn ? "রিভিউ মার্ক" : "Flagged"}</div>
          </div>
        </div>

      </div>

    </div>
  `;
}

let mockAutoAdvanceTimer = null;

function clearMockAutoAdvance() {
  if (mockAutoAdvanceTimer) {
    clearTimeout(mockAutoAdvanceTimer);
    mockAutoAdvanceTimer = null;
  }
}

function selectMockAnswer(qIdx, optIdx) {
  clearMockAutoAdvance();
  MockTestState.userAnswers[qIdx] = optIdx;
  if (window.sound) window.sound.playClick();
  renderMockTestActive();

  // Auto-advance to next question if not the last question
  if (qIdx < MockTestState.questions.length - 1) {
    mockAutoAdvanceTimer = setTimeout(() => {
      if (MockTestState.currentIndex === qIdx && MockTestState.isActive && !MockTestState.isPaused) {
        nextMockQuestion();
      }
    }, 360);
  }
}

function toggleFlagQuestion(qIdx) {
  clearMockAutoAdvance();
  MockTestState.flagged[qIdx] = !MockTestState.flagged[qIdx];
  if (window.sound) window.sound.playClick();
  renderMockTestActive();
}

function nextMockQuestion() {
  clearMockAutoAdvance();
  stopListeningAudio();
  if (MockTestState.currentIndex < MockTestState.questions.length - 1) {
    MockTestState.currentIndex++;
    if (window.sound) window.sound.playClick();
    renderMockTestActive();
  } else {
    confirmSubmitMockTest();
  }
}

function prevMockQuestion() {
  clearMockAutoAdvance();
  stopListeningAudio();
  if (MockTestState.currentIndex > 0) {
    MockTestState.currentIndex--;
    if (window.sound) window.sound.playClick();
    renderMockTestActive();
  }
}

function jumpToMockQuestion(idx) {
  clearMockAutoAdvance();
  stopListeningAudio();
  if (idx >= 0 && idx < MockTestState.questions.length) {
    MockTestState.currentIndex = idx;
    if (window.sound) window.sound.playClick();
    renderMockTestActive();
  }
}

function togglePauseMockTest() {
  MockTestState.isPaused = !MockTestState.isPaused;
  renderMockTestActive();
}

function confirmSubmitMockTest() {
  const answeredCount = Object.keys(MockTestState.userAnswers).length;
  const total = MockTestState.questions.length;
  const remaining = total - answeredCount;
  const isBn = AppState.currentLang === "bn";

  const msg = remaining > 0 
    ? (isBn 
        ? `⚠️ আপনি ${total}টি প্রশ্নের মধ্যে ${answeredCount}টির উত্তর দিয়েছেন।\nএখনও ${remaining}টি প্রশ্ন বাকি আছে!\n\nআপনি কি নিশ্চিতভাবে পরীক্ষা জমা দিতে চান?`
        : `⚠️ You have answered ${answeredCount} of ${total} questions.\n${remaining} questions remain unanswered!\n\nAre you sure you want to submit?`)
    : (isBn 
        ? `🎉 আপনি সব প্রশ্নের উত্তর দিয়েছেন!\n\nআপনি কি পরীক্ষা সম্পন্ন করে ফলাফল দেখতে চান?` 
        : `🎉 You have answered all questions!\n\nReady to submit and view your score?`);

  if (confirm(msg)) {
    submitMockTest();
  }
}

// -------------------------------------------------------------
// 4. Test Submission & Diagnostic Scoring
// -------------------------------------------------------------
function submitMockTest(autoSubmit = false) {
  clearMockAutoAdvance();
  stopListeningAudio();
  if (MockTestState.timerInterval) clearInterval(MockTestState.timerInterval);
  MockTestState.isActive = false;
  MockTestState.isCompleted = true;

  if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
    window.Analytics.trackFeature("mock_test");
  }

  const isBn = AppState.currentLang === "bn";
  const isJft = MockTestState.selectedLevel === "JFT-A2";
  const total = MockTestState.questions.length;
  let correctCount = 0;
  let earnedPoints = 0;
  let totalPossiblePoints = 0;

  const categoryStats = isJft ? {
    script_vocab: { name: isBn ? "লিপি ও শব্দভাণ্ডার (文字・語彙)" : "Script & Vocabulary", earned: 0, total: 0, correctCount: 0, count: 0 },
    expression: { name: isBn ? "কথোপকথন ও অভিব্যক্তি (会話・表現)" : "Expression & Conversation", earned: 0, total: 0, correctCount: 0, count: 0 },
    listening: { name: isBn ? "শ্রবণ দক্ষতা (聴解)" : "Listening", earned: 0, total: 0, correctCount: 0, count: 0 },
    reading: { name: isBn ? "পঠন বোধগম্যতা (読解)" : "Reading Comprehension", earned: 0, total: 0, correctCount: 0, count: 0 }
  } : {
    reading: { correct: 0, total: 0 },
    orthography: { correct: 0, total: 0 },
    context: { correct: 0, total: 0 },
    meaning: { correct: 0, total: 0 }
  };

  MockTestState.questions.forEach((q, idx) => {
    const userChoice = MockTestState.userAnswers[idx];
    const isCorrect = userChoice === q.correctIndex;
    const pts = q.points || 6;
    totalPossiblePoints += pts;

    if (isCorrect) {
      correctCount++;
      earnedPoints += pts;
    }

    if (isJft) {
      const secKey = q.section || "script_vocab";
      if (!categoryStats[secKey]) {
        categoryStats[secKey] = {
          name: q.sectionName || secKey,
          earned: 0,
          total: 0,
          correctCount: 0,
          count: 0
        };
      }
      categoryStats[secKey].total += pts;
      categoryStats[secKey].count++;
      if (isCorrect) {
        categoryStats[secKey].earned += pts;
        categoryStats[secKey].correctCount++;
      }
    } else {
      if (categoryStats[q.type]) {
        categoryStats[q.type].total++;
        if (isCorrect) categoryStats[q.type].correct++;
      }
    }
  });

  const percentage = isJft 
    ? Math.round((earnedPoints / (totalPossiblePoints || 250)) * 100)
    : Math.round((correctCount / total) * 100);

  const passPoints = isJft 
    ? (MockTestState.activeJftTest ? (MockTestState.activeJftTest.passPoints || 200) : 200)
    : 60;

  const passed = isJft 
    ? (earnedPoints >= passPoints) // JFT 200 / 250 points passing standard
    : (percentage >= 60);   // JLPT 60% threshold

  const scaledScore = isJft
    ? earnedPoints
    : Math.round((correctCount / total) * 60);

  const timeSpentSeconds = (MockTestState.durationMinutes * 60) - Math.max(0, MockTestState.timeRemaining);

  // Record into progress gamification
  let xpResult = { earnedXP: 0 };
  if (window.progress && typeof window.progress.recordMockTestResult === "function") {
    xpResult = window.progress.recordMockTestResult(correctCount, total, MockTestState.selectedLevel, timeSpentSeconds);
  }

  MockTestState.result = {
    isJft: isJft,
    score: correctCount,
    total: total,
    earnedPoints: earnedPoints,
    totalPoints: isJft ? (totalPossiblePoints || 250) : 60,
    percentage: percentage,
    passed: passed,
    scaledScore: scaledScore,
    timeSpentSeconds: timeSpentSeconds,
    earnedXP: xpResult.earnedXP || (isJft ? 60 : 40),
    categoryStats: categoryStats,
    autoSubmit: autoSubmit
  };

  // Sound & Particle Celebrations
  if (passed) {
    if (window.sound) window.sound.playFanfare();
    if (window.celebration) window.celebration.fire("sakura", 120);
  } else {
    if (window.sound) window.sound.playWrong();
  }

  if (typeof updateGamificationUI === "function") updateGamificationUI();
  renderMockTestResult();
}

// -------------------------------------------------------------
// 5. Result Certificate & Analytics Screen
// -------------------------------------------------------------
function renderMockTestResult() {
  const container = document.getElementById("mock-main-container");
  if (!container || !MockTestState.result) return;

  const res = MockTestState.result;
  const isBn = AppState.currentLang === "bn";
  const isJft = res.isJft;

  const minsSpent = Math.floor(res.timeSpentSeconds / 60);
  const secsSpent = res.timeSpentSeconds % 60;
  const timeStr = `${minsSpent} ${isBn ? "মিনিট" : "mins"} ${secsSpent} ${isBn ? "সেকেন্ড" : "secs"}`;

  container.innerHTML = `
    <div class="mock-result-card">
      
      <!-- Certificate Header Banner -->
      <div class="result-banner ${res.passed ? "passed" : "failed"}">
        <div class="banner-status-badge">
          ${res.passed ? (isBn ? "🎉 উত্তীর্ণ (PASSED - 合格)" : "🎉 PASSED (合格)") : (isBn ? "⚠️ আরও অনুশীলন প্রয়োজন (NOT PASSED)" : "⚠️ NEEDS PRACTICE (不合格)")}
        </div>
        <h1 class="result-title">
          ${res.passed 
            ? (isBn ? "অভিনন্দন! আপনি পরীক্ষায় পাস করেছেন!" : "Congratulations! You Passed!") 
            : (isBn ? "মনোবল হারাবেন না! আরেকটু অনুশীলনেই সাফল্য আসবে" : "Keep Practicing! You'll Master It")}
        </h1>
        <p class="result-subtitle">
          ${isJft 
            ? `${MockTestState.activeJftTest ? (isBn ? MockTestState.activeJftTest.titleBn : MockTestState.activeJftTest.title) : "জেএফটি বেসিক A2 অফিসিয়াল মক টেস্ট"} (${isBn ? "Irodori ভিত্তিক সিলেবাস" : "Irodori Syllabus"})`
            : (`${MockTestState.selectedLevel} ${isBn ? "অফিসিয়াল ধাঁচের মক টেস্ট মূল্যায়ন" : "Official Style Mock Test Evaluation"}`)}
        </p>
      </div>

      <!-- Score Metrics Grid -->
      <div class="result-metrics-grid">
        <div class="metric-card">
          <div class="metric-label">${isBn ? (isJft ? "প্রাপ্ত মোট নম্বর" : "প্রাপ্ত সঠিক প্রশ্ন") : "Raw Score"}</div>
          <div class="metric-val primary">${isJft ? `${res.earnedPoints} / ${res.totalPoints || 250}` : `${res.score} / ${res.total}`}</div>
          <div class="metric-sub">${isJft ? `${res.score} / ${res.total} ${isBn ? "টি প্রশ্ন সঠিক" : "Correct"}` : `${res.percentage}% ${isBn ? "সঠিকতা" : "Accuracy"}`}</div>
        </div>

        <div class="metric-card">
          <div class="metric-label">${isBn ? (isJft ? "JFT পরীক্ষার ফলাফল" : "JLPT স্কেল্ড স্কোর") : (isJft ? "JFT Result" : "Scaled Points")}</div>
          <div class="metric-val gold">${isJft ? `${res.percentage}%` : `${res.scaledScore} / 60`}</div>
          <div class="metric-sub">${isJft ? (isBn ? "পাস মার্ক: ২০০+ নম্বর (৮০%)" : "Pass: 200+ pts") : (isBn ? "পাস মার্ক: ১৯+" : "Pass: 19+")}</div>
        </div>

        <div class="metric-card">
          <div class="metric-label">${isBn ? "সময় লেগেছে" : "Time Spent"}</div>
          <div class="metric-val">${timeStr}</div>
          <div class="metric-sub">${MockTestState.durationMinutes} ${isBn ? "মিনিটের মধ্যে" : "mins allocated"}</div>
        </div>

        <div class="metric-card">
          <div class="metric-label">${isBn ? "অর্জিত বোনাস XP" : "Earned XP"}</div>
          <div class="metric-val green">+${res.earnedXP} XP</div>
          <div class="metric-sub">${isBn ? "লিডারবোর্ডে যোগ হয়েছে" : "Added to Leaderboard"}</div>
        </div>
      </div>

      <!-- Category Performance Breakdown -->
      <div class="result-breakdown-box">
        <h3 class="breakdown-title">📊 ${isBn ? "বিভাগভিত্তিক দক্ষতা বিশ্লেষণ:" : "Section Diagnostic Breakdown:"}</h3>
        <div class="breakdown-grid">
          ${isJft ? Object.entries(res.categoryStats).map(([catKey, data]) => {
            const catPct = data.total > 0 ? Math.round((data.earned / data.total) * 100) : 0;
            return `
              <div class="breakdown-item">
                <div class="breakdown-label">
                  <span>${data.name}</span>
                  <strong>${data.earned} / ${data.total} ${isBn ? "নম্বর" : "pts"} (${catPct}%)</strong>
                </div>
                <div class="breakdown-bar-bg">
                  <div class="breakdown-bar-fill" style="width: ${catPct}%; background: ${catPct >= 80 ? "#10B981" : (catPct >= 50 ? "#F59E0B" : "#EF4444")};"></div>
                </div>
              </div>
            `;
          }).join("") : Object.entries(res.categoryStats).map(([catKey, data]) => {
            const catNames = {
              reading: isBn ? "কাঞ্জি পঠন (漢字読み)" : "Kanji Reading",
              orthography: isBn ? "কাঞ্জি লিখন (表記)" : "Orthography",
              context: isBn ? "প্রাসঙ্গিক শব্দ (文脈規定)" : "Contextual Use",
              meaning: isBn ? "শব্দার্থ (語意)" : "Meaning & Nuance"
            };
            const catPct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            return `
              <div class="breakdown-item">
                <div class="breakdown-label">
                  <span>${catNames[catKey] || catKey}</span>
                  <strong>${data.correct}/${data.total} (${catPct}%)</strong>
                </div>
                <div class="breakdown-bar-bg">
                  <div class="breakdown-bar-fill" style="width: ${catPct}%;"></div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="result-action-bar">
        <button class="btn-result-action" onclick="renderMockTestReview()">
          <span class="icon">📋</span>
          <span>${isBn ? "বিস্তারিত সমাধান ও ব্যাখ্যা দেখুন" : "Review All Answers & Explanations"}</span>
        </button>

        <button class="btn-result-action secondary" onclick="renderMockTestSetup()">
          <span class="icon">🔄</span>
          <span>${isBn ? "পুনরায় টেস্ট দিন" : "Retake Mock Test"}</span>
        </button>

        <button class="btn-result-action gold" onclick="switchToLeaderboardTab()">
          <span class="icon">🥇</span>
          <span>${isBn ? "লিডারবোর্ড দেখুন" : "View Leaderboard"}</span>
        </button>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 6. Comprehensive Review & Solutions Screen
// -------------------------------------------------------------
function renderMockTestReview() {
  const container = document.getElementById("mock-main-container");
  if (!container || !MockTestState.result) return;

  const isBn = AppState.currentLang === "bn";
  const filter = MockTestState.reviewFilter;

  const filteredQuestions = MockTestState.questions.filter((q, idx) => {
    const userChoice = MockTestState.userAnswers[idx];
    const isCorrect = userChoice === q.correctIndex;
    const isFlagged = !!MockTestState.flagged[idx];

    if (filter === "incorrect") return !isCorrect;
    if (filter === "flagged") return isFlagged;
    return true;
  });

  container.innerHTML = `
    <div class="mock-review-layout">
      
      <div class="review-header-bar">
        <button class="btn-back-to-result" onclick="renderMockTestResult()">
          ← ${isBn ? "ফলাফলে ফিরে যান" : "Back to Results"}
        </button>
        <h2 class="review-title">
          📝 ${isBn ? "পরীক্ষার সম্পূর্ণ প্রশ্ন ও সমাধান পর্যালোচনা" : "Detailed Solutions & Explanations"}
        </h2>
      </div>

      <!-- Filter Chips -->
      <div class="review-filter-bar">
        <button class="review-filter-btn ${filter === "all" ? "active" : ""}" onclick="setReviewFilter('all')">
          ${isBn ? "সব প্রশ্ন" : "All Questions"} (${MockTestState.questions.length})
        </button>
        <button class="review-filter-btn ${filter === "incorrect" ? "active" : ""}" onclick="setReviewFilter('incorrect')">
          ${isBn ? "ভুল প্রশ্নসমূহ" : "Incorrect Only"} (${MockTestState.questions.length - MockTestState.result.score})
        </button>
        <button class="review-filter-btn ${filter === "flagged" ? "active" : ""}" onclick="setReviewFilter('flagged')">
          ${isBn ? "রিভিউ মার্ক করা" : "Flagged"} (${Object.values(MockTestState.flagged).filter(Boolean).length})
        </button>
      </div>

      <!-- Questions List -->
      <div class="review-cards-list">
        ${filteredQuestions.map((q) => {
          const originalIdx = MockTestState.questions.indexOf(q);
          const userChoice = MockTestState.userAnswers[originalIdx];
          const isCorrect = userChoice === q.correctIndex;
          const isUnanswered = userChoice === undefined;

          return `
            <div class="review-item-card ${isCorrect ? "correct" : "incorrect"}">
              <div class="review-card-top">
                <span class="q-badge">${isBn ? "প্রশ্ন" : "Question"} ${originalIdx + 1} ${q.points ? `(${q.points} ${isBn ? "নম্বর" : "Pts"})` : ""}</span>
                <span class="category-pill">${q.typeBadge || q.sectionNameBn}</span>
                <span class="result-status-pill ${isCorrect ? "pass" : "fail"}">
                  ${isCorrect ? (isBn ? `✓ সঠিক (+${q.points || 6})` : "✓ Correct") : (isUnanswered ? (isBn ? "⚠️ উত্তর দেওয়া হয়নি" : "⚠️ Skipped") : (isBn ? "✗ ভুল" : "✗ Incorrect"))}
                </span>
              </div>

              <div class="review-instruction">${q.instruction}</div>
              ${q.instructionBn ? `<div style="font-size: 0.9rem; color: #64748B; margin-bottom: 8px;">${q.instructionBn}</div>` : ""}

              <!-- Media image in review -->
              ${(q.mediaImg || (q.media && q.media.image) || q.image) ? `
                <div class="mock-review-media">
                  <img src="${q.mediaImg || (q.media && q.media.image) || q.image}" alt="Question media" class="mock-media-img" style="max-height: 280px;" />
                </div>
              ` : ""}

              <!-- Listening Dialogue & Full Transcript in Review -->
              ${(q.isListening || (q.scriptFull && q.scriptFull.length > 0) || (q.script && q.script.length > 0)) ? `
                <div class="review-listening-transcript-card">
                  <div class="review-transcript-top">
                    <div class="top-title">
                      <span class="head-icon">🎧</span>
                      <span>${isBn ? "লিসেনিং অডিও ও পূর্ণাঙ্গ চিত্রনাট্য (Listening Dialogue)" : "Listening Dialogue & Script"}</span>
                      ${q.audioTrack ? `<span class="review-track-badge">Track ${q.audioTrack}</span>` : ""}
                    </div>
                    <div class="transcript-top-actions">
                      <button id="btn-review-audio-${originalIdx}" class="btn-review-play-audio ${MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === originalIdx ? "playing" : ""}" onclick="playQuestionListening(${originalIdx})">
                        <span>${MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === originalIdx ? "⏹️" : "▶️"}</span>
                        <span>${MockTestState.listeningAudioPlaying && MockTestState.activeListeningIdx === originalIdx ? (isBn ? "থামান" : "Stop") : (isBn ? "অডিও শুনুন" : "Play Audio")}</span>
                      </button>
                      <button id="btn-toggle-transcript-${originalIdx}" class="btn-toggle-transcript" onclick="toggleTranscriptCollapse(${originalIdx})">
                        <span>📖</span>
                        <span>${isBn ? "স্ক্রিপ্ট লুকান" : "Hide Script"}</span>
                      </button>
                    </div>
                  </div>
                  
                  <div id="transcript-body-${originalIdx}" class="review-transcript-body">
                    ${(q.scriptFull && q.scriptFull.length > 0) ? q.scriptFull.map(line => `
                      <div class="transcript-line-item ${line.sp === '女' ? 'female' : 'male'}">
                        <div class="sp-tag">
                          <span class="avatar">${line.sp === '女' ? '👩' : '👨'}</span>
                          <span class="role">${line.sp === '女' ? (isBn ? 'মহিলা (女)' : 'Female') : (isBn ? 'পুরুষ (男)' : 'Male')}</span>
                        </div>
                        <div class="dialogue-box">
                          <div class="dialogue-jp">${line.jp}</div>
                          ${line.romaji ? `<div class="dialogue-rm">${line.romaji}</div>` : ""}
                          ${line.bn ? `<div class="dialogue-bn">➤ ${line.bn}</div>` : ""}
                        </div>
                      </div>
                    `).join('') : (q.script ? q.script.map(([sp, text]) => `
                      <div class="transcript-line-item ${sp === '女' ? 'female' : 'male'}">
                        <div class="sp-tag">
                          <span class="avatar">${sp === '女' ? '👩' : '👨'}</span>
                          <span class="role">${sp === '女' ? (isBn ? 'মহিলা (女)' : 'Female') : (isBn ? 'পুরুষ (男)' : 'Male')}</span>
                        </div>
                        <div class="dialogue-box">
                          <div class="dialogue-jp">${text}</div>
                        </div>
                      </div>
                    `).join('') : "")}
                  </div>
                </div>
              ` : ""}

              <!-- Reading Passage in review -->
              ${q.passageJp ? `
                <div class="mock-reading-box" style="margin: 12px 0;">
                  ${q.passageTitle ? `<div class="passage-box-header">📖 ${q.passageTitle}</div>` : ""}
                  <div class="passage-content-jp notranslate" translate="no">${q.passageJp.replace(/\n/g, '<br>')}</div>
                  ${q.passageBn ? `<div class="passage-content-bn">➤ ${q.passageBn.replace(/\n/g, '<br>')}</div>` : ""}
                </div>
              ` : ""}

              <!-- Dialogue in review -->
              ${q.dialogue ? `
                <div class="mock-dialogue-box" style="margin: 12px 0;">
                  ${q.dialogue.map(d => `
                    <div class="dialogue-bubble-row ${d.speaker === 'A' || d.speaker === '田中' || d.speaker === 'みちこ' ? 'speaker-a' : 'speaker-b'}">
                      <span class="dialogue-avatar">${d.speaker === 'A' || d.speaker === '田中' || d.speaker === 'みちこ' ? '👤' : '👥'}</span>
                      <div class="dialogue-bubble">
                        <span class="dialogue-name">${d.speaker}</span>
                        <span class="dialogue-text">${d.text}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : ""}

              <!-- Sentence in review -->
              ${q.sentenceJp ? `<div class="review-sentence notranslate" translate="no">${q.sentenceJp.replace(/\n/g, '<br>')}</div>` : ""}

              <!-- Options -->
              <div class="review-options-grid">
                ${q.options.map((opt, optIdx) => {
                  let optClass = "review-opt";
                  if (optIdx === q.correctIndex) optClass += " correct-ans";
                  if (optIdx === userChoice && !isCorrect) optClass += " user-wrong";

                  return `
                    <div class="${optClass}">
                      <span class="opt-num">${optIdx + 1}.</span>
                      <span class="opt-text notranslate" translate="no">${opt}</span>
                      ${optIdx === q.correctIndex ? `<span class="tag-correct">✓ ${isBn ? "সঠিক উত্তর" : "Correct"}</span>` : ""}
                      ${optIdx === userChoice && !isCorrect ? `<span class="tag-user">✗ ${isBn ? "আপনার পছন্দ" : "Your Answer"}</span>` : ""}
                    </div>
                  `;
                }).join("")}
              </div>

              <!-- Full Option Breakdown Table with Translation -->
              ${(q.tr && q.tr.opts && q.tr.opts.length > 0) ? `
                <div class="review-opt-breakdown-card">
                  <div class="breakdown-title">📌 <b>${isBn ? "অপশন বিশ্লেষণ ও বাংলা অর্থ:" : "Options Breakdown & Translation:"}</b></div>
                  <div class="breakdown-list">
                    ${q.options.map((opt, i) => {
                      const tro = q.tr.opts[i] || {};
                      const isCorrect = (i === q.correctIndex);
                      const isUser = (i === userChoice);
                      const label = tro.label || String.fromCharCode(65 + i);
                      return `
                        <div class="breakdown-item ${isCorrect ? 'correct' : (isUser ? 'user-wrong' : '')}">
                          <span class="opt-badge">${label}</span>
                          <span class="opt-jp">${opt}</span>
                          ${tro.rm ? `<span class="opt-rm">(${tro.rm})</span>` : ""}
                          ${tro.bn ? `<span class="opt-bn">➤ ${tro.bn}</span>` : ""}
                          ${isCorrect ? `<span class="tag-correct-check">✅ ${isBn ? "সঠিক উত্তর" : "Correct"}</span>` : ""}
                          ${isUser && !isCorrect ? `<span class="tag-wrong-check">❌ ${isBn ? "আপনার উত্তর" : "Your Choice"}</span>` : ""}
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ""}

              <!-- Full Line-by-Line Passage & Sentence Translations in Review -->
              ${(q.tr && (q.tr.plines || q.tr.lines)) ? `
                <div class="review-tr-box">
                  ${renderTranslationBoxHtml(q.tr, isBn)}
                </div>
              ` : ""}

              <!-- Explanation Box -->
              <div class="review-explanation-box">
                <div class="exp-title">💡 ${isBn ? "বিস্তারিত ব্যাখ্যা:" : "Explanation:"}</div>
                <div class="exp-content">${q.explanation}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="review-bottom-nav">
        <button class="btn-back-to-result bottom" onclick="renderMockTestResult()">
          ← ${isBn ? "ফলাফলে ফিরে যান" : "Back to Results"}
        </button>
      </div>

    </div>
  `;
}

function setReviewFilter(filter) {
  MockTestState.reviewFilter = filter;
  renderMockTestReview();
  if (window.sound) window.sound.playClick();
}

function switchToLeaderboardTab() {
  const tabLeaderboard = document.getElementById("tab-leaderboard");
  if (tabLeaderboard) tabLeaderboard.click();
}

/**
 * Direct launcher for JFT-Basic A2 Mock Test Series
 */
window.startJftMockTestDirectly = function(testId = 'series') {
  MockTestState.selectedLevel = "JFT-A2";
  MockTestState.isDedicatedJft = true; // LOCK TO DEDICATED JFT VIEW ONLY

  // Exclusively switch to section-mock-test without losing dedicated JFT lock
  if (typeof window.showExclusiveSection === "function") {
    window.showExclusiveSection("section-mock-test");
  } else {
    const tabMock = document.getElementById("tab-mock");
    if (tabMock) tabMock.click();
  }

  renderMockTestSetup();
};

function switchMockCategory(category) { selectMockLevel(category); }
window.switchMockCategory = switchMockCategory;
window.selectJftMockTest = selectJftMockTest;
window.initMockTestInterface = initMockTestInterface;
window.playQuestionListening = playQuestionListening;
window.stopListeningAudio = stopListeningAudio;
window.toggleTranscriptCollapse = toggleTranscriptCollapse;
window.toggleMockFurigana = toggleMockFurigana;
window.jumpToMockSection = jumpToMockSection;
window.toggleQuestionTranslation = toggleQuestionTranslation;

// Language Change Listener for Mock Test
function onMockLanguageChange() {
  const container = document.getElementById("mock-main-container");
  if (!container) return;

  if (MockTestState.isActive && !MockTestState.isCompleted) {
    if (typeof renderMockTestActive === "function") renderMockTestActive();
  } else if (MockTestState.isCompleted) {
    if (MockTestState.reviewFilter && document.querySelector(".mock-review-container")) {
      if (typeof renderMockTestReview === "function") renderMockTestReview();
    } else {
      if (typeof renderMockTestResult === "function") renderMockTestResult();
    }
  } else {
    if (typeof renderMockTestSetup === "function") renderMockTestSetup();
  }
}
window.onMockLanguageChange = onMockLanguageChange;
window.MockTestEngine = {
  onLanguageChange: onMockLanguageChange
};
