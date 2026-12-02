/**
 * NIHONGO ACADEMY - SSW SKILL TEST ENGINE
 * Japan Specified Skilled Worker (特定技能 1号) Examination Center
 * Covers 12 Official Japan SSW Sectors + Agriculture (Crop & Livestock 400 MCQs)
 * Developed & Designed by NIHONGO ACADEMY
 */

const SSW_SECTORS = [
  {
    id: "agriculture",
    titleBn: "কৃষিকাজ",
    titleEn: "Agriculture",
    titleJp: "農業 (Nōgyō)",
    icon: "🌾",
    color: "#059669",
    gradient: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
    badgeBn: "সক্রিয় • ৪০০ প্রশ্ন",
    badgeEn: "Active • 400 Qs",
    badgeClass: "ssw-badge-active",
    descBn: "জাপানের ফসল চাষ (Crop Farming) ও পশুপালন (Livestock Farming) দক্ষতা মূল্যায়ন পরীক্ষা।",
    descEn: "Comprehensive test series for Crop Farming and Livestock Farming in Japan.",
    subcategoriesCount: 2,
    questionsCount: 400,
    isAvailable: true
  },
  {
    id: "nursing_care",
    titleBn: "নার্সিং কেয়ার / পরিচর্যা",
    titleEn: "Nursing Care",
    titleJp: "介護 (Kaigo)",
    icon: "🩺",
    color: "#2563EB",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "জাপানে প্রবীণ সেবা, শারীরিক পরিচর্যা ও নার্সিং কেয়ার স্কিল ইভালুয়েশন টেস্ট।",
    descEn: "Caregiving skills, physical assistance and nursing evaluation test.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "food_service",
    titleBn: "খাদ্য পরিষেবা (রেস্তোরাঁ)",
    titleEn: "Food Service Industry",
    titleJp: "外食業 (Gaishokugyō)",
    icon: "🍽️",
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #B45309 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "রেস্তোরাঁ গ্রাহক সেবা, রান্নাবান্না, টেবিল সার্ভিস ও খাদ্য স্বাস্থ্যবিধি পরীক্ষা।",
    descEn: "Customer service, food prep, and hygiene tests for restaurants in Japan.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "food_manufacturing",
    titleBn: "খাদ্য ও পানীয় উৎপাদন",
    titleEn: "Food & Beverage Manufacturing",
    titleJp: "飲食料品製造業",
    icon: "🏭",
    color: "#DC2626",
    gradient: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "খাদ্য প্রক্রিয়াজাতকরণ কারখানা, স্বাস্থ্যবিধি ও প্যাকেজিং দক্ষতা পরীক্ষা।",
    descEn: "Hygiene and processing skills for food manufacturing plants.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "building_cleaning",
    titleBn: "বিল্ডিং ক্লিনিং ম্যানেজমেন্ট",
    titleEn: "Building Cleaning",
    titleJp: "ビルクリーニング",
    icon: "🧹",
    color: "#0284C7",
    gradient: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "বাণিজ্যিক ভবন, হাসপাতাল ও হোটেলের আধুনিক পরিচ্ছন্নতা ও নিরাপত্তা কাজ।",
    descEn: "Cleaning management and hygiene maintenance for commercial facilities.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "construction",
    titleBn: "নির্মাণ শিল্প",
    titleEn: "Construction",
    titleJp: "建設業 (Kensetsugyō)",
    icon: "🏗️",
    color: "#D97706",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "সিভিল ইঞ্জিনিয়ারিং, রিবার, ফর্মওয়ার্ক, প্লাস্টারিং ও স্ট্রাকচারাল নির্মাণ।",
    descEn: "Civil engineering, carpentry, and site construction operations.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "manufacturing",
    titleBn: "শিল্প যন্ত্রপাতি ও ইলেকট্রনিক্স",
    titleEn: "Industrial Machinery & Electronics",
    titleJp: "素形材・産業機械・電気電子情報関連",
    icon: "⚙️",
    color: "#6366F1",
    gradient: "linear-gradient(135deg, #6366F1 0%, #4338CA 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "মেশিনিং, কাস্টিং, ডাই ক্যাস্টিং, ওয়েল্ডিং ও ইলেকট্রনিক্স অ্যাসেম্বলি।",
    descEn: "Machining, metal pressing, casting and electronic equipment assembly.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "automobile",
    titleBn: "গাড়ি মেরামত ও রক্ষণাবেক্ষণ",
    titleEn: "Automobile Maintenance",
    titleJp: "自動車整備業",
    icon: "🚗",
    color: "#EF4444",
    gradient: "linear-gradient(135deg, #F87171 0%, #DC2626 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "মোটরযান পরিদর্শন, ইঞ্জিন, ট্রান্সমিশন ও ব্রেক সিস্টেম সার্ভিসিং।",
    descEn: "Automotive vehicle inspection, engine overhaul and brake servicing.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "shipbuilding",
    titleBn: "জাহাজ নির্মাণ ও সামুদ্রিক শিল্প",
    titleEn: "Shipbuilding & Marine",
    titleJp: "造船・舶用工業",
    icon: "🚢",
    color: "#0891B2",
    gradient: "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "জাহাজের কাঠামো নির্মাণ, পাইপিং, ওয়েল্ডিং ও পেইন্টিং পরীক্ষা।",
    descEn: "Ship structure welding, piping, machining and marine fabrication.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "aviation",
    titleBn: "বিমান চালনা ও বিমানবন্দর সেবা",
    titleEn: "Aviation & Airport Handling",
    titleJp: "航空業 (Kōkūgyō)",
    icon: "✈️",
    color: "#3B82F6",
    gradient: "linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "বিমানবন্দরের গ্রাউন্ড হ্যান্ডলিং, লাগেজ হ্যান্ডলিং ও বিমান রক্ষণাবেক্ষণ।",
    descEn: "Airport ground handling operations and aircraft maintenance.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "accommodation",
    titleBn: "আবাসন ও হোটেল সেবা",
    titleEn: "Accommodation",
    titleJp: "宿泊業 (Shukuhakugyō)",
    icon: "🏨",
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "হোটেল ফ্রন্ট ডেস্ক, গ্রাহক অভ্যর্থনা ও আতিথেয়তা ব্যবস্থাপনা।",
    descEn: "Hotel front desk reception, hospitality services and room management.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  },
  {
    id: "fishery",
    titleBn: "মৎস্য ও জলজ চাষ",
    titleEn: "Fishery & Aquaculture",
    titleJp: "漁業 (Gyogyō)",
    icon: "🐟",
    color: "#0D9488",
    gradient: "linear-gradient(135deg, #14B8A6 0%, #0F766E 100%)",
    badgeBn: "শীঘ্রই আসছে",
    badgeEn: "Coming Soon",
    badgeClass: "ssw-badge-soon",
    descBn: "উপকূলীয় মাছ ধরা, জাল পরিচালনা ও আধুনিক জলজ চাষের পদ্ধতি।",
    descEn: "Coastal and offshore fishing operations and aquaculture methods.",
    subcategoriesCount: 1,
    questionsCount: 0,
    isAvailable: false
  }
];

const SswState = {
  currentView: "categories", // 'categories', 'agri_subcategories', 'livestock_hub', 'practice', 'exam', 'exam_result'
  selectedSector: "agriculture",
  selectedSubcategory: "livestock",
  selectedChapter: "all", // 'all' or chapterId
  activeQuestions: [],
  currentIndex: 0,
  userAnswers: {}, // { [qId]: 'ক' }
  revealedAnswers: {}, // { [qId]: true }
  
  // Timed Exam State
  examQuestions: [],
  examAnswers: {},
  examTimeRemaining: 3600, // 60 mins
  examTimerInterval: null,
  examSubmitted: false,
  
  // Search
  searchQuery: ""
};

/**
 * Initialize SSW Skill Test Interface
 */
function initSswInterface() {
  const container = document.getElementById("section-ssw-skill-test");
  if (!container) return;

  // Restore state or default to categories
  if (!SswState.currentView) SswState.currentView = "categories";
  renderSswCurrentView();
}
window.initSswInterface = initSswInterface;

/**
 * Route View Renderer
 */
function renderSswCurrentView() {
  const container = document.getElementById("ssw-dynamic-content");
  if (!container) return;

  switch (SswState.currentView) {
    case "categories":
      renderSswCategoriesView(container);
      break;
    case "agri_subcategories":
      renderSswAgriSubcategoriesView(container);
      break;
    case "livestock_hub":
      renderSswLivestockHubView(container);
      break;
    case "practice":
      renderSswPracticeView(container);
      break;
    case "exam":
      renderSswExamView(container);
      break;
    case "exam_result":
      renderSswExamResultView(container);
      break;
    default:
      renderSswCategoriesView(container);
  }
  
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * VIEW 1: All 12 Japan SSW Sectors
 */
function renderSswCategoriesView(container) {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

  container.innerHTML = `
    <div class="ssw-header-banner">
      <div class="ssw-header-badge">🎌 JAPAN SPECIFIED SKILLED WORKER (特定技能 1号)</div>
      <h1 class="ssw-main-title">${isBn ? "SSW SKILL TEST প্রস্তুতি কেন্দ্র" : "SSW SKILL TEST Prep Center"}</h1>
      <p class="ssw-main-subtitle">
        ${isBn 
          ? "জাপানের অভিবাসন নীতি অনুযায়ী ১২টি প্রধান ক্যাটাগরি ও দক্ষতা পরীক্ষা প্রশ্নব্যাংক" 
          : "Official 12 Approved SSW Skill Examination Sectors & Question Banks for Japan"}
      </p>
    </div>

    <div class="ssw-grid-container">
      ${SSW_SECTORS.map(sec => `
        <div class="ssw-sector-card ${sec.isAvailable ? 'available' : 'locked'}" onclick="handleSswSectorClick('${sec.id}')">
          <div class="ssw-card-top">
            <span class="ssw-card-icon" style="background: ${sec.gradient};">${sec.icon}</span>
            <span class="ssw-pill-badge ${sec.badgeClass}">
              ${isBn ? sec.badgeBn : sec.badgeEn}
            </span>
          </div>
          <div class="ssw-card-body">
            <div class="ssw-jp-tag">${sec.titleJp}</div>
            <h3 class="ssw-card-title">${isBn ? sec.titleBn : sec.titleEn}</h3>
            <p class="ssw-card-desc">${isBn ? sec.descBn : sec.descEn}</p>
          </div>
          <div class="ssw-card-footer">
            ${sec.isAvailable 
              ? `<span class="ssw-action-btn primary">${isBn ? "ক্যাটাগরি দেখুন ➔" : "Explore Categories ➔"}</span>`
              : `<span class="ssw-action-btn disabled">${isBn ? "শীঘ্রই আসছে ⏳" : "Coming Soon ⏳"}</span>`
            }
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function handleSswSectorClick(sectorId) {
  if (window.sound) window.sound.playClick();
  const sector = SSW_SECTORS.find(s => s.id === sectorId);
  if (!sector) return;

  if (!sector.isAvailable) {
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const msg = isBn 
      ? `🚧 "${sector.titleBn}" ক্যাটাগরির প্রশ্নব্যাংক ও মক টেস্ট তৈরির কাজ বর্তমানে চলমান রয়েছে। খুব শীঘ্রই যুক্ত হবে!`
      : `🚧 Question bank for "${sector.titleEn}" is currently in development. Coming soon!`;
    if (typeof window.showToast === "function") window.showToast(msg);
    else alert(msg);
    return;
  }

  SswState.selectedSector = sectorId;
  SswState.currentView = "agri_subcategories";
  renderSswCurrentView();
}
window.handleSswSectorClick = handleSswSectorClick;

/**
 * VIEW 2: Agriculture Subcategories (Crop Farming vs. Livestock Farming)
 */
function renderSswAgriSubcategoriesView(container) {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

  container.innerHTML = `
    <div class="ssw-breadcrumb-row">
      <button class="ssw-btn-back" onclick="navigateSswBack('categories')">
        <span>⬅️</span> <span>${isBn ? "সকল SSW সেক্টর" : "All SSW Sectors"}</span>
      </button>
      <div class="ssw-breadcrumb-text">
        <span>SSW</span> ➔ <span class="active">${isBn ? "কৃষিকাজ (Agriculture)" : "Agriculture"}</span>
      </div>
    </div>

    <div class="ssw-sub-hero">
      <div class="ssw-sub-icon">🌾</div>
      <div class="ssw-sub-info">
        <div class="ssw-jp-pill">農業分野 ｜ Agriculture Field</div>
        <h2>${isBn ? "কৃষিকাজ (Agriculture) স্কিল টেস্ট" : "Agriculture Skill Assessment"}</h2>
        <p>${isBn ? "জাপান কৃষি দক্ষতা মূল্যায়ন পরীক্ষায় ২টি মূল ধারা রয়েছে—আপনার কাঙ্ক্ষিত ক্যাটাগরি বেছে নিন:" : "Japan SSW Agriculture exam consists of 2 main subfields—choose your category:"}</p>
      </div>
    </div>

    <div class="ssw-subcategories-grid">
      
      <!-- Subcategory 1: Crop Farming -->
      <div class="ssw-subcat-card locked" onclick="handleCropFarmingClick()">
        <div class="subcat-badge soon">${isBn ? "কাজ চলমান • শীঘ্রই আসছে" : "In Progress • Coming Soon"}</div>
        <div class="subcat-icon">🌱</div>
        <div class="subcat-jp">耕種農業 (Kōshu Nōgyō)</div>
        <h3 class="subcat-title">${isBn ? "Crop Farming (ফসল চাষ)" : "Crop Farming"}</h3>
        <p class="subcat-desc">
          ${isBn 
            ? "শাকসবজি উৎপাদন, গ্রিনহাউস প্রযুক্তি, ধান ও গম চাষ, ফলমূল বাগান ও সার ব্যবস্থাপনা পদ্ধতি।" 
            : "Vegetable cultivation, greenhouse tech, rice/grain farming and crop management."}
        </p>
        <div class="subcat-action">
          <button class="btn-subcat-action disabled">${isBn ? "খুব শীঘ্রই উন্মুক্ত হবে ⏳" : "Coming Soon ⏳"}</button>
        </div>
      </div>

      <!-- Subcategory 2: Livestock Farming -->
      <div class="ssw-subcat-card active-card" onclick="handleLivestockFarmingClick()">
        <div class="subcat-badge active">${isBn ? "সম্পূর্ণ সক্রিয় • ৪০০ প্রশ্নব্যাংক" : "Active • 400 Question Bank"}</div>
        <div class="subcat-icon">🐄</div>
        <div class="subcat-jp">畜産農業 (Chikusan Nōgyō)</div>
        <h3 class="subcat-title">${isBn ? "Livestock Farming (পশুপালন)" : "Livestock Farming"}</h3>
        <p class="subcat-desc">
          ${isBn 
            ? "দুধের গাভী, মাংসের গরু, শূকর পালন, ডিম ও ব্রয়লার মুরগি, মৌমাছি ও স্বাস্থ্যবিধি সংক্রান্ত ৪০০টি প্রশ্ন ও ব্যাখ্যাসহ উত্তর।" 
            : "Dairy cattle, beef cattle, swine, poultry layers & broilers, beekeeping, and farm sanitation."}
        </p>
        <div class="subcat-action">
          <button class="btn-subcat-action active-btn">${isBn ? "পশুপালন স্টাডি হাব ও পরীক্ষা ➔" : "Enter Livestock Hub ➔"}</button>
        </div>
      </div>

    </div>
  `;
}

function handleCropFarmingClick() {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const msg = isBn 
    ? "🌱 'Crop Farming (ফসল চাষ)' এর প্রশ্নব্যাংকের কাজ চলমান রয়েছে। এটি খুব শীঘ্রই যুক্ত করা হবে।" 
    : "🌱 Crop Farming test bank is currently in progress. Will be added soon.";
  if (typeof window.showToast === "function") window.showToast(msg);
  else alert(msg);
}
window.handleCropFarmingClick = handleCropFarmingClick;

function handleLivestockFarmingClick() {
  if (window.sound) window.sound.playClick();
  SswState.selectedSubcategory = "livestock";
  SswState.currentView = "livestock_hub";
  renderSswCurrentView();
}
window.handleLivestockFarmingClick = handleLivestockFarmingClick;

/**
 * VIEW 3: Livestock Farming Hub (Chapters & Modes)
 */
function renderSswLivestockHubView(container) {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const chapters = typeof SSW_LIVESTOCK_CHAPTERS !== "undefined" ? SSW_LIVESTOCK_CHAPTERS : [];
  const totalQuestions = typeof SSW_LIVESTOCK_QUESTIONS !== "undefined" ? SSW_LIVESTOCK_QUESTIONS.length : 400;

  container.innerHTML = `
    <div class="ssw-breadcrumb-row">
      <button class="ssw-btn-back" onclick="navigateSswBack('agri_subcategories')">
        <span>⬅️</span> <span>${isBn ? "কৃষিকাজ ক্যাটাগরি" : "Agriculture Categories"}</span>
      </button>
      <div class="ssw-breadcrumb-text">
        <span>SSW</span> ➔ <span>${isBn ? "কৃষিকাজ" : "Agriculture"}</span> ➔ <span class="active">${isBn ? "পশুপালন (Livestock)" : "Livestock"}</span>
      </div>
    </div>

    <!-- Hero Card -->
    <div class="ssw-livestock-hero">
      <div class="hero-content">
        <span class="hero-tag">農業技能測定試験 ｜ 畜産農業全般</span>
        <h2>${isBn ? "পশুপালন (Livestock Farming) পরীক্ষা প্রস্তুতি" : "Livestock Farming Exam Center"}</h2>
        <p>
          ${isBn 
            ? "জাপানের মূল পাঠ্যবই অনুসরণে ৪০০টি পূর্ণাঙ্গ প্রশ্নব্যাংক। প্রতিটি প্রশ্নের সাথে রয়েছে ৪টি বিকল্প ও বিস্তারিত তথ্যবহুল বাংলা ব্যাখ্যা।" 
            : "Complete 400 official mock questions with multiple choices and detailed step-by-step explanations."}
        </p>
        <div class="hero-stats-row">
          <div class="h-stat-pill"><strong>400</strong> <span>${isBn ? "মোট প্রশ্ন" : "Total Questions"}</span></div>
          <div class="h-stat-pill"><strong>8</strong> <span>${isBn ? "বিষয়ভিত্তিক অধ্যায়" : "Official Chapters"}</span></div>
          <div class="h-stat-pill"><strong>100%</strong> <span>${isBn ? "বাংলা ব্যাখ্যাসহ" : "With Explanations"}</span></div>
        </div>
      </div>
      <div class="hero-cta-box">
        <button class="btn-start-mode-primary" onclick="startSswExamMode()">
          <span class="icon">⏱️</span>
          <span class="txt">
            <strong>${isBn ? "রিয়েল মক টেস্ট (Exam Mode)" : "Real Mock Test (Exam Mode)"}</strong>
            <small>${isBn ? "৪০ প্রশ্ন • ৬০ মিনিট টাইমার • ফলাফল বিশ্লেষণ" : "40 Questions • 60 Mins • Score Analysis"}</small>
          </span>
          <span class="arrow">➔</span>
        </button>
        <button class="btn-start-mode-secondary" onclick="startSswPracticeMode('all')">
          <span class="icon">📚</span>
          <span class="txt">
            <strong>${isBn ? "সম্পূর্ণ ৪০০ প্রশ্ন স্টাডি মোড" : "Study All 400 Questions"}</strong>
            <small>${isBn ? "তাত্ক্ষণিক উত্তর ও ব্যাখ্যা দেখুন" : "Instant Feedback & Explanation"}</small>
          </span>
          <span class="arrow">➔</span>
        </button>
      </div>
    </div>

    <!-- Chapter Section -->
    <div class="ssw-chapters-section">
      <div class="section-title-wrap">
        <h3>📖 ${isBn ? "অধ্যায়ভিত্তিক প্র্যাকটিস নির্বাচন করুন" : "Select Practice Chapter"}</h3>
        <p>${isBn ? "নির্দিষ্ট কোনো বিষয়ে প্রস্তুতি নিতে যেকোনো অধ্যায়ে ক্লিক করুন:" : "Choose any chapter to focus your practice:"}</p>
      </div>

      <div class="ssw-chapters-grid">
        ${chapters.map((ch, idx) => {
          const startQ = ch[0];
          const endQ = ch[1];
          const cid = ch[2];
          const titleBn = ch[3];
          const titleEn = ch[4];
          const titleJp = ch[5];
          const icon = ch[6];
          const qCount = endQ - startQ + 1;

          return `
            <div class="ssw-ch-card" onclick="startSswPracticeMode('${cid}')">
              <div class="ch-card-header">
                <span class="ch-icon">${icon}</span>
                <span class="ch-badge">${isBn ? `প্রশ্ন #${startQ} – #${endQ}` : `Q #${startQ} – #${endQ}`}</span>
              </div>
              <div class="ch-card-body">
                <div class="ch-jp">${titleJp}</div>
                <h4 class="ch-title">${isBn ? titleBn : titleEn}</h4>
                <div class="ch-count-pill">${qCount} ${isBn ? "টি প্রশ্ন" : "Questions"}</div>
              </div>
              <div class="ch-card-footer">
                <span>${isBn ? "অনুশীলন করুন" : "Practice Now"}</span>
                <span>➔</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

/**
 * Start Practice Mode
 */
function startSswPracticeMode(chapterId) {
  if (window.sound) window.sound.playClick();
  SswState.selectedChapter = chapterId;
  
  const allQuestions = typeof SSW_LIVESTOCK_QUESTIONS !== "undefined" ? SSW_LIVESTOCK_QUESTIONS : [];
  if (chapterId === "all") {
    SswState.activeQuestions = allQuestions;
  } else {
    SswState.activeQuestions = allQuestions.filter(q => q.chapterId === chapterId);
  }
  
  if (SswState.activeQuestions.length === 0) {
    SswState.activeQuestions = allQuestions;
  }
  
  SswState.currentIndex = 0;
  SswState.currentView = "practice";
  renderSswCurrentView();
}
window.startSswPracticeMode = startSswPracticeMode;

/**
 * VIEW 4: Practice Mode (Interactive Study with Instant Explanations)
 */
function renderSswPracticeView(container) {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const questions = SswState.activeQuestions;
  if (!questions || questions.length === 0) {
    container.innerHTML = `<div class="ssw-empty-msg">${isBn ? "কোনো প্রশ্ন পাওয়া যায়নি।" : "No questions available."}</div>`;
    return;
  }

  const q = questions[SswState.currentIndex];
  const qId = q.id;
  const total = questions.length;
  const currentNum = SswState.currentIndex + 1;
  const percent = Math.round((currentNum / total) * 100);

  const selectedAnswer = SswState.userAnswers[qId] || null;
  const isAnswered = selectedAnswer !== null;

  container.innerHTML = `
    <!-- Top Action Bar -->
    <div class="ssw-practice-top-bar">
      <button class="ssw-btn-back-sm" onclick="navigateSswBack('livestock_hub')">
        <span>⬅️</span> <span>${isBn ? "পশুপালন হাব" : "Livestock Hub"}</span>
      </button>

      <div class="ssw-practice-meta">
        <span class="ssw-meta-ch-badge">${q.chapterIcon || "🐄"} ${isBn ? q.chapterTitleBn : q.chapterTitleJp}</span>
        <span class="ssw-meta-progress-badge">${isBn ? `প্রশ্ন ${currentNum} / ${total}` : `Question ${currentNum} of ${total}`}</span>
      </div>

      <div class="ssw-practice-tools">
        <button class="ssw-btn-tool" onclick="openSswQuestionGridModal()" title="${isBn ? "সকল প্রশ্নের গ্রিড" : "Question Grid"}">
          <span>📑</span> <span>${isBn ? "প্রশ্ন তালিকা" : "Jump"}</span>
        </button>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="ssw-progress-track">
      <div class="ssw-progress-fill" style="width: ${percent}%;"></div>
    </div>

    <!-- Main Question Box -->
    <div class="ssw-q-card animate-fade-in">
      <div class="ssw-q-header">
        <span class="ssw-q-number-pill">#${q.id}</span>
        <div class="ssw-q-title-group">
          <h3 class="ssw-q-text-bn">${q.question}</h3>
          ${q.questionJp ? `<div class="ssw-q-text-jp notranslate" translate="no">${q.questionJp}</div>` : ""}
        </div>
      </div>

      <!-- 4 Options -->
      <div class="ssw-options-list">
        ${q.options.map(opt => {
          let optClass = "ssw-opt-btn";
          let badgeText = opt.key;
          let icon = "";

          if (isAnswered) {
            if (opt.key === q.correctAnswer) {
              optClass += " is-correct";
              icon = "✔";
            } else if (opt.key === selectedAnswer) {
              optClass += " is-wrong";
              icon = "✖";
            } else {
              optClass += " is-dimmed";
            }
          }

          return `
            <button class="${optClass}" onclick="handleSswAnswerOption('${opt.key}')" ${isAnswered ? 'disabled' : ''}>
              <span class="opt-key-badge">${badgeText}</span>
              <div class="opt-text-wrap">
                <span class="opt-text-bn">${opt.text}</span>
                ${opt.textJp ? `<span class="opt-text-jp notranslate" translate="no">${opt.textJp}</span>` : ""}
              </div>
              ${icon ? `<span class="opt-result-icon">${icon}</span>` : ""}
            </button>
          `;
        }).join("")}
      </div>

      <!-- Explanation Box (Appears after answering) -->
      ${isAnswered ? `
        <div class="ssw-explanation-box ${selectedAnswer === q.correctAnswer ? 'exp-correct' : 'exp-wrong'}">
          <div class="exp-title-row">
            <span class="exp-icon">${selectedAnswer === q.correctAnswer ? "🎉" : "💡"}</span>
            <strong>${selectedAnswer === q.correctAnswer ? (isBn ? "সঠিক উত্তর!" : "Correct Answer!") : (isBn ? `সঠিক উত্তর: (${q.correctAnswer})` : `Correct Answer: (${q.correctAnswer})`)}</strong>
          </div>
          ${q.explanation || q.explanationJp ? `
            <div class="exp-content">
              ${q.explanation ? `<div class="exp-line-bn"><strong>${isBn ? "ব্যাখ্যা:" : "Explanation:"}</strong> ${q.explanation}</div>` : ""}
              ${q.explanationJp ? `<div class="exp-line-jp notranslate" translate="no"><span class="jp-tag">【日本語解説】</span> ${q.explanationJp}</div>` : ""}
            </div>
          ` : ""}
        </div>
      ` : ""}

      <!-- Navigation Bottom Bar -->
      <div class="ssw-q-nav-bar">
        <button class="ssw-btn-nav prev" onclick="navigateSswPractice(-1)" ${SswState.currentIndex === 0 ? 'disabled' : ''}>
          <span>⬅️</span> <span>${isBn ? "পূর্ববর্তী প্রশ্ন" : "Previous"}</span>
        </button>

        <div class="ssw-nav-counter">
          <span>${currentNum} / ${total}</span>
        </div>

        <button class="ssw-btn-nav next" onclick="navigateSswPractice(1)" ${SswState.currentIndex >= total - 1 ? 'disabled' : ''}>
          <span>${isBn ? "পরবর্তী প্রশ্ন" : "Next"}</span> <span>➔</span>
        </button>
      </div>

    </div>

    <!-- Modal for Question Grid Navigation -->
    <div id="ssw-grid-modal" class="ssw-modal-overlay" style="display: none;" onclick="closeSswQuestionGridModal(event)">
      <div class="ssw-modal-content" onclick="event.stopPropagation()">
        <div class="ssw-modal-header">
          <h4>${isBn ? "📑 প্রশ্ন নির্বাচন করুন (১ – ৪০০)" : "Jump to Question (1 – 400)"}</h4>
          <button class="ssw-btn-close-modal" onclick="closeSswQuestionGridModal()">✕</button>
        </div>
        <div class="ssw-grid-legend">
          <span class="leg-item"><span class="dot correct"></span> ${isBn ? "সঠিক" : "Correct"}</span>
          <span class="leg-item"><span class="dot wrong"></span> ${isBn ? "ভুল" : "Wrong"}</span>
          <span class="leg-item"><span class="dot unans"></span> ${isBn ? "দেওয়া হয়নি" : "Unanswered"}</span>
        </div>
        <div class="ssw-modal-grid">
          ${questions.map((item, idx) => {
            const answered = SswState.userAnswers[item.id];
            let dotClass = "unans";
            if (answered) {
              dotClass = answered === item.correctAnswer ? "correct" : "wrong";
            }
            if (idx === SswState.currentIndex) dotClass += " active-q";

            return `
              <button class="btn-grid-q ${dotClass}" onclick="jumpToSswQuestion(${idx})">
                ${item.id}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function handleSswAnswerOption(optKey) {
  const questions = SswState.activeQuestions;
  const q = questions[SswState.currentIndex];
  if (!q) return;

  SswState.userAnswers[q.id] = optKey;
  const isCorrect = optKey === q.correctAnswer;

  if (isCorrect) {
    if (window.sound && typeof window.sound.playCorrect === "function") {
      window.sound.playCorrect();
    }
    // Award XP
    if (window.progress && typeof window.progress.addXp === "function") {
      window.progress.addXp(5);
    }
  } else {
    if (window.sound && typeof window.sound.playWrong === "function") {
      window.sound.playWrong();
    }
  }

  renderSswCurrentView();
}
window.handleSswAnswerOption = handleSswAnswerOption;

function navigateSswPractice(delta) {
  if (window.sound) window.sound.playClick();
  const nextIdx = SswState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < SswState.activeQuestions.length) {
    SswState.currentIndex = nextIdx;
    renderSswCurrentView();
  }
}
window.navigateSswPractice = navigateSswPractice;

function jumpToSswQuestion(idx) {
  if (window.sound) window.sound.playClick();
  SswState.currentIndex = idx;
  closeSswQuestionGridModal();
  renderSswCurrentView();
}
window.jumpToSswQuestion = jumpToSswQuestion;

function openSswQuestionGridModal() {
  const modal = document.getElementById("ssw-grid-modal");
  if (modal) modal.style.display = "flex";
}
window.openSswQuestionGridModal = openSswQuestionGridModal;

function closeSswQuestionGridModal() {
  const modal = document.getElementById("ssw-grid-modal");
  if (modal) modal.style.display = "none";
}
window.closeSswQuestionGridModal = closeSswQuestionGridModal;

/**
 * VIEW 5: Timed Exam Mode (Simulation of Prometric SSW Agriculture Test)
 */
function startSswExamMode() {
  if (window.sound) window.sound.playClick();
  const allQuestions = typeof SSW_LIVESTOCK_QUESTIONS !== "undefined" ? SSW_LIVESTOCK_QUESTIONS : [];
  if (allQuestions.length === 0) return;

  // Sample 40 balanced questions across chapters
  const sampled = [];
  const chapters = typeof SSW_LIVESTOCK_CHAPTERS !== "undefined" ? SSW_LIVESTOCK_CHAPTERS : [];
  
  // Pick roughly 5 questions from each of the 8 chapters = 40 questions!
  chapters.forEach(ch => {
    const chQuestions = allQuestions.filter(q => q.chapterId === ch[2]);
    const shuffled = [...chQuestions].sort(() => 0.5 - Math.random());
    sampled.push(...shuffled.slice(0, 5));
  });

  // If still less than 40, top up
  if (sampled.length < 40) {
    const remaining = allQuestions.filter(q => !sampled.includes(q)).sort(() => 0.5 - Math.random());
    sampled.push(...remaining.slice(0, 40 - sampled.length));
  }

  SswState.examQuestions = sampled.sort(() => 0.5 - Math.random());
  SswState.examAnswers = {};
  SswState.currentIndex = 0;
  SswState.examTimeRemaining = 3600; // 60 mins
  SswState.examSubmitted = false;

  if (SswState.examTimerInterval) clearInterval(SswState.examTimerInterval);
  SswState.examTimerInterval = setInterval(() => {
    SswState.examTimeRemaining--;
    updateSswExamTimerDisplay();
    if (SswState.examTimeRemaining <= 0) {
      clearInterval(SswState.examTimerInterval);
      submitSswExam(true);
    }
  }, 1000);

  SswState.currentView = "exam";
  renderSswCurrentView();
}
window.startSswExamMode = startSswExamMode;

function updateSswExamTimerDisplay() {
  const timerEl = document.getElementById("ssw-exam-timer-val");
  if (!timerEl) return;
  const m = Math.floor(SswState.examTimeRemaining / 60);
  const s = SswState.examTimeRemaining % 60;
  timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  if (SswState.examTimeRemaining < 300) {
    timerEl.style.color = "#EF4444";
  }
}

function renderSswExamView(container) {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const questions = SswState.examQuestions;
  const q = questions[SswState.currentIndex];
  const total = questions.length;
  const currentNum = SswState.currentIndex + 1;
  const selected = SswState.examAnswers[q.id];

  const m = Math.floor(SswState.examTimeRemaining / 60);
  const s = SswState.examTimeRemaining % 60;
  const timeFormatted = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  container.innerHTML = `
    <!-- Exam Banner Header -->
    <div class="ssw-exam-top-bar">
      <div class="exam-title-badge">
        <span>⏱️</span> <strong>${isBn ? "SSW পশুপালন পরীক্ষা সিমুলেশন" : "SSW Livestock Exam Simulator"}</strong>
      </div>
      <div class="exam-timer-box">
        <span class="timer-label">${isBn ? "বাকি সময়:" : "Time Left:"}</span>
        <span id="ssw-exam-timer-val" class="timer-digits notranslate" translate="no">${timeFormatted}</span>
      </div>
      <button class="btn-submit-exam-early" onclick="confirmSubmitSswExam()">
        <span>🏁</span> <span>${isBn ? "পরীক্ষা সমাপ্ত করুন" : "Submit Exam"}</span>
      </button>
    </div>

    <!-- Question View -->
    <div class="ssw-q-card animate-fade-in">
      <div class="ssw-q-header">
        <span class="ssw-q-number-pill">${isBn ? `প্রশ্ন ${currentNum} / ${total}` : `Q ${currentNum} of ${total}`}</span>
        <div class="ssw-q-title-group">
          <h3 class="ssw-q-text-bn">${q.question}</h3>
          ${q.questionJp ? `<div class="ssw-q-text-jp notranslate" translate="no">${q.questionJp}</div>` : ""}
        </div>
      </div>

      <div class="ssw-options-list">
        ${q.options.map(opt => `
          <button class="ssw-opt-btn ${selected === opt.key ? 'selected' : ''}" onclick="selectSswExamOption('${opt.key}')">
            <span class="opt-key-badge">${opt.key}</span>
            <div class="opt-text-wrap">
              <span class="opt-text-bn">${opt.text}</span>
              ${opt.textJp ? `<span class="opt-text-jp notranslate" translate="no">${opt.textJp}</span>` : ""}
            </div>
          </button>
        `).join("")}
      </div>

      <div class="ssw-q-nav-bar">
        <button class="ssw-btn-nav prev" onclick="navigateSswExam(-1)" ${SswState.currentIndex === 0 ? 'disabled' : ''}>
          <span>⬅️</span> <span>${isBn ? "পূর্ববর্তী" : "Previous"}</span>
        </button>

        <div class="ssw-nav-counter">
          <span>${isBn ? `উত্তর দেওয়া হয়েছে: ${Object.keys(SswState.examAnswers).length} / ${total}` : `Answered: ${Object.keys(SswState.examAnswers).length} / ${total}`}</span>
        </div>

        <button class="ssw-btn-nav next" onclick="navigateSswExam(1)" ${SswState.currentIndex >= total - 1 ? 'disabled' : ''}>
          <span>${isBn ? "পরবর্তী" : "Next"}</span> <span>➔</span>
        </button>
      </div>

    </div>
  `;
}

function selectSswExamOption(key) {
  const q = SswState.examQuestions[SswState.currentIndex];
  if (!q) return;
  SswState.examAnswers[q.id] = key;
  if (window.sound) window.sound.playClick();
  renderSswCurrentView();
}
window.selectSswExamOption = selectSswExamOption;

function navigateSswExam(delta) {
  if (window.sound) window.sound.playClick();
  const nextIdx = SswState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < SswState.examQuestions.length) {
    SswState.currentIndex = nextIdx;
    renderSswCurrentView();
  }
}
window.navigateSswExam = navigateSswExam;

function confirmSubmitSswExam() {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const answered = Object.keys(SswState.examAnswers).length;
  const total = SswState.examQuestions.length;
  const unans = total - answered;

  const msg = isBn 
    ? `আপনি ${answered}টি প্রশ্নের উত্তর দিয়েছেন, ${unans}টি প্রশ্ন বাকি আছে। আপনি কি পরীক্ষাটি জমা দিতে নিশ্চিত?` 
    : `You have answered ${answered} of ${total} questions. Are you sure you want to submit?`;

  if (confirm(msg)) {
    submitSswExam(false);
  }
}
window.confirmSubmitSswExam = confirmSubmitSswExam;

function submitSswExam(isTimeOut = false) {
  if (SswState.examTimerInterval) clearInterval(SswState.examTimerInterval);
  SswState.examSubmitted = true;
  SswState.currentView = "exam_result";
  renderSswCurrentView();
}

/**
 * VIEW 6: Exam Result & Comprehensive Review
 */
function renderSswExamResultView(container) {
  const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
  const questions = SswState.examQuestions;
  const total = questions.length;
  let correctCount = 0;

  questions.forEach(q => {
    if (SswState.examAnswers[q.id] === q.correctAnswer) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / total) * 100);
  const isPassed = percentage >= 65; // Official Japan SSW 65% pass mark

  // Award XP
  if (window.progress && typeof window.progress.addXp === "function") {
    window.progress.addXp(correctCount * 10);
  }

  container.innerHTML = `
    <div class="ssw-result-card animate-fade-in">
      <div class="result-badge-top ${isPassed ? 'pass' : 'fail'}">
        ${isPassed ? (isBn ? "🎉 উত্তীর্ণ (PASSED)" : "🎉 PASSED") : (isBn ? "⚠️ অনুত্তীর্ণ (FAILED)" : "⚠️ FAILED")}
      </div>

      <h2 class="result-score-title">
        ${correctCount} / ${total}
      </h2>
      <div class="result-percentage">${percentage}% ${isBn ? "স্কোর" : "Score"}</div>
      <p class="result-feedback-txt">
        ${isPassed 
          ? (isBn ? "অভিনন্দন! আপনি জাপান SSW এগ্রিকালচার স্কিল টেস্টের পাস মার্ক (৬৫%) সফলভাবে অর্জন করেছেন।" : "Congratulations! You passed the official SSW benchmark threshold (65%).") 
          : (isBn ? "জাপান SSW পরীক্ষার জন্য ন্যূনতম ৬৫% নম্বর আবশ্যক। নিচের ব্যাখ্যাগুলো পড়ে পুনরায় চেষ্টা করুন!" : "A minimum of 65% is required for SSW certification. Review your mistakes below and try again!")}
      </p>

      <div class="result-actions-row">
        <button class="btn-res-action primary" onclick="startSswExamMode()">
          <span>🔄</span> <span>${isBn ? "নতুন পরীক্ষা দিন" : "Retake Exam"}</span>
        </button>
        <button class="btn-res-action secondary" onclick="navigateSswBack('livestock_hub')">
          <span>📖</span> <span>${isBn ? "পশুপালন হাব-এ ফিরুন" : "Back to Hub"}</span>
        </button>
      </div>

      <!-- Question by question review -->
      <div class="result-review-section">
        <h3>📝 ${isBn ? "প্রশ্নের উত্তর ও ব্যাখ্যা পর্যালোচনা" : "Detailed Answer Review"}</h3>
        <div class="review-items-list">
          ${questions.map((q, idx) => {
            const userAns = SswState.examAnswers[q.id] || (isBn ? "দেওয়া হয়নি" : "None");
            const isRight = userAns === q.correctAnswer;

            return `
              <div class="review-q-item ${isRight ? 'is-correct' : 'is-wrong'}">
                <div class="review-top">
                  <span class="q-num">#${idx + 1} (মূল #${q.id})</span>
                  <span class="res-status">${isRight ? "✔ সঠিক" : "✖ ভুল"}</span>
                </div>
                <div class="review-question-wrap">
                  <div class="review-question-bn">${q.question}</div>
                  ${q.questionJp ? `<div class="review-question-jp notranslate" translate="no">${q.questionJp}</div>` : ""}
                </div>
                <div class="review-ans-row">
                  <span>${isBn ? "আপনার উত্তর:" : "Your Answer:"} <strong>${userAns}</strong></span>
                  <span>${isBn ? "সঠিক উত্তর:" : "Correct Answer:"} <strong>${q.correctAnswer}</strong></span>
                </div>
                ${q.explanation || q.explanationJp ? `
                  <div class="review-explanation">
                    ${q.explanation ? `<div class="exp-line-bn"><strong>💡 ${isBn ? "ব্যাখ্যা:" : "Explanation:"}</strong> ${q.explanation}</div>` : ""}
                    ${q.explanationJp ? `<div class="exp-line-jp notranslate" translate="no"><span class="jp-tag">【日本語解説】</span> ${q.explanationJp}</div>` : ""}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;
}

/**
 * Back Navigation Handler
 */
function navigateSswBack(targetView) {
  if (window.sound) window.sound.playClick();
  SswState.currentView = targetView;
  renderSswCurrentView();
}
window.navigateSswBack = navigateSswBack;

window.SswEngine = {
  init: initSswInterface,
  state: SswState
};
