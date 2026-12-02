/**
 * NIHONGO ACADEMY - User Authentication & Single-Device Enforcement Engine
 * Developed & Designed By NIHONGO ACADEMY
 * 
 * Security Policy:
 * 1. Strict Single-Device Concurrent Session Enforcement (এট-এ-টাইম শুধু ১টি ডিভাইসে ব্যবহার).
 * 2. Cross-Device Centralized API sync with Node server (`/api/auth/*`).
 * 3. Instant Remote Kick-out Sentinel: If the user logs in from Device B, Device A is immediately
 *    logged out and locked with a security explanation modal.
 * 4. LocalStorage & BroadcastChannel fallback for multi-tab / offline protection.
 */

const AuthManager = (function() {
  const USERS_STORAGE_KEY = "maun_registered_users";
  const SESSION_STORAGE_KEY = "maun_session_user";
  const DEVICE_ID_KEY = "mna_device_fingerprint";
  const SESSION_TOKEN_KEY = "mna_session_token";

  let sessionSentinelTimer = null;
  let broadcastChannel = null;

  // Initialize BroadcastChannel for cross-tab concurrency detection
  try {
    if (typeof BroadcastChannel !== "undefined") {
      broadcastChannel = new BroadcastChannel("mna_auth_device_channel");
      broadcastChannel.onmessage = (event) => {
        const data = event.data;
        if (data && data.type === "SESSION_TAKEOVER") {
          const currentUser = getCurrentUser();
          if (currentUser && currentUser.id === data.userId && data.deviceId !== getDeviceId()) {
            handleSessionKicked(data.deviceName || "অন্য ট্যাব/ডিভাইস");
          }
        }
      };
    }
  } catch (e) {
    console.warn("BroadcastChannel not supported in this environment:", e);
  }

  // --------------------------------------------------------------------------
  // Device Fingerprinting & Information Helpers
  // --------------------------------------------------------------------------
  function getDeviceId() {
    let devId = localStorage.getItem(DEVICE_ID_KEY);
    if (!devId) {
      devId = "dev_" + Date.now() + "_" + Math.random().toString(36).substring(2, 9);
      try {
        localStorage.setItem(DEVICE_ID_KEY, devId);
      } catch (e) {}
    }
    return devId;
  }

  function getDeviceInfo() {
    const ua = navigator.userAgent;
    let os = "অজ্ঞাত ডিভাইস";
    let type = "Desktop";

    if (/Android/i.test(ua)) {
      os = "Android Mobile";
      type = "মোবাইল";
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      os = "Apple iOS Device";
      type = "মোবাইল";
    } else if (/Windows/i.test(ua)) {
      os = "Windows Computer";
      type = "ডেস্কটপ";
    } else if (/Mac/i.test(ua)) {
      os = "Mac Computer";
      type = "ডেস্কটপ";
    } else if (/Linux/i.test(ua)) {
      os = "Linux Computer";
      type = "ডেস্কটপ";
    }

    return `${os} (${type})`;
  }

  function getSessionToken() {
    return localStorage.getItem(SESSION_TOKEN_KEY) || "";
  }

  function setSessionToken(token) {
    if (token) {
      localStorage.setItem(SESSION_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(SESSION_TOKEN_KEY);
    }
  }

  // --------------------------------------------------------------------------
  // Local Database Fallback Helpers
  // --------------------------------------------------------------------------
  function getRegisteredUsers() {
    try {
      const data = localStorage.getItem(USERS_STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Failed to read registered users:", e);
    }
    const defaultUsers = [
      {
        id: "usr_demo",
        name: "মাহন বিশ্বাস",
        email: "maun@nihongo.academy",
        phone: "01581055310",
        password: "password123",
        activeDeviceId: null,
        activeDeviceName: null,
        activeSessionToken: null,
        lastActive: null,
        createdAt: new Date().toISOString()
      }
    ];
    saveUsers(defaultUsers);
    return defaultUsers;
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error("Failed to save users:", e);
    }
  }

  function getCurrentUser() {
    try {
      const data = localStorage.getItem(SESSION_STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Failed to read session user:", e);
    }
    return null;
  }

  function setCurrentUser(user, sessionToken = null) {
    try {
      if (user) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
        if (sessionToken) setSessionToken(sessionToken);
        startSessionSentinel();
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        setSessionToken(null);
        stopSessionSentinel();
      }
    } catch (e) {
      console.error("Failed to update session user:", e);
    }
    updateNavAuthWidget();
  }

  function isValidEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).trim());
  }

  function isValidPhone(phone) {
    const cleaned = String(phone).replace(/[\s\-\(\)]/g, "");
    const bdRegex = /^(\+?8801|01)[3-9]\d{8}$/;
    const intlRegex = /^\+?[0-9]{10,15}$/;
    return bdRegex.test(cleaned) || intlRegex.test(cleaned);
  }

  // --------------------------------------------------------------------------
  // Server API Communication
  // --------------------------------------------------------------------------
  async function apiCall(endpoint, method = "GET", data = null) {
    try {
      const options = {
        method,
        headers: {
          "Content-Type": "application/json"
        }
      };
      if (data && method !== "GET") {
        options.body = JSON.stringify(data);
      }
      const res = await fetch(endpoint, options);
      if (res.ok || res.status === 400 || res.status === 401 || res.status === 409) {
        return await res.json();
      }
    } catch (e) {
      // Server might not be running if opened directly as file:///
      // Fallback gracefully
    }
    return null;
  }

  // --------------------------------------------------------------------------
  // Real-Time Session Sentinel (Detects if account was logged into on another device)
  // --------------------------------------------------------------------------
  function startSessionSentinel() {
    stopSessionSentinel();
    // Check every 3.5 seconds
    sessionSentinelTimer = setInterval(checkSessionHealth, 3500);

    // Also check on tab focus or visibility change
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", checkSessionHealth);
  }

  function stopSessionSentinel() {
    if (sessionSentinelTimer) {
      clearInterval(sessionSentinelTimer);
      sessionSentinelTimer = null;
    }
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("focus", checkSessionHealth);
  }

  function onVisibilityChange() {
    if (!document.hidden) {
      checkSessionHealth();
    }
  }

  async function checkSessionHealth() {
    const user = getCurrentUser();
    if (!user) {
      stopSessionSentinel();
      return;
    }

    const deviceId = getDeviceId();
    const sessionToken = getSessionToken();

    // 1. Check with server API if connected
    const res = await apiCall("/api/auth/check-session", "POST", {
      userId: user.id,
      deviceId,
      sessionToken
    });

    if (res) {
      if (res.active === false) {
        // Kick out this device!
        handleSessionKicked(res.activeDevice || "অন্য ডিভাইস");
        return;
      }
    } else {
      // 2. Offline / LocalStorage cross-tab fallback
      const localUsers = getRegisteredUsers();
      const localMatch = localUsers.find(u => u.id === user.id);
      if (localMatch && localMatch.activeDeviceId && localMatch.activeDeviceId !== deviceId) {
        handleSessionKicked(localMatch.activeDeviceName || "অন্য ট্যাব/ডিভাইস");
        return;
      }
    }
  }

  // When another device takes over the session
  function handleSessionKicked(newDevice) {
    stopSessionSentinel();
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    // Log out locally without removing registered users
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setSessionToken(null);
    updateNavAuthWidget();

    if (window.sound && typeof window.sound.playWrong === "function") window.sound.playWrong();

    // Show non-dismissible Device Lock Overlay
    showDeviceConflictKickModal(newDevice);
  }

  function showDeviceConflictKickModal(newDevice) {
    let overlay = document.getElementById("device-kick-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "device-kick-overlay";
      overlay.className = "auth-modal-overlay device-conflict-overlay";
      document.body.appendChild(overlay);
    }

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;

    overlay.innerHTML = `
      <div class="auth-modal-card device-conflict-card">
        <div class="conflict-badge-header">
          <span class="conflict-alert-icon">🚫</span>
        </div>
        <h2 class="conflict-title">
          ${isBn ? "একক-ডিভাইস সুরক্ষা সতর্কতা!" : "Single Device Policy Alert!"}
        </h2>
        <p class="conflict-subtitle">
          ${isBn 
            ? `আপনার অ্যাকাউন্টটি অন্য একটি ডিভাইসে (<strong>${escapeHtml(newDevice)}</strong>) লগইন করা হয়েছে।` 
            : `Your account was logged in from another device (<strong>${escapeHtml(newDevice)}</strong>).`}
        </p>

        <div class="conflict-policy-notice">
          <div class="policy-item">
            <span class="p-icon">🔒</span>
            <div class="p-text">
              <strong>${isBn ? "একাধিক ডিভাইসে নিষিদ্ধ:" : "Concurrent login prohibited:"}</strong>
              ${isBn 
                ? "আমাদের নিরাপত্তা নীতি অনুযায়ী একই আইডি দিয়ে এট-এ-টাইম একাধিক ডিভাইসে ব্যবহার করা সম্পূর্ণ নিষিদ্ধ।" 
                : "According to academy security rules, one account can only be active on one device at a time."}
            </div>
          </div>
          <div class="policy-item">
            <span class="p-icon">⚡</span>
            <div class="p-text">
              ${isBn 
                ? "এই ডিভাইসটির সেশন স্বয়ংক্রিয়ভাবে সমাপ্ত করা হয়েছে।" 
                : "Your session on this device has been automatically closed."}
            </div>
          </div>
        </div>

        <button class="auth-submit-btn" id="btn-relogin-this-device">
          <span>🔑</span> ${isBn ? "পুনরায় এই ডিভাইসে লগইন করুন" : "Re-login on this Device"}
        </button>
      </div>
    `;

    overlay.style.display = "flex";

    const reloginBtn = document.getElementById("btn-relogin-this-device");
    if (reloginBtn) {
      reloginBtn.onclick = () => {
        overlay.style.display = "none";
        showAuthModal("login");
      };
    }
  }

  // --------------------------------------------------------------------------
  // Top Navigation Auth Widget
  // --------------------------------------------------------------------------
  function updateNavAuthWidget() {
    // Hide legacy authWrapper if present in DOM
    const authWrapper = document.getElementById("nav-auth-wrapper");
    if (authWrapper) authWrapper.style.display = "none";

    // 1. Sync user data to profile dropdown
    if (typeof window.updateProfileDropdownUser === "function") {
      window.updateProfileDropdownUser();
    }

    // 2. Ensure view mode is correctly rendered (learner vs owner)
    if (typeof window.applyViewMode === "function" && typeof AppState !== "undefined") {
      window.applyViewMode(AppState.viewMode);
    }

    // 3. Attach header traffic button listener (visible in owner mode)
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

  // --------------------------------------------------------------------------
  // Auth Modal (Login / Sign Up)
  // --------------------------------------------------------------------------
  function showAuthModal(initialTab = "login") {
    let modal = document.getElementById("auth-modal-overlay");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "auth-modal-overlay";
      modal.className = "auth-modal-overlay";
      document.body.appendChild(modal);
    }

    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const currentDevice = getDeviceInfo();

    modal.innerHTML = `
      <div class="auth-modal-card">
        <!-- Brand Header -->
        <div class="auth-modal-header">
          <div class="auth-brand-logo">⛩️</div>
          <h2 class="auth-brand-title">NIHONGO ACADEMY</h2>
          <p class="auth-brand-subtitle">
            ${isBn 
              ? "জাপানি ভাষা শিক্ষার সম্পূর্ণ প্ল্যাটফর্মে স্বাগতম। এক আইডি এট-এ-টাইম শুধু ১টি ডিভাইসে ব্যবহারযোগ্য।" 
              : "Welcome to the academy. Single-device security policy enforced."}
          </p>
          <div class="auth-current-device-chip">
            <span>💻 এই ডিভাইস:</span> <strong>${escapeHtml(currentDevice)}</strong>
          </div>
        </div>

        <!-- Tab Switcher -->
        <div class="auth-tab-buttons">
          <button class="auth-tab-btn ${initialTab === 'login' ? 'active' : ''}" id="auth-tab-login-btn">
            ${isBn ? "লগইন (Login)" : "Login"}
          </button>
          <button class="auth-tab-btn ${initialTab === 'signup' ? 'active' : ''}" id="auth-tab-signup-btn">
            ${isBn ? "নতুন রেজিস্ট্রেশন (Sign Up)" : "Sign Up"}
          </button>
        </div>

        <!-- Alert Banner -->
        <div id="auth-alert-box" class="auth-alert-box" style="display: none;"></div>

        <!-- Device Conflict Prompt Box (Shows when already logged in on another device) -->
        <div id="auth-conflict-box" class="auth-conflict-box" style="display: none;">
          <div class="conflict-box-header">
            <span>⚠️</span> <strong>${isBn ? "ডিভাইস সীমাবদ্ধতা সতর্কতা!" : "Device Limitation Alert!"}</strong>
          </div>
          <p id="conflict-box-msg" class="conflict-box-msg"></p>
          <div class="conflict-box-actions">
            <button type="button" class="btn-conflict-transfer" id="btn-confirm-device-transfer">
              🔄 ${isBn ? "আগের ডিভাইস বন্ধ করে এখানে লগইন করুন" : "Logout Other Device & Continue Here"}
            </button>
            <button type="button" class="btn-conflict-dismiss" id="btn-cancel-device-transfer">
              ${isBn ? "বাতিল" : "Cancel"}
            </button>
          </div>
        </div>

        <!-- LOGIN FORM -->
        <form id="auth-login-form" class="auth-form" style="${initialTab === 'login' ? 'display:flex;' : 'display:none;'}">
          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">📧</span> ${isBn ? "ইমেইল বা মোবাইল নম্বর:" : "Email or Phone:"}
            </label>
            <input type="text" id="login-identifier" class="auth-input" placeholder="${isBn ? 'আপনার ইমেইল বা ফোন নম্বর দিন' : 'Enter email or phone number'}" required autocomplete="username">
          </div>

          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">🔒</span> ${isBn ? "পাসওয়ার্ড:" : "Password:"}
            </label>
            <div class="auth-password-wrapper">
              <input type="password" id="login-password" class="auth-input auth-password-input" placeholder="${isBn ? 'পাসওয়ার্ড লিখুন' : 'Enter password'}" required autocomplete="current-password">
              <button type="button" class="auth-password-toggle-btn" onclick="AuthManager.togglePasswordVisibility('login-password', this)" title="${isBn ? 'পাসওয়ার্ড দেখুন/লুকান' : 'Show/Hide Password'}" aria-label="Toggle password visibility">
                <span class="eye-icon">👁️</span>
              </button>
            </div>
          </div>

          <button type="submit" class="auth-submit-btn">
            <span>🚀</span> ${isBn ? "অ্যাকাডেমিতে প্রবেশ করুন" : "Enter Academy"}
          </button>

          <div class="auth-quick-hint">
            ${isBn ? "অ্যাকাউন্ট নেই? " : "Don't have an account? "}
            <a href="javascript:void(0)" id="switch-to-signup-link">${isBn ? "এখানে সাইনআপ করুন" : "Sign Up here"}</a>
          </div>
        </form>

        <!-- SIGNUP FORM -->
        <form id="auth-signup-form" class="auth-form" style="${initialTab === 'signup' ? 'display:flex;' : 'display:none;'}">
          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">👤</span> ${isBn ? "আপনার পূর্ণ নাম:" : "Full Name:"}
            </label>
            <input type="text" id="signup-name" class="auth-input" placeholder="${isBn ? 'আপনার নাম লিখুন' : 'Enter full name'}" required>
          </div>

          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">📧</span> ${isBn ? "ভ্যালিড ইমেইল আইডি:" : "Valid Email ID:"}
            </label>
            <input type="email" id="signup-email" class="auth-input" placeholder="${isBn ? 'উদাহরণ: student@gmail.com' : 'e.g. user@example.com'}" required autocomplete="email">
            <span class="auth-input-hint">${isBn ? "ভবিষ্যতে পাসওয়ার্ড পুনরুদ্ধার ও নোটিফিকেশনের জন্য প্রয়োজন হবে।" : "Required for notifications and updates."}</span>
          </div>

          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">📱</span> ${isBn ? "ভ্যালিড মোবাইল নম্বর:" : "Valid Phone Number:"}
            </label>
            <input type="tel" id="signup-phone" class="auth-input" placeholder="${isBn ? 'উদাহরণ: 017XXXXXXXX বা 015XXXXXXXX' : 'e.g. 01XXXXXXXXX'}" required autocomplete="tel">
            <span class="auth-input-hint">${isBn ? "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।" : "Please provide a valid phone number."}</span>
          </div>

          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">🔒</span> ${isBn ? "পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর):" : "Password (Min 6 chars):"}
            </label>
            <div class="auth-password-wrapper">
              <input type="password" id="signup-password" class="auth-input auth-password-input" placeholder="${isBn ? 'পাসওয়ার্ড দিন' : 'Enter password'}" required autocomplete="new-password">
              <button type="button" class="auth-password-toggle-btn" onclick="AuthManager.togglePasswordVisibility('signup-password', this)" title="${isBn ? 'পাসওয়ার্ড দেখুন/লুকান' : 'Show/Hide Password'}" aria-label="Toggle password visibility">
                <span class="eye-icon">👁️</span>
              </button>
            </div>
          </div>

          <div class="auth-field-group">
            <label class="auth-field-label">
              <span class="icon">🔑</span> ${isBn ? "পাসওয়ার্ড নিশ্চিত করুন:" : "Confirm Password:"}
            </label>
            <div class="auth-password-wrapper">
              <input type="password" id="signup-password-confirm" class="auth-input auth-password-input" placeholder="${isBn ? 'পুনরায় পাসওয়ার্ড লিখুন' : 'Confirm password'}" required autocomplete="new-password">
              <button type="button" class="auth-password-toggle-btn" onclick="AuthManager.togglePasswordVisibility('signup-password-confirm', this)" title="${isBn ? 'পাসওয়ার্ড দেখুন/লুকান' : 'Show/Hide Password'}" aria-label="Toggle password visibility">
                <span class="eye-icon">👁️</span>
              </button>
            </div>
          </div>

          <div class="auth-single-device-notice">
            <span class="notice-icon">🛡️</span>
            <span>${isBn 
              ? "নিবন্ধনের পর আপনার এই অ্যাকাউন্টটি সুরক্ষার স্বার্থে এট-এ-টাইম মাত্র ১টি ডিভাইসে ব্যবহার করা যাবে।" 
              : "For security, this account can be used on only one device at a time."}</span>
          </div>

          <button type="submit" class="auth-submit-btn">
            <span>✨</span> ${isBn ? "নিবন্ধন সম্পন্ন করুন ও শুরু করুন" : "Complete Registration"}
          </button>

          <div class="auth-quick-hint">
            ${isBn ? "ইতিমধ্যে অ্যাকাউন্ট আছে? " : "Already have an account? "}
            <a href="javascript:void(0)" id="switch-to-login-link">${isBn ? "এখানে লগইন করুন" : "Login here"}</a>
          </div>
        </form>

      </div>
    `;

    modal.style.display = "flex";

    // Tab switching event handlers
    const tabLoginBtn = document.getElementById("auth-tab-login-btn");
    const tabSignupBtn = document.getElementById("auth-tab-signup-btn");
    const loginForm = document.getElementById("auth-login-form");
    const signupForm = document.getElementById("auth-signup-form");
    const alertBox = document.getElementById("auth-alert-box");
    const conflictBox = document.getElementById("auth-conflict-box");

    function switchTab(tab) {
      alertBox.style.display = "none";
      if (conflictBox) conflictBox.style.display = "none";
      if (tab === "login") {
        tabLoginBtn.classList.add("active");
        tabSignupBtn.classList.remove("active");
        loginForm.style.display = "flex";
        signupForm.style.display = "none";
      } else {
        tabSignupBtn.classList.add("active");
        tabLoginBtn.classList.remove("active");
        signupForm.style.display = "flex";
        loginForm.style.display = "none";
      }
    }

    tabLoginBtn.onclick = () => switchTab("login");
    tabSignupBtn.onclick = () => switchTab("signup");
    const switchSignupLink = document.getElementById("switch-to-signup-link");
    if (switchSignupLink) switchSignupLink.onclick = () => switchTab("signup");
    const switchLoginLink = document.getElementById("switch-to-login-link");
    if (switchLoginLink) switchLoginLink.onclick = () => switchTab("login");

    // Login Form Submission
    loginForm.onsubmit = async (e) => {
      e.preventDefault();
      const identifier = document.getElementById("login-identifier").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;

      if (!identifier || !password) {
        showError(isBn ? "ইমেইল/ফোন নম্বর এবং পাসওয়ার্ড পূরণ করুন।" : "Please enter email/phone and password.");
        return;
      }

      await executeLogin(identifier, password, false);
    };

    async function executeLogin(identifier, password, forceTransfer = false) {
      alertBox.style.display = "none";
      if (conflictBox) conflictBox.style.display = "none";

      const deviceId = getDeviceId();
      const deviceName = getDeviceInfo();

      // Try Server API first
      const apiRes = await apiCall("/api/auth/login", "POST", {
        identifier,
        password,
        deviceId,
        deviceName,
        forceTransfer
      });

      if (apiRes) {
        // If conflict detected (already active on another device)
        if (apiRes.conflict) {
          showConflictPrompt(identifier, password, apiRes.activeDevice);
          return;
        }

        if (!apiRes.success) {
          showError(apiRes.message || (isBn ? "ভুল তথ্য প্রদান করেছেন!" : "Login failed."));
          return;
        }

        // Login success via API
        setCurrentUser(apiRes.user, apiRes.sessionToken);
        notifySessionTakeover(apiRes.user.id, deviceId, deviceName);
        finalizeLoginSuccess(apiRes.user, isBn, apiRes.transferred);
        return;
      }

      // Offline / LocalStorage fallback
      const users = getRegisteredUsers();
      const cleanId = identifier.trim().toLowerCase();
      const cleanPhone = cleanId.replace(/[\s\-]/g, '');

      const user = users.find(u => 
        (u.email.toLowerCase() === cleanId || u.phone === cleanId || u.phone.replace(/[\s\-]/g, '') === cleanPhone) &&
        u.password === password
      );

      if (!user) {
        showError(isBn ? "ভুল ইমেইল/ফোন নম্বর বা পাসওয়ার্ড! অনুগ্রহ করে সঠিক তথ্য দিন।" : "Invalid credentials! Please try again.");
        return;
      }

      // Check single-device conflict in local DB
      if (user.activeDeviceId && user.activeDeviceId !== deviceId && !forceTransfer) {
        showConflictPrompt(identifier, password, user.activeDeviceName || "অন্য একটি ডিভাইস");
        return;
      }

      // Set device
      const sessionToken = "tok_" + Date.now() + "_" + Math.random().toString(36).substring(2, 10);
      user.activeDeviceId = deviceId;
      user.activeDeviceName = deviceName;
      user.activeSessionToken = sessionToken;
      user.lastActive = Date.now();
      saveUsers(users);

      setCurrentUser(user, sessionToken);
      notifySessionTakeover(user.id, deviceId, deviceName);
      finalizeLoginSuccess(user, isBn, false);
    }

    function showConflictPrompt(identifier, password, activeDevice) {
      if (conflictBox) {
        conflictBox.style.display = "block";
        const msgEl = document.getElementById("conflict-box-msg");
        if (msgEl) {
          msgEl.innerHTML = isBn 
            ? `এই অ্যাকাউন্টটি ইতিমধ্যে <strong>${escapeHtml(activeDevice)}</strong> ডিভাইসে সক্রিয় রয়েছে। নীতি অনুযায়ী একই আইডি দিয়ে এট-এ-টাইম একাধিক ডিভাইসে ব্যবহার করা যাবে না। আপনি কি পূর্ববর্তী ডিভাইসটি লগআউট করে এই ডিভাইসে শুরু করতে চান?`
            : `This account is currently active on <strong>${escapeHtml(activeDevice)}</strong>. Single device policy allows only one device at a time. Do you want to terminate the previous session and continue here?`;
        }

        const confirmBtn = document.getElementById("btn-confirm-device-transfer");
        if (confirmBtn) {
          confirmBtn.onclick = () => {
            executeLogin(identifier, password, true);
          };
        }

        const cancelBtn = document.getElementById("btn-cancel-device-transfer");
        if (cancelBtn) {
          cancelBtn.onclick = () => {
            conflictBox.style.display = "none";
          };
        }

        if (window.sound && typeof window.sound.playWrong === "function") window.sound.playWrong();
      }
    }

    function finalizeLoginSuccess(user, isBn, transferred = false) {
      hideAuthModal();
      if (window.sound) window.sound.playCorrect();
      
      const transferMsg = transferred 
        ? (isBn ? " (পূর্ববর্তী ডিভাইস থেকে সেশন স্থানান্তর হয়েছে)" : " (Session transferred from other device)") 
        : "";
      showToast(isBn ? `স্বাগতম, ${user.name}! সফলভাবে লগইন হয়েছে${transferMsg}।` : `Welcome back, ${user.name}!${transferMsg}`);
      
      if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
        HomeHub.updateUserGreeting();
      }
    }

    function notifySessionTakeover(userId, deviceId, deviceName) {
      if (broadcastChannel) {
        try {
          broadcastChannel.postMessage({
            type: "SESSION_TAKEOVER",
            userId,
            deviceId,
            deviceName
          });
        } catch (e) {}
      }
    }

    // Signup Form Submission
    signupForm.onsubmit = async (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim().toLowerCase();
      const phone = document.getElementById("signup-phone").value.trim();
      const pass = document.getElementById("signup-password").value;
      const passConfirm = document.getElementById("signup-password-confirm").value;

      if (!name) {
        showError(isBn ? "অনুগ্রহ করে আপনার নাম প্রদান করুন।" : "Please provide your name.");
        return;
      }

      if (!isValidEmail(email)) {
        showError(isBn ? "সঠিক ও কার্যকর ইমেইল অ্যাড্রেস লিখুন (যেমন: name@gmail.com)।" : "Please enter a valid email address.");
        return;
      }

      if (!isValidPhone(phone)) {
        showError(isBn ? "সঠিক মোবাইল নম্বর প্রদান করুন (যেমন: 017XXXXXXXX)।" : "Please provide a valid phone number.");
        return;
      }

      if (pass.length < 6) {
        showError(isBn ? "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।" : "Password must be at least 6 characters.");
        return;
      }

      if (pass !== passConfirm) {
        showError(isBn ? "পাসওয়ার্ড দুটি মেলেনি! পুনরায় যাচাই করুন।" : "Passwords do not match!");
        return;
      }

      const deviceId = getDeviceId();
      const deviceName = getDeviceInfo();

      // Try Server API first
      const apiRes = await apiCall("/api/auth/register", "POST", {
        name,
        email,
        phone,
        password: pass,
        deviceId,
        deviceName
      });

      if (apiRes) {
        if (!apiRes.success) {
          showError(apiRes.message || (isBn ? "রেজিস্ট্রেশন ব্যর্থ হয়েছে।" : "Registration failed."));
          return;
        }

        // Registration success via API
        setCurrentUser(apiRes.user, apiRes.sessionToken);
        notifySessionTakeover(apiRes.user.id, deviceId, deviceName);
        hideAuthModal();

        if (window.sound) window.sound.playCorrect();
        showToast(isBn ? `অভিনন্দন ${name}! রেজিস্ট্রেশন সম্পন্ন হয়েছে। আপনার এই ডিভাইসে অ্যাকাউন্ট যুক্ত করা হয়েছে।` : `Registration successful, welcome ${name}!`);

        if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
          HomeHub.updateUserGreeting();
        }
        return;
      }

      // Offline / LocalStorage fallback
      const users = getRegisteredUsers();
      const existingEmail = users.find(u => u.email.toLowerCase() === email);
      if (existingEmail) {
        showError(isBn ? "এই ইমেইলটি ইতিমধ্যে ব্যবহৃত হয়েছে! লগইন করুন।" : "This email is already registered. Please login.");
        return;
      }

      const existingPhone = users.find(u => u.phone === phone);
      if (existingPhone) {
        showError(isBn ? "এই ফোন নম্বরটি ইতিমধ্যে নিবন্ধিত!" : "This phone number is already registered.");
        return;
      }

      const sessionToken = "tok_" + Date.now() + "_" + Math.random().toString(36).substring(2, 10);
      const newUser = {
        id: "usr_" + Date.now(),
        name,
        email,
        phone,
        password: pass,
        activeDeviceId: deviceId,
        activeDeviceName: deviceName,
        activeSessionToken: sessionToken,
        lastActive: Date.now(),
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveUsers(users);
      setCurrentUser(newUser, sessionToken);
      notifySessionTakeover(newUser.id, deviceId, deviceName);
      hideAuthModal();

      if (window.sound) window.sound.playCorrect();
      showToast(isBn ? `অভিনন্দন ${name}! রেজিস্ট্রেশন সম্পন্ন হয়েছে।` : `Registration successful, welcome ${name}!`);

      if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
        HomeHub.updateUserGreeting();
      }
    };

    function showError(msg) {
      alertBox.textContent = msg;
      alertBox.style.display = "block";
      alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (window.sound && typeof window.sound.playWrong === "function") window.sound.playWrong();
    }
  }

  function hideAuthModal() {
    const modal = document.getElementById("auth-modal-overlay");
    if (modal) {
      modal.style.display = "none";
    }
  }

  async function logout() {
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const user = getCurrentUser();
    const deviceId = getDeviceId();

    if (user) {
      // Notify server to clear active device
      await apiCall("/api/auth/logout", "POST", {
        userId: user.id,
        deviceId
      });

      // Clear local state
      const users = getRegisteredUsers();
      const localMatch = users.find(u => u.id === user.id);
      if (localMatch && localMatch.activeDeviceId === deviceId) {
        localMatch.activeDeviceId = null;
        localMatch.activeSessionToken = null;
        saveUsers(users);
      }
    }

    setCurrentUser(null);
    showToast(isBn ? "আপনি সফলভাবে লগআউট হয়েছেন।" : "You have logged out.");
    showAuthModal("login");
  }

  function showToast(msg) {
    let toast = document.getElementById("app-toast-alert");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "app-toast-alert";
      toast.className = "app-toast-alert";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("visible");
    setTimeout(() => {
      toast.classList.remove("visible");
    }, 4000);
  }

  
  function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    const iconSpan = btn ? btn.querySelector(".eye-icon") : null;
    if (iconSpan) {
      iconSpan.textContent = isPassword ? "🙈" : "👁️";
    }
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

  // Enforce authentication gate on initial load
  function init() {
    updateNavAuthWidget();
    const currentUser = getCurrentUser();
    if (!currentUser) {
      showAuthModal("login");
    } else {
      startSessionSentinel();
    }
  }

  return {
    init,
    getCurrentUser,
    setCurrentUser,
    showAuthModal,
    hideAuthModal,
    logout,
    updateNavAuthWidget,
    getDeviceId,
    getDeviceInfo,
    togglePasswordVisibility,
    isLoggedIn: () => getCurrentUser() !== null
  };
})();
