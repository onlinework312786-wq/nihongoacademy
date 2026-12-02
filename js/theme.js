/**
 * NIHONGO ACADEMY - Theme Switcher Engine
 * Developed & Designed By NIHONGO ACADEMY
 * Provides 6 Authentic Aesthetic Japanese Themes with LocalStorage Persistence
 */

const THEMES = [
  {
    id: "torii",
    icon: "⛩️",
    nameBn: "টোরি রেড (লাইট)",
    nameEn: "Torii Classic (Light)",
    descriptionBn: "প্রথাগত জাপানি টোরি লাল ও শুভ্র রূপ",
    descriptionEn: "Traditional crimson torii and crisp white",
    brushColor: "#1E293B",
    preview: ["#DC2626", "#FFFFFF", "#F8FAFC"]
  },
  {
    id: "dark",
    icon: "🌙",
    nameBn: "ডার্ক সামুরাই (ডার্ক)",
    nameEn: "Dark Samurai (Dark)",
    descriptionBn: "গভীর জেন অন্ধকার ও উজ্জ্বল নিওন লাল",
    descriptionEn: "Deep obsidian slate with crimson glow",
    brushColor: "#F8FAFC",
    preview: ["#EF4444", "#1E293B", "#0F172A"]
  },
  {
    id: "sakura",
    icon: "🌸",
    nameBn: "সাকুরা ব্লসম (পিংক)",
    nameEn: "Sakura Blossom (Pink)",
    descriptionBn: "স্নিগ্ধ চেরি ব্লসম গোলাপি ও স্ফটিক শুভ্র",
    descriptionEn: "Gentle cherry blossom pastel pink",
    brushColor: "#881337",
    preview: ["#E11D48", "#FFFFFF", "#FFF5F7"]
  },
  {
    id: "bamboo",
    icon: "🎋",
    nameBn: "কিয়োটো বাঁশবাগান (সবুজ)",
    nameEn: "Kyoto Bamboo (Green)",
    descriptionBn: "শান্ত ম্যাচা গ্রিন ও প্রাকৃতিক জেন পরিবেশ",
    descriptionEn: "Zen Kyoto bamboo and soothing matcha",
    brushColor: "#064E3B",
    preview: ["#059669", "#FFFFFF", "#F2FBF6"]
  },
  {
    id: "midnight",
    icon: "🌌",
    nameBn: "মিডনাইট টোকিও (নিওন)",
    nameEn: "Midnight Tokyo (Cyber)",
    descriptionBn: "আধুনিক টোকিও নিশীথ আকাশ ও ইলেকট্রিক সায়ান",
    descriptionEn: "Cosmic indigo night and electric cyan",
    brushColor: "#38BDF8",
    preview: ["#06B6D4", "#0F1A36", "#070D1E"]
  },
  {
    id: "sepia",
    icon: "📜",
    nameBn: "ওয়াবি-সাবি (ভিন্টেজ পেপার)",
    nameEn: "Wabi-Sabi (Vintage)",
    descriptionBn: "প্রাচীন জাপানি ওয়াশি রাইস পেপার ও সুমি কালি",
    descriptionEn: "Vintage Japanese washi parchment & sumi ink",
    brushColor: "#292524",
    preview: ["#9A3412", "#FFFDF9", "#F7F2E7"]
  }
];

const ThemeManager = {
  currentTheme: "torii",

  init() {
    // 1. Retrieve saved theme or default
    const saved = localStorage.getItem("mna_selected_theme");
    if (saved && THEMES.some(t => t.id === saved)) {
      this.currentTheme = saved;
    } else {
      // Check system prefers-color-scheme
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        this.currentTheme = "dark";
      } else {
        this.currentTheme = "torii";
      }
    }

    // 2. Apply theme to document
    this.applyTheme(this.currentTheme, false);

    // 3. Render theme dropdown items
    this.renderMenu();

    // 4. Attach toggle button listeners
    this.attachListeners();
  },

  applyTheme(themeId, playFeedback = true) {
    const theme = THEMES.find(t => t.id === themeId) || THEMES[0];
    this.currentTheme = theme.id;

    // Apply data-theme attribute to both <html> and <body>
    document.documentElement.setAttribute("data-theme", theme.id);
    document.body.setAttribute("data-theme", theme.id);

    // Save in localStorage
    localStorage.setItem("mna_selected_theme", theme.id);

    // Update Top Navigation Button UI
    const iconEl = document.getElementById("theme-btn-icon");
    const labelEl = document.getElementById("theme-btn-label");
    if (iconEl) iconEl.textContent = theme.icon;
    if (labelEl) {
      const isBn = (typeof AppState !== "undefined" && AppState.currentLang === "bn");
      labelEl.textContent = isBn ? theme.nameBn.split(" ")[0] : theme.nameEn.split(" ")[0];
    }

    // Update brush color in AppState if available
    if (typeof AppState !== "undefined") {
      AppState.brushColor = theme.brushColor;
    }

    // Update selected checkmarks in dropdowns
    const allOptions = document.querySelectorAll(".theme-option-card");
    allOptions.forEach(opt => {
      const optId = opt.getAttribute("data-theme-id");
      opt.classList.toggle("active", optId === theme.id);
    });

    const allNpdButtons = document.querySelectorAll(".npd-theme-btn");
    allNpdButtons.forEach(btn => {
      const optId = btn.getAttribute("data-theme-id");
      btn.classList.toggle("active", optId === theme.id);
    });

    if (playFeedback && window.sound && typeof window.sound.playClick === "function") {
      window.sound.playClick();
    }

    // Dispatch event in case canvas or other components need to re-render
    window.dispatchEvent(new CustomEvent("mna-theme-change", { detail: theme }));
  },

  renderMenu() {
    const isBn = (typeof AppState !== "undefined" && AppState.currentLang === "bn");

    // 1. Legacy/standalone theme menu if present
    const listContainer = document.getElementById("theme-list");
    if (listContainer) {
      listContainer.innerHTML = THEMES.map(theme => {
        const isActive = theme.id === this.currentTheme;
        const name = isBn ? theme.nameBn : theme.nameEn;
        const desc = isBn ? theme.descriptionBn : theme.descriptionEn;
        const swatches = theme.preview.map(c => `<span class="color-dot" style="background-color: ${c};"></span>`).join("");

        return `
          <div class="theme-option-card ${isActive ? 'active' : ''}" data-theme-id="${theme.id}" onclick="ThemeManager.selectTheme('${theme.id}')">
            <div class="theme-option-left">
              <span class="theme-opt-icon">${theme.icon}</span>
              <div class="theme-opt-text">
                <div class="theme-opt-name">${name}</div>
                <div class="theme-opt-desc">${desc}</div>
              </div>
            </div>
            <div class="theme-option-right">
              <div class="theme-swatches">
                ${swatches}
              </div>
              <span class="theme-check-icon">${isActive ? '✓' : ''}</span>
            </div>
          </div>
        `;
      }).join("");
    }

    // 2. Profile Dropdown theme selection grid (#npd-theme-grid)
    const npdThemeGrid = document.getElementById("npd-theme-grid");
    if (npdThemeGrid) {
      npdThemeGrid.innerHTML = THEMES.map(theme => {
        const isActive = theme.id === this.currentTheme;
        const shortName = isBn ? theme.nameBn.split(" ")[0] : theme.nameEn.split(" ")[0];
        const primaryColor = theme.preview[0];
        return `
          <button type="button" 
                  class="npd-theme-btn ${isActive ? 'active' : ''}" 
                  data-theme-id="${theme.id}" 
                  onclick="ThemeManager.selectTheme('${theme.id}')" 
                  title="${isBn ? theme.nameBn : theme.nameEn}">
            <span class="npd-theme-icon">${theme.icon}</span>
            <span class="npd-theme-name">${shortName}</span>
            <span class="npd-theme-dot" style="background-color: ${primaryColor};"></span>
          </button>
        `;
      }).join("");
    }
  },

  attachListeners() {
    const toggleBtn = document.getElementById("theme-toggle-btn");
    const menuEl = document.getElementById("theme-dropdown-menu");

    if (toggleBtn && menuEl) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = menuEl.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        toggleBtn.classList.toggle("active", isOpen);
      });

      // Close menu when clicking outside
      document.addEventListener("click", (e) => {
        if (!menuEl.contains(e.target) && !toggleBtn.contains(e.target)) {
          menuEl.classList.remove("open");
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.classList.remove("active");
        }
      });

      // Close menu on Escape key
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuEl.classList.contains("open")) {
          menuEl.classList.remove("open");
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.classList.remove("active");
        }
      });
    }
  },

  selectTheme(themeId) {
    this.applyTheme(themeId, true);
    this.renderMenu();
    const menuEl = document.getElementById("theme-dropdown-menu");
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (menuEl) menuEl.classList.remove("open");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.classList.remove("active");
    }
  },

  updateTranslations() {
    const theme = THEMES.find(t => t.id === this.currentTheme) || THEMES[0];
    const labelEl = document.getElementById("theme-btn-label");
    if (labelEl) {
      const isBn = (typeof AppState !== "undefined" && AppState.currentLang === "bn");
      labelEl.textContent = isBn ? theme.nameBn.split(" ")[0] : theme.nameEn.split(" ")[0];
    }
    this.renderMenu();
  }
};

// Auto-initialize when DOM is ready
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => ThemeManager.init());
  } else {
    ThemeManager.init();
  }
}
