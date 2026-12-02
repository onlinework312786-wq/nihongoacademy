/**
 * NIHONGO ACADEMY - Gamification & Audio Engine
 * Developed & Designed By NIHONGO ACADEMY
 */

class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.soundEnabled = true;
    this.japaneseVoice = null;
    this.activeUtterances = new Set();
    this.initVoices();
  }

  initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const findVoice = () => {
      try {
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices || voices.length === 0) return;

        // 1. Google 日本語
        let v = voices.find(v => (v.lang === 'ja-JP' || v.lang === 'ja_JP') && (v.name.includes('Google') || v.name.includes('日本語')));
        // 2. Microsoft Haruka / Ayumi / Ichiro / Sayaka
        if (!v) {
          v = voices.find(v => (v.lang === 'ja-JP' || v.lang === 'ja_JP') && (v.name.includes('Haruka') || v.name.includes('Ayumi') || v.name.includes('Ichiro') || v.name.includes('Sayaka') || v.name.includes('Microsoft')));
        }
        // 3. Apple Kyoko / Otoya / Siri
        if (!v) {
          v = voices.find(v => (v.lang === 'ja-JP' || v.lang === 'ja_JP') && (v.name.includes('Kyoko') || v.name.includes('Otoya') || v.name.includes('Siri')));
        }
        // 4. Any ja-JP voice
        if (!v) {
          v = voices.find(v => v.lang === 'ja-JP' || v.lang === 'ja_JP');
        }
        // 5. Any voice starting with ja
        if (!v) {
          v = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ja'));
        }
        if (v) {
          this.japaneseVoice = v;
        }
      } catch (e) {
        console.warn("Failed to find Japanese voice:", e);
      }
    };

    findVoice();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        findVoice();
      };
    }
  }

  getJapaneseVoice() {
    if (!this.japaneseVoice) {
      this.initVoices();
    }
    return this.japaneseVoice;
  }

  cleanText(text) {
    if (!text) return "";
    let clean = String(text);
    // 1. If text contains <ruby>kanji<rt>furigana</rt></ruby>, extract the furigana for 100% exact pronunciation!
    clean = clean.replace(/<ruby>[^<]*<rt>([^<]+)<\/rt><\/ruby>/gi, "$1");
    // 2. Strip any remaining HTML tags
    clean = clean.replace(/<[^>]+>/g, "");
    // 3. Strip Bengali/English parenthetical hints (e.g. "(কাটা)")
    clean = clean.replace(/\([^)]*[A-Za-z\u0980-\u09FF][^)]*\)/g, "");
    // 4. Strip okurigana boundary dots, Kangxi dots, hyphens, tildes
    clean = clean.replace(/[\.·\-—〜~]/g, "");
    // 5. Strip quotes and brackets
    clean = clean.replace(/["'「」『』()（）]/g, "");
    // 6. Clean extra whitespace
    clean = clean.replace(/\s+/g, " ");
    return clean.trim();
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playTone(freq, type, duration, delay = 0, gainLevel = 0.15) {
    if (!this.soundEnabled) return;
    try {
      this.init();
      if (!this.audioCtx) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime + delay);

      gain.gain.setValueAtTime(gainLevel, this.audioCtx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(this.audioCtx.currentTime + delay);
      osc.stop(this.audioCtx.currentTime + delay + duration);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  playClap(delay = 0, gainLevel = 0.3) {
    // Hand claps removed per user request
    return;
  }

  playApplause() {
    // Melodious, pleasant victory chime (No hand clapping)
    this.playTone(523.25, 'sine', 0.18, 0.00, 0.12); // C5
    this.playTone(659.25, 'sine', 0.22, 0.08, 0.14); // E5
    this.playTone(783.99, 'sine', 0.28, 0.16, 0.16); // G5
    this.playTone(1046.50, 'sine', 0.35, 0.24, 0.22); // C6
  }

  playSadSlide(startFreq, endFreq, duration, delay = 0, gainLevel = 0.15) {
    if (!this.soundEnabled) return;
    try {
      this.init();
      if (!this.audioCtx) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      osc.type = 'sawtooth';
      const startTime = this.audioCtx.currentTime + delay;

      osc.frequency.setValueAtTime(startFreq, startTime);
      osc.frequency.linearRampToValueAtTime(endFreq, startTime + duration);

      // Lowpass filter makes it mellow and comedic/sad like a muted trombone
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, startTime);
      filter.frequency.linearRampToValueAtTime(320, startTime + duration);

      gain.gain.setValueAtTime(gainLevel, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch (e) {
      console.warn("Sad slide audio error:", e);
    }
  }

  playSadSound() {
    // Melancholic sad descending tones ("wah-wah-wah-waaaah" / স্যাড শব্দ)
    const notes = [
      { start: 311.13, end: 293.66, dur: 0.18, delay: 0.00, vol: 0.16 }, // Eb4 -> D4
      { start: 293.66, end: 277.18, dur: 0.18, delay: 0.20, vol: 0.16 }, // D4 -> C#4
      { start: 277.18, end: 261.63, dur: 0.20, delay: 0.40, vol: 0.17 }, // C#4 -> C4
      { start: 261.63, end: 196.00, dur: 0.55, delay: 0.62, vol: 0.20 }  // C4 -> G3 (long sad slide down)
    ];

    notes.forEach(n => {
      this.playSadSlide(n.start, n.end, n.dur, n.delay, n.vol);
    });
  }

  playCorrect() {
    this.playApplause();
  }

  playWrong() {
    this.playSadSound();
  }

  playStroke() {
    // Light brush swipe tone
    this.playTone(400, 'triangle', 0.06, 0, 0.08);
  }

  playClick() {
    // Subtle wooden click
    this.playTone(800, 'sine', 0.04, 0, 0.08);
  }

  playFanfare() {
    // Level up celebratory tune
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 'sine', 0.25, idx * 0.09, 0.25);
    });
  }

  speakJapanese(text) {
    if (typeof window === 'undefined') return;
    const clean = this.cleanText(text);
    if (!clean) return;

    // Dual-Engine Audio:
    // Engine 1: Crystal-clear Google Translate TTS Audio (Authentic native Japanese human speech, 0 stutter)
    // Requires <meta name="referrer" content="no-referrer"> in index.html so Google TTS returns 200 OK audio/mpeg.
    try {
      if (!this.audioPlayer) {
        this.audioPlayer = new Audio();
        try { this.audioPlayer.referrerPolicy = "no-referrer"; } catch (e) {}
      }
      this._speechRequestId = (this._speechRequestId || 0) + 1;
      const reqId = this._speechRequestId;

      this.audioPlayer.onerror = null;
      this.audioPlayer.pause();
      this.audioPlayer.currentTime = 0;

      const encoded = encodeURIComponent(clean);
      const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q=${encoded}`;

      let fallbackCalled = false;
      const triggerFallback = () => {
        if (fallbackCalled || this._speechRequestId !== reqId) return;
        fallbackCalled = true;
        this.speakWithSpeechSynthesis(clean);
      };

      this.audioPlayer.onerror = triggerFallback;
      this.audioPlayer.src = googleTtsUrl;
      const playPromise = this.audioPlayer.play();

      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (err && err.name === 'AbortError') return;
          triggerFallback();
        });
      }
    } catch (e) {
      this.speakWithSpeechSynthesis(clean);
    }
  }

  speakWithSpeechSynthesis(clean) {
    if (typeof window === 'undefined') return;
    if (!('speechSynthesis' in window)) {
      if (window.AndroidBridge && typeof window.AndroidBridge.speakJapanese === 'function') {
        try { window.AndroidBridge.speakJapanese(clean); } catch (e) {}
      }
      return;
    }
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }

      setTimeout(() => {
        try {
          const utterance = new SpeechSynthesisUtterance(clean);
          utterance.lang = 'ja-JP';
          utterance.rate = 1.0; // 1.0 eliminates choppy time-stretching grain artifacts
          utterance.pitch = 1.0;

          const voice = this.getJapaneseVoice();
          if (voice) {
            utterance.voice = voice;
          }

          this.activeUtterances.add(utterance);
          const cleanup = () => {
            this.activeUtterances.delete(utterance);
          };
          utterance.onend = cleanup;
          utterance.onerror = cleanup;

          window.speechSynthesis.speak(utterance);
        } catch (innerErr) {
          console.warn("SpeechSynthesis error:", innerErr);
        }
      }, 50);
    } catch (e) {
      console.warn("TTS error:", e);
    }
  }

  extractPrimaryReading(readingField) {
    if (!readingField) return "";
    let raw = "";
    if (Array.isArray(readingField)) {
      raw = readingField.join(", ");
    } else if (typeof readingField === "object") {
      raw = readingField.kana || "";
    } else if (typeof readingField === "string") {
      raw = readingField;
    }
    const first = raw.split(/[、,]/)[0].trim();
    const cleaned = first.replace(/[\.·\-—〜~]/g, "").trim();
    if (!cleaned || cleaned === "-" || cleaned === "—" || cleaned === "なし") return "";
    return cleaned;
  }

  getKanjiPrimaryText(kanjiData) {
    if (!kanjiData) return "";
    if (typeof kanjiData === "string") return kanjiData;
    if (typeof kanjiData === "object") {
      if (kanjiData.primaryReading) {
        const prim = this.extractPrimaryReading(kanjiData.primaryReading);
        if (prim) return prim;
      }
      const kun = this.extractPrimaryReading(kanjiData.kunyomi);
      const on = this.extractPrimaryReading(kanjiData.onyomi);
      if (kun) return kun;
      if (on) return on;
      return kanjiData.kanji || "";
    }
    return "";
  }

  speakKanji(kanjiData) {
    if (!kanjiData) return;
    this.speakJapanese(this.getKanjiPrimaryText(kanjiData));
  }
}

// User Progress & Gamification State
class ProgressManager {
  constructor() {
    this.storageKey = "maun_nihongo_progress";
    this.state = this.loadState();
    this.checkStreak();
  }

  loadState() {
    const defaultState = {
      userName: "আপনি (You)",
      xp: 0,
      streak: 1,
      lastVisitDate: new Date().toDateString(),
      learnedKanji: [],
      quizzesTaken: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      mockTestsTaken: 0,
      mockTestHighScore: 0,
      mockTestHistory: []
    };
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? { ...defaultState, ...JSON.parse(data) } : defaultState;
    } catch (e) {
      return defaultState;
    }
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (e) {
      console.warn("Save state error:", e);
    }
  }

  checkStreak() {
    const today = new Date().toDateString();
    if (this.state.lastVisitDate !== today) {
      const last = new Date(this.state.lastVisitDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        this.state.streak += 1;
      } else if (diffDays > 1) {
        this.state.streak = 1;
      }
      this.state.lastVisitDate = today;
      this.saveState();
    }
  }

  addXP(points) {
    const oldLevel = this.getLevelInfo().level;
    this.state.xp += points;
    this.saveState();
    const newLevel = this.getLevelInfo().level;

    if (newLevel > oldLevel) {
      return { leveledUp: true, newLevel: this.getLevelInfo() };
    }
    return { leveledUp: false, currentXP: this.state.xp };
  }

  markKanjiLearned(kanjiId) {
    if (!this.state.learnedKanji.includes(kanjiId)) {
      this.state.learnedKanji.push(kanjiId);
      this.addXP(15);
      this.saveState();
      return true;
    }
    return false;
  }

  setUserName(name) {
    if (name && typeof name === "string" && name.trim()) {
      this.state.userName = name.trim();
      this.saveState();
      return true;
    }
    return false;
  }

  recordMockTestResult(score, total, level, timeSpentSeconds) {
    this.state.mockTestsTaken = (this.state.mockTestsTaken || 0) + 1;
    const percentage = Math.round((score / total) * 100);
    if (!this.state.mockTestHighScore || percentage > this.state.mockTestHighScore) {
      this.state.mockTestHighScore = percentage;
    }
    if (!this.state.mockTestHistory) this.state.mockTestHistory = [];
    this.state.mockTestHistory.push({
      date: new Date().toISOString(),
      score,
      total,
      percentage,
      level,
      timeSpentSeconds
    });

    // Award bonus XP for completing mock test (30 base + 5 per correct answer)
    const earnedXP = 30 + (score * 5);
    const xpResult = this.addXP(earnedXP);
    this.saveState();
    return { earnedXP, ...xpResult };
  }

  getLevelInfo() {
    const xp = this.state.xp;
    const level = Math.floor(xp / 100) + 1;
    const currentLevelXP = xp % 100;
    const titlesBn = [
      "শিক্ষানবিস (Novice)",
      "কানজি শিক্ষার্থী (Kanji Learner)",
      "উৎসুক ছাত্র (Keen Student)",
      "অভিযাত্রী (Explorer)",
      "দক্ষ শিক্ষার্থী (Skilled Learner)",
      "কানজি যোদ্ধা (Kanji Warrior)",
      "অ্যাভান্সড স্কলার (Advanced Scholar)",
      "মাস্টার প্রার্থী (Master Candidate)",
      "কানজি গুরু (Kanji Guru)",
      "কানজি সেনসেই (Kanji Master Sensei)"
    ];
    const titlesEn = [
      "Novice", "Kanji Learner", "Keen Student", "Explorer",
      "Skilled Learner", "Kanji Warrior", "Advanced Scholar",
      "Master Candidate", "Kanji Guru", "Kanji Sensei"
    ];
    const index = Math.min(level - 1, titlesBn.length - 1);
    return {
      level,
      currentLevelXP,
      xpForNextLevel: 100,
      titleBn: titlesBn[index],
      titleEn: titlesEn[index],
      percent: currentLevelXP
    };
  }
}

// Confetti & Sakura Particle System
class ParticleCelebration {
  constructor() {
    this.canvas = document.createElement("canvas");
    this.canvas.id = "celebration-canvas";
    this.canvas.style.position = "fixed";
    this.canvas.style.top = "0";
    this.canvas.style.left = "0";
    this.canvas.style.width = "100vw";
    this.canvas.style.height = "100vh";
    this.canvas.style.pointerEvents = "none";
    this.canvas.style.zIndex = "9999";
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.animating = false;
    document.body.appendChild(this.canvas);
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  fire(type = "confetti", count = 90) {
    this.resize();
    const colors = ["#EF4444", "#F59E0B", "#10B981", "#3B82F6", "#EC4899", "#8B5CF6", "#F43F5E"];
    const sakuraColors = ["#FDA4AF", "#F43F5E", "#FB7185", "#FFE4E6", "#FFF1F2"];

    for (let i = 0; i < count; i++) {
      const isSakura = type === "sakura";
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * -100,
        size: isSakura ? Math.random() * 8 + 6 : Math.random() * 9 + 4,
        color: isSakura ? sakuraColors[Math.floor(Math.random() * sakuraColors.length)] : colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 3,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 6,
        type: isSakura ? "sakura" : "confetti",
        opacity: 1
      });
    }

    if (!this.animating) {
      this.animating = true;
      this.loop();
    }
  }

  loop() {
    if (!this.animating) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.vy += 0.05; // slight gravity

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rot * Math.PI) / 180);
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillStyle = p.color;

      if (p.type === "sakura") {
        // Draw petal shape
        this.ctx.beginPath();
        this.ctx.moveTo(0, 0);
        this.ctx.bezierCurveTo(p.size, -p.size, p.size * 1.5, p.size, 0, p.size * 1.5);
        this.ctx.bezierCurveTo(-p.size * 1.5, p.size, -p.size, -p.size, 0, 0);
        this.ctx.fill();
      } else {
        // Draw confetti rectangle
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      }

      this.ctx.restore();

      // Fade out near bottom
      if (p.y > this.canvas.height - 100) {
        p.opacity -= 0.02;
      }

      if (p.y > this.canvas.height || p.opacity <= 0) {
        this.particles.splice(i, 1);
      }
    }

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.loop());
    } else {
      this.animating = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

// Global instances
window.sound = new SoundEngine();
window.progress = new ProgressManager();
window.celebration = null;
window.addEventListener("DOMContentLoaded", () => {
  window.celebration = new ParticleCelebration();
});
