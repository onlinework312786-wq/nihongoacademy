/**
 * NIHONGO ACADEMY - Feedback & Reviews System
 * Developed & Designed By NIHONGO ACADEMY
 * Allows learners to submit opinions on what they loved, what they disliked,
 * and what areas need future updates or enhancements.
 */

const FeedbackSystem = (function () {
  const STORAGE_KEY = "mna_user_feedback_data_v2";
  const WEBHOOK_KEY = "mna_google_sheet_webhook_url";

  // Category definitions with clear icons and Bengali/English titles
  const CATEGORIES = {
    all: {
      id: "all",
      labelBn: "সকল মন্তব্য",
      labelEn: "All Feedback",
      icon: "💬"
    },
    liked: {
      id: "liked",
      labelBn: "💖 কী ভালো লেগেছে",
      labelEn: "💖 What I Loved",
      badgeClass: "badge-liked",
      color: "#EC4899"
    },
    improvement: {
      id: "improvement",
      labelBn: "💡 কোন দিকগুলো আপডেট দরকার",
      labelEn: "💡 Needs Improvement / Update",
      badgeClass: "badge-improvement",
      color: "#F59E0B"
    },
    disliked: {
      id: "disliked",
      labelBn: "⚠️ কী খারাপ লেগেছে / সংশোধন",
      labelEn: "⚠️ What Needs Fixing",
      badgeClass: "badge-disliked",
      color: "#DC2626"
    },
    feature_req: {
      id: "feature_req",
      labelBn: "✨ নতুন ফিচারের প্রস্তাবনা",
      labelEn: "✨ New Feature Request",
      badgeClass: "badge-feature",
      color: "#0284C7"
    }
  };

  // Starts completely fresh with zero demo reviews when live online
  const SEED_FEEDBACKS = [];

  let feedbacks = [];
  let currentFilter = "all";
  let selectedRating = 5;
  let selectedCategory = "liked";

  function loadFeedbacks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        feedbacks = JSON.parse(saved);
      } else {
        feedbacks = [...SEED_FEEDBACKS];
        saveFeedbacks();
      }
    } catch (e) {
      console.warn("Feedback load error:", e);
      feedbacks = [...SEED_FEEDBACKS];
    }
  }

  function saveFeedbacks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
    } catch (e) {
      console.warn("Feedback save error:", e);
    }
  }

  function formatTime(timestamp, isBn) {
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 60) return isBn ? "এইমাত্র" : "Just now";
    const mins = Math.floor(diff / 60);
    if (mins < 60) return isBn ? `${mins} মিনিট আগে` : `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return isBn ? `${hours} ঘণ্টা আগে` : `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return isBn ? "গতকাল" : "Yesterday";
    return isBn ? `${days} দিন আগে` : `${days} days ago`;
  }

  // Render Full Interface
  function initInterface() {
    const container = document.getElementById("feedback-main-container");
    if (!container) return;

    loadFeedbacks();
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    // Calculate Average Rating
    const totalRatings = feedbacks.reduce((acc, f) => acc + (f.rating || 5), 0);
    const avgRating = feedbacks.length > 0 ? (totalRatings / feedbacks.length).toFixed(1) : "0.0";

    // Category Counts
    const counts = {
      all: feedbacks.length,
      liked: feedbacks.filter(f => f.type === "liked").length,
      improvement: feedbacks.filter(f => f.type === "improvement").length,
      disliked: feedbacks.filter(f => f.type === "disliked").length,
      feature_req: feedbacks.filter(f => f.type === "feature_req").length
    };

    container.innerHTML = `
      <div class="feedback-page-wrapper">
        
        <!-- Header & Rating Summary -->
        <div class="feedback-hero-card">
          <div class="feedback-hero-content">
            <h2 class="feedback-title">
              <span class="icon">💬</span> ${isBn ? "শিক্ষার্থী মতামত ও পরামর্শ দেওয়াল" : "Student Feedback & Community Reviews"}
            </h2>
            <p class="feedback-subtitle">
              ${isBn ? "আপনার মতামত আমাদের কাছে অত্যন্ত মূল্যবান! কী ভালো লেগেছে, কী খারাপ লেগেছে বা কী আপডেট করলে সাইটটি আরও সেরা হবে—নির্দ্বিধায় জানান।" : "Your feedback shapes this academy. Tell us what you loved, what needs fixing, or what new features you want to see."}
            </p>
          </div>

          <div class="feedback-score-badge">
            <div class="score-large">⭐ ${avgRating}</div>
            <div class="score-stars">★★★★★</div>
            <div class="score-subtext">${feedbacks.length} ${isBn ? "টি মূল্যবান রিভিউ" : "Learner Reviews"}</div>
          </div>
        </div>

        <!-- Submission Form Card -->
        <div class="feedback-form-card">
          <h3 class="form-card-title">
            ✍️ ${isBn ? "আপনার মূল্যবান মতামত ও পরামর্শ লিখুন" : "Write Your Feedback & Suggestions"}
          </h3>
          
          <form id="student-feedback-form" onsubmit="FeedbackSystem.handleSubmit(event)">
            
            <div class="form-row-2col">
              <!-- Name Input -->
              <div class="form-group">
                <label class="form-label" for="fb-author-name">
                  ${isBn ? "১. আপনার নাম বা ছদ্মনাম (ঐচ্ছিক):" : "1. Your Name / Nickname (Optional):"}
                </label>
                <input type="text" id="fb-author-name" class="form-input" placeholder="${isBn ? "যেমন: তানভীর রহমান (খালি রাখলে বেনামী থাকবে)" : "e.g. Tanvir (Leave empty for anonymous)"}">
              </div>

              <!-- Learner Level / Category -->
              <div class="form-group">
                <label class="form-label" for="fb-learner-level">
                  ${isBn ? "২. আপনি কোন লেভেলের শিক্ষার্থী?" : "2. Which level are you studying?"}
                </label>
                <select id="fb-learner-level" class="custom-select">
                  <option value="JLPT N5 শিক্ষার্থী">JLPT N5 শিক্ষার্থী</option>
                  <option value="JLPT N4 শিক্ষার্থী" selected>JLPT N4 শিক্ষার্থী</option>
                  <option value="JFT-A2 ক্যান্ডিডেট">JFT-A2 ক্যান্ডিডেট</option>
                  <option value="JLPT N3 / N2 পরীক্ষার্থী">JLPT N3 / N2 পরীক্ষার্থী</option>
                  <option value="জাপানি ভাষা অনুরাগী">জাপানি ভাষা অনুরাগী</option>
                </select>
              </div>
            </div>

            <!-- Star Rating Interactive Picker -->
            <div class="form-group">
              <label class="form-label">
                ${isBn ? "৩. আপনি এই ওয়েবসাইটকে কত রেটিং দেবেন?" : "3. How would you rate this website?"}
              </label>
              <div class="star-rating-picker" id="star-rating-picker">
                ${[1, 2, 3, 4, 5].map(star => `
                  <span class="star-btn ${star <= selectedRating ? "active" : ""}" data-star="${star}" onclick="FeedbackSystem.setRating(${star})">★</span>
                `).join("")}
                <span class="rating-text-label" id="rating-text-label">
                  ${selectedRating === 5 ? (isBn ? "অসাধারণ! (৫ স্টার)" : "Excellent! (5 Stars)") : `${selectedRating} স্টার`}
                </span>
              </div>
            </div>

            <!-- Category Selector Chips -->
            <div class="form-group">
              <label class="form-label">
                ${isBn ? "৪. আপনার মন্তব্যের মূল বিষয় নির্বাচন করুন:" : "4. Select Feedback Category:"}
              </label>
              <div class="category-choice-grid">
                <label class="cat-chip-radio ${selectedCategory === "liked" ? "selected" : ""}" onclick="FeedbackSystem.setCategory('liked')">
                  <input type="radio" name="fb_cat" value="liked" ${selectedCategory === "liked" ? "checked" : ""}>
                  <span class="cat-chip-icon">💖</span>
                  <span class="cat-chip-text">${isBn ? "কী ভালো লেগেছে" : "What I Loved"}</span>
                </label>

                <label class="cat-chip-radio ${selectedCategory === "improvement" ? "selected" : ""}" onclick="FeedbackSystem.setCategory('improvement')">
                  <input type="radio" name="fb_cat" value="improvement" ${selectedCategory === "improvement" ? "checked" : ""}>
                  <span class="cat-chip-icon">💡</span>
                  <span class="cat-chip-text">${isBn ? "কোন দিকগুলো আপডেট দরকার" : "Needs Improvement"}</span>
                </label>

                <label class="cat-chip-radio ${selectedCategory === "disliked" ? "selected" : ""}" onclick="FeedbackSystem.setCategory('disliked')">
                  <input type="radio" name="fb_cat" value="disliked" ${selectedCategory === "disliked" ? "checked" : ""}>
                  <span class="cat-chip-icon">⚠️</span>
                  <span class="cat-chip-text">${isBn ? "কী খারাপ লেগেছে / সমস্যা" : "What Needs Fixing"}</span>
                </label>

                <label class="cat-chip-radio ${selectedCategory === "feature_req" ? "selected" : ""}" onclick="FeedbackSystem.setCategory('feature_req')">
                  <input type="radio" name="fb_cat" value="feature_req" ${selectedCategory === "feature_req" ? "checked" : ""}>
                  <span class="cat-chip-icon">✨</span>
                  <span class="cat-chip-text">${isBn ? "নতুন ফিচারের আইডিয়া" : "New Feature Idea"}</span>
                </label>
              </div>
            </div>

            <!-- Comment Textarea -->
            <div class="form-group">
              <label class="form-label" for="fb-comment-text">
                ${isBn ? "৫. আপনার বিস্তারিত মন্তব্য লিখুন:" : "5. Write your detailed message:"}
              </label>
              <textarea id="fb-comment-text" class="form-textarea" rows="4" placeholder="${isBn ? "আপনার মন খুলে লিখুন—কোন ফিচারটি আপনার সবচেয়ে ভালো লেগেছে, কীসে সমস্যা পেয়েছেন এবং কী যোগ করলে আপনার পড়াশোনায় আরও সুবিধা হবে..." : "Share your honest thoughts, experiences, and suggestions for improvements..."}" required></textarea>
            </div>

            <div class="form-footer-action">
              <button type="submit" class="btn-primary btn-submit-feedback">
                <span>🚀</span>
                <span>${isBn ? "মতামত জমা দিন" : "Submit Feedback"}</span>
              </button>
            </div>

          </form>
        </div>

        <!-- Filter Bar -->
        <div class="feedback-filter-bar">
          <div class="filter-chips-row">
            <button class="filter-pill ${currentFilter === "all" ? "active" : ""}" onclick="FeedbackSystem.setFilter('all')">
              💬 ${isBn ? "সকল মন্তব্য" : "All"} (${counts.all})
            </button>
            <button class="filter-pill ${currentFilter === "liked" ? "active" : ""}" onclick="FeedbackSystem.setFilter('liked')">
              💖 ${isBn ? "ভালো লাগা" : "Loved"} (${counts.liked})
            </button>
            <button class="filter-pill ${currentFilter === "improvement" ? "active" : ""}" onclick="FeedbackSystem.setFilter('improvement')">
              💡 ${isBn ? "আপডেট পরামর্শ" : "Suggestions"} (${counts.improvement})
            </button>
            <button class="filter-pill ${currentFilter === "disliked" ? "active" : ""}" onclick="FeedbackSystem.setFilter('disliked')">
              ⚠️ ${isBn ? "খারাপ লাগা / সংশোধন" : "Fixes"} (${counts.disliked})
            </button>
            <button class="filter-pill ${currentFilter === "feature_req" ? "active" : ""}" onclick="FeedbackSystem.setFilter('feature_req')">
              ✨ ${isBn ? "নতুন ফিচার" : "New Features"} (${counts.feature_req})
            </button>
          </div>
        </div>

        <!-- Reviews List Grid -->
        <div class="feedback-cards-grid" id="feedback-cards-container">
          <!-- Rendered dynamically -->
        </div>

      </div>
    `;

    renderFeedbacksList();
  }

  function renderFeedbacksList() {
    const listContainer = document.getElementById("feedback-cards-container");
    if (!listContainer) return;

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    // Filter
    const filtered = currentFilter === "all" 
      ? feedbacks 
      : feedbacks.filter(f => f.type === currentFilter);

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-feedback-box">
          <div class="empty-icon">📭</div>
          <p>${isBn ? "এই বিভাগে এখনও কোনো মন্তব্য জমা পড়েনি। আপনিই প্রথম আপনার মূল্যবান মতামত দিন!" : "No feedback in this category yet. Be the first to share your thoughts!"}</p>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = filtered.map(item => {
      const cat = CATEGORIES[item.type] || CATEGORIES.liked;
      const stars = "★".repeat(item.rating || 5) + "☆".repeat(5 - (item.rating || 5));
      const initials = (item.author || "শি")[0];

      return `
        <div class="feedback-card">
          <div class="fb-card-header">
            <div class="fb-author-wrap">
              <div class="fb-avatar">${initials}</div>
              <div class="fb-author-info">
                <h4 class="fb-author-name">${item.author || (isBn ? "বেনামী শিক্ষার্থী" : "Anonymous Learner")}</h4>
                <span class="fb-author-tag">${item.level || "JLPT শিক্ষার্থী"}</span>
              </div>
            </div>
            <div class="fb-meta-right">
              <span class="fb-category-badge ${cat.badgeClass}">${cat.labelBn}</span>
              <span class="fb-timestamp">${formatTime(item.timestamp, isBn)}</span>
            </div>
          </div>

          <div class="fb-rating-stars">${stars}</div>

          <div class="fb-card-body">
            <p class="fb-comment-text">${item.comment}</p>
          </div>

          <div class="fb-card-footer">
            <button class="fb-like-btn" onclick="FeedbackSystem.toggleLike('${item.id}', this)">
              <span>👍</span>
              <span class="like-label">${isBn ? "সহমত" : "Helpful"}</span>
              <span class="like-count">(${item.likes || 0})</span>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function setRating(stars) {
    selectedRating = stars;
    const picker = document.getElementById("star-rating-picker");
    if (!picker) return;
    const starBtns = picker.querySelectorAll(".star-btn");
    starBtns.forEach(btn => {
      const s = parseInt(btn.getAttribute("data-star"), 10);
      btn.classList.toggle("active", s <= stars);
    });

    const label = document.getElementById("rating-text-label");
    if (label) {
      const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
      if (stars === 5) label.textContent = isBn ? "অসাধারণ! (৫ স্টার)" : "Excellent! (5 Stars)";
      else if (stars === 4) label.textContent = isBn ? "অনেক ভালো (৪ স্টার)" : "Very Good (4 Stars)";
      else if (stars === 3) label.textContent = isBn ? "মোটামুটি (৩ স্টার)" : "Average (3 Stars)";
      else label.textContent = isBn ? `${stars} স্টার` : `${stars} Stars`;
    }
    if (window.sound) window.sound.playClick();
  }

  function setCategory(catKey) {
    selectedCategory = catKey;
    const chips = document.querySelectorAll(".cat-chip-radio");
    chips.forEach(chip => {
      const input = chip.querySelector("input");
      if (input && input.value === catKey) {
        chip.classList.add("selected");
        input.checked = true;
      } else {
        chip.classList.remove("selected");
      }
    });
    if (window.sound) window.sound.playClick();
  }

  function setFilter(filterKey) {
    currentFilter = filterKey;
    const pills = document.querySelectorAll(".filter-pill");
    pills.forEach(pill => pill.classList.remove("active"));
    const activePill = document.querySelector(`.filter-pill[onclick*="'${filterKey}'"]`);
    if (activePill) activePill.classList.add("active");

    renderFeedbacksList();
    if (window.sound) window.sound.playClick();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    const authorInput = document.getElementById("fb-author-name");
    const levelSelect = document.getElementById("fb-learner-level");
    const commentInput = document.getElementById("fb-comment-text");

    const author = authorInput ? authorInput.value.trim() : "";
    const level = levelSelect ? levelSelect.value : "JLPT শিক্ষার্থী";
    const comment = commentInput ? commentInput.value.trim() : "";

    if (!comment || comment.length < 5) {
      alert(isBn ? "দয়া করে অন্তত ৫ অক্ষরের অর্থপূর্ণ মন্তব্য লিখুন।" : "Please enter a message of at least 5 characters.");
      return;
    }

    const newFeedback = {
      id: "fb_" + Date.now(),
      author: author || (isBn ? "বেনামী শিক্ষার্থী" : "Anonymous Learner"),
      level: level,
      rating: selectedRating,
      type: selectedCategory,
      comment: comment,
      timestamp: Date.now(),
      likes: 1
    };

    feedbacks.unshift(newFeedback);
    saveFeedbacks();

    // Track in Analytics
    if (window.Analytics && typeof window.Analytics.trackFeature === "function") {
      window.Analytics.trackFeature("feedback", selectedCategory);
    }

    // Award Gamification XP for feedback participation!
    if (window.progress && typeof window.progress.addXP === "function") {
      window.progress.addXP(25, isBn ? "মতামত প্রদানের জন্য +২৫ XP!" : "+25 XP for giving feedback!");
    }

    // Play celebration audio
    if (window.sound && typeof window.sound.playCorrect === "function") {
      window.sound.playCorrect();
    }

    if (typeof showToast === "function") {
      showToast(isBn ? "🎉 ধন্যবাদ! আপনার মূল্যবান মতামত সফলভাবে যুক্ত হয়েছে।" : "🎉 Thank you! Your feedback has been published.");
    }

    // Clear form
    if (commentInput) commentInput.value = "";
    if (authorInput) authorInput.value = "";

    // Refresh UI
    initInterface();
  }

  function toggleLike(id, btn) {
    const item = feedbacks.find(f => f.id === id);
    if (!item) return;

    if (!item.hasLiked) {
      item.likes = (item.likes || 0) + 1;
      item.hasLiked = true;
      btn.classList.add("liked");
      if (window.sound) window.sound.playClick();
    } else {
      item.likes = Math.max(0, item.likes - 1);
      item.hasLiked = false;
      btn.classList.remove("liked");
    }

    const countEl = btn.querySelector(".like-count");
    if (countEl) countEl.textContent = `(${item.likes})`;

    saveFeedbacks();
  }

  return {
    initInterface,
    setRating,
    setCategory,
    setFilter,
    handleSubmit,
    toggleLike,
    onLanguageChange: initInterface
  };
})();

// Global window exposure
window.FeedbackSystem = FeedbackSystem;
window.initFeedbackInterface = function () {
  FeedbackSystem.initInterface();
};
