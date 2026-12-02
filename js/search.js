/**
 * NIHONGO ACADEMY - Universal Global Search Engine
 * Developed & Designed By NIHONGO ACADEMY
 * 
 * Searches across all Kanji (KANJI_DATA) and all Vocabulary (VOCAB_DATA)
 * directly from the Main Home Page.
 */

const GlobalSearch = (function () {
  let searchInput = null;
  let clearBtn = null;
  let resultsPanel = null;
  let resultsContent = null;
  let debounceTimeout = null;
  let activeFilter = "all"; // "all" | "kanji" | "vocab"
  let lastQuery = "";
  let currentResults = { kanji: [], vocab: [] };

  function handleInput(val) {
    if (!clearBtn) clearBtn = document.getElementById("global-search-clear-btn");
    if (clearBtn) {
      clearBtn.style.display = (val && val.trim()) ? "inline-flex" : "none";
    }
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
      performSearch(val);
    }, 120);
  }

  function init() {
    searchInput = document.getElementById("home-global-search-input");
    clearBtn = document.getElementById("global-search-clear-btn");
    resultsPanel = document.getElementById("home-search-results-panel");
    resultsContent = document.getElementById("us-results-content");

    if (!searchInput) return;

    searchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      if (clearBtn) {
        clearBtn.style.display = val.trim() ? "inline-flex" : "none";
      }
      clearTimeout(debounceTimeout);
      debounceTimeout = setTimeout(() => {
        performSearch(val);
      }, 140);
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        clearSearch();
      });
    }
  }

  function clearSearch() {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    if (clearBtn) clearBtn.style.display = "none";
    closeResults();
  }

  function closeResults() {
    if (resultsPanel) resultsPanel.style.display = "none";
    lastQuery = "";
  }

  function setFilter(filter) {
    activeFilter = filter;
    if (window.sound) window.sound.playClick();

    // Update active tab buttons
    document.querySelectorAll(".us-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-filter") === filter);
    });

    renderCurrentResults();
  }

  function performSearch(rawQuery) {
    const q = (rawQuery || "").trim().toLowerCase();
    lastQuery = q;

    if (!q) {
      closeResults();
      return;
    }

    if (!resultsPanel) resultsPanel = document.getElementById("home-search-results-panel");
    if (!resultsContent) resultsContent = document.getElementById("us-results-content");
    if (resultsPanel) resultsPanel.style.display = "block";

    // 1. Search in KANJI_DATA
    const kanjiMatches = [];
    if (typeof KANJI_DATA !== "undefined" && Array.isArray(KANJI_DATA)) {
      for (const k of KANJI_DATA) {
        if (!k) continue;
        const matchChar = k.kanji && k.kanji.toLowerCase().includes(q);
        const matchBn = k.meaningBn && k.meaningBn.toLowerCase().includes(q);
        const matchEn = k.meaningEn && k.meaningEn.toLowerCase().includes(q);
        const matchOn = k.onyomi && ((k.onyomi.kana && k.onyomi.kana.toLowerCase().includes(q)) || (k.onyomi.romaji && k.onyomi.romaji.toLowerCase().includes(q)));
        const matchKun = k.kunyomi && ((k.kunyomi.kana && k.kunyomi.kana.toLowerCase().includes(q)) || (k.kunyomi.romaji && k.kunyomi.romaji.toLowerCase().includes(q)));
        const matchLvl = k.level && k.level.toLowerCase().includes(q);

        if (matchChar || matchBn || matchEn || matchOn || matchKun || matchLvl) {
          kanjiMatches.push({
            item: k,
            isExact: k.kanji && k.kanji.toLowerCase() === q
          });
        }
      }
      // Sort: exact matches first
      kanjiMatches.sort((a, b) => (b.isExact ? 1 : 0) - (a.isExact ? 1 : 0));
    }

    // 2. Search in VOCAB_DATA
    const vocabMatches = [];
    if (typeof VOCAB_DATA !== "undefined" && Array.isArray(VOCAB_DATA)) {
      for (const v of VOCAB_DATA) {
        if (!v) continue;
        const matchWord = v.word && v.word.toLowerCase().includes(q);
        const matchKanji = v.kanji && v.kanji.toLowerCase().includes(q);
        const matchFuri = v.furigana && v.furigana.toLowerCase().includes(q);
        const matchRomaji = v.romaji && v.romaji.toLowerCase().includes(q);
        const matchBn = v.meaningBn && v.meaningBn.toLowerCase().includes(q);
        const matchEn = v.meaningEn && v.meaningEn.toLowerCase().includes(q);
        const matchLvl = v.level && v.level.toLowerCase().includes(q);
        
        let matchEx = false;
        if (v.examples && Array.isArray(v.examples)) {
          matchEx = v.examples.some(ex => 
            (ex.jp && ex.jp.toLowerCase().includes(q)) ||
            (ex.bn && ex.bn.toLowerCase().includes(q)) ||
            (ex.romaji && ex.romaji.toLowerCase().includes(q)) ||
            (ex.en && ex.en.toLowerCase().includes(q))
          );
        }

        if (matchWord || matchKanji || matchFuri || matchRomaji || matchBn || matchEn || matchLvl || matchEx) {
          vocabMatches.push({
            item: v,
            isExact: (v.word && v.word.toLowerCase() === q) || (v.kanji && v.kanji.toLowerCase() === q)
          });
        }
      }
      // Sort: exact matches first
      vocabMatches.sort((a, b) => (b.isExact ? 1 : 0) - (a.isExact ? 1 : 0));
    }

    currentResults = {
      kanji: kanjiMatches.map(m => m.item),
      vocab: vocabMatches.map(m => m.item)
    };

    updateCounters();
    renderCurrentResults();
  }

  function updateCounters() {
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const totalCount = currentResults.kanji.length + currentResults.vocab.length;

    const countAllEl = document.getElementById("us-count-all");
    const countKanjiEl = document.getElementById("us-count-kanji");
    const countVocabEl = document.getElementById("us-count-vocab");

    if (countAllEl) {
      countAllEl.textContent = isBn 
        ? `সকল ফলাফল (${totalCount})` 
        : `All Results (${totalCount})`;
    }
    if (countKanjiEl) {
      countKanjiEl.textContent = isBn 
        ? `কানজি (${currentResults.kanji.length})` 
        : `Kanji (${currentResults.kanji.length})`;
    }
    if (countVocabEl) {
      countVocabEl.textContent = isBn 
        ? `ভোকাবুলারি (${currentResults.vocab.length})` 
        : `Vocabulary (${currentResults.vocab.length})`;
    }
  }

  function renderCurrentResults() {
    if (!resultsContent) return;
    const isBn = typeof AppState !== "undefined" ? AppState.currentLang === "bn" : true;
    const totalCount = currentResults.kanji.length + currentResults.vocab.length;

    if (totalCount === 0) {
      resultsContent.innerHTML = `
        <div class="us-empty-state">
          <div class="empty-icon">🔍</div>
          <h4 class="empty-title">
            ${isBn 
              ? `"${escapeHtml(lastQuery)}" এর সাথে কোনো ফলাফল মেলেনি` 
              : `No results found for "${escapeHtml(lastQuery)}"`}
          </h4>
          <p class="empty-desc">
            ${isBn 
              ? "দয়া করে বানান পরীক্ষা করুন অথবা অন্য কোনো জাপানি হিরাগানা, কাঞ্জি বা বাংলা অর্থ লিখে খুঁজুন।" 
              : "Please check your spelling or search with another keyword."}
          </p>
        </div>
      `;
      return;
    }

    let kanjiList = currentResults.kanji;
    let vocabList = currentResults.vocab;

    if (activeFilter === "kanji") vocabList = [];
    if (activeFilter === "vocab") kanjiList = [];

    // Limit display to top 50 items each for super fast DOM rendering
    const displayKanji = kanjiList.slice(0, 40);
    const displayVocab = vocabList.slice(0, 60);

    let html = "";

    // 1. RENDER KANJI SECTION
    if (displayKanji.length > 0) {
      html += `
        <div class="us-section-group">
          <div class="us-section-header">
            <span class="icon">㊙️</span>
            <span class="title">${isBn ? "কানজি ফলাফল" : "Kanji Results"} (${kanjiList.length})</span>
          </div>
          <div class="us-kanji-grid">
            ${displayKanji.map((k) => renderKanjiCard(k, isBn)).join("")}
          </div>
          ${kanjiList.length > displayKanji.length ? `
            <div class="us-more-hint">+ ${kanjiList.length - displayKanji.length} ${isBn ? "টি আরও কানজি রয়েছে" : "more kanji available"}</div>
          ` : ""}
        </div>
      `;
    }

    // 2. RENDER VOCABULARY SECTION
    if (displayVocab.length > 0) {
      html += `
        <div class="us-section-group">
          <div class="us-section-header">
            <span class="icon">📚</span>
            <span class="title">${isBn ? "ভোকাবুলারি ফলাফল" : "Vocabulary Results"} (${vocabList.length})</span>
          </div>
          <div class="us-vocab-grid">
            ${displayVocab.map((v) => renderVocabCard(v, isBn)).join("")}
          </div>
          ${vocabList.length > displayVocab.length ? `
            <div class="us-more-hint">+ ${vocabList.length - displayVocab.length} ${isBn ? "টি আরও শব্দ রয়েছে" : "more vocabulary available"}</div>
          ` : ""}
        </div>
      `;
    }

    resultsContent.innerHTML = html;
  }

  function renderKanjiCard(k, isBn) {
    const onStr = k.onyomi ? (Array.isArray(k.onyomi) ? k.onyomi.join(', ') : (k.onyomi.kana || '')) : '';
    const kunStr = k.kunyomi ? (Array.isArray(k.kunyomi) ? k.kunyomi.join(', ') : (k.kunyomi.kana || '')) : '';

    return `
      <div class="us-kanji-card" onclick="GlobalSearch.openKanji('${escapeJsString(k.id)}')">
        <div class="usk-top">
          <span class="usk-level-pill notranslate" translate="no">${k.level || "Kanji"}</span>
          <span class="usk-stroke-pill notranslate" translate="no">${k.strokeCount || 0}画</span>
          <button type="button" class="usk-audio-btn" onclick="event.stopPropagation(); GlobalSearch.speak('${escapeJsString(k.kanji)}')" title="${isBn ? 'উচ্চারণ শুনুন' : 'Pronounce'}">
            🔊
          </button>
        </div>
        <div class="usk-char notranslate" translate="no">${k.kanji}</div>
        <div class="usk-meaning">
          ${isBn ? `
            <strong>🇧🇩 ${escapeHtml(k.meaningBn || "")}</strong>
          ` : `
            <strong>🇬🇧 ${escapeHtml(k.meaningEn || k.meaningBn || "")}</strong>
          `}
        </div>
        <div class="usk-readings notranslate" translate="no">
          ${onStr ? `<div class="read-row"><span class="lbl">音:</span> ${escapeHtml(onStr)}</div>` : ""}
          ${kunStr ? `<div class="read-row"><span class="lbl">訓:</span> ${escapeHtml(kunStr)}</div>` : ""}
        </div>
        <div class="usk-action-btn">
          <span>📝 ${isBn ? "হাতে লিখুন ও অ্যানিমেশন দেখুন" : "Practice & Animation"}</span>
          <span>➔</span>
        </div>
      </div>
    `;
  }

  function renderVocabCard(v, isBn) {
    const typeBadge = isBn ? (v.wordTypeBn || v.wordType) : (v.wordTypeEn || v.wordType);
    const hasKanji = v.kanji && v.kanji !== v.word;

    const exList = (Array.isArray(v.examples) && v.examples.length > 0)
      ? v.examples
      : (v.exampleJp ? [{ jp: v.exampleJp, romaji: v.exampleRomaji, bn: v.exampleBn, en: v.exampleEn }] : []);

    return `
      <div class="us-vocab-card">
        <div class="usv-top-row">
          <div class="usv-word-presentation">
            <span class="usv-word-text notranslate" translate="no">${v.word}</span>
            ${hasKanji ? `<span class="usv-kanji-badge notranslate" translate="no">【${v.kanji}】</span>` : ""}
            <button type="button" class="usv-audio-btn" onclick="GlobalSearch.speak('${escapeJsString(v.word || v.kanji)}')" title="${isBn ? 'শব্দের উচ্চারণ শুনুন' : 'Listen Pronunciation'}">
              🔊
            </button>
          </div>
          <div class="usv-badges">
            <span class="usv-level-pill notranslate" translate="no">${v.level || ""}</span>
            ${v.lesson ? `<span class="usv-lesson-pill notranslate" translate="no">${isBn ? 'লেসন-' + v.lesson : 'L-' + v.lesson}</span>` : ""}
            ${typeBadge ? `<span class="usv-type-pill ${v.wordType || ''}">${typeBadge}</span>` : ""}
          </div>
        </div>
        <div class="usv-romaji notranslate" translate="no">${v.romaji || ""}</div>
        <div class="usv-meanings">
          ${isBn ? `
            <div class="usv-meaning-bn">🇧🇩 <strong>${v.meaningBn || ""}</strong></div>
          ` : `
            <div class="usv-meaning-en">🇬🇧 <strong>${v.meaningEn || ""}</strong></div>
          `}
        </div>

        <!-- Collapsible Example Sentences Dropdown -->
        ${exList.length > 0 ? `
          <details class="v-examples-dropdown us-examples-dropdown">
            <summary class="v-examples-summary">
              <div class="summary-left">
                <span class="summary-icon">💬</span>
                <span class="summary-title">${isBn ? `উদাহরণ বাক্যসমূহ (${exList.length}টি)` : `Example Sentences (${exList.length})`}</span>
              </div>
              <div class="summary-toggle-btn">
                <span class="toggle-text-closed">${isBn ? "দেখুন" : "Show"}</span>
                <span class="toggle-text-open">${isBn ? "লুকান" : "Hide"}</span>
                <span class="summary-chevron">▾</span>
              </div>
            </summary>
            <div class="v-example-sentence-box">
              <div class="ex-sentences-list">
                ${exList.map((ex, exIdx) => `
                  <div class="ex-sentence-item">
                    <div class="ex-jp-row">
                      <span class="ex-num-badge notranslate" translate="no">#${exIdx + 1}</span>
                      <span class="ex-jp notranslate" translate="no">${ex.jp || ""}</span>
                      <button type="button" class="v-audio-sentence-btn" data-sentence="${escapeHtml(ex.jp || '')}" onclick="GlobalSearch.speak(this.getAttribute('data-sentence'))" title="${isBn ? 'সম্পূর্ণ বাক্য শুনুন' : 'Listen Full Sentence'}" aria-label="${isBn ? 'সম্পূর্ণ বাক্য শুনুন' : 'Listen Full Sentence'}">
                        🔊
                      </button>
                    </div>
                    <div class="ex-romaji notranslate" translate="no">${ex.romaji || ""}</div>
                    ${isBn ? `
                      <div class="ex-meaning-bn"><span class="lang-flag-sm">🇧🇩</span> ${ex.bn || ""}</div>
                    ` : `
                      <div class="ex-meaning-en"><span class="lang-flag-sm">🇬🇧</span> ${ex.en || ""}</div>
                    `}
                  </div>
                `).join("")}
              </div>
            </div>
          </details>
        ` : ""}
      </div>
    `;
  }

  function openKanji(kanjiId) {
    if (typeof HomeHub !== "undefined" && typeof HomeHub.selectAndOpenKanji === "function") {
      HomeHub.selectAndOpenKanji(kanjiId);
    } else if (typeof window.openSpecificKanji === "function") {
      window.openSpecificKanji(kanjiId);
    }
  }

  function speak(text) {
    if (!text) return;
    if (typeof VocabEngine !== "undefined" && typeof VocabEngine.speakWord === "function") {
      VocabEngine.speakWord(text);
    } else if (window.sound && typeof window.sound.speakJapanese === "function") {
      window.sound.speakJapanese(text);
    } else if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ja-JP";
      window.speechSynthesis.speak(u);
    }
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeJsString(str) {
    if (!str) return "";
    return String(str).replace(/'/g, "\\'").replace(/"/g, '\\"');
  }

  return {
    init,
    handleInput,
    performSearch,
    clearSearch,
    closeResults,
    setFilter,
    openKanji,
    speak
  };
})();

// Auto-initialize when DOM is ready
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => GlobalSearch.init());
  } else {
    GlobalSearch.init();
  }
}
