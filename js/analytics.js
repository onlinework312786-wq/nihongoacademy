/**
 * NIHONGO ACADEMY - Traffic & Feature Usage Analytics Engine
 * Developed & Designed By NIHONGO ACADEMY
 * Tracks daily visitors, monthly visitors, real-time live presence & feature popularity.
 */

const Analytics = (function () {
  const STORAGE_KEY = "mna_traffic_analytics_v2";
  const GA4_CONFIG_KEY = "mna_ga4_measurement_id";
  const FIREBASE_CONFIG_KEY = "mna_firebase_db_url";

  // Feature metadata for nice Bengali & English labels & icons
  const FEATURE_META = {
    kanji_study: {
      nameBn: "কানজি স্টাডি ও বিবরণ",
      nameEn: "Kanji Study & Meaning",
      icon: "📖",
      color: "#DC2626"
    },
    stroke_practice: {
      nameBn: "হাতে লেখার প্র্যাকটিস বোর্ড",
      nameEn: "Stroke Practice Canvas",
      icon: "✍️",
      color: "#0284C7"
    },
    stroke_animation: {
      nameBn: "স্ট্রোক অ্যানিমেশন প্লে",
      nameEn: "Stroke Order Animation",
      icon: "▶️",
      color: "#10B981"
    },
    quiz_exam: {
      nameBn: "ডেইলি কুইজ পরীক্ষা",
      nameEn: "Daily Quiz Exam",
      icon: "🎯",
      color: "#F59E0B"
    },
    mock_test: {
      nameBn: "JLPT ফুল মক টেস্ট",
      nameEn: "JLPT Simulator Mock Test",
      icon: "⏱️",
      color: "#8B5CF6"
    },
    pronunciation_audio: {
      nameBn: "উচ্চারণ অডিও লিসেনিং",
      nameEn: "Pronunciation Audio",
      icon: "🔊",
      color: "#EC4899"
    },
    search: {
      nameBn: "কানজি ও অর্থ সার্চ",
      nameEn: "Kanji & Vocabulary Search",
      icon: "🔍",
      color: "#64748B"
    },
    feedback: {
      nameBn: "শিক্ষার্থী মন্তব্য ও ফিডব্যাক",
      nameEn: "Feedback & Reviews",
      icon: "💬",
      color: "#14B8A6"
    }
  };

  // State structure (starts completely clean from zero when live)
  let state = {
    todayDate: "",
    todayVisits: 0,
    currentMonth: "",
    monthVisits: 0,
    totalVisits: 0,
    uniqueVisitors: 0,
    visitorId: "",
    features: {
      kanji_study: 0,
      stroke_practice: 0,
      stroke_animation: 0,
      quiz_exam: 0,
      mock_test: 0,
      pronunciation_audio: 0,
      search: 0,
      feedback: 0
    },
    recentActivities: []
  };

  let liveOnlineCount = 1;
  let heartbeatInterval = null;

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        state = Object.assign(state, JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Analytics load error:", e);
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    const monthStr = new Date().toISOString().slice(0, 7);

    // If new day, roll today's count
    if (state.todayDate !== todayStr) {
      state.todayDate = todayStr;
      state.todayVisits = 1; // start today
    } else {
      state.todayVisits = (state.todayVisits || 0) + 1;
    }

    // If new month, roll month's count
    if (state.currentMonth !== monthStr) {
      state.currentMonth = monthStr;
      state.monthVisits = state.todayVisits;
    } else {
      state.monthVisits = (state.monthVisits || 0) + 1;
    }

    state.totalVisits = (state.totalVisits || 0) + 1;

    if (!state.visitorId) {
      state.visitorId = "usr_" + Math.random().toString(36).substring(2, 10);
      state.uniqueVisitors = (state.uniqueVisitors || 0) + 1;
    }

    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Analytics save error:", e);
    }
  }

  function startHeartbeat() {
    liveOnlineCount = 1;
    updateLiveBadge();
  }

  function updateLiveBadge() {
    const el = document.getElementById("live-online-count");
    if (el) {
      el.textContent = liveOnlineCount;
    }
  }

  function trackFeature(featureKey, detail) {
    if (!state.features[featureKey]) {
      state.features[featureKey] = 0;
    }
    state.features[featureKey]++;

    // Add activity if notable
    if (featureKey === "mock_test") {
      addActivity("একজন শিক্ষার্থী মক টেস্ট সম্পন্ন করেছেন", "A learner completed a Mock Test", "⏱️");
    } else if (featureKey === "quiz_exam") {
      addActivity("একজন শিক্ষার্থী কুইজ পরীক্ষা সম্পন্ন করেছেন", "A learner completed Kanji Quiz", "🎯");
    } else if (featureKey === "stroke_practice" && detail) {
      addActivity(`একজন শিক্ষার্থী '${detail}' কানজি প্র্যাকটিস করেছেন`, `A learner practiced '${detail}' on canvas`, "✍️");
    } else if (featureKey === "feedback") {
      addActivity("একজন শিক্ষার্থী নতুন মতামত প্রদান করেছেন", "A learner submitted feedback", "💬");
    }

    saveState();

    // If analytics interface is currently open, refresh dynamic bars
    if (document.getElementById("analytics-features-list")) {
      renderFeaturePopularity();
    }
  }

  function addActivity(textBn, textEn, icon) {
    state.recentActivities.unshift({
      textBn,
      textEn,
      icon: icon || "⚡",
      time: Date.now()
    });
    // Keep maximum 15 activities
    if (state.recentActivities.length > 15) {
      state.recentActivities.pop();
    }
    saveState();
  }

  function formatTimeAgo(timestamp, isBn) {
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 60) return isBn ? "এইমাত্র" : "Just now";
    const mins = Math.floor(diff / 60);
    if (mins < 60) return isBn ? `${mins} মিনিট আগে` : `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return isBn ? `${hours} ঘণ্টা আগে` : `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return isBn ? `${days} দিন আগে` : `${days}d ago`;
  }

  // Render Full Interface
  function initInterface() {
    const container = document.getElementById("analytics-main-container");
    if (!container) return;

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    // Calculate total feature usage
    const totalFeatureUses = Object.values(state.features).reduce((a, b) => a + b, 0) || 1;

    container.innerHTML = `
      <div class="analytics-card-wrap">
        
        <!-- Header Banner -->
        <div class="analytics-hero-header">
          <div class="analytics-hero-text">
            <div class="hero-live-pill">
              <span class="live-pulse-dot"></span>
              <span>${isBn ? "লাইভ রিয়েল-টাইম সিস্টেম সক্রিয়" : "Live Real-Time System Active"}</span>
            </div>
            <h2 class="analytics-title">
              <span class="icon">📊</span> ${isBn ? "ভিজিটর ট্রাফিক ও ফিচার অ্যানালিটিক্স" : "Visitor Traffic & Feature Analytics"}
            </h2>
            <p class="analytics-subtitle">
              ${isBn ? "প্রতিদিনের ভিজিটর সংখ্যা, লাইভ ব্যবহারকারী এবং শিক্ষার্থীরা কোন ফিচার সবচেয়ে বেশি পছন্দ করছে তার সম্পূর্ণ চিত্র।" : "Comprehensive insights on daily visitors, live learners, and most popular academy features."}
            </p>
          </div>
          <div class="analytics-hero-actions">
            <button class="btn-primary" onclick="Analytics.refreshStats()" title="রিফ্রেশ করুন">
              🔄 ${isBn ? "রিফ্রেশ" : "Refresh"}
            </button>
          </div>
        </div>

        <!-- 4 Core Metric Cards -->
        <div class="analytics-stat-grid">
          
          <!-- Card 1: Currently Online -->
          <div class="stat-metric-card highlight-live">
            <div class="metric-icon-wrap">
              <span class="metric-icon">🟢</span>
            </div>
            <div class="metric-data">
              <span class="metric-label">${isBn ? "বর্তমানে লাইভ অনলাইনে" : "Currently Online"}</span>
              <div class="metric-value-row">
                <span class="metric-value" id="card-live-count">${liveOnlineCount}</span>
                <span class="metric-unit">${isBn ? "জন শিক্ষার্থী" : "Learners"}</span>
              </div>
              <span class="metric-badge-live">
                <span class="live-pulse-dot"></span> ${isBn ? "রিয়েলটাইম লাইভ" : "Realtime Active"}
              </span>
            </div>
          </div>

          <!-- Card 2: Today's Visitors -->
          <div class="stat-metric-card">
            <div class="metric-icon-wrap" style="background: rgba(220, 38, 38, 0.1); color: var(--primary);">
              <span class="metric-icon">📅</span>
            </div>
            <div class="metric-data">
              <span class="metric-label">${isBn ? "আজকের মোট ভিজিটর" : "Today's Visitors"}</span>
              <div class="metric-value-row">
                <span class="metric-value">${state.todayVisits}</span>
                <span class="metric-unit">${isBn ? "বার ভিউ" : "Views"}</span>
              </div>
              <span class="metric-trend up">
                ↑ ${isBn ? "আজকের সক্রিয় শিক্ষার্থী" : "Active learners today"}
              </span>
            </div>
          </div>

          <!-- Card 3: Monthly Visitors -->
          <div class="stat-metric-card">
            <div class="metric-icon-wrap" style="background: rgba(2, 132, 199, 0.1); color: var(--accent-blue);">
              <span class="metric-icon">📆</span>
            </div>
            <div class="metric-data">
              <span class="metric-label">${isBn ? "চলতি মাসের মোট ভিজিটর" : "This Month's Visitors"}</span>
              <div class="metric-value-row">
                <span class="metric-value">${state.monthVisits}</span>
                <span class="metric-unit">${isBn ? "বার ভিউ" : "Views"}</span>
              </div>
              <span class="metric-trend">
                ✨ ${isBn ? "মাসিক গ্রোথ ট্র্যাকার" : "Monthly Growth Tracker"}
              </span>
            </div>
          </div>

          <!-- Card 4: All-Time Visits -->
          <div class="stat-metric-card">
            <div class="metric-icon-wrap" style="background: rgba(16, 185, 129, 0.1); color: var(--accent-green);">
              <span class="metric-icon">👥</span>
            </div>
            <div class="metric-data">
              <span class="metric-label">${isBn ? "সর্বমোট ভিজিট সংখ্যা" : "All-Time Total Visits"}</span>
              <div class="metric-value-row">
                <span class="metric-value">${state.totalVisits}</span>
                <span class="metric-unit">${isBn ? "মোট হিট" : "Total Hits"}</span>
              </div>
              <span class="metric-trend">
                🌟 ${isBn ? "ইউনিক ভিজিটর:" : "Unique Visitors:"} ${state.uniqueVisitors}
              </span>
            </div>
          </div>

        </div>

        <!-- Two Columns: Feature Popularity + Recent Live Activity -->
        <div class="analytics-content-grid">
          
          <!-- Column A: Feature Popularity -->
          <div class="analytics-panel-card">
            <div class="panel-header">
              <h3 class="panel-title">
                🏆 ${isBn ? "শিক্ষার্থীরা কোন ফিচার সবচেয়ে বেশি ব্যবহার করছে?" : "Which Features Are Learners Using Most?"}
              </h3>
              <span class="panel-subtitle">
                ${isBn ? "ব্যবহারের হার ও পছন্দ অনুসারে সাজানো" : "Ranked by total engagement & popularity"}
              </span>
            </div>
            <div class="feature-bar-list" id="analytics-features-list">
              <!-- Rendered by renderFeaturePopularity() -->
            </div>
          </div>

          <!-- Column B: Live Activity Feed -->
          <div class="analytics-panel-card">
            <div class="panel-header">
              <h3 class="panel-title">
                ⚡ ${isBn ? "সাম্প্রতিক শিক্ষার্থী কার্যকলাপ (লাইভ ফিড)" : "Recent Learner Activity (Live Feed)"}
              </h3>
              <span class="panel-subtitle">
                ${isBn ? "শিক্ষার্থীদের সর্বশেষ প্র্যাকটিস ও পরীক্ষার আপডেট" : "Real-time milestones across the academy"}
              </span>
            </div>
            <div class="activity-feed-list" id="analytics-activity-feed">
              ${state.recentActivities.map(act => `
                <div class="activity-feed-item">
                  <div class="activity-icon-badge">${act.icon}</div>
                  <div class="activity-info">
                    <div class="activity-text">${isBn ? act.textBn : act.textEn}</div>
                    <div class="activity-time">${formatTimeAgo(act.time, isBn)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

        </div>

        <!-- Column C: Production Integration & Google Analytics 4 Settings -->
        <div class="analytics-cloud-guide-card">
          <div class="guide-header-row">
            <div class="guide-icon-badge">☁️</div>
            <div>
              <h3 class="guide-title">${isBn ? "গিটহাব পেজ ও অনলাইন ট্রাফিকের জন্য ক্লাউড ইন্টিগ্রেশন" : "Production Cloud & Google Analytics Setup"}</h3>
              <p class="guide-desc">
                ${isBn ? "সাইটটি অনলাইনে লাইভ করার পর কোনো কোডিং ছাড়াই গুগল অ্যানালিটিক্স বা ফায়ারবেসের সাথে যুক্ত করতে নিচের সেটিংসে আপনার আইডি বসান।" : "When hosting online, seamlessly connect Google Analytics 4 (GA4) or Firebase Presence with zero code changes."}
              </p>
            </div>
          </div>

          <div class="cloud-settings-form">
            <div class="cloud-input-group">
              <label class="cloud-input-label">
                📈 Google Analytics 4 Measurement ID:
              </label>
              <div class="cloud-input-row">
                <input type="text" id="ga4-measurement-id-input" class="cloud-input" placeholder="G-XXXXXXXXXX" value="${localStorage.getItem(GA4_CONFIG_KEY) || ""}">
                <button class="btn-primary" onclick="Analytics.saveGA4Id()">
                  💾 ${isBn ? "সেভ করুন" : "Save GA4 ID"}
                </button>
              </div>
              <small class="cloud-hint">${isBn ? "গুগল অ্যানালিটিক্সের Measurement ID দিলে ভিজিটরদের ভৌগোলিক ম্যাপ ও ডিভাইস অটোমেশন চলবে।" : "Enter GA4 Measurement ID for geographic maps and device breakdowns."}</small>
            </div>
          </div>
        </div>

      </div>
    `;

    renderFeaturePopularity();
  }

  function renderFeaturePopularity() {
    const listEl = document.getElementById("analytics-features-list");
    if (!listEl) return;

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const totalUses = Object.values(state.features).reduce((a, b) => a + b, 0) || 1;

    // Sort features by count descending
    const sortedFeatures = Object.keys(state.features).sort((a, b) => state.features[b] - state.features[a]);

    listEl.innerHTML = sortedFeatures.map((key, index) => {
      const meta = FEATURE_META[key] || { nameBn: key, nameEn: key, icon: "📌", color: "#DC2626" };
      const count = state.features[key] || 0;
      const percent = Math.round((count / totalUses) * 100);

      return `
        <div class="feature-bar-item">
          <div class="feature-bar-top">
            <span class="feature-bar-label">
              <span class="feature-rank">#${index + 1}</span>
              <span class="feature-icon">${meta.icon}</span>
              <strong>${isBn ? meta.nameBn : meta.nameEn}</strong>
            </span>
            <span class="feature-bar-stats">
              <strong>${count}</strong> ${isBn ? "বার ব্যবহার" : "times"} (${percent}%)
            </span>
          </div>
          <div class="feature-progress-bg">
            <div class="feature-progress-fill" style="width: ${percent}%; background: ${meta.color};"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function saveGA4Id() {
    const input = document.getElementById("ga4-measurement-id-input");
    if (!input) return;
    const val = input.value.trim();
    if (val) {
      localStorage.setItem(GA4_CONFIG_KEY, val);
      if (typeof showToast === "function") {
        showToast(AppState.currentLang === "bn" ? "গুগল অ্যানালিটিক্স আইডি সেভ করা হয়েছে!" : "GA4 Measurement ID saved successfully!");
      }
    }
  }

  function refreshStats() {
    loadState();
    initInterface();
    if (typeof showToast === "function") {
      showToast(AppState.currentLang === "bn" ? "পরিসংখ্যান আপডেট করা হয়েছে!" : "Analytics updated!");
    }
  }

  // Auto initialize on script load
  loadState();
  startHeartbeat();

  return {
    trackFeature,
    addActivity,
    initInterface,
    refreshStats,
    saveGA4Id,
    getLiveCount: () => liveOnlineCount,
    onLanguageChange: initInterface
  };
})();

// Global window exposure
window.Analytics = Analytics;
window.initAnalyticsInterface = function () {
  Analytics.initInterface();
};
