/**
 * NIHONGO ACADEMY - Interactive Gamified Leaderboard & Hall of Fame
 * Developed & Designed By NIHONGO ACADEMY
 */

const LeaderboardState = {
  currentCategory: "overall", // "overall", "mocktest", "streak"
  // Starts completely fresh with zero demo profiles when live online
  baseClassmates: []
};

function initLeaderboardInterface() {
  renderLeaderboard();
}

function renderLeaderboard() {
  const container = document.getElementById("leaderboard-main-container");
  if (!container) return;

  const isBn = AppState.currentLang === "bn";
  const cat = LeaderboardState.currentCategory;

  // Build full ranking list combining user + classmates
  const user = getLiveUserData();
  const allPlayers = [user, ...LeaderboardState.baseClassmates];

  // Sort according to category
  if (cat === "overall") {
    allPlayers.sort((a, b) => b.xp - a.xp);
  } else if (cat === "mocktest") {
    allPlayers.sort((a, b) => b.mockScore - a.mockScore || b.xp - a.xp);
  } else if (cat === "streak") {
    allPlayers.sort((a, b) => b.streak - a.streak || b.xp - a.xp);
  }

  // Find user's rank
  const userRank = allPlayers.findIndex(p => p.isCurrentUser) + 1;
  const topThree = allPlayers.slice(0, 3);
  const remainingPlayers = allPlayers.slice(3);

  container.innerHTML = `
    <div class="leaderboard-wrapper">
      
      <!-- Leaderboard Header & Tabs -->
      <div class="leaderboard-header-card">
        <div class="header-content">
          <div class="lb-badge">🏆 ACADEMY HALL OF FAME</div>
          <h1 class="lb-title">
            ${isBn ? "একাডেমি লিডারবোর্ড ও সেরা শিক্ষার্থী তালিকা" : "Academy Hall of Fame & Leaderboard"}
          </h1>
          <p class="lb-subtitle">
            ${isBn 
              ? "নিয়মিত অনুশীলন, কুইজ ও মক টেস্টে অংশগ্রহণ করে পয়েন্ট ও স্ট্রিক অর্জন করুন এবং শীর্ষে পৌঁছান!" 
              : "Compete with fellow Japanese language learners. Earn XP, maintain your daily study streak, and ace mock tests!"}
          </p>
        </div>

        <!-- Category Selector -->
        <div class="lb-category-tabs">
          <button class="lb-tab-btn ${cat === "overall" ? "active" : ""}" onclick="setLeaderboardCategory('overall')">
            <span class="tab-icon">⭐</span>
            <span>${isBn ? "অল-টাইম টপ XP" : "Top XP Rank"}</span>
          </button>
          <button class="lb-tab-btn ${cat === "mocktest" ? "active" : ""}" onclick="setLeaderboardCategory('mocktest')">
            <span class="tab-icon">🎯</span>
            <span>${isBn ? "মক টেস্ট চ্যাম্পিয়ন" : "Mock Test Champs"}</span>
          </button>
          <button class="lb-tab-btn ${cat === "streak" ? "active" : ""}" onclick="setLeaderboardCategory('streak')">
            <span class="tab-icon">🔥</span>
            <span>${isBn ? "দৈনিক স্ট্রিক সেরা" : "Streak Heroes"}</span>
          </button>
        </div>
      </div>

      <!-- Current User Profile Status Bar -->
      <div class="user-standing-card">
        <div class="user-standing-left">
          <div class="user-avatar-wrap">
            <span class="user-avatar">${user.avatar}</span>
            <span class="rank-floating-badge">#${userRank}</span>
          </div>
          <div class="user-info-text">
            <div class="user-name-row">
              <h3 class="user-display-name">${user.name}</h3>
              <button class="btn-edit-name" onclick="promptEditUserName()" title="${isBn ? "নাম পরিবর্তন করুন" : "Change Name"}">
                ✏️
              </button>
              <span class="user-tag-pill">${isBn ? "আপনি (Current Learner)" : "You"}</span>
            </div>
            <div class="user-title-text">${user.title} • ${user.level}</div>
          </div>
        </div>

        <div class="user-standing-metrics">
          <div class="metric-box">
            <span class="m-label">${isBn ? "মোট XP" : "Total XP"}</span>
            <strong class="m-val gold">⭐ ${user.xp}</strong>
          </div>
          <div class="metric-box">
            <span class="m-label">${isBn ? "মক টেস্ট স্কোর" : "Mock Test"}</span>
            <strong class="m-val blue">${user.mockScore}%</strong>
          </div>
          <div class="metric-box">
            <span class="m-label">${isBn ? "দিনের স্ট্রিক" : "Study Streak"}</span>
            <strong class="m-val flame">🔥 ${user.streak} ${isBn ? "দিন" : "Days"}</strong>
          </div>
        </div>
      </div>

      <!-- Top 3 Podium Showcase -->
      <div class="podium-showcase-container">
        
        <!-- 2nd Place (Silver) -->
        ${topThree[1] ? `
          <div class="podium-step step-silver ${topThree[1].isCurrentUser ? "is-you" : ""}">
            <div class="podium-medal">🥈 2nd</div>
            <div class="podium-avatar">${topThree[1].avatar}</div>
            <div class="podium-name">${topThree[1].name}</div>
            <div class="podium-score">
              ${cat === "overall" ? `⭐ ${topThree[1].xp} XP` : (cat === "mocktest" ? `🎯 ${topThree[1].mockScore}%` : `🔥 ${topThree[1].streak} দিন`)}
            </div>
            <div class="podium-pedestal p-silver">
              <span class="rank-num">2</span>
            </div>
          </div>
        ` : ""}

        <!-- 1st Place (Gold) -->
        ${topThree[0] ? `
          <div class="podium-step step-gold ${topThree[0].isCurrentUser ? "is-you" : ""}">
            <div class="crown-icon">👑</div>
            <div class="podium-medal">🥇 1st</div>
            <div class="podium-avatar">${topThree[0].avatar}</div>
            <div class="podium-name">${topThree[0].name}</div>
            <div class="podium-score">
              ${cat === "overall" ? `⭐ ${topThree[0].xp} XP` : (cat === "mocktest" ? `🎯 ${topThree[0].mockScore}%` : `🔥 ${topThree[0].streak} দিন`)}
            </div>
            <div class="podium-pedestal p-gold">
              <span class="rank-num">1</span>
            </div>
          </div>
        ` : ""}

        <!-- 3rd Place (Bronze) -->
        ${topThree[2] ? `
          <div class="podium-step step-bronze ${topThree[2].isCurrentUser ? "is-you" : ""}">
            <div class="podium-medal">🥉 3rd</div>
            <div class="podium-avatar">${topThree[2].avatar}</div>
            <div class="podium-name">${topThree[2].name}</div>
            <div class="podium-score">
              ${cat === "overall" ? `⭐ ${topThree[2].xp} XP` : (cat === "mocktest" ? `🎯 ${topThree[2].mockScore}%` : `🔥 ${topThree[2].streak} দিন`)}
            </div>
            <div class="podium-pedestal p-bronze">
              <span class="rank-num">3</span>
            </div>
          </div>
        ` : ""}

      </div>

      <!-- Ranking Table (Full List) -->
      <div class="leaderboard-table-card">
        <div class="table-header-row">
          <div class="col-rank">${isBn ? "র‍্যাংক" : "Rank"}</div>
          <div class="col-user">${isBn ? "শিক্ষার্থী" : "Learner"}</div>
          <div class="col-level">${isBn ? "লেভেল ও পদবী" : "Level & Title"}</div>
          <div class="col-metric">${cat === "overall" ? (isBn ? "মোট XP" : "Total XP") : (cat === "mocktest" ? (isBn ? "মক স্কোর" : "Mock Score") : (isBn ? "স্ট্রিক" : "Streak"))}</div>
        </div>

        <div class="table-body">
          ${allPlayers.map((player, idx) => {
            const rank = idx + 1;
            const isYou = player.isCurrentUser;
            let rankBadge = rank;
            if (rank === 1) rankBadge = "🥇";
            else if (rank === 2) rankBadge = "🥈";
            else if (rank === 3) rankBadge = "🥉";

            let metricVal = "";
            if (cat === "overall") metricVal = `⭐ ${player.xp} XP`;
            else if (cat === "mocktest") metricVal = `🎯 ${player.mockScore}%`;
            else if (cat === "streak") metricVal = `🔥 ${player.streak} ${isBn ? "দিন" : "days"}`;

            return `
              <div class="table-row ${isYou ? "row-current-user" : ""} rank-${rank}">
                <div class="col-rank">
                  <span class="rank-pill">${rankBadge}</span>
                </div>
                <div class="col-user">
                  <span class="row-avatar">${player.avatar}</span>
                  <div class="row-user-details">
                    <span class="row-name">
                      ${player.name}
                      ${isYou ? `<span class="you-indicator">YOU</span>` : ""}
                    </span>
                    <span class="row-city">${player.city || (isBn ? "বাংলাদেশ" : "Bangladesh")}</span>
                  </div>
                </div>
                <div class="col-level">
                  <span class="level-chip-sm">${player.level}</span>
                  <span class="title-text-sm">${player.title}</span>
                </div>
                <div class="col-metric">
                  <strong class="metric-highlight">${metricVal}</strong>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;
}

function getLiveUserData() {
  const isBn = typeof AppState !== 'undefined' ? AppState.currentLang === 'bn' : true;
  const pState = (window.progress && window.progress.state) ? window.progress.state : { xp: 0, streak: 1 };
  const levelInfo = (window.progress && typeof window.progress.getLevelInfo === "function") 
    ? window.progress.getLevelInfo() 
    : { titleBn: "শিক্ষানবিস", titleEn: "Novice" };

  return {
    id: "current-user",
    isCurrentUser: true,
    name: pState.userName || "আমার নাম (Learner)",
    city: isBn ? "আমার শহর" : "My City",
    avatar: "🎓",
    xp: pState.xp || 0,
    mockScore: pState.mockTestHighScore || 0,
    streak: pState.streak || 1,
    level: AppState.currentLevel || "JLPT N4",
    title: AppState.currentLang === "bn" ? levelInfo.titleBn : levelInfo.titleEn
  };
}

function setLeaderboardCategory(cat) {
  LeaderboardState.currentCategory = cat;
  if (window.sound) window.sound.playClick();
  renderLeaderboard();
}

function promptEditUserName() {
  const current = (window.progress && window.progress.state && window.progress.state.userName) ? window.progress.state.userName : "আমার নাম";
  const isBn = AppState.currentLang === "bn";
  const newName = prompt(isBn ? "আপনার নাম বা ডাকনাম লিখুন (লিডারবোর্ডে প্রদর্শনের জন্য):" : "Enter your name to display on the leaderboard:", current);
  
  if (newName && newName.trim()) {
    if (window.progress && typeof window.progress.setUserName === "function") {
      window.progress.setUserName(newName.trim());
    }
    if (window.sound) window.sound.playCorrect();
    renderLeaderboard();
  }
}

window.initLeaderboardInterface = initLeaderboardInterface;
