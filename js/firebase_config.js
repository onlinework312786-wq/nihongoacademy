/**
 * NIHONGO ACADEMY - Cloud Authentication & Single-Device Session Engine (Firebase)
 *
 * GitHub Pages-এ সব ডিভাইস থেকে রেজিস্ট্রেশন/লগইন এবং এট-এ-টাইম ১ ডিভাইস নিয়ম
 * (একাধিক ডিভাইসে একই আইডি ব্যবহার করলে সব ডিভাইসে স্বয়ংক্রিয় লগআউট) চালু করার জন্য
 * নিচের MNA_FIREBASE_CONFIG অংশে আপনার Firebase প্রজেক্টের কনফিগ বসান।
 */

window.MNA_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCF3wpsxyCYzBBJClmTuQxy-z5GGjfcOO4",
  authDomain: "nihongo-academy-7fa98.firebaseapp.com",
  projectId: "nihongo-academy-7fa98",
  storageBucket: "nihongo-academy-7fa98.firebasestorage.app",
  messagingSenderId: "712457822056",
  appId: "1:712457822056:web:abcf696d029cc1e2fa00dd",
  measurementId: "G-EE6S8K9XEM"
};

const MnaCloudAuth = (function () {
  const FIREBASE_SDK_VERSION = "10.14.1";
  let initPromise = null;
  let appInstance = null;
  let authInstance = null;
  let dbInstance = null;
  let sessionUnsubscribe = null;

  function isConfigured() {
    const cfg = window.MNA_FIREBASE_CONFIG;
    return !!(cfg && typeof cfg === "object" && cfg.apiKey && cfg.projectId && cfg.authDomain);
  }

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function normalizePhone(phone) {
    let cleaned = String(phone || "").replace(/[\s\-\(\)]/g, "");
    if (cleaned.startsWith("+880")) {
      cleaned = "0" + cleaned.slice(4);
    } else if (cleaned.startsWith("880") && cleaned.length === 13) {
      cleaned = "0" + cleaned.slice(3);
    }
    return cleaned;
  }

  async function hashPhone(phone) {
    const normalized = normalizePhone(phone);
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
      const data = new TextEncoder().encode("mna_phone_v1:" + normalized);
      const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Pure JS fallback when crypto.subtle is unavailable (e.g. non-HTTPS LAN)
    let h1 = 0xdeadbeef ^ normalized.length;
    let h2 = 0x41c6ce57 ^ normalized.length;
    for (let i = 0; i < normalized.length; i++) {
      const ch = normalized.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return "p_" + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === "1") {
          resolve();
          return;
        }
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error("Failed to load " + src)), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => {
        script.dataset.loaded = "1";
        resolve();
      };
      script.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(script);
    });
  }

  async function init() {
    if (!isConfigured()) return false;
    if (authInstance && dbInstance) return true;
    if (initPromise) return initPromise;

    initPromise = (async () => {
      const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/`;
      await loadScript(base + "firebase-app-compat.js");
      await loadScript(base + "firebase-auth-compat.js");
      await loadScript(base + "firebase-firestore-compat.js");

      if (!window.firebase) {
        throw new Error("Firebase SDK failed to initialize.");
      }

      if (!window.firebase.apps.length) {
        appInstance = window.firebase.initializeApp(window.MNA_FIREBASE_CONFIG);
      } else {
        appInstance = window.firebase.app();
      }
      authInstance = window.firebase.auth();
      dbInstance = window.firebase.firestore();

      // Wait for initial auth state resolution once
      await new Promise((resolve) => {
        const unsub = authInstance.onAuthStateChanged(() => {
          unsub();
          resolve();
        });
      });

      return true;
    })().catch((err) => {
      console.error("MnaCloudAuth init error:", err);
      initPromise = null;
      return false;
    });

    return initPromise;
  }

  function stopSessionWatch() {
    if (typeof sessionUnsubscribe === "function") {
      try {
        sessionUnsubscribe();
      } catch (e) {}
      sessionUnsubscribe = null;
    }
  }

  function watchSession(uid, deviceId, sessionToken, onKicked) {
    stopSessionWatch();
    if (!dbInstance || !uid) return;

    sessionUnsubscribe = dbInstance.collection("users").doc(uid).onSnapshot(
      (snap) => {
        if (!snap.exists) return;
        const data = snap.data() || {};
        const stillMine =
          data.activeDeviceId === deviceId &&
          data.activeSessionToken === sessionToken &&
          !data.violationAt;

        if (!stillMine) {
          stopSessionWatch();
          if (authInstance && authInstance.currentUser) {
            authInstance.signOut().catch(() => {});
          }
          const isViolation = !!data.violationAt;
          const otherDev = data.violationByDevice || data.activeDeviceName || "অন্য একটি ডিভাইস";
          if (typeof onKicked === "function") {
            onKicked(otherDev, isViolation);
          }
        }
      },
      (err) => {
        console.warn("Firestore session watch error:", err);
      }
    );
  }

  function mapAuthErrorToBangla(err) {
    const code = (err && err.code) || "";
    switch (code) {
      case "auth/email-already-in-use":
        return "এই ইমেইলটি ইতিমধ্যে ব্যবহৃত হয়েছে! লগইন করুন।";
      case "auth/invalid-email":
        return "সঠিক ও কার্যকর ইমেইল অ্যাড্রেস লিখুন।";
      case "auth/weak-password":
        return "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।";
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "ভুল ইমেইল/ফোন নম্বর বা পাসওয়ার্ড! অনুগ্রহ করে সঠিক তথ্য দিন।";
      case "auth/too-many-requests":
        return "অতিরিক্ত চেষ্টার কারণে সাময়িকভাবে ব্লক করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।";
      case "auth/network-request-failed":
        return "ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।";
      default:
        return (err && err.message) || "ক্লাউড সার্ভারের সাথে সংযোগে সমস্যা হয়েছে।";
    }
  }

  async function register({ name, email, phone, password, deviceId, deviceName }) {
    const ok = await init();
    if (!ok) return null;

    const cleanEmail = normalizeEmail(email);
    const cleanPhone = normalizePhone(phone);
    const pHash = await hashPhone(cleanPhone);

    try {
      // Check phone uniqueness first
      const phoneSnap = await dbInstance.collection("phone_index").doc(pHash).get();
      if (phoneSnap.exists) {
        return {
          success: false,
          message: "এই মোবাইল নম্বরটি ইতিমধ্যে নিবন্ধিত হয়েছে!"
        };
      }

      const cred = await authInstance.createUserWithEmailAndPassword(cleanEmail, password);
      const uid = cred.user.uid;
      const sessionToken = "tok_" + Date.now() + "_" + Math.random().toString(36).substring(2, 11);

      const userProfile = {
        uid,
        name: String(name).trim(),
        email: cleanEmail,
        phone: cleanPhone,
        activeDeviceId: deviceId,
        activeDeviceName: deviceName || "নতুন ডিভাইস",
        activeSessionToken: sessionToken,
        violationAt: null,
        violationByDevice: null,
        violationPrevDevice: null,
        lastActive: Date.now(),
        createdAt: new Date().toISOString()
      };

      try {
        await dbInstance.collection("phone_index").doc(pHash).set({
          email: cleanEmail,
          uid
        });
        await dbInstance.collection("users").doc(uid).set(userProfile);
      } catch (writeErr) {
        // Rollback auth user if Firestore write failed (e.g. phone race condition)
        await cred.user.delete().catch(() => {});
        throw writeErr;
      }

      return {
        success: true,
        user: { ...userProfile, id: uid },
        sessionToken
      };
    } catch (err) {
      return {
        success: false,
        message: mapAuthErrorToBangla(err)
      };
    }
  }

  async function login({ identifier, password, deviceId, deviceName }) {
    const ok = await init();
    if (!ok) return null;

    const rawId = String(identifier || "").trim();
    let targetEmail = "";

    try {
      if (rawId.includes("@")) {
        targetEmail = normalizeEmail(rawId);
      } else {
        const pHash = await hashPhone(rawId);
        const phoneSnap = await dbInstance.collection("phone_index").doc(pHash).get();
        if (!phoneSnap.exists) {
          return {
            success: false,
            message: "এই মোবাইল নম্বরটি দিয়ে কোনো অ্যাকাউন্ট খুঁজে পাওয়া যায়নি!"
          };
        }
        targetEmail = normalizeEmail(phoneSnap.data().email);
      }

      const cred = await authInstance.signInWithEmailAndPassword(targetEmail, password);
      const uid = cred.user.uid;
      const userRef = dbInstance.collection("users").doc(uid);
      const sessionToken = "tok_" + Date.now() + "_" + Math.random().toString(36).substring(2, 11);
      const devName = deviceName || "অজ্ঞাত ডিভাইস";

      const txResult = await dbInstance.runTransaction(async (tx) => {
        const snap = await tx.get(userRef);
        if (!snap.exists) {
          const freshProfile = {
            uid,
            name: cred.user.displayName || targetEmail.split("@")[0],
            email: targetEmail,
            phone: rawId.includes("@") ? "" : normalizePhone(rawId),
            activeDeviceId: deviceId,
            activeDeviceName: devName,
            activeSessionToken: sessionToken,
            violationAt: null,
            violationByDevice: null,
            violationPrevDevice: null,
            lastActive: Date.now(),
            createdAt: new Date().toISOString()
          };
          tx.set(userRef, freshProfile);
          return { violation: false, user: freshProfile };
        }

        const data = snap.data() || {};
        const isAnotherDeviceActive = data.activeDeviceId && data.activeDeviceId !== deviceId;

        if (isAnotherDeviceActive) {
          const prevDev = data.activeDeviceName || "অন্য একটি ডিভাইস";
          // Multi-device violation: immediately log out ALL devices!
          tx.update(userRef, {
            activeDeviceId: null,
            activeDeviceName: null,
            activeSessionToken: null,
            violationAt: Date.now(),
            violationByDevice: devName,
            violationPrevDevice: prevDev,
            lastActive: Date.now()
          });
          return {
            violation: true,
            prevDevice: prevDev,
            attemptedDevice: devName
          };
        }

        tx.update(userRef, {
          activeDeviceId: deviceId,
          activeDeviceName: devName,
          activeSessionToken: sessionToken,
          violationAt: null,
          violationByDevice: null,
          violationPrevDevice: null,
          lastActive: Date.now()
        });

        return {
          violation: false,
          user: {
            ...data,
            activeDeviceId: deviceId,
            activeDeviceName: devName,
            activeSessionToken: sessionToken,
            lastActive: Date.now()
          }
        };
      });

      if (txResult.violation) {
        // Sign out Device B immediately too so ALL devices are logged out
        await authInstance.signOut().catch(() => {});
        return {
          success: false,
          multiDeviceViolation: true,
          activeDevice: txResult.prevDevice,
          attemptedDevice: txResult.attemptedDevice,
          message: `একই আইডি ও পাসওয়ার্ড একাধিক ডিভাইসে (${txResult.prevDevice} ও ${txResult.attemptedDevice}) ব্যবহার করায় নিরাপত্তার স্বার্থে সব ডিভাইস থেকে স্বয়ংক্রিয়ভাবে লগআউট করা হয়েছে!`
        };
      }

      return {
        success: true,
        user: { ...txResult.user, id: uid },
        sessionToken
      };
    } catch (err) {
      return {
        success: false,
        message: mapAuthErrorToBangla(err)
      };
    }
  }

  async function checkSession(uid, deviceId, sessionToken) {
    const ok = await init();
    if (!ok) return null;

    try {
      if (!authInstance.currentUser || authInstance.currentUser.uid !== uid) {
        return { active: false, multiDeviceViolation: false, activeDevice: "অন্য সেশন" };
      }

      const snap = await dbInstance.collection("users").doc(uid).get();
      if (!snap.exists) {
        return { active: false, multiDeviceViolation: false, activeDevice: "অ্যাকাউন্ট পাওয়া যায়নি" };
      }

      const data = snap.data() || {};
      if (data.activeDeviceId !== deviceId || data.activeSessionToken !== sessionToken || data.violationAt) {
        await authInstance.signOut().catch(() => {});
        return {
          active: false,
          multiDeviceViolation: !!data.violationAt,
          activeDevice: data.violationByDevice || data.activeDeviceName || "অন্য একটি ডিভাইস"
        };
      }

      return { active: true };
    } catch (e) {
      return null;
    }
  }

  async function logout(uid, deviceId) {
    stopSessionWatch();
    const ok = await init();
    if (!ok) return;

    try {
      if (authInstance.currentUser && authInstance.currentUser.uid === uid) {
        const userRef = dbInstance.collection("users").doc(uid);
        await dbInstance.runTransaction(async (tx) => {
          const snap = await tx.get(userRef);
          if (!snap.exists) return;
          const data = snap.data() || {};
          if (data.activeDeviceId === deviceId) {
            tx.update(userRef, {
              activeDeviceId: null,
              activeDeviceName: null,
              activeSessionToken: null,
              lastActive: Date.now()
            });
          }
        }).catch(() => {});
      }
      await authInstance.signOut().catch(() => {});
    } catch (e) {
      console.warn("Cloud logout warning:", e);
    }
  }

  return {
    isConfigured,
    init,
    register,
    login,
    checkSession,
    watchSession,
    stopSessionWatch,
    logout
  };
})();
