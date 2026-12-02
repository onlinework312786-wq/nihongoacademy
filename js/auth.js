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
        if (data && (data.type === "SESSION_TAKEOVER" || data.type === "MULTI_DEVICE_LOGOUT_ALL")) {
          const currentUser = getCurrentUser();
          if (currentUser && currentUser.id === data.userId && data.deviceId !== getDeviceId()) {
            handleSessionKicked(data.deviceName || "অন্য ট্যাব/ডিভাইস", data.type === "MULTI_DEVICE_LOGOUT_ALL");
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
        name: "মাউন বিশ্বাস",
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
  function isCloudEnabled() {
    return typeof MnaCloudAuth !== "undefined" && MnaCloudAuth.isConfigured();
  }

  function startSessionSentinel() {
    stopSessionSentinel();
    const user = getCurrentUser();
    if (!user) return;

    if (isCloudEnabled()) {
      MnaCloudAuth.init().then((ok) => {
        if (!ok) return;
        const latest = getCurrentUser();
        if (!latest) return;
        MnaCloudAuth.watchSession(
          latest.id,
          getDeviceId(),
          getSessionToken(),
          (otherDev, isViolation) => handleSessionKicked(otherDev, isViolation)
        );
      });
    }

    // Periodic heartbeat fallback (every 3.5 seconds)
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
    if (isCloudEnabled()) {
      MnaCloudAuth.stopSessionWatch();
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

    // 1. Check Firebase Cloud Auth/Firestore if configured
    if (isCloudEnabled()) {
      const cloudRes = await MnaCloudAuth.checkSession(user.id, deviceId, sessionToken);
      if (cloudRes) {
        if (cloudRes.active === false) {
          handleSessionKicked(cloudRes.activeDevice || "অন্য ডিভাইস", !!cloudRes.multiDeviceViolation);
        }
        return;
      }
    }

    // 2. Check with Node server API if connected
    const res = await apiCall("/api/auth/check-session", "POST", {
      userId: user.id,
      deviceId,
      sessionToken
    });

    if (res) {
      if (res.active === false) {
        // Kick out this device!
        handleSessionKicked(res.activeDevice || "অন্য ডিভাইস", !!res.multiDeviceViolation);
        return;
      }
    } else {
      // 3. Offline / LocalStorage cross-tab fallback
      const localUsers = getRegisteredUsers();
      const localMatch = localUsers.find(u => u.id === user.id);
      if (localMatch && (localMatch.activeDeviceId !== deviceId || localMatch.activeSessionToken !== sessionToken || localMatch.violationAt)) {
        handleSessionKicked(localMatch.violationByDevice || localMatch.activeDeviceName || "অন্য ট্যাব/ডিভাইস", !!localMatch.violationAt);
        return;
      }
    }
  }

  // When another device uses the same credentials, ALL devices are logged out automatically
  function handleSessionKicked(newDevice, isMultiDeviceViolation = true) {
    stopSessionSentinel();

    // Log out locally without removing registered users
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setSessionToken(null);
    updateNavAuthWidget();

    if (window.sound && typeof window.sound.playWrong === "function") window.sound.playWrong();

    // Show non-dismissible Device Lock Overlay
    showDeviceConflictKickModal(newDevice, isMultiDeviceViolation);
  }

  function showDeviceConflictKickModal(newDevice, isMultiDeviceViolation = true) {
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
          ${isBn ? "একাধিক ডিভাইস সুরক্ষা সতর্কতা!" : "Multi-Device Security Logout!"}
        </h2>
        <p class="conflict-subtitle">
          ${isBn 
            ? `একই ইউজার আইডি ও পাসওয়ার্ড অন্য একটি ডিভাইসে (<strong>${escapeHtml(newDevice)}</strong>) ব্যবহার করা হয়েছে।` 
            : `Your credentials were used on another device (<strong>${escapeHtml(newDevice)}</strong>).`}
        </p>

        <div class="conflict-policy-notice">
          <div class="policy-item">
            <span class="p-icon">🔒</span>
            <div class="p-text">
              <strong>${isBn ? "এট-এ-টাইম ১ ডিভাইস নীতি:" : "Strict Single-Device Policy:"}</strong>
              ${isBn 
                ? "যেকোনো ডিভাইস থেকে লগইন করা গেলেও এট-এ-টাইম শুধু ১টি ডিভাইসে ব্যবহার করা যায়। একাধিক ডিভাইসে একই আইডি-পাসওয়ার্ড ব্যবহার করলে সব ডিভাইস স্বয়ংক্রিয়ভাবে লগআউট হয়ে যায়।" 
                : "Only one device can be active at a time. Using the same credentials on multiple devices automatically logs out all devices."}
            </div>
          </div>
          <div class="policy-item">
            <span class="p-icon">⚡</span>
            <div class="p-text">
              ${isBn 
                ? "নিরাপত্তার স্বার্থে আপনার সব ডিভাইসের সেশন স্বয়ংক্রিয়ভাবে লগআউট করা হয়েছে। অন্য ডিভাইস বন্ধ করে পুনরায় শুধু ১টি ডিভাইসে লগইন করুন।" 
                : "All active device sessions have been automatically logged out. Close other sessions and login on one device."}
            </div>
          </div>
        </div>

        <button class="auth-submit-btn" id="btn-relogin-this-device">
          <span>🔑</span> ${isBn ? "পুনরায় লগইন করুন (১টি ডিভাইসে)" : "Re-login on One Device"}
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
              ? "যেকোনো ডিভাইস থেকে লগইন করুন। তবে এট-এ-টাইম ১টি ডিভাইসেই সক্রিয় থাকা যাবে—একাধিক ডিভাইসে ব্যবহার করলে সব ডিভাইসে স্বয়ংক্রিয়ভাবে লগআউট হয়ে যাবে।" 
              : "Login from any device. Strict 1-device-at-a-time policy enforced."}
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
              ? "রেজিস্ট্রেশনের পর যেকোনো ডিভাইস থেকে লগইন করা যাবে, তবে এট-এ-টাইম শুধু ১টি ডিভাইস চলবে। একাধিক ডিভাইসে একসাথে লগইন করলে সব ডিভাইস স্বয়ংক্রিয়ভাবে লগআউট হয়ে যাবে।" 
              : "You can login from any device, one device at a time. Concurrent multi-device logins automatically log out all devices."}</span>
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

    async function executeLogin(identifier, password) {
      alertBox.style.display = "none";
      if (conflictBox) conflictBox.style.display = "none";

      const loginBtn = loginForm.querySelector('button[type="submit"]');
      const originalBtnHtml = loginBtn ? loginBtn.innerHTML : "";
      if (loginBtn) {
        loginBtn.disabled = true;
        loginBtn.innerHTML = isBn ? "⏳ যাচাই করা হচ্ছে..." : "⏳ Verifying...";
      }

      try {
        const deviceId = getDeviceId();
        const deviceName = getDeviceInfo();

        // 1. Try Firebase Cloud Auth + Firestore first (if configured)
        if (isCloudEnabled()) {
          if (typeof navigator !== "undefined" && navigator.onLine === false) {
            showError(isBn
              ? "ইন্টারনেট সংযোগ নেই! লগইন করার জন্য ইন্টারনেট চালু করুন। একবার লগইন করা থাকলে অফলাইনে সব পড়াশোনা করতে পারবেন।"
              : "No internet connection! Please connect to login; once logged in, you can study offline.");
            return;
          }
          const cloudRes = await MnaCloudAuth.login({
            identifier,
            password,
            deviceId,
            deviceName
          });

          if (cloudRes) {
            if (cloudRes.multiDeviceViolation) {
              showMultiDeviceViolationBox(cloudRes.activeDevice, cloudRes.message);
              return;
            }

            if (!cloudRes.success) {
              showError(cloudRes.message || (isBn ? "ভুল তথ্য প্রদান করেছেন!" : "Login failed."));
              return;
            }

            setCurrentUser(cloudRes.user, cloudRes.sessionToken);
            finalizeLoginSuccess(cloudRes.user, isBn);
            return;
          }
        }

        // 2. Try local Node Server API if running
        const apiRes = await apiCall("/api/auth/login", "POST", {
          identifier,
          password,
          deviceId,
          deviceName
        });

        if (apiRes) {
          if (apiRes.multiDeviceViolation || apiRes.conflict) {
            showMultiDeviceViolationBox(apiRes.activeDevice, apiRes.message);
            return;
          }

          if (!apiRes.success) {
            showError(apiRes.message || (isBn ? "ভুল তথ্য প্রদান করেছেন!" : "Login failed."));
            return;
          }

          setCurrentUser(apiRes.user, apiRes.sessionToken);
          notifySessionTakeover(apiRes.user.id, deviceId, deviceName, true);
          finalizeLoginSuccess(apiRes.user, isBn);
          return;
        }

        // 3. Offline / LocalStorage fallback (same-browser multi-tab detection)
        const users = getRegisteredUsers();
        const cleanId = identifier.trim().toLowerCase();
        const cleanPhone = cleanId.replace(/[\s\-\(\)]/g, "");

        const user = users.find(u =>
          (u.email.toLowerCase() === cleanId || u.phone === cleanId || u.phone.replace(/[\s\-\(\)]/g, "") === cleanPhone) &&
          u.password === password
        );

        if (!user) {
          showError(isBn ? "ভুল ইমেইল/ফোন নম্বর বা পাসওয়ার্ড! অনুগ্রহ করে সঠিক তথ্য দিন।" : "Invalid credentials! Please try again.");
          return;
        }

        if (user.activeDeviceId && user.activeDeviceId !== deviceId) {
          const prevDev = user.activeDeviceName || "অন্য একটি ডিভাইস";
          user.activeDeviceId = null;
          user.activeDeviceName = null;
          user.activeSessionToken = null;
          user.violationAt = Date.now();
          user.violationByDevice = deviceName;
          saveUsers(users);
          setCurrentUser(null);
          notifyMultiDeviceLogoutAll(user.id, deviceId, deviceName);
          showMultiDeviceViolationBox(prevDev);
          return;
        }

        const sessionToken = "tok_" + Date.now() + "_" + Math.random().toString(36).substring(2, 10);
        user.activeDeviceId = deviceId;
        user.activeDeviceName = deviceName;
        user.activeSessionToken = sessionToken;
        user.violationAt = null;
        user.violationByDevice = null;
        user.lastActive = Date.now();
        saveUsers(users);

        setCurrentUser(user, sessionToken);
        finalizeLoginSuccess(user, isBn);
      } finally {
        if (loginBtn) {
          loginBtn.disabled = false;
          loginBtn.innerHTML = originalBtnHtml;
        }
      }
    }

    function showMultiDeviceViolationBox(activeDevice, customMessage = "") {
      if (conflictBox) {
        conflictBox.style.display = "block";
        const msgEl = document.getElementById("conflict-box-msg");
        if (msgEl) {
          msgEl.innerHTML = customMessage
            ? escapeHtml(customMessage)
            : (isBn
              ? `এই অ্যাকাউন্টটি ইতিমধ্যে <strong>${escapeHtml(activeDevice || "অন্য একটি ডিভাইস")}</strong> ডিভাইসে লগইন করা ছিল। একাধিক ডিভাইসে একই আইডি-পাসওয়ার্ড ব্যবহার করায় নিরাপত্তার স্বার্থে <strong>সব ডিভাইস থেকে স্বয়ংক্রিয়ভাবে লগআউট</strong> করা হয়েছে! সব ডিভাইস বন্ধ করে পুনরায় শুধু ১টি ডিভাইস থেকে লগইন করুন।`
              : `This account was already logged in on <strong>${escapeHtml(activeDevice || "another device")}</strong>. Because multiple devices used the same credentials, <strong>all devices have been automatically logged out</strong>.`);
        }

        const actionsEl = conflictBox.querySelector(".conflict-box-actions");
        if (actionsEl) {
          actionsEl.innerHTML = `
            <button type="button" class="btn-conflict-dismiss" id="btn-cancel-device-transfer" style="width:100%;">
              ${isBn ? "বুঝেছি — ১টি ডিভাইসে পুনরায় লগইন করবো" : "Understood — Re-login on 1 Device"}
            </button>
          `;
        }

        const cancelBtn = document.getElementById("btn-cancel-device-transfer");
        if (cancelBtn) {
          cancelBtn.onclick = () => {
            conflictBox.style.display = "none";
          };
        }

        conflictBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        if (window.sound && typeof window.sound.playWrong === "function") window.sound.playWrong();
      }
    }

    function finalizeLoginSuccess(user, isBn) {
      hideAuthModal();
      if (window.sound) window.sound.playCorrect();
      showToast(isBn ? `স্বাগতম, ${user.name}! সফলভাবে লগইন হয়েছে।` : `Welcome back, ${user.name}!`);

      if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
        HomeHub.updateUserGreeting();
      }
    }

    function notifySessionTakeover(userId, deviceId, deviceName, logoutAll = false) {
      if (broadcastChannel) {
        try {
          broadcastChannel.postMessage({
            type: logoutAll ? "MULTI_DEVICE_LOGOUT_ALL" : "SESSION_TAKEOVER",
            userId,
            deviceId,
            deviceName
          });
        } catch (e) {}
      }
    }

    function notifyMultiDeviceLogoutAll(userId, deviceId, deviceName) {
      notifySessionTakeover(userId, deviceId, deviceName, true);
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

      const signupBtn = signupForm.querySelector('button[type="submit"]');
      const originalBtnHtml = signupBtn ? signupBtn.innerHTML : "";
      if (signupBtn) {
        signupBtn.disabled = true;
        signupBtn.innerHTML = isBn ? "⏳ নিবন্ধন হচ্ছে..." : "⏳ Registering...";
      }

      try {
        // 1. Try Firebase Cloud Auth + Firestore first (if configured)
        if (isCloudEnabled()) {
          if (typeof navigator !== "undefined" && navigator.onLine === false) {
            showError(isBn
              ? "ইন্টারনেট সংযোগ নেই! নতুন রেজিস্ট্রেশনের জন্য ইন্টারনেট চালু করুন। একবার রেজিস্ট্রেশন ও লগইন করা থাকলে অফলাইনে সব পড়তে পারবেন।"
              : "No internet connection! Please connect to register; once logged in, you can study offline.");
            return;
          }
          const cloudRes = await MnaCloudAuth.register({
            name,
            email,
            phone,
            password: pass,
            deviceId,
            deviceName
          });

          if (cloudRes) {
            if (!cloudRes.success) {
              showError(cloudRes.message || (isBn ? "রেজিস্ট্রেশন ব্যর্থ হয়েছে।" : "Registration failed."));
              return;
            }

            setCurrentUser(cloudRes.user, cloudRes.sessionToken);
            hideAuthModal();

            if (window.sound) window.sound.playCorrect();
            showToast(isBn ? `অভিনন্দন ${name}! রেজিস্ট্রেশন সম্পন্ন হয়েছে। যেকোনো ডিভাইস থেকে লগইন করতে পারবেন।` : `Registration successful, welcome ${name}!`);

            if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
              HomeHub.updateUserGreeting();
            }
            return;
          }
        }

        // 2. Try local Node Server API if running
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

          setCurrentUser(apiRes.user, apiRes.sessionToken);
          hideAuthModal();

          if (window.sound) window.sound.playCorrect();
          showToast(isBn ? `অভিনন্দন ${name}! রেজিস্ট্রেশন সম্পন্ন হয়েছে। আপনার এই ডিভাইসে অ্যাকাউন্ট যুক্ত করা হয়েছে।` : `Registration successful, welcome ${name}!`);

          if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
            HomeHub.updateUserGreeting();
          }
          return;
        }

        // 3. Offline / LocalStorage fallback
        const cleanPhone = phone.replace(/[\s\-\(\)]/g, "");
        const users = getRegisteredUsers();
        const existingEmail = users.find(u => u.email.toLowerCase() === email);
        if (existingEmail) {
          showError(isBn ? "এই ইমেইলটি ইতিমধ্যে ব্যবহৃত হয়েছে! লগইন করুন।" : "This email is already registered. Please login.");
          return;
        }

        const existingPhone = users.find(u => u.phone.replace(/[\s\-\(\)]/g, "") === cleanPhone);
        if (existingPhone) {
          showError(isBn ? "এই ফোন নম্বরটি ইতিমধ্যে নিবন্ধিত!" : "This phone number is already registered.");
          return;
        }

        const sessionToken = "tok_" + Date.now() + "_" + Math.random().toString(36).substring(2, 10);
        const newUser = {
          id: "usr_" + Date.now(),
          name,
          email,
          phone: cleanPhone,
          password: pass,
          activeDeviceId: deviceId,
          activeDeviceName: deviceName,
          activeSessionToken: sessionToken,
          violationAt: null,
          lastActive: Date.now(),
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        saveUsers(users);
        setCurrentUser(newUser, sessionToken);
        hideAuthModal();

        if (window.sound) window.sound.playCorrect();
        showToast(isBn ? `অভিনন্দন ${name}! রেজিস্ট্রেশন সম্পন্ন হয়েছে।` : `Registration successful, welcome ${name}!`);

        if (typeof HomeHub !== "undefined" && typeof HomeHub.updateUserGreeting === "function") {
          HomeHub.updateUserGreeting();
        }
      } finally {
        if (signupBtn) {
          signupBtn.disabled = false;
          signupBtn.innerHTML = originalBtnHtml;
        }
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
      if (isCloudEnabled()) {
        await MnaCloudAuth.logout(user.id, deviceId);
      }

      // Notify Node server if present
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
      checkSessionHealth();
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
