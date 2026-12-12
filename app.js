// ============================================================================
// TIẾNG ANH 11 - GLOBAL SUCCESS | ỨNG DỤNG HỌC TẬP CHO BÉ NGUYỄN TRÀ MY
// Tối ưu 100% cho điện thoại Redmi (Android / Chrome PWA)
// ============================================================================

(function () {
  "use strict";

  const STORAGE_KEY = "tramy_anh11_state_v1";
  const DATA = window.APP_DATA;

  // ---------------- DEFAULT PERSISTENT STATE ----------------
  const defaultState = {
    stars: 0,
    fontSize: 18.5,
    speechRate: 0.75,
    voiceName: "",
    activeTab: "units",
    activeUnitId: "unit1",
    unitFilter: "all",
    practiceSubtab: "foundation", // foundation | reading | listening
    speakSubtab: "pronunciation", // pronunciation | speaking
    exerciseSubtab: "unit_ex",    // unit_ex | homework
    glossarySubtab: "dict",       // dict | progress
    bookmarks: [],                // array of word strings (lowercase)
    mistakes: [],                 // [{ id, unitId, unitShort, question, wrongAns, correctAns, formula, date }]
    unitProgress: {},             // { unitId: { bestScore, total, attempts } }
    skillScores: {
      reading: [],
      listening: [],
      pronunciation: [],
      speaking: [],
      exercise: []
    },
    geminiApiKey: ""
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed,
        skillScores: { ...defaultState.skillScores, ...(parsed.skillScores || {}) }
      };
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("LocalStorage full or disabled", e);
    }
    updateHeaderStars();
  }

  // Session-only UI state (not persisted)
  const ui = {
    showReadingVi: true,
    showTranscript: false,
    readingAnswers: {},
    readingSubmitted: false,
    listeningBlankAnswers: {},
    listeningBlankChecked: false,
    listeningMcqAnswers: {},
    listeningMcqSubmitted: false,
    pronTargetIdx: 0,
    pronResult: null,
    pronListening: false,
    mediaRecorder: null,
    recordedChunks: [],
    recordedAudioUrl: null,
    isRecording: false,
    speakTurnIdx: 0,
    speakHistory: [],
    speakShowL1: true,
    speakShowL2: false,
    speakListening: false,
    speakLastFeedback: null,
    exAnswers: {},
    exReorderChips: {},
    exSubmitted: false,
    exOnlyWrongMode: false,
    exLastWrongIds: [],
    hwText: "",
    hwLocalResult: null,
    hwAiResult: "",
    hwAiLoading: false,
    glossaryQuery: "",
    glossaryUnit: "all",
    lastSpokenText: "Hello Nguyen Tra My! Welcome to English eleven. Let's learn slowly and clearly together!",
    deferredPrompt: null,
    speechQueueId: 0
  };

  // ---------------- HELPERS ----------------
  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = $("appToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getActiveUnit() {
    return DATA.units.find(u => u.id === state.activeUnitId) || DATA.units[0];
  }

  function addStars(amount, reason) {
    if (!amount || amount <= 0) return;
    state.stars += amount;
    saveState();
    if (reason) showToast(`⭐ +${amount} sao! ${reason}`);
  }

  function recordSkillScore(skill, pct) {
    if (!state.skillScores[skill]) state.skillScores[skill] = [];
    state.skillScores[skill].push(Math.round(pct));
    if (state.skillScores[skill].length > 30) state.skillScores[skill].shift();
    saveState();
  }

  function updateHeaderStars() {
    const el = $("headerStars");
    if (el) el.textContent = `⭐ ${state.stars} sao`;
  }

  // ---------------- FONT SIZE CONTROL ----------------
  function applyFontSize() {
    document.documentElement.style.setProperty("--base-font", `${state.fontSize}px`);
    const dec = $("fontDecBtn"), rst = $("fontResetBtn"), inc = $("fontIncBtn");
    if (dec && rst && inc) {
      dec.classList.toggle("active", state.fontSize < 18);
      rst.classList.toggle("active", state.fontSize >= 18 && state.fontSize <= 19.5);
      inc.classList.toggle("active", state.fontSize > 19.5);
    }
  }

  // ---------------- ANDROID CHROME TTS SPEECH ENGINE ----------------
  let availableVoices = [];

  function getSpeedLabel(rate) {
    if (rate <= 0.65) return "Rất chậm";
    if (rate <= 0.80) return "Chậm rõ";
    if (rate <= 0.95) return "Vừa phải";
    if (rate <= 1.10) return "Chuẩn";
    return "Nhanh";
  }

  function updateSpeedUI() {
    const r = Number(state.speechRate).toFixed(2);
    const badge = $("speedStatusBadge");
    if (badge) badge.textContent = `${r}x · ${getSpeedLabel(state.speechRate)}`;
    document.querySelectorAll(".preset-btn").forEach(btn => {
      const br = Number(btn.getAttribute("data-rate"));
      btn.classList.toggle("active", Math.abs(br - state.speechRate) < 0.02);
    });
    const inlineBadge = $("inlineSpeedBadge");
    if (inlineBadge) inlineBadge.textContent = `${r}x (${getSpeedLabel(state.speechRate)})`;
  }

  function setSpeechRate(newRate) {
    const clamped = Math.max(0.50, Math.min(1.50, Math.round(newRate * 20) / 20));
    state.speechRate = clamped;
    saveState();
    updateSpeedUI();
    showToast(`🔊 Tốc độ đọc: ${clamped.toFixed(2)}x (${getSpeedLabel(clamped)})`);
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    const enVoices = all.filter(v => /^en(-|_)/i.test(v.lang));
    // Sort: prioritize Google US English, Google UK English, then en-US, en-GB
    enVoices.sort((a, b) => {
      const score = (v) => {
        const n = v.name.toLowerCase();
        if (n.includes("google us english")) return 100;
        if (n.includes("google uk english")) return 95;
        if (n.includes("google") && v.lang.toLowerCase().startsWith("en")) return 90;
        if (v.lang.toLowerCase() === "en-us") return 80;
        if (v.lang.toLowerCase() === "en-gb") return 75;
        return 50;
      };
      return score(b) - score(a);
    });
    availableVoices = enVoices;

    const sel = $("voiceSelect");
    if (!sel) return;
    sel.innerHTML = "";
    if (!enVoices.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Giọng tiếng Anh mặc định (en-US)";
      sel.appendChild(opt);
      return;
    }

    if (!state.voiceName || !enVoices.some(v => v.name === state.voiceName)) {
      state.voiceName = enVoices[0].name;
    }

    enVoices.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.name === state.voiceName) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function stopSpeaking() {
    ui.speechQueueId++;
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    document.querySelectorAll(".speaking-now").forEach(el => el.classList.remove("speaking-now"));
  }

  function cleanTextForSpeech(text) {
    return String(text || "")
      .replace(/\*\*/g, "")
      .replace(/\([↗↘\s]+\)/g, "")
      .replace(/___+/g, "blank")
      .trim();
  }

  function getSelectedVoice() {
    if (!availableVoices.length) loadVoices();
    return availableVoices.find(v => v.name === state.voiceName) || availableVoices[0] || null;
  }

  function speakText(text, onDone) {
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return;
    ui.lastSpokenText = cleaned;

    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ đọc giọng nói.");
      return;
    }

    stopSpeaking();
    const myQueueId = ui.speechQueueId;

    // Split long paragraphs into short sentences to prevent Android Chrome TTS cutoff
    const chunks = cleaned.match(/[^.!?]+[.!?]*/g) || [cleaned];
    const cleanChunks = chunks.map(c => c.trim()).filter(Boolean);

    let idx = 0;
    function speakNext() {
      if (myQueueId !== ui.speechQueueId) return;
      if (idx >= cleanChunks.length) {
        if (typeof onDone === "function") onDone();
        return;
      }
      const utt = new SpeechSynthesisUtterance(cleanChunks[idx]);
      const voice = getSelectedVoice();
      if (voice) {
        utt.voice = voice;
        utt.lang = voice.lang || "en-US";
      } else {
        utt.lang = "en-US";
      }
      utt.rate = state.speechRate;
      utt.pitch = 1.0;

      utt.onend = () => {
        idx++;
        setTimeout(speakNext, 90);
      };
      utt.onerror = () => {
        idx++;
        setTimeout(speakNext, 90);
      };
      try {
        window.speechSynthesis.speak(utt);
      } catch (e) {
        console.warn("TTS speak error", e);
      }
    }
    setTimeout(speakNext, 40);
  }

  function speakSentenceSequence(items, selectorPrefix) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ giọng đọc.");
      return;
    }
    stopSpeaking();
    const myQueueId = ui.speechQueueId;
    let idx = 0;

    function next() {
      if (myQueueId !== ui.speechQueueId) return;
      document.querySelectorAll(".speaking-now").forEach(el => el.classList.remove("speaking-now"));
      if (idx >= items.length) return;

      const el = document.getElementById(`${selectorPrefix}${idx}`);
      if (el) {
        el.classList.add("speaking-now");
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      const txt = cleanTextForSpeech(items[idx]);
      ui.lastSpokenText = txt;

      const utt = new SpeechSynthesisUtterance(txt);
      const voice = getSelectedVoice();
      if (voice) {
        utt.voice = voice;
        utt.lang = voice.lang || "en-US";
      } else {
        utt.lang = "en-US";
      }
      utt.rate = state.speechRate;
      utt.onend = () => {
        idx++;
        setTimeout(next, 240);
      };
      utt.onerror = () => {
        idx++;
        setTimeout(next, 240);
      };
      window.speechSynthesis.speak(utt);
    }
    setTimeout(next, 50);
  }

  // ---------------- BOOKMARKS & MISTAKES ----------------
  function isBookmarked(word) {
    return state.bookmarks.includes(word.toLowerCase());
  }

  function toggleBookmark(word) {
    const key = word.toLowerCase();
    const i = state.bookmarks.indexOf(key);
    if (i >= 0) {
      state.bookmarks.splice(i, 1);
      showToast(`Đã bỏ lưu từ "${word}"`);
    } else {
      state.bookmarks.push(key);
      showToast(`⭐ Đã lưu "${word}" vào Sổ cần học kỹ!`);
    }
    saveState();
  }

  function recordMistake(unit, ex, wrongAns, correctAns) {
    const key = `${unit.id}_${ex.id}`;
    state.mistakes = state.mistakes.filter(m => m.key !== key);
    state.mistakes.unshift({
      key,
      unitId: unit.id,
      unitShort: unit.shortTitle,
      exId: ex.id,
      question: ex.question,
      wrongAns: wrongAns || "(Chưa chọn/điền)",
      correctAns,
      formula: ex.formula,
      date: new Date().toLocaleDateString("vi-VN")
    });
    if (state.mistakes.length > 60) state.mistakes.pop();
    saveState();
  }

  function clearMistake(unitId, exId) {
    const key = `${unitId}_${exId}`;
    const before = state.mistakes.length;
    state.mistakes = state.mistakes.filter(m => m.key !== key);
    if (state.mistakes.length !== before) saveState();
  }

  // ---------------- READING WORD LOOKUP BOTTOM SHEET ----------------
  function openWordSheet(wordText) {
    const clean = wordText.toLowerCase().trim();
    const u = getActiveUnit();
    let entry =
      (u.vocabulary || []).find(v => clean.includes(v.word.toLowerCase()) || v.word.toLowerCase().includes(clean)) ||
      (DATA.glossary || []).find(v => clean.includes(v.word.toLowerCase()) || v.word.toLowerCase().includes(clean));

    if (!entry) {
      // Try matching by stem (e.g. worked out -> work out, viruses -> virus, skyscrapers -> skyscraper)
      const stem = clean.replace(/(ed|ing|es|s)$/, "");
      entry =
        (u.vocabulary || []).find(v => v.word.toLowerCase().startsWith(stem) || stem.startsWith(v.word.toLowerCase().slice(0, 5))) ||
        (DATA.glossary || []).find(v => v.word.toLowerCase().startsWith(stem));
    }

    const sheet = $("wordSheetContent");
    const backdrop = $("wordSheetBackdrop");
    if (!sheet || !backdrop) return;

    const displayWord = entry ? entry.word : wordText;
    const bookmarked = isBookmarked(displayWord);

    sheet.innerHTML = `
      <div class="sheet-handle"></div>
      <div class="vocab-top">
        <div>
          <span class="vocab-word">${escapeHtml(displayWord)}</span>
          ${entry && entry.pos ? `<span class="vocab-pos">${escapeHtml(entry.pos)}</span>` : ""}
          <div class="vocab-ipa">${escapeHtml(entry ? entry.ipa : "Nhấn loa để nghe phát âm chuẩn")}</div>
        </div>
        <button class="icon-btn" id="sheetCloseBtn" aria-label="Đóng">✖️</button>
      </div>
      <div class="vocab-meaning" style="font-size:1.08rem; margin:10px 0;">
        💡 Nghĩa tiếng Việt: ${escapeHtml(entry ? entry.meaning : "Từ vựng trọng tâm trong bài học")}
      </div>
      ${entry && entry.exampleEn ? `
        <div class="vocab-example" style="margin-bottom:14px;">
          <div><strong>Ví dụ:</strong> ${escapeHtml(entry.exampleEn)}</div>
          <div style="color:var(--text-muted);">${escapeHtml(entry.exampleVi)}</div>
        </div>` : ""}
      <div class="btn-row">
        <button class="btn btn-primary" style="flex:1;" id="sheetSpeakBtn">🔊 Nghe đọc chậm (${state.speechRate.toFixed(2)}x)</button>
        <button class="btn btn-soft" id="sheetBookmarkBtn">${bookmarked ? "⭐ Đã lưu" : "☆ Lưu từ"}</button>
      </div>
    `;

    backdrop.classList.add("open");
    $("sheetCloseBtn").onclick = () => backdrop.classList.remove("open");
    $("sheetSpeakBtn").onclick = () => speakText(displayWord);
    $("sheetBookmarkBtn").onclick = () => {
      toggleBookmark(displayWord);
      openWordSheet(wordText);
    };
  }

  // ---------------- UNIT SWITCHER COMPONENT ----------------
  function renderUnitSwitcher() {
    const opts = DATA.units.map(u => {
      const sel = u.id === state.activeUnitId ? "selected" : "";
      return `<option value="${u.id}" ${sel}>${u.icon} ${u.shortTitle}: ${u.title} (${u.viTitle})</option>`;
    }).join("");
    return `
      <div class="unit-switcher-card">
        <select id="activeUnitSelect" class="unit-switcher-select" aria-label="Chọn bài học">${opts}</select>
      </div>
    `;
  }

  function bindUnitSwitcher() {
    const sel = $("activeUnitSelect");
    if (!sel) return;
    sel.onchange = () => {
      stopSpeaking();
      state.activeUnitId = sel.value;
      resetUnitSessionState();
      saveState();
      render();
    };
  }

  function resetUnitSessionState() {
    ui.readingAnswers = {};
    ui.readingSubmitted = false;
    ui.listeningBlankAnswers = {};
    ui.listeningBlankChecked = false;
    ui.listeningMcqAnswers = {};
    ui.listeningMcqSubmitted = false;
    ui.pronTargetIdx = 0;
    ui.pronResult = null;
    ui.speakTurnIdx = 0;
    ui.speakHistory = [];
    ui.speakLastFeedback = null;
    ui.exAnswers = {};
    ui.exReorderChips = {};
    ui.exSubmitted = false;
    ui.exOnlyWrongMode = false;
    ui.exLastWrongIds = [];
  }

  // ---------------- TAB 1: BÀI HỌC (UNITS & REVIEWS) ----------------
  function renderUnitsTab() {
    const completedCount = Object.keys(state.unitProgress).length;
    const totalCount = DATA.units.length;
    const overallPct = Math.round((completedCount / totalCount) * 100);

    const list = DATA.units.filter(u => {
      if (state.unitFilter === "unit") return u.type === "unit";
      if (state.unitFilter === "review") return u.type === "review";
      return true;
    });

    const cardsHtml = list.map(u => {
      const prog = state.unitProgress[u.id];
      const pct = prog && prog.total ? Math.round((prog.bestScore / prog.total) * 100) : 0;
      const isReview = u.type === "review";
      return `
        <article class="unit-card ${isReview ? "review-card" : ""}" style="border-left-color:${u.color};">
          <div class="unit-card-head">
            <div>
              <span class="unit-badge">${u.icon} ${escapeHtml(u.shortTitle)} ${prog ? `· Đạt ${prog.bestScore}/${prog.total}` : ""}</span>
              <h3 class="unit-title-en">${escapeHtml(u.title)}</h3>
              <p class="unit-title-vi">${escapeHtml(u.viTitle)}</p>
            </div>
          </div>
          <div class="unit-meta">
            <div>📘 <strong>Ngữ pháp:</strong> ${escapeHtml(u.grammarFocus)}</div>
            <div>🗣️ <strong>Phát âm:</strong> ${escapeHtml(u.pronunciationFocus)}</div>
          </div>
          <div class="progress-track" style="margin-bottom:10px;">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
          <div class="unit-actions-grid">
            <button class="mini-action-btn primary" data-jump-unit="${u.id}" data-jump-tab="practice" data-jump-sub="foundation">📘 Từ & Ngữ pháp</button>
            <button class="mini-action-btn" data-jump-unit="${u.id}" data-jump-tab="practice" data-jump-sub="reading">📖 Đọc & 🎧 Nghe</button>
            <button class="mini-action-btn" data-jump-unit="${u.id}" data-jump-tab="speak" data-jump-sub="pronunciation">🎙️ Phát âm & Nói</button>
            <button class="mini-action-btn" data-jump-unit="${u.id}" data-jump-tab="exercise" data-jump-sub="unit_ex">✍️ Sửa bài tập (${u.exercises.length})</button>
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="greeting-card">
        <h2 class="greeting-title">🌸 Chào Nguyễn Trà My!</h2>
        <p class="greeting-text">Hôm nay chúng mình học chậm từng chút một, chắc từng câu một nhé. Mỗi ngày tiến bộ 1% là giỏi lắm rồi!</p>
        <div style="margin-top:10px; font-size:0.86rem; font-weight:700; color:#0369A1;">
          Tiến độ lớp 11: ${completedCount}/${totalCount} chuyên đề (${overallPct}%) · ⭐ ${state.stars} sao
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%;"></div></div>
      </section>

      <div class="subtabs">
        <button class="subtab-btn ${state.unitFilter === "all" ? "active" : ""}" data-ufilter="all">Tất cả (14)</button>
        <button class="subtab-btn ${state.unitFilter === "unit" ? "active" : ""}" data-ufilter="unit">10 Units</button>
        <button class="subtab-btn ${state.unitFilter === "review" ? "active" : ""}" data-ufilter="review">4 Reviews</button>
      </div>

      ${cardsHtml}
    `;
  }

  function bindUnitsTab() {
    document.querySelectorAll("[data-ufilter]").forEach(btn => {
      btn.onclick = () => {
        state.unitFilter = btn.getAttribute("data-ufilter");
        saveState();
        render();
      };
    });
    document.querySelectorAll("[data-jump-unit]").forEach(btn => {
      btn.onclick = () => {
        stopSpeaking();
        const uid = btn.getAttribute("data-jump-unit");
        const tab = btn.getAttribute("data-jump-tab");
        const sub = btn.getAttribute("data-jump-sub");
        if (state.activeUnitId !== uid) {
          state.activeUnitId = uid;
          resetUnitSessionState();
        }
        state.activeTab = tab;
        if (tab === "practice") state.practiceSubtab = sub;
        if (tab === "speak") state.speakSubtab = sub;
        if (tab === "exercise") state.exerciseSubtab = sub;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  // ---------------- TAB 2: LUYỆN TẬP (NỀN TẢNG, ĐỌC, NGHE) ----------------
  function renderPracticeTab() {
    const u = getActiveUnit();
    let body = "";
    if (state.practiceSubtab === "foundation") body = renderFoundationSection(u);
    else if (state.practiceSubtab === "reading") body = renderReadingSection(u);
    else body = renderListeningSection(u);

    return `
      ${renderUnitSwitcher()}
      <div class="subtabs">
        <button class="subtab-btn ${state.practiceSubtab === "foundation" ? "active" : ""}" data-psub="foundation">📘 Nền tảng</button>
        <button class="subtab-btn ${state.practiceSubtab === "reading" ? "active" : ""}" data-psub="reading">📖 Luyện Đọc</button>
        <button class="subtab-btn ${state.practiceSubtab === "listening" ? "active" : ""}" data-psub="listening">🎧 Luyện Nghe</button>
      </div>
      ${body}
    `;
  }

  function renderFoundationSection(u) {
    const vocabHtml = (u.vocabulary || []).map((v, i) => {
      const saved = isBookmarked(v.word);
      return `
        <div class="vocab-item">
          <div class="vocab-top">
            <div style="min-width:0;">
              <span class="vocab-word">${escapeHtml(v.word)}</span>
              <span class="vocab-pos">${escapeHtml(v.pos)}</span>
              <div class="vocab-ipa">${escapeHtml(v.ipa)}</div>
            </div>
            <div class="vocab-actions">
              <button class="icon-btn" data-speak-text="${escapeHtml(v.word)}" title="Nghe đọc chậm">🔊</button>
              <button class="icon-btn ${saved ? "bookmarked" : ""}" data-bookmark-word="${escapeHtml(v.word)}" title="Lưu vào sổ cần học kỹ">${saved ? "⭐" : "☆"}</button>
            </div>
          </div>
          <div class="vocab-meaning">👉 ${escapeHtml(v.meaning)}</div>
          <div class="vocab-example">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <div><strong>EN:</strong> ${escapeHtml(v.exampleEn)}</div>
                <div style="color:var(--text-muted);"><strong>VI:</strong> ${escapeHtml(v.exampleVi)}</div>
              </div>
              <button class="icon-btn" style="min-width:42px;min-height:42px;font-size:1rem;" data-speak-text="${escapeHtml(v.exampleEn)}" title="Nghe câu ví dụ">🔈</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    const grammarHtml = (u.grammar || []).map(g => `
      <div class="grammar-box">
        <h3 class="card-title" style="color:var(--accent);">${escapeHtml(g.title)}</h3>
        <div class="formula-box">📌 Công thức:\n${escapeHtml(g.formula)}</div>
        <div class="signal-box">🔎 <strong>Dấu hiệu nhận biết:</strong> ${escapeHtml(g.signals)}</div>
        <p style="margin:0 0 10px; white-space:pre-line;">${escapeHtml(g.explanationVi)}</p>
        ${(g.examples || []).map(ex => `
          <div class="vocab-example" style="margin-bottom:8px; display:flex; justify-content:space-between; gap:8px;">
            <div>
              <div><strong>Ví dụ:</strong> ${escapeHtml(ex.en)}</div>
              <div style="color:var(--text-muted);">${escapeHtml(ex.vi)}</div>
            </div>
            <button class="icon-btn" style="min-width:42px;min-height:42px;" data-speak-text="${escapeHtml(ex.en)}">🔊</button>
          </div>
        `).join("")}
        <div class="mistake-warn-box">⚠️ <strong>Mẹo tránh lỗi sai:</strong> ${escapeHtml(g.commonMistakes)}</div>
      </div>
    `).join("");

    return `
      <section class="card">
        <span class="section-label">Ngữ pháp cầm tay chỉ việc</span>
        ${grammarHtml}
      </section>
      <section class="card">
        <span class="section-label">Từ vựng trọng tâm (${u.vocabulary.length} từ)</span>
        <p style="margin:0 0 12px; font-size:0.9rem; color:var(--text-muted);">
          Chạm nút 🔊 để nghe đọc chậm (${state.speechRate.toFixed(2)}x), chạm ☆ để lưu từ khó vào Sổ cần học kỹ của Trà My nhé!
        </p>
        ${vocabHtml}
      </section>
    `;
  }

  function formatReadingTextWithTapWords(enText) {
    const safe = escapeHtml(enText);
    return safe.replace(/\*\*(.+?)\*\*/g, (_, word) => {
      return `<span class="tap-word" data-tap-word="${word}">${word}</span>`;
    });
  }

  function renderReadingSection(u) {
    const r = u.reading;
    const sentencesHtml = r.sentences.map((s, idx) => `
      <div class="reading-sentence" id="read-sent-${idx}">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
          <div class="reading-en">${formatReadingTextWithTapWords(s.en)}</div>
          <button class="icon-btn" style="min-width:42px;min-height:42px;font-size:0.95rem;" data-speak-text="${escapeHtml(cleanTextForSpeech(s.en))}" title="Đọc riêng câu này">🔊</button>
        </div>
        ${ui.showReadingVi ? `<div class="reading-vi">🇻🇳 ${escapeHtml(s.vi)}</div>` : ""}
      </div>
    `).join("");

    const questionsHtml = r.questions.map((q, qi) => {
      const picked = ui.readingAnswers[qi];
      const submitted = ui.readingSubmitted;
      const letters = ["A", "B", "C", "D"];
      const optsHtml = q.options.map((opt, oi) => {
        let cls = "";
        if (submitted) {
          if (oi === q.answer) cls = "correct";
          else if (picked === oi && oi !== q.answer) cls = "wrong";
        } else if (picked === oi) {
          cls = "selected";
        }
        return `
          <button class="option-card ${cls}" data-read-q="${qi}" data-read-opt="${oi}">
            <span class="option-letter">${letters[oi]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join("");

      let fb = "";
      if (submitted) {
        const isOk = picked === q.answer;
        fb = `
          <div class="feedback-card ${isOk ? "feedback-correct" : "feedback-wrong"}">
            <strong>${isOk ? "✅ Chính xác! Trà My đọc hiểu rất tốt!" : "💛 Chưa đúng một chút rồi, cùng xem dẫn chứng nhé:"}</strong>
            <div style="margin-top:6px;">📍 <strong>Dẫn chứng:</strong> ${escapeHtml(q.evidence)}</div>
            <div style="margin-top:4px;">💡 <strong>Giải thích:</strong> ${escapeHtml(q.explainVi)}</div>
          </div>
        `;
      }

      return `
        <div class="card" style="margin-bottom:12px;">
          <div style="font-weight:800; margin-bottom:6px;">Câu ${qi + 1}: ${escapeHtml(q.q)}</div>
          <div class="option-list">${optsHtml}</div>
          ${fb}
        </div>
      `;
    }).join("");

    return `
      <section class="card">
        <span class="section-label">Bài đọc hiểu · ${escapeHtml(u.shortTitle)}</span>
        <h3 class="card-title">${escapeHtml(r.title)}</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
          💡 Mẹo: Chạm vào các <strong>từ in đậm nền xanh</strong> để xem nghĩa, phiên âm IPA và nghe đọc chậm ngay lập tức!
        </p>
        <div class="btn-row" style="margin-bottom:12px;">
          <button class="btn btn-primary" style="flex:1;" id="readPlayAllBtn">🔊 Nghe đọc mẫu cả bài</button>
          <button class="btn btn-soft" id="toggleReadingViBtn">${ui.showReadingVi ? "👁️ Ẩn dịch Việt" : "🇻🇳 Hiện dịch Việt"}</button>
        </div>
        <div>${sentencesHtml}</div>
      </section>

      <section>
        <h3 class="card-title" style="padding:0 4px;">📝 Câu hỏi đọc hiểu</h3>
        ${questionsHtml}
        <button class="btn btn-success btn-full" id="submitReadingBtn">✅ Chấm điểm bài đọc</button>
      </section>
    `;
  }

  function renderListeningSection(u) {
    const l = u.listening;
    const scriptHtml = l.script.map((line, i) => `
      <div class="script-line" id="listen-line-${i}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <strong>${escapeHtml(line.speaker)}:</strong>
            ${ui.showTranscript
              ? `<div>${escapeHtml(line.en)}</div><div style="color:var(--primary-dark); font-size:0.88rem; margin-top:4px;">🇻🇳 ${escapeHtml(line.vi)}</div>`
              : `<div style="color:var(--text-muted); font-size:0.88rem;"><em>(Đang ẩn lời thoại — bấm nút loa bên phải để nghe câu ${i + 1})</em></div>`}
          </div>
          <button class="icon-btn" style="min-width:44px;min-height:44px;" data-speak-text="${escapeHtml(line.en)}" title="Nghe riêng câu này">🔊</button>
        </div>
      </div>
    `).join("");

    const blanksHtml = l.fillBlanks.map((b, bi) => {
      const val = ui.listeningBlankAnswers[bi] || "";
      let fb = "";
      if (ui.listeningBlankChecked) {
        const ok = val.trim().toLowerCase() === b.answer.toLowerCase();
        fb = ok
          ? `<div class="feedback-card feedback-correct">✅ Đúng rồi! Từ cần điền là <strong>${escapeHtml(b.answer)}</strong>.</div>`
          : `<div class="feedback-card feedback-wrong">💛 Đáp án đúng là <strong style="color:var(--success);">${escapeHtml(b.answer)}</strong> (Nghĩa câu: ${escapeHtml(b.vi)}). Em nghe lại câu mẫu để quen tai nhé!</div>`;
      }
      return `
        <div class="card" style="margin-bottom:10px;">
          <div style="font-weight:700;">Câu ${bi + 1}: ${escapeHtml(b.sentence)}</div>
          <div style="font-size:0.86rem; color:var(--text-muted); margin-top:3px;">🇻🇳 ${escapeHtml(b.vi)}</div>
          <input type="text" class="blank-input" data-blank-idx="${bi}" value="${escapeHtml(val)}" placeholder="Nghe và gõ từ còn thiếu..." autocomplete="off" />
          <div class="btn-row">
            <button class="btn btn-soft" style="min-height:42px; font-size:0.85rem;" data-hint-blank="${bi}">💡 Gợi ý chữ cái đầu</button>
            <button class="btn btn-soft" style="min-height:42px; font-size:0.85rem;" data-speak-text="${escapeHtml(b.sentence.replace("___", b.answer))}">🔊 Nghe chậm câu này</button>
          </div>
          ${fb}
        </div>
      `;
    }).join("");

    const mcqsHtml = l.questions.map((q, qi) => {
      const picked = ui.listeningMcqAnswers[qi];
      const submitted = ui.listeningMcqSubmitted;
      const letters = ["A", "B", "C", "D"];
      const opts = q.options.map((opt, oi) => {
        let cls = "";
        if (submitted) {
          if (oi === q.answer) cls = "correct";
          else if (picked === oi) cls = "wrong";
        } else if (picked === oi) cls = "selected";
        return `
          <button class="option-card ${cls}" data-listen-q="${qi}" data-listen-opt="${oi}">
            <span class="option-letter">${letters[oi]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join("");

      const fb = submitted ? `
        <div class="feedback-card ${picked === q.answer ? "feedback-correct" : "feedback-wrong"}">
          <strong>${picked === q.answer ? "✅ Tuyệt vời! Trà My nghe rất chuẩn!" : "💛 Không sao đâu, xem giải thích nhé:"}</strong>
          <div style="margin-top:4px;">💡 ${escapeHtml(q.explainVi)}</div>
        </div>` : "";

      return `
        <div class="card" style="margin-bottom:10px;">
          <div style="font-weight:800;">Câu ${qi + 1}: ${escapeHtml(q.q)}</div>
          <div class="option-list">${opts}</div>
          ${fb}
        </div>
      `;
    }).join("");

    return `
      <section class="card">
        <span class="section-label">Bài luyện nghe · ${escapeHtml(u.shortTitle)}</span>
        <h3 class="card-title">🎧 ${escapeHtml(l.title)}</h3>
        <div style="background:var(--primary-light); padding:10px 12px; border-radius:12px; margin-bottom:12px;">
          <div style="font-size:0.88rem; font-weight:800; color:var(--primary-dark); margin-bottom:6px;">
            Tốc độ đang phát: <span id="inlineSpeedBadge">${state.speechRate.toFixed(2)}x (${getSpeedLabel(state.speechRate)})</span>
          </div>
          <div class="btn-row">
            <button class="btn btn-soft" style="flex:1; min-height:44px;" id="inlineSlowerBtn">🐢 Chậm hơn</button>
            <button class="btn btn-soft" style="flex:1; min-height:44px;" id="inlineFasterBtn">🐇 Nhanh hơn</button>
          </div>
        </div>
        <div class="btn-row" style="margin-bottom:12px;">
          <button class="btn btn-primary" style="flex:1;" id="listenPlayAllBtn">▶️ Nghe cả bài</button>
          <button class="btn btn-soft" id="toggleTranscriptBtn">${ui.showTranscript ? "🙈 Ẩn lời thoại" : "📜 Hiện lời thoại Anh-Việt"}</button>
        </div>
        <div>${scriptHtml}</div>
      </section>

      <section>
        <h3 class="card-title" style="padding:0 4px;">✏️ Nghe và điền từ còn thiếu</h3>
        ${blanksHtml}
        <button class="btn btn-primary btn-full" id="checkBlanksBtn" style="margin-bottom:18px;">✅ Kiểm tra điền từ</button>

        <h3 class="card-title" style="padding:0 4px;">🎯 Trắc nghiệm nghe hiểu</h3>
        ${mcqsHtml}
        <button class="btn btn-success btn-full" id="submitListenMcqBtn">✅ Chấm điểm trắc nghiệm nghe</button>
      </section>
    `;
  }

  function bindPracticeTab() {
    bindUnitSwitcher();
    const u = getActiveUnit();

    document.querySelectorAll("[data-psub]").forEach(btn => {
      btn.onclick = () => {
        stopSpeaking();
        state.practiceSubtab = btn.getAttribute("data-psub");
        saveState();
        render();
      };
    });

    document.querySelectorAll("[data-speak-text]").forEach(btn => {
      btn.onclick = () => speakText(btn.getAttribute("data-speak-text"));
    });

    document.querySelectorAll("[data-bookmark-word]").forEach(btn => {
      btn.onclick = () => {
        toggleBookmark(btn.getAttribute("data-bookmark-word"));
        render();
      };
    });

    // Reading bindings
    document.querySelectorAll("[data-tap-word]").forEach(el => {
      el.onclick = () => openWordSheet(el.getAttribute("data-tap-word"));
    });

    const playRead = $("readPlayAllBtn");
    if (playRead) {
      playRead.onclick = () => speakSentenceSequence(u.reading.sentences.map(s => s.en), "read-sent-");
    }
    const togVi = $("toggleReadingViBtn");
    if (togVi) {
      togVi.onclick = () => { ui.showReadingVi = !ui.showReadingVi; render(); };
    }
    document.querySelectorAll("[data-read-q]").forEach(btn => {
      btn.onclick = () => {
        if (ui.readingSubmitted) return;
        const qi = Number(btn.getAttribute("data-read-q"));
        const oi = Number(btn.getAttribute("data-read-opt"));
        ui.readingAnswers[qi] = oi;
        render();
      };
    });
    const subRead = $("submitReadingBtn");
    if (subRead) {
      subRead.onclick = () => {
        ui.readingSubmitted = true;
        const total = u.reading.questions.length;
        let correct = 0;
        u.reading.questions.forEach((q, i) => { if (ui.readingAnswers[i] === q.answer) correct++; });
        const pct = Math.round((correct / total) * 100);
        recordSkillScore("reading", pct);
        addStars(correct > 0 ? correct * 2 : 1, `Bài đọc ${u.shortTitle}: ${correct}/${total} câu đúng!`);
        render();
      };
    }

    // Listening bindings
    const playListen = $("listenPlayAllBtn");
    if (playListen) {
      playListen.onclick = () => speakSentenceSequence(u.listening.script.map(s => s.en), "listen-line-");
    }
    const togTrans = $("toggleTranscriptBtn");
    if (togTrans) {
      togTrans.onclick = () => { ui.showTranscript = !ui.showTranscript; render(); };
    }
    const inSlow = $("inlineSlowerBtn");
    if (inSlow) inSlow.onclick = () => setSpeechRate(state.speechRate - 0.05);
    const inFast = $("inlineFasterBtn");
    if (inFast) inFast.onclick = () => setSpeechRate(state.speechRate + 0.05);

    document.querySelectorAll("[data-blank-idx]").forEach(inp => {
      inp.oninput = () => {
        ui.listeningBlankAnswers[Number(inp.getAttribute("data-blank-idx"))] = inp.value;
      };
    });
    document.querySelectorAll("[data-hint-blank]").forEach(btn => {
      btn.onclick = () => {
        const bi = Number(btn.getAttribute("data-hint-blank"));
        const item = u.listening.fillBlanks[bi];
        ui.listeningBlankAnswers[bi] = item.hint;
        showToast(`💡 Gợi ý: Từ bắt đầu bằng chữ "${item.hint}" (${item.answer.length} chữ cái)`);
        render();
      };
    });
    const chkBlanks = $("checkBlanksBtn");
    if (chkBlanks) {
      chkBlanks.onclick = () => {
        ui.listeningBlankChecked = true;
        let ok = 0;
        u.listening.fillBlanks.forEach((b, i) => {
          if ((ui.listeningBlankAnswers[i] || "").trim().toLowerCase() === b.answer.toLowerCase()) ok++;
        });
        addStars(ok > 0 ? ok * 2 : 1, `Nghe điền từ: ${ok}/${u.listening.fillBlanks.length} đúng!`);
        render();
      };
    }
    document.querySelectorAll("[data-listen-q]").forEach(btn => {
      btn.onclick = () => {
        if (ui.listeningMcqSubmitted) return;
        ui.listeningMcqAnswers[Number(btn.getAttribute("data-listen-q"))] = Number(btn.getAttribute("data-listen-opt"));
        render();
      };
    });
    const subL = $("submitListenMcqBtn");
    if (subL) {
      subL.onclick = () => {
        ui.listeningMcqSubmitted = true;
        const total = u.listening.questions.length;
        let ok = 0;
        u.listening.questions.forEach((q, i) => { if (ui.listeningMcqAnswers[i] === q.answer) ok++; });
        recordSkillScore("listening", Math.round((ok / total) * 100));
        addStars(ok > 0 ? ok * 2 : 1, `Nghe hiểu ${u.shortTitle}: ${ok}/${total} đúng!`);
        render();
      };
    }
  }

  // ---------------- TAB 3: PHÁT ÂM & LUYỆN NÓI (MICRO ANDROID CHROME) ----------------
  function getPronTargets(u) {
    const p = u.pronunciation;
    const list = [];
    (p.words || []).forEach(w => list.push({ text: cleanTextForSpeech(w.word.replace(/\(.*?\)/g, "")), display: w.word, ipa: w.ipa, vi: w.vi, kind: "Từ / Cụm từ" }));
    (p.sentences || []).forEach(s => list.push({ text: cleanTextForSpeech(s.en), display: s.en, ipa: s.ipa, vi: s.vi, kind: "Câu luyện đọc" }));
    return list;
  }

  function normalizeWords(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[.,!?;:"'()↗↘]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean);
  }

  function gradePronunciation(targetText, spokenText) {
    const targetWords = normalizeWords(targetText);
    const spokenWords = normalizeWords(spokenText);
    const spokenSet = new Set(spokenWords);

    let matched = 0;
    const graded = targetWords.map((tw, idx) => {
      const ok = spokenSet.has(tw) || (spokenWords[idx] && levenshtein(tw, spokenWords[idx]) <= 1);
      if (ok) matched++;
      return { word: tw, ok };
    });
    const score = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 0;
    return { score, graded, spokenText };
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[m][n];
  }

  function startSpeechRecognition(onResult, onEnd, onError) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast("⚠️ Trình duyệt này chưa hỗ trợ Micro. Hãy mở bằng Google Chrome nhé!");
      if (onError) onError("not-supported");
      return null;
    }
    stopSpeaking();
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      onResult(text);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed") {
        showToast("🎙️ Bé hãy bấm 'Cho phép' (Allow) Micro trên Chrome nhé!");
      } else if (e.error === "no-speech") {
        showToast("🎙️ Chưa nghe thấy giọng Trà My, bé nói to hơn một chút rồi thử lại nhé!");
      } else {
        showToast(`🎙️ Lỗi Micro (${e.error}). Bé thử bấm lại nhé!`);
      }
      if (onError) onError(e.error);
    };
    rec.onend = () => { if (onEnd) onEnd(); };
    try {
      rec.start();
      return rec;
    } catch (err) {
      if (onError) onError(err.message);
      return null;
    }
  }

  function renderSpeakTab() {
    const u = getActiveUnit();
    const body = state.speakSubtab === "pronunciation" ? renderPronunciationSection(u) : renderSpeakingDialogueSection(u);
    return `
      ${renderUnitSwitcher()}
      <div class="subtabs">
        <button class="subtab-btn ${state.speakSubtab === "pronunciation" ? "active" : ""}" data-ssub="pronunciation">🗣️ Phát âm (Micro)</button>
        <button class="subtab-btn ${state.speakSubtab === "speaking" ? "active" : ""}" data-ssub="speaking">💬 Luyện Nói (Gia sư)</button>
      </div>
      ${body}
    `;
  }

  function renderPronunciationSection(u) {
    const p = u.pronunciation;
    const targets = getPronTargets(u);
    if (ui.pronTargetIdx >= targets.length) ui.pronTargetIdx = 0;
    const current = targets[ui.pronTargetIdx];

    const listBtns = targets.map((t, idx) => `
      <button class="option-card ${idx === ui.pronTargetIdx ? "selected" : ""}" data-pron-idx="${idx}" style="justify-content:space-between;">
        <div style="min-width:0;">
          <div style="font-size:0.75rem; color:var(--accent); font-weight:800;">${escapeHtml(t.kind)} #${idx + 1}</div>
          <div style="font-weight:800;">${escapeHtml(t.display)}</div>
          <div style="font-size:0.84rem; color:var(--text-muted);">${escapeHtml(t.ipa)} · ${escapeHtml(t.vi)}</div>
        </div>
        <span style="font-size:1.25rem;">🔊</span>
      </button>
    `).join("");

    let resultHtml = "";
    if (ui.pronResult) {
      const r = ui.pronResult;
      const praise = r.score >= 85
        ? "🌟 Xuất sắc quá Nguyễn Trà My ơi! Em đọc rất rõ ràng và chuẩn xác!"
        : r.score >= 60
        ? "👏 Giỏi lắm Trà My! Em chỉ cần chạm vào các từ màu đỏ để nghe lại mẫu chậm rồi đọc thêm 1 lần nữa là hoàn hảo!"
        : "💛 Cố lên Trà My nhé! Em bấm nghe mẫu chậm 0.75x rồi đọc từng từ một thật chậm thôi!";
      const wordsChips = r.graded.map(g => `
        <button class="graded-word ${g.ok ? "ok" : "bad"}" data-speak-text="${escapeHtml(g.word)}" title="Chạm để nghe lại từ này">
          ${escapeHtml(g.word)} ${g.ok ? "✓" : "🔊"}
        </button>
      `).join("");

      resultHtml = `
        <div class="feedback-card ${r.score >= 70 ? "feedback-correct" : "feedback-wrong"}" style="text-align:left;">
          <div style="font-size:1.1rem; font-weight:900;">🎯 Điểm phát âm: ${r.score}%</div>
          <div style="margin:6px 0;">${praise}</div>
          <div style="font-size:0.88rem; color:var(--text-muted);">Máy nghe được em đọc: <em>"${escapeHtml(r.spokenText)}"</em></div>
          <div style="font-size:0.85rem; margin-top:8px; font-weight:700;">Chấm từng từ (chạm vào từ màu đỏ để nghe chậm lại):</div>
          <div class="word-grade-wrap">${wordsChips}</div>
        </div>
      `;
    }

    return `
      <section class="card">
        <span class="section-label">Quy tắc phát âm · ${escapeHtml(u.shortTitle)}</span>
        <h3 class="card-title">${escapeHtml(p.ruleTitle)}</h3>
        <p style="margin:0 0 10px; white-space:pre-line;">${escapeHtml(p.explanationVi)}</p>
        <div class="signal-box">👄 <strong>Mẹo đặt môi & lưỡi:</strong> ${escapeHtml(p.mouthTip)}</div>
      </section>

      <section class="card">
        <span class="section-label">Phòng luyện giọng Micro cho Nguyễn Trà My</span>
        <div style="background:var(--bg-soft); border-radius:14px; padding:14px; border:1.5px solid var(--border); margin-bottom:10px;">
          <div style="font-size:0.82rem; font-weight:800; color:var(--accent);">${escapeHtml(current.kind)} đang luyện:</div>
          <div style="font-size:1.22rem; font-weight:900; color:var(--primary-dark); margin:4px 0;">${escapeHtml(current.display)}</div>
          <div style="font-size:0.9rem; color:var(--text-muted);">${escapeHtml(current.ipa)}</div>
          <div style="font-size:0.92rem; margin-top:4px;">🇻🇳 ${escapeHtml(current.vi)}</div>
          <div class="btn-row" style="margin-top:10px;">
            <button class="btn btn-outline" style="flex:1; min-height:46px;" id="pronListenModelBtn">🔊 Nghe mẫu (${state.speechRate.toFixed(2)}x)</button>
            <button class="btn btn-soft" style="min-height:46px;" id="pronNextTargetBtn">Câu tiếp ➡️</button>
          </div>
        </div>

        <div class="mic-zone">
          <button class="mic-btn-big ${ui.pronListening ? "listening" : ""}" id="pronMicBtn" aria-label="Chạm để đọc">🎙️</button>
          <div style="margin-top:10px; font-weight:800; color:${ui.pronListening ? "var(--error)" : "var(--primary-dark)"};">
            ${ui.pronListening ? "🌊 Đang nghe bé Trà My đọc..." : "Chạm nút Micro để đọc & chấm điểm ngay"}
          </div>
          <div class="btn-row" style="justify-content:center; margin-top:12px;">
            <button class="btn btn-soft" style="min-height:44px; font-size:0.86rem;" id="recordVoiceBtn">
              ${ui.isRecording ? "⏹️ Dừng ghi âm" : "🔴 Ghi âm & Nghe lại giọng mình"}
            </button>
          </div>
          ${ui.recordedAudioUrl ? `
            <div style="margin-top:10px;">
              <div style="font-size:0.84rem; font-weight:700; margin-bottom:4px;">🎧 Bản ghi giọng của Trà My:</div>
              <audio controls src="${ui.recordedAudioUrl}" style="width:100%; height:42px;"></audio>
            </div>` : ""}
          ${resultHtml}
        </div>
      </section>

      <section class="card">
        <h3 class="card-title">📋 Chọn từ hoặc câu để luyện (${targets.length} mục)</h3>
        <div class="option-list">${listBtns}</div>
      </section>
    `;
  }

  function renderSpeakingDialogueSection(u) {
    const sp = u.speaking;
    const turns = sp.turns || [];
    const doneAll = ui.speakTurnIdx >= turns.length;
    const current = turns[Math.min(ui.speakTurnIdx, turns.length - 1)];

    const historyHtml = ui.speakHistory.map(h => `
      <div class="chat-bubble chat-tutor">
        <strong>👩‍🏫 Gia sư:</strong> ${escapeHtml(h.tutorEn)}
        <div style="font-size:0.85rem; opacity:0.85;">${escapeHtml(h.tutorVi)}</div>
      </div>
      <div class="chat-bubble chat-student">
        <strong>🌸 Trà My:</strong> ${escapeHtml(h.studentText)}
        <div style="font-size:0.85rem; color:var(--success); margin-top:4px;">${escapeHtml(h.feedback)}</div>
      </div>
    `).join("");

    return `
      <section class="card">
        <span class="section-label">Hội thoại 1-1 · ${escapeHtml(u.shortTitle)}</span>
        <h3 class="card-title">💬 ${escapeHtml(sp.scenarioTitle)}</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin:0 0 12px;">
          Đừng ngại nói sai nhé Trà My! Có sẵn 3 nấc trợ giúp dịu dàng ngay bên dưới cho em luyện từng bước một.
        </p>

        ${historyHtml}

        ${doneAll ? `
          <div class="feedback-card feedback-correct">
            <strong>🎉 Chúc mừng Nguyễn Trà My đã hoàn thành trọn vẹn bài hội thoại ${escapeHtml(u.shortTitle)}!</strong>
            <div style="margin-top:8px;">Em nói rất dũng cảm và tiến bộ rồi đấy!</div>
            <button class="btn btn-primary btn-full" style="margin-top:12px;" id="speakRestartBtn">🔄 Luyện hội thoại lại từ đầu</button>
          </div>
        ` : `
          <div class="chat-bubble chat-tutor">
            <div style="display:flex; justify-content:space-between; gap:8px;">
              <div>
                <strong>👩‍🏫 Gia sư (Lượt ${ui.speakTurnIdx + 1}/${turns.length}):</strong>
                <div style="font-weight:700; margin-top:3px;">${escapeHtml(current.tutorEn)}</div>
                <div style="font-size:0.88rem; opacity:0.9; margin-top:2px;">🇻🇳 ${escapeHtml(current.tutorVi)}</div>
              </div>
              <button class="icon-btn" style="min-width:44px;min-height:44px;" data-speak-text="${escapeHtml(current.tutorEn)}">🔊</button>
            </div>
          </div>

          <div class="scaffold-box">
            <div class="btn-row" style="margin-bottom:8px;">
              <button class="btn btn-soft" style="flex:1; min-height:42px; font-size:0.82rem;" id="toggleL1Btn">${ui.speakShowL1 ? "✅ Nấc 1: Khung câu" : "💡 Nấc 1: Khung câu"}</button>
              <button class="btn btn-soft" style="flex:1; min-height:42px; font-size:0.82rem;" id="toggleL2Btn">${ui.speakShowL2 ? "✅ Nấc 2: Câu mẫu" : "🌟 Nấc 2: Câu mẫu"}</button>
            </div>
            ${ui.speakShowL1 ? `<div style="margin-bottom:8px;">🧩 <strong>Nấc 1 (Ghép từ vào chỗ trống):</strong><br/>${escapeHtml(current.level1Frame)}</div>` : ""}
            ${ui.speakShowL2 ? `
              <div style="background:#FFFFFF; padding:10px; border-radius:10px; border:1px solid #FDE68A;">
                <div>🌟 <strong>Nấc 2 (Câu trả lời mẫu):</strong> ${escapeHtml(current.level2ModelEn)}</div>
                <div style="font-size:0.86rem; color:var(--text-muted); margin-top:2px;">🇻🇳 ${escapeHtml(current.level2ModelVi)}</div>
                <button class="btn btn-outline" style="margin-top:8px; min-height:42px; font-size:0.84rem; width:100%;" data-speak-text="${escapeHtml(current.level2ModelEn)}">🔊 Nghe mẫu chậm trước khi nói (${state.speechRate.toFixed(2)}x)</button>
              </div>` : ""}
          </div>

          <div class="mic-zone">
            <div style="font-weight:800; color:var(--accent); margin-bottom:8px;">🎤 Nấc 3: Nói câu trả lời của Trà My</div>
            <button class="mic-btn-big ${ui.speakListening ? "listening" : ""}" id="speakMicBtn">🎙️</button>
            <div style="margin-top:8px; font-weight:700; font-size:0.9rem;">
              ${ui.speakListening ? "🌊 Đang nghe bé Trà My nói..." : "Chạm Micro để trả lời bằng tiếng Anh"}
            </div>
            <div style="margin-top:12px; text-align:left;">
              <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:4px;">Hoặc gõ câu trả lời nếu chỗ em đang ồn:</div>
              <div style="display:flex; gap:6px;">
                <input type="text" id="speakManualInput" class="blank-input" style="margin:0; flex:1;" placeholder="Gõ câu trả lời tiếng Anh..." />
                <button class="btn btn-primary" style="min-height:48px;" id="speakSendTextBtn">Gửi</button>
              </div>
            </div>
            ${ui.speakLastFeedback ? `
              <div class="feedback-card feedback-correct" style="text-align:left;">
                <div><strong>🌸 Câu Trà My vừa nói:</strong> "${escapeHtml(ui.speakLastFeedback.spoken)}"</div>
                <div style="margin-top:6px;">${escapeHtml(ui.speakLastFeedback.msg)}</div>
                <button class="btn btn-success btn-full" style="margin-top:10px;" id="speakNextTurnBtn">➡️ Chuyển sang câu tiếp theo</button>
              </div>` : ""}
          </div>
        `}
      </section>
    `;
  }

  function evaluateSpeakingReply(turn, spoken) {
    const words = normalizeWords(spoken);
    const kws = (turn.keywords || []).map(k => k.toLowerCase());
    const hit = kws.filter(k => spoken.toLowerCase().includes(k));
    const notes = [];
    if (words.length < 4) notes.push("Em có thể mở rộng thành câu đầy đủ chủ ngữ + động từ cho hay hơn nhé.");
    if (/\bi\s+is\b/i.test(spoken)) notes.push("Chú ý nhỏ: 'I' đi với 'am' (I am...), không dùng 'I is' nhé.");
    if (/\bshould\s+to\b/i.test(spoken)) notes.push("Chú ý nhỏ: sau 'should' dùng động từ nguyên mẫu không 'to'.");

    let msg = "";
    if (hit.length >= 2 && words.length >= 5) {
      msg = `🌟 Tuyệt vời quá Trà My! Em dùng đúng từ khóa chủ đề (${hit.slice(0, 3).join(", ")}) và trả lời rất tự nhiên! ${notes.join(" ")}`;
      recordSkillScore("speaking", 95);
      addStars(3, "Luyện nói rất tự tin!");
    } else if (words.length >= 3) {
      msg = `👏 Khá lắm Trà My! Ý em nói rất rõ rồi. ${notes.length ? notes.join(" ") : `Em có thể tham khảo thêm câu mẫu: "${turn.level2ModelEn}" để câu mượt hơn nhé!`}`;
      recordSkillScore("speaking", 80);
      addStars(2, "Hoàn thành lượt nói!");
    } else {
      msg = `💛 Em đã mạnh dạn mở lời là giỏi rồi! Thử đọc chậm theo Nấc 2: "${turn.level2ModelEn}" nhé!`;
      recordSkillScore("speaking", 65);
      addStars(1, "Cố gắng luyện nói!");
    }
    return { spoken, msg };
  }

  function bindSpeakTab() {
    bindUnitSwitcher();
    const u = getActiveUnit();

    document.querySelectorAll("[data-ssub]").forEach(btn => {
      btn.onclick = () => {
        stopSpeaking();
        state.speakSubtab = btn.getAttribute("data-ssub");
        saveState();
        render();
      };
    });

    document.querySelectorAll("[data-speak-text]").forEach(btn => {
      btn.onclick = () => speakText(btn.getAttribute("data-speak-text"));
    });

    // Pronunciation bindings
    const targets = getPronTargets(u);
    document.querySelectorAll("[data-pron-idx]").forEach(btn => {
      btn.onclick = () => {
        ui.pronTargetIdx = Number(btn.getAttribute("data-pron-idx"));
        ui.pronResult = null;
        speakText(targets[ui.pronTargetIdx].text);
        render();
      };
    });
    const listenModel = $("pronListenModelBtn");
    if (listenModel) listenModel.onclick = () => speakText(targets[ui.pronTargetIdx].text);
    const nextT = $("pronNextTargetBtn");
    if (nextT) {
      nextT.onclick = () => {
        ui.pronTargetIdx = (ui.pronTargetIdx + 1) % targets.length;
        ui.pronResult = null;
        render();
      };
    }

    const pronMic = $("pronMicBtn");
    if (pronMic) {
      pronMic.onclick = () => {
        if (ui.pronListening) return;
        ui.pronListening = true;
        render();
        startSpeechRecognition(
          (spoken) => {
            const res = gradePronunciation(targets[ui.pronTargetIdx].text, spoken);
            ui.pronResult = res;
            recordSkillScore("pronunciation", res.score);
            if (res.score >= 80) addStars(3, `Phát âm đạt ${res.score}%!`);
            else addStars(1, "Đã luyện đọc bằng Micro!");
          },
          () => { ui.pronListening = false; render(); },
          () => { ui.pronListening = false; render(); }
        );
      };
    }

    const recBtn = $("recordVoiceBtn");
    if (recBtn) {
      recBtn.onclick = async () => {
        if (ui.isRecording && ui.mediaRecorder) {
          ui.mediaRecorder.stop();
          ui.isRecording = false;
          render();
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          showToast("Thiết bị chưa hỗ trợ ghi âm trên trình duyệt này.");
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          ui.recordedChunks = [];
          const mr = new MediaRecorder(stream);
          ui.mediaRecorder = mr;
          mr.ondataavailable = (e) => { if (e.data.size > 0) ui.recordedChunks.push(e.data); };
          mr.onstop = () => {
            const blob = new Blob(ui.recordedChunks, { type: "audio/webm" });
            if (ui.recordedAudioUrl) URL.revokeObjectURL(ui.recordedAudioUrl);
            ui.recordedAudioUrl = URL.createObjectURL(blob);
            stream.getTracks().forEach(t => t.stop());
            showToast("🎧 Đã lưu bản ghi giọng của Trà My! Bấm nút Play để nghe lại.");
            render();
          };
          mr.start();
          ui.isRecording = true;
          showToast("🔴 Đang ghi âm giọng Trà My...");
          render();
        } catch {
          showToast("🎙️ Bé hãy cấp quyền Micro để ghi âm nhé!");
        }
      };
    }

    // Speaking dialogue bindings
    const l1 = $("toggleL1Btn");
    if (l1) l1.onclick = () => { ui.speakShowL1 = !ui.speakShowL1; render(); };
    const l2 = $("toggleL2Btn");
    if (l2) l2.onclick = () => { ui.speakShowL2 = !ui.speakShowL2; render(); };
    const rstSp = $("speakRestartBtn");
    if (rstSp) {
      rstSp.onclick = () => {
        ui.speakTurnIdx = 0;
        ui.speakHistory = [];
        ui.speakLastFeedback = null;
        render();
      };
    }

    const turns = u.speaking.turns || [];
    const currentTurn = turns[ui.speakTurnIdx];

    const spMic = $("speakMicBtn");
    if (spMic && currentTurn) {
      spMic.onclick = () => {
        if (ui.speakListening) return;
        ui.speakListening = true;
        render();
        startSpeechRecognition(
          (spoken) => { ui.speakLastFeedback = evaluateSpeakingReply(currentTurn, spoken); },
          () => { ui.speakListening = false; render(); },
          () => { ui.speakListening = false; render(); }
        );
      };
    }

    const spSend = $("speakSendTextBtn");
    if (spSend && currentTurn) {
      spSend.onclick = () => {
        const inp = $("speakManualInput");
        const val = (inp ? inp.value : "").trim();
        if (!val) { showToast("Bé hãy gõ câu trả lời tiếng Anh nhé!"); return; }
        ui.speakLastFeedback = evaluateSpeakingReply(currentTurn, val);
        render();
      };
    }

    const spNext = $("speakNextTurnBtn");
    if (spNext && currentTurn && ui.speakLastFeedback) {
      spNext.onclick = () => {
        ui.speakHistory.push({
          tutorEn: currentTurn.tutorEn,
          tutorVi: currentTurn.tutorVi,
          studentText: ui.speakLastFeedback.spoken,
          feedback: ui.speakLastFeedback.msg
        });
        ui.speakTurnIdx++;
        ui.speakLastFeedback = null;
        render();
      };
    }
  }

  // ---------------- TAB 4: SỬA BÀI TẬP CHI TIẾT & TỰ KIỂM TRA BTVN ----------------
  function normalizeCompare(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/[.?!]+$/, "");
  }

  function checkExerciseItem(ex) {
    const rawAns = ui.exAnswers[ex.id];
    if (ex.type === "mcq" || ex.type === "error_find") {
      const ok = rawAns === ex.answer;
      const studentDisplay = rawAns !== undefined ? ex.options[rawAns] : "(Chưa chọn đáp án)";
      const correctDisplay = ex.options[ex.answer];
      return { ok, studentDisplay, correctDisplay };
    }
    if (ex.type === "reorder") {
      const pickedIndices = ui.exReorderChips[ex.id] || [];
      const studentSentence = pickedIndices.map(idx => ex.words[idx]).join(" ");
      const ok = normalizeCompare(studentSentence) === normalizeCompare(ex.answer);
      return { ok, studentDisplay: studentSentence || "(Chưa sắp xếp)", correctDisplay: ex.answer };
    }
    // fill / rewrite (supports '|' alternatives)
    const studentText = String(rawAns || "").trim();
    const acceptable = String(ex.answer).split("|").map(normalizeCompare);
    const ok = studentText.length > 0 && acceptable.includes(normalizeCompare(studentText));
    const correctDisplay = String(ex.answer).split("|")[0];
    return { ok, studentDisplay: studentText || "(Chưa điền)", correctDisplay };
  }

  function getExerciseTypeLabel(type) {
    const map = {
      mcq: "Trắc nghiệm",
      fill: "Chia động từ / Điền từ",
      error_find: "Tìm lỗi sai",
      reorder: "Sắp xếp câu",
      rewrite: "Viết lại câu"
    };
    return map[type] || "Bài tập";
  }

  function renderExerciseTab() {
    const u = getActiveUnit();
    const body = state.exerciseSubtab === "unit_ex" ? renderUnitExercises(u) : renderHomeworkChecker();
    return `
      ${state.exerciseSubtab === "unit_ex" ? renderUnitSwitcher() : ""}
      <div class="subtabs">
        <button class="subtab-btn ${state.exerciseSubtab === "unit_ex" ? "active" : ""}" data-esub="unit_ex">✍️ Bài tập ${escapeHtml(u.shortTitle)}</button>
        <button class="subtab-btn ${state.exerciseSubtab === "homework" ? "active" : ""}" data-esub="homework">📝 Kiểm tra BTVN</button>
      </div>
      ${body}
    `;
  }

  function renderUnitExercises(u) {
    const allEx = u.exercises || [];
    const list = ui.exOnlyWrongMode && ui.exLastWrongIds.length
      ? allEx.filter(e => ui.exLastWrongIds.includes(e.id))
      : allEx;

    let summaryBanner = "";
    if (ui.exSubmitted) {
      let rightCount = 0;
      const wrongIds = [];
      list.forEach(ex => {
        const res = checkExerciseItem(ex);
        if (res.ok) rightCount++;
        else wrongIds.push(ex.id);
      });
      const pct = list.length ? Math.round((rightCount / list.length) * 100) : 0;
      const praise = pct === 100
        ? "👑 QUÁ ĐỈNH NGUYỄN TRÀ MY ƠI! Em làm đúng 100% không sai câu nào luôn!"
        : pct >= 70
        ? "🌟 Giỏi lắm Trà My! Em nắm rất chắc bài này rồi. Xem kỹ phần sửa màu đỏ để đạt 10/10 lần sau nhé!"
        : "💛 Trà My đã cố gắng làm hết bài là đáng khen lắm rồi! Đừng buồn vì câu sai nhé — mỗi câu sai được sửa kỹ dưới đây sẽ giúp em nhớ lâu gấp đôi!";

      summaryBanner = `
        <div class="card" style="background:linear-gradient(135deg,#F0F9FF,#FEF3C7); border:2px solid var(--primary);">
          <h3 class="card-title" style="color:var(--primary-dark);">📊 Kết quả ${escapeHtml(u.shortTitle)}: ${rightCount}/${list.length} câu đúng (${pct}%)</h3>
          <p style="margin:0 0 12px; font-weight:700;">${praise}</p>
          <div class="btn-row">
            ${wrongIds.length > 0 ? `<button class="btn btn-danger" style="flex:1;" id="retryWrongOnlyBtn">🔄 Làm lại riêng ${wrongIds.length} câu sai</button>` : ""}
            <button class="btn btn-outline" style="flex:1;" id="retryAllExBtn">🔁 Làm lại cả bài</button>
          </div>
        </div>
      `;
    }

    const cardsHtml = list.map((ex, idx) => {
      const letters = ["A", "B", "C", "D"];
      let inputArea = "";

      if (ex.type === "mcq" || ex.type === "error_find") {
        const picked = ui.exAnswers[ex.id];
        inputArea = `
          <div class="option-list">
            ${ex.options.map((opt, oi) => {
              let cls = "";
              if (ui.exSubmitted) {
                if (oi === ex.answer) cls = "correct";
                else if (picked === oi) cls = "wrong";
              } else if (picked === oi) cls = "selected";
              return `
                <button class="option-card ${cls}" data-ex-id="${ex.id}" data-ex-opt="${oi}">
                  <span class="option-letter">${letters[oi]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>
        `;
      } else if (ex.type === "reorder") {
        const picked = ui.exReorderChips[ex.id] || [];
        const pickedHtml = picked.length
          ? picked.map((wIdx, pos) => `<button class="word-chip picked" data-reorder-remove="${ex.id}" data-pos="${pos}">${escapeHtml(ex.words[wIdx])} ✕</button>`).join("")
          : `<span style="color:var(--text-muted); font-size:0.88rem;">Chạm vào các thẻ từ bên dưới theo đúng thứ tự câu...</span>`;
        const bankHtml = ex.words.map((w, wIdx) => `
          <button class="word-chip ${picked.includes(wIdx) ? "used" : ""}" data-reorder-add="${ex.id}" data-widx="${wIdx}">${escapeHtml(w)}</button>
        `).join("");

        inputArea = `
          <div class="reorder-answer-box">${pickedHtml}</div>
          <div class="reorder-bank">${bankHtml}</div>
          ${!ui.exSubmitted && picked.length ? `<button class="btn btn-soft" style="margin-top:8px; min-height:40px; font-size:0.82rem;" data-reorder-clear="${ex.id}">🧹 Xóa xếp lại</button>` : ""}
        `;
      } else {
        const val = ui.exAnswers[ex.id] || "";
        inputArea = `
          <input type="text" class="blank-input" data-ex-text="${ex.id}" value="${escapeHtml(val)}"
            placeholder="${escapeHtml(ex.placeholder || "Nhập đáp án của Trà My...")}"
            ${ui.exSubmitted ? "disabled" : ""} autocomplete="off" />
        `;
      }

      let fbHtml = "";
      if (ui.exSubmitted) {
        const res = checkExerciseItem(ex);
        if (res.ok) {
          fbHtml = `
            <div class="feedback-card feedback-correct">
              <div style="font-weight:900;">✅ ĐÚNG RỒI! Giỏi lắm Nguyễn Trà My!</div>
              <div style="margin-top:6px;">💡 <strong>Mẹo nhớ nhanh:</strong> ${escapeHtml(ex.tip)}</div>
              <div style="margin-top:4px;">🇻🇳 <strong>Dịch nghĩa:</strong> ${escapeHtml(ex.translation)}</div>
            </div>
          `;
        } else {
          fbHtml = `
            <div class="feedback-card feedback-wrong">
              <div style="font-weight:900;">💛 Chưa chính xác — Cùng sửa chi tiết từng bước nhé!</div>
              <div style="margin-top:6px;">Đáp án của bé: <span class="wrong-strike">${escapeHtml(res.studentDisplay)}</span></div>
              <div>Đáp án ĐÚNG: <span class="right-highlight">✅ ${escapeHtml(res.correctDisplay)}</span></div>
              <ul class="explain-steps">
                <li><strong>(1) Chỗ sai của bé:</strong> ${escapeHtml(ex.mistakeNote)}</li>
                <li><strong>(2) Dấu hiệu nhận biết:</strong> ${escapeHtml(ex.signal)}</li>
                <li><strong>(3) Công thức ngữ pháp:</strong> ${escapeHtml(ex.formula)}</li>
                <li><strong>(4) Dịch nghĩa trọn vẹn:</strong> ${escapeHtml(ex.translation)}</li>
              </ul>
            </div>
          `;
        }
      }

      return `
        <article class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span class="section-label" style="margin:0;">Câu ${idx + 1}/${list.length} · ${getExerciseTypeLabel(ex.type)}</span>
          </div>
          <div style="font-weight:800; margin-bottom:6px;">${escapeHtml(ex.question)}</div>
          ${inputArea}
          ${fbHtml}
        </article>
      `;
    }).join("");

    return `
      ${ui.exOnlyWrongMode ? `<div class="smart-banner banner-pwa" style="margin:0 0 12px;"><span>🎯 Đang ở chế độ <strong>Làm lại riêng các câu đã sai</strong>! Cố lên Trà My!</span></div>` : ""}
      ${summaryBanner}
      ${cardsHtml}
      ${!ui.exSubmitted ? `<button class="btn btn-success btn-full" id="submitExerciseBtn" style="font-size:1.05rem; min-height:56px;">✅ Nộp bài & Xem sửa chi tiết</button>` : ""}
    `;
  }

  // ---------------- HOMEWORK CHECKER (LOCAL GRADE 11 RULES + OPTIONAL GEMINI) ----------------
  function analyzeHomeworkLocally(text) {
    const raw = text.trim();
    if (!raw) return null;
    const issues = [];
    const lines = raw.split(/\n+/).map(s => s.trim()).filter(Boolean);

    lines.forEach((line, idx) => {
      const prefix = lines.length > 1 ? `Câu/Dòng ${idx + 1}: ` : "";
      // 1. Capitalization
      if (/^[a-z]/.test(line)) {
        issues.push({
          title: `${prefix}Chưa viết hoa chữ cái đầu câu`,
          detail: `Chữ đầu "${line[0]}" nên viết hoa thành "${line[0].toUpperCase()}".`,
          fix: line[0].toUpperCase() + line.slice(1)
        });
      }
      // 2. Ending punctuation
      if (!/[.!?]$/.test(line)) {
        issues.push({
          title: `${prefix}Thiếu dấu câu ở cuối câu (. / ? / !)`,
          detail: "Mỗi câu tiếng Anh hoàn chỉnh cần kết thúc bằng dấu chấm (.), dấu hỏi (?) hoặc chấm than (!).",
          fix: line + "."
        });
      }
      // 3. Lowercase pronoun 'i'
      if (/(^|\s)i(\s|'m|'ve|'ll|'d)/g.test(line)) {
        issues.push({
          title: `${prefix}Đại từ "I" (tôi) phải luôn viết HOA`,
          detail: "Trong tiếng Anh, chữ 'I' đứng một mình luôn viết hoa dù ở giữa câu.",
          fix: line.replace(/(^|\s)i(?=\s|'m|'ve|'ll|'d)/g, "$1I")
        });
      }
      // 4. Modal verbs + to V (Unit 2)
      const modalTo = line.match(/\b(should|shouldn't|must|mustn't|can|can't|will|won't|may|might)\s+to\s+([a-z]+)/i);
      if (modalTo) {
        issues.push({
          title: `${prefix}Lỗi động từ khuyết thiếu (Unit 2): "${modalTo[0]}"`,
          detail: `Sau "${modalTo[1]}" luôn dùng động từ nguyên mẫu KHÔNG có "to".`,
          fix: line.replace(modalTo[0], `${modalTo[1]} ${modalTo[2]}`)
        });
      }
      // 5. Despite of (Unit 9)
      if (/\bdespite\s+of\b/i.test(line)) {
        issues.push({
          title: `${prefix}Lỗi từ nối (Unit 9): "Despite of"`,
          detail: "Không dùng 'Despite of'! Chỉ viết 'Despite' hoặc 'In spite of'.",
          fix: line.replace(/\bdespite\s+of\b/gi, "Despite")
        });
      }
      // 6. Because of + S + V (Unit 9)
      const becOfClause = line.match(/\bbecause\s+of\s+(he|she|it|we|they|i|you)\s+(is|am|are|was|were|have|has|had|can|will|\w+ed)\b/i);
      if (becOfClause) {
        issues.push({
          title: `${prefix}Nhầm "Because of" với "Because" (Unit 9)`,
          detail: `Phía sau có mệnh đề "${becOfClause[1]} ${becOfClause[2]}" (S + V) nên phải dùng "Because", bỏ "of".`,
          fix: line.replace(/\bbecause\s+of\b/i, "Because")
        });
      }
      // 7. Present perfect with yesterday / ago (Unit 1)
      if (/\b(have|has)\s+\w+(ed|en|t)\b/i.test(line) && /\b(yesterday|ago|last\s+(week|month|year|night))\b/i.test(line)) {
        issues.push({
          title: `${prefix}Lệch thì Quá khứ đơn & Hiện tại hoàn thành (Unit 1)`,
          detail: "Câu có dấu hiệu quá khứ cụ thể (yesterday / ago / last...) nên chỉ chia Quá khứ đơn (V2/V-ed), không dùng have/has.",
          fix: "Bỏ 'have/has' và giữ động từ ở dạng Quá khứ đơn (V2/V-ed)."
        });
      }
      // 8. look forward to + V-bare (Unit 4)
      const lft = line.match(/\blook(ing)?\s+forward\s+to\s+(see|hear|meet|join|visit|learn|go)\b/i);
      if (lft) {
        issues.push({
          title: `${prefix}Lỗi Danh động từ sau "look forward to" (Unit 4)`,
          detail: `Sau "look forward to" phải là V-ing (${lft[2]}ing), không dùng V nguyên mẫu.`,
          fix: line.replace(lft[0], lft[0].replace(new RegExp(lft[2] + "$", "i"), lft[2] + "ing"))
        });
      }
      // 9. enjoy / suggest / mind / avoid + to V (Unit 4)
      const gerVerb = line.match(/\b(enjoy|enjoys|enjoyed|suggest|suggested|mind|avoid|avoided)\s+to\s+([a-z]+)/i);
      if (gerVerb) {
        issues.push({
          title: `${prefix}Lỗi Gerund sau "${gerVerb[1]}" (Unit 4)`,
          detail: `Sau "${gerVerb[1]}" luôn cộng V-ing (không dùng "to + V").`,
          fix: `Đổi "to ${gerVerb[2]}" thành dạng V-ing (${gerVerb[2].replace(/e$/, "")}ing).`
        });
      }
      // 10. He/She/It don't (Subject-verb agreement)
      const svDont = line.match(/\b(he|she|it)\s+don't\b/i);
      if (svDont) {
        issues.push({
          title: `${prefix}Sai chia trợ động từ số ít: "${svDont[0]}"`,
          detail: `Chủ ngữ số ít "${svDont[1]}" phải đi với "doesn't", không dùng "don't".`,
          fix: line.replace(svDont[0], `${svDont[1]} doesn't`)
        });
      }
      // 11. Cleft sentence "It are" / "It were" (Unit 8)
      if (/\bIt\s+(are|were)\b/.test(line)) {
        issues.push({
          title: `${prefix}Lỗi câu chẻ (Unit 8): "It are / It were"`,
          detail: "Chủ ngữ 'It' luôn chia số ít: 'It is' (hiện tại) hoặc 'It was' (quá khứ).",
          fix: line.replace(/\bIt\s+are\b/, "It is").replace(/\bIt\s+were\b/, "It was")
        });
      }
      // 12. Article a/an
      const badA = line.match(/\ba\s+([aeiou][a-z]{2,})\b/i);
      if (badA && !/^(uni|use|eur|one)/i.test(badA[1])) {
        issues.push({
          title: `${prefix}Lỗi mạo từ a/an: "${badA[0]}"`,
          detail: `Trước từ bắt đầu bằng âm nguyên âm "${badA[1]}" nên dùng "an" thay vì "a".`,
          fix: line.replace(badA[0], `an ${badA[1]}`)
        });
      }
      const badAn = line.match(/\ban\s+([bcdfgjklmnpqrstvwxyz][a-z]+)\b/i);
      if (badAn && !/^hour|honest/i.test(badAn[1])) {
        issues.push({
          title: `${prefix}Lỗi mạo từ a/an: "${badAn[0]}"`,
          detail: `Trước từ bắt đầu bằng phụ âm "${badAn[1]}" nên dùng "a" thay vì "an".`,
          fix: line.replace(badAn[0], `a ${badAn[1]}`)
        });
      }
      // 13. Compound noun plural trap (Unit 10)
      if (/\bnationals\s+parks\b/i.test(line)) {
        issues.push({
          title: `${prefix}Lỗi danh từ ghép số nhiều (Unit 10): "nationals parks"`,
          detail: "Chỉ thêm 's' vào danh từ chính phía sau: 'national parks'.",
          fix: line.replace(/\bnationals\s+parks\b/gi, "national parks")
        });
      }
    });

    return { checkedText: raw, issues };
  }

  async function runGeminiHomeworkCheck() {
    const apiKey = (state.geminiApiKey || "").trim();
    const text = (ui.hwText || "").trim();
    if (!apiKey) {
      showToast("🔑 Bé cần nhập Gemini API Key trước khi dùng chấm bài AI nâng cao nhé!");
      return;
    }
    if (!text) {
      showToast("✏️ Bé hãy dán câu tiếng Anh vào khung trên trước nhé!");
      return;
    }
    ui.hwAiLoading = true;
    ui.hwAiResult = "";
    render();
    try {
      const prompt = `Bạn là gia sư tiếng Anh lớp 11 (Global Success) dịu dàng dạy kèm bé Nguyễn Trà My. Hãy kiểm tra đoạn bài tập tiếng Anh sau, khen điểm tốt, chỉ rõ từng lỗi sai (nếu có), đưa câu sửa đúng và giải thích ngắn gọn bằng tiếng Việt dễ hiểu:\n\n${text}`;
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await resp.json();
      if (data.error) throw new Error(data.error.message || "API Error");
      ui.hwAiResult = data.candidates?.[0]?.content?.parts?.[0]?.text || "Không nhận được phản hồi.";
    } catch (err) {
      ui.hwAiResult = `⚠️ Không gọi được Gemini AI: ${err.message}. Bé kiểm tra lại API Key hoặc mạng Internet nhé!`;
    } finally {
      ui.hwAiLoading = false;
      render();
    }
  }

  function renderHomeworkChecker() {
    let localHtml = "";
    if (ui.hwLocalResult) {
      const r = ui.hwLocalResult;
      if (!r.issues.length) {
        localHtml = `
          <div class="feedback-card feedback-correct">
            <strong>🌟 Tuyệt vời Nguyễn Trà My ơi!</strong>
            <div style="margin-top:6px;">Hệ thống rà soát lỗi cơ bản lớp 11 không phát hiện lỗi viết hoa, dấu câu, mạo từ hay bẫy ngữ pháp nào trong câu của em!</div>
            <button class="btn btn-outline" style="margin-top:10px; min-height:44px;" data-speak-text="${escapeHtml(r.checkedText)}">🔊 Nghe đọc lại câu của em</button>
          </div>
        `;
      } else {
        localHtml = `
          <div class="feedback-card feedback-wrong">
            <strong>🔎 Tìm thấy ${r.issues.length} chỗ cần chỉnh nhẹ để câu chuẩn 100% nhé Trà My:</strong>
            <ul class="explain-steps">
              ${r.issues.map(it => `
                <li>
                  <div style="font-weight:800; color:var(--error);">• ${escapeHtml(it.title)}</div>
                  <div>${escapeHtml(it.detail)}</div>
                  <div style="color:var(--success); font-weight:700; margin-top:3px;">👉 Gợi ý sửa: ${escapeHtml(it.fix)}</div>
                </li>
              `).join("")}
            </ul>
          </div>
        `;
      }
    }

    return `
      <section class="card">
        <span class="section-label">Gia sư kiểm tra bài tập tại nhà</span>
        <h3 class="card-title">📝 Góc Tự Kiểm Tra Bài Tập Về Nhà Của Trà My</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin:0 0 10px;">
          Dán câu tiếng Anh em tự viết hoặc bài tập cô giáo giao vào đây. Máy sẽ rà soát tự động các lỗi lớp 11 (viết hoa, dấu câu, a/an, modal verbs, gerund, câu chẻ, từ nối...) hoàn toàn miễn phí và không cần mạng!
        </p>
        <textarea id="hwTextarea" class="hw-textarea" placeholder="Ví dụ thử lỗi: despite of the rain, he should to go to school yesterday">${escapeHtml(ui.hwText)}</textarea>
        <div class="btn-row" style="margin-top:10px;">
          <button class="btn btn-primary" style="flex:1;" id="hwCheckLocalBtn">🔍 Rà soát lỗi ngay</button>
          <button class="btn btn-soft" id="hwSampleBtn">✨ Ví dụ mẫu</button>
        </div>
        ${localHtml}
      </section>

      <section class="card">
        <span class="section-label">Tùy chọn nâng cao (Không bắt buộc)</span>
        <h3 class="card-title">🤖 Chấm bài viết tự do chuyên sâu với Gemini AI</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 8px;">
          Nếu có Gemini API Key riêng, em dán vào đây (chỉ lưu an toàn ngay trên máy Redmi của em) để AI chấm sửa đoạn văn dài chi tiết.
        </p>
        <input type="password" id="geminiKeyInput" class="blank-input" value="${escapeHtml(state.geminiApiKey)}" placeholder="Dán Gemini API Key (tùy chọn)..." />
        <div class="btn-row">
          <button class="btn btn-soft" style="min-height:46px;" id="saveGeminiKeyBtn">💾 Lưu Key</button>
          <button class="btn btn-accent" style="flex:1; min-height:46px;" id="runGeminiBtn" ${ui.hwAiLoading ? "disabled" : ""}>
            ${ui.hwAiLoading ? "⏳ Đang chấm bằng AI..." : "✨ Nhờ AI chấm chuyên sâu"}
          </button>
        </div>
        ${ui.hwAiResult ? `<div class="feedback-card feedback-correct" style="white-space:pre-line; margin-top:12px;">${escapeHtml(ui.hwAiResult)}</div>` : ""}
      </section>
    `;
  }

  function bindExerciseTab() {
    bindUnitSwitcher();
    const u = getActiveUnit();

    document.querySelectorAll("[data-esub]").forEach(btn => {
      btn.onclick = () => {
        state.exerciseSubtab = btn.getAttribute("data-esub");
        saveState();
        render();
      };
    });

    document.querySelectorAll("[data-speak-text]").forEach(btn => {
      btn.onclick = () => speakText(btn.getAttribute("data-speak-text"));
    });

    // MCQ & error_find
    document.querySelectorAll("[data-ex-id]").forEach(btn => {
      btn.onclick = () => {
        if (ui.exSubmitted) return;
        ui.exAnswers[btn.getAttribute("data-ex-id")] = Number(btn.getAttribute("data-ex-opt"));
        render();
      };
    });

    // Fill & rewrite
    document.querySelectorAll("[data-ex-text]").forEach(inp => {
      inp.oninput = () => {
        ui.exAnswers[inp.getAttribute("data-ex-text")] = inp.value;
      };
    });

    // Reorder chips
    document.querySelectorAll("[data-reorder-add]").forEach(btn => {
      btn.onclick = () => {
        if (ui.exSubmitted) return;
        const id = btn.getAttribute("data-reorder-add");
        const wIdx = Number(btn.getAttribute("data-widx"));
        if (!ui.exReorderChips[id]) ui.exReorderChips[id] = [];
        if (!ui.exReorderChips[id].includes(wIdx)) ui.exReorderChips[id].push(wIdx);
        render();
      };
    });
    document.querySelectorAll("[data-reorder-remove]").forEach(btn => {
      btn.onclick = () => {
        if (ui.exSubmitted) return;
        const id = btn.getAttribute("data-reorder-remove");
        const pos = Number(btn.getAttribute("data-pos"));
        if (ui.exReorderChips[id]) ui.exReorderChips[id].splice(pos, 1);
        render();
      };
    });
    document.querySelectorAll("[data-reorder-clear]").forEach(btn => {
      btn.onclick = () => {
        ui.exReorderChips[btn.getAttribute("data-reorder-clear")] = [];
        render();
      };
    });

    const subBtn = $("submitExerciseBtn");
    if (subBtn) {
      subBtn.onclick = () => {
        const allEx = u.exercises || [];
        const list = ui.exOnlyWrongMode && ui.exLastWrongIds.length
          ? allEx.filter(e => ui.exLastWrongIds.includes(e.id))
          : allEx;

        let right = 0;
        const wrongIds = [];
        list.forEach(ex => {
          const res = checkExerciseItem(ex);
          if (res.ok) {
            right++;
            clearMistake(u.id, ex.id);
          } else {
            wrongIds.push(ex.id);
            recordMistake(u, ex, res.studentDisplay, res.correctDisplay);
          }
        });

        ui.exSubmitted = true;
        ui.exLastWrongIds = wrongIds;

        const pct = list.length ? Math.round((right / list.length) * 100) : 0;
        recordSkillScore("exercise", pct);

        if (!ui.exOnlyWrongMode) {
          const prev = state.unitProgress[u.id] || { bestScore: 0, total: allEx.length, attempts: 0 };
          state.unitProgress[u.id] = {
            bestScore: Math.max(prev.bestScore, right),
            total: allEx.length,
            attempts: prev.attempts + 1
          };
          saveState();
        }
        addStars(Math.max(2, right), `Hoàn thành bài tập ${u.shortTitle}: ${right}/${list.length} đúng!`);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    const retryWrong = $("retryWrongOnlyBtn");
    if (retryWrong) {
      retryWrong.onclick = () => {
        ui.exOnlyWrongMode = true;
        ui.exSubmitted = false;
        ui.exLastWrongIds.forEach(id => {
          delete ui.exAnswers[id];
          delete ui.exReorderChips[id];
        });
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    const retryAll = $("retryAllExBtn");
    if (retryAll) {
      retryAll.onclick = () => {
        ui.exOnlyWrongMode = false;
        ui.exSubmitted = false;
        ui.exAnswers = {};
        ui.exReorderChips = {};
        ui.exLastWrongIds = [];
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // Homework checker bindings
    const hwArea = $("hwTextarea");
    if (hwArea) hwArea.oninput = () => { ui.hwText = hwArea.value; };
    const hwChk = $("hwCheckLocalBtn");
    if (hwChk) {
      hwChk.onclick = () => {
        if (!ui.hwText.trim()) { showToast("✏️ Em hãy nhập hoặc dán câu tiếng Anh vào ô trên nhé!"); return; }
        ui.hwLocalResult = analyzeHomeworkLocally(ui.hwText);
        addStars(1, "Tự kiểm tra bài tập về nhà!");
        render();
      };
    }
    const hwSam = $("hwSampleBtn");
    if (hwSam) {
      hwSam.onclick = () => {
        ui.hwText = "despite of the rain, he should to go to school.\ni have visited Hue yesterday";
        ui.hwLocalResult = analyzeHomeworkLocally(ui.hwText);
        render();
      };
    }
    const keySave = $("saveGeminiKeyBtn");
    if (keySave) {
      keySave.onclick = () => {
        const inp = $("geminiKeyInput");
        state.geminiApiKey = (inp ? inp.value : "").trim();
        saveState();
        showToast("💾 Đã lưu Gemini API Key trên máy của em!");
      };
    }
    const runAi = $("runGeminiBtn");
    if (runAi) runAi.onclick = runGeminiHomeworkCheck;
  }

  // ---------------- TAB 5: TRA TỪ GLOSSARY & THÀNH TÍCH / SỔ LỖI SAI ----------------
  function avg(arr) {
    if (!arr || !arr.length) return 0;
    return Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
  }

  function renderGlossaryTab() {
    const body = state.glossarySubtab === "dict" ? renderDictionarySection() : renderProgressSection();
    return `
      <div class="subtabs">
        <button class="subtab-btn ${state.glossarySubtab === "dict" ? "active" : ""}" data-gsub="dict">📖 Từ điển Glossary</button>
        <button class="subtab-btn ${state.glossarySubtab === "progress" ? "active" : ""}" data-gsub="progress">🏆 Thành tích & Sổ lỗi</button>
      </div>
      ${body}
    `;
  }

  function renderDictionarySection() {
    const q = ui.glossaryQuery.trim().toLowerCase();
    const uFilter = ui.glossaryUnit;
    const items = (DATA.glossary || []).filter(item => {
      if (uFilter === "bookmarked" && !isBookmarked(item.word)) return false;
      if (uFilter !== "all" && uFilter !== "bookmarked" && item.unitId !== uFilter) return false;
      if (!q) return true;
      return item.word.toLowerCase().includes(q) || item.meaning.toLowerCase().includes(q);
    });

    const unitOpts = DATA.units.filter(u => u.type === "unit").map(u =>
      `<option value="${u.id}" ${uFilter === u.id ? "selected" : ""}>${u.shortTitle}: ${u.title}</option>`
    ).join("");

    const listHtml = items.length ? items.map(v => {
      const saved = isBookmarked(v.word);
      return `
        <div class="vocab-item">
          <div class="vocab-top">
            <div style="min-width:0;">
              <span class="vocab-word">${escapeHtml(v.word)}</span>
              <span class="vocab-pos">${escapeHtml(v.pos)}</span>
              <span class="vocab-pos" style="background:var(--primary-light); color:var(--primary-dark);">${escapeHtml(v.unitLabel)}</span>
              <div class="vocab-ipa">${escapeHtml(v.ipa)}</div>
            </div>
            <div class="vocab-actions">
              <button class="icon-btn" data-speak-text="${escapeHtml(v.word)}">🔊</button>
              <button class="icon-btn ${saved ? "bookmarked" : ""}" data-bookmark-word="${escapeHtml(v.word)}">${saved ? "⭐" : "☆"}</button>
            </div>
          </div>
          <div class="vocab-meaning">👉 ${escapeHtml(v.meaning)}</div>
          <div class="vocab-example">
            <div>${escapeHtml(v.exampleEn)}</div>
            <div style="color:var(--text-muted);">${escapeHtml(v.exampleVi)}</div>
          </div>
        </div>
      `;
    }).join("") : `<div class="card" style="text-align:center; color:var(--text-muted);">Không tìm thấy từ nào khớp với "${escapeHtml(ui.glossaryQuery)}".</div>`;

    return `
      <section class="card">
        <span class="section-label">Glossary Tiếng Anh 11 (${DATA.glossary.length} từ)</span>
        <input type="search" id="glossarySearchInput" class="blank-input" value="${escapeHtml(ui.glossaryQuery)}"
          placeholder="🔍 Tra từ tiếng Anh hoặc tiếng Việt..." />
        <select id="glossaryUnitSelect" class="unit-switcher-select" style="margin-top:4px;">
          <option value="all" ${uFilter === "all" ? "selected" : ""}>📚 Tất cả 10 Units (${DATA.glossary.length} từ)</option>
          <option value="bookmarked" ${uFilter === "bookmarked" ? "selected" : ""}>⭐ Sổ từ cần học kỹ (${state.bookmarks.length} từ)</option>
          ${unitOpts}
        </select>
      </section>
      <div style="font-size:0.86rem; color:var(--text-muted); margin:0 0 8px 4px; font-weight:700;">
        Đang hiển thị ${items.length} từ vựng (chạm 🔊 nghe tốc độ ${state.speechRate.toFixed(2)}x):
      </div>
      ${listHtml}
    `;
  }

  function renderProgressSection() {
    const skills = [
      { key: "reading", label: "📖 Luyện Đọc (Reading)" },
      { key: "listening", label: "🎧 Luyện Nghe (Listening)" },
      { key: "pronunciation", label: "🗣️ Phát âm (Pronunciation)" },
      { key: "speaking", label: "💬 Luyện Nói (Speaking)" },
      { key: "exercise", label: "✍️ Sửa bài tập (Exercises)" }
    ];

    const skillsHtml = skills.map(s => {
      const score = avg(state.skillScores[s.key]);
      return `
        <div style="margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:700;">
            <span>${s.label}</span>
            <span style="color:var(--primary-dark);">${score}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${score}%;"></div></div>
        </div>
      `;
    }).join("");

    const mistakesHtml = state.mistakes.length ? state.mistakes.map(m => `
      <div class="vocab-item" style="border-left:5px solid var(--error);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
          <span class="section-label" style="margin:0; background:var(--error-bg); color:var(--error);">${escapeHtml(m.unitShort)} · ${escapeHtml(m.date)}</span>
          <button class="btn btn-soft" style="min-height:36px; padding:4px 10px; font-size:0.78rem;" data-review-mistake-unit="${m.unitId}">Ôn lại ➡️</button>
        </div>
        <div style="font-weight:700; font-size:0.94rem;">${escapeHtml(m.question)}</div>
        <div style="font-size:0.88rem; margin-top:4px;">Đã chọn: <span class="wrong-strike">${escapeHtml(m.wrongAns)}</span></div>
        <div style="font-size:0.9rem; color:var(--success); font-weight:800;">Đáp án đúng: ${escapeHtml(m.correctAns)}</div>
        <div style="font-size:0.85rem; color:var(--text-muted); margin-top:3px;">📌 ${escapeHtml(m.formula)}</div>
      </div>
    `).join("") : `
      <div style="text-align:center; padding:12px; color:var(--success); font-weight:700;">
        🌟 Tuyệt vời! Sổ lỗi sai của Nguyễn Trà My đang trống — chưa có câu sai tồn đọng nào!
      </div>
    `;

    return `
      <section class="greeting-card">
        <h3 class="greeting-title">🏆 Bảng Thành Tích Của Nguyễn Trà My</h3>
        <p class="greeting-text">Mỗi ngôi sao nhỏ là một bước tiến lớn. Cứ học chậm và đều đặn mỗi ngày nhé!</p>
      </section>

      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-value" style="color:var(--star);">⭐ ${state.stars}</div>
          <div class="stat-label">Tổng sao thưởng</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${Object.keys(state.unitProgress).length}/${DATA.units.length}</div>
          <div class="stat-label">Bài đã làm</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value" style="color:var(--accent);">${state.bookmarks.length}</div>
          <div class="stat-label">Từ cần học kỹ</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value" style="color:var(--error);">${state.mistakes.length}</div>
          <div class="stat-label">Câu trong sổ lỗi</div>
        </div>
      </div>

      <section class="card">
        <h3 class="card-title">📈 Điểm trung bình từng kỹ năng</h3>
        ${skillsHtml}
      </section>

      <section class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 class="card-title" style="margin:0;">📕 Sổ tay các câu hay sai</h3>
          ${state.mistakes.length ? `<button class="btn btn-soft" style="min-height:38px; padding:4px 10px; font-size:0.78rem;" id="clearMistakesBtn">Xóa hết</button>` : ""}
        </div>
        ${mistakesHtml}
      </section>

      <section class="card">
        <h3 class="card-title">💾 Sao lưu & Khôi phục dữ liệu học</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 10px;">
          Xuất file sao lưu (.json) để giữ nguyên sao thưởng, từ vựng đã lưu và sổ lỗi sai khi đổi điện thoại hoặc xóa dữ liệu Chrome.
        </p>
        <div class="btn-row">
          <button class="btn btn-primary" style="flex:1;" id="exportBackupBtn">⬇️ Xuất file (.json)</button>
          <button class="btn btn-outline" style="flex:1;" id="importBackupBtn">⬆️ Nhập file (.json)</button>
        </div>
        <input type="file" id="importBackupFile" accept=".json,application/json" style="display:none;" />
      </section>
    `;
  }

  function bindGlossaryTab() {
    document.querySelectorAll("[data-gsub]").forEach(btn => {
      btn.onclick = () => {
        state.glossarySubtab = btn.getAttribute("data-gsub");
        saveState();
        render();
      };
    });

    document.querySelectorAll("[data-speak-text]").forEach(btn => {
      btn.onclick = () => speakText(btn.getAttribute("data-speak-text"));
    });

    document.querySelectorAll("[data-bookmark-word]").forEach(btn => {
      btn.onclick = () => {
        toggleBookmark(btn.getAttribute("data-bookmark-word"));
        render();
      };
    });

    const gSearch = $("glossarySearchInput");
    if (gSearch) {
      gSearch.oninput = () => {
        ui.glossaryQuery = gSearch.value;
        // Re-render list smoothly keeping focus
        const pos = gSearch.selectionStart;
        render();
        const fresh = $("glossarySearchInput");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      };
    }

    const gUnit = $("glossaryUnitSelect");
    if (gUnit) {
      gUnit.onchange = () => { ui.glossaryUnit = gUnit.value; render(); };
    }

    document.querySelectorAll("[data-review-mistake-unit]").forEach(btn => {
      btn.onclick = () => {
        state.activeUnitId = btn.getAttribute("data-review-mistake-unit");
        state.activeTab = "exercise";
        state.exerciseSubtab = "unit_ex";
        resetUnitSessionState();
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    const clrM = $("clearMistakesBtn");
    if (clrM) {
      clrM.onclick = () => {
        state.mistakes = [];
        saveState();
        showToast("Đã dọn sạch sổ lỗi sai!");
        render();
      };
    }

    const expBtn = $("exportBackupBtn");
    if (expBtn) {
      expBtn.onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `SaoLuu_TiengAnh11_NguyenTraMy_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("💾 Đã tải xuống file sao lưu tiến độ!");
      };
    }

    const impBtn = $("importBackupBtn");
    const impFile = $("importBackupFile");
    if (impBtn && impFile) {
      impBtn.onclick = () => impFile.click();
      impFile.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            Object.assign(state, parsed);
            saveState();
            applyFontSize();
            updateSpeedUI();
            showToast("✅ Đã khôi phục toàn bộ thành tích của Nguyễn Trà My!");
            render();
          } catch {
            showToast("⚠️ File sao lưu không hợp lệ!");
          }
        };
        reader.readAsText(file);
      };
    }
  }

  // ---------------- MAIN RENDER ----------------
  function render() {
    const main = $("mainContent");
    if (!main) return;

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === state.activeTab);
    });

    if (state.activeTab === "units") {
      main.innerHTML = renderUnitsTab();
      bindUnitsTab();
    } else if (state.activeTab === "practice") {
      main.innerHTML = renderPracticeTab();
      bindPracticeTab();
    } else if (state.activeTab === "speak") {
      main.innerHTML = renderSpeakTab();
      bindSpeakTab();
    } else if (state.activeTab === "exercise") {
      main.innerHTML = renderExerciseTab();
      bindExerciseTab();
    } else {
      main.innerHTML = renderGlossaryTab();
      bindGlossaryTab();
    }
    updateHeaderStars();
    updateSpeedUI();
  }

  // ---------------- GLOBAL CONTROLS & PWA SETUP ----------------
  function initGlobalEvents() {
    // Font size controls (16.5px to 23px)
    $("fontDecBtn").onclick = () => {
      state.fontSize = Math.max(16.5, state.fontSize - 1.5);
      applyFontSize(); saveState();
      showToast(`Cỡ chữ: ${state.fontSize}px`);
    };
    $("fontResetBtn").onclick = () => {
      state.fontSize = 18.5;
      applyFontSize(); saveState();
      showToast("Cỡ chữ chuẩn dễ đọc (18.5px)");
    };
    $("fontIncBtn").onclick = () => {
      state.fontSize = Math.min(23, state.fontSize + 1.5);
      applyFontSize(); saveState();
      showToast(`Cỡ chữ phóng to: ${state.fontSize}px`);
    };

    // Audio sticky controls
    $("speedSlowerBtn").onclick = () => setSpeechRate(state.speechRate - 0.05);
    $("speedFasterBtn").onclick = () => setSpeechRate(state.speechRate + 0.05);
    $("replayLastBtn").onclick = () => speakText(ui.lastSpokenText);
    $("stopSpeechBtn").onclick = () => { stopSpeaking(); showToast("⏹️ Đã dừng đọc"); };
    $("toggleAudioPanelBtn").onclick = () => {
      $("audioExpandPanel").classList.toggle("collapsed");
    };

    document.querySelectorAll(".preset-btn").forEach(btn => {
      btn.onclick = () => setSpeechRate(Number(btn.getAttribute("data-rate")));
    });

    $("voiceSelect").onchange = (e) => {
      state.voiceName = e.target.value;
      saveState();
      showToast("🔊 Đã đổi giọng đọc tiếng Anh!");
    };
    $("testVoiceBtn").onclick = () => speakText("Hello Nguyen Tra My! You are doing a great job today!");

    // Bottom navigation bar
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.onclick = () => {
        stopSpeaking();
        state.activeTab = btn.getAttribute("data-tab");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    // Bottom sheet backdrop close
    $("wordSheetBackdrop").onclick = (e) => {
      if (e.target === $("wordSheetBackdrop")) {
        $("wordSheetBackdrop").classList.remove("open");
      }
    };

    // Voices loading on Android Chrome
    if ("speechSynthesis" in window) {
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Detect Zalo / Mi Browser / FB in-app browser
    const ua = navigator.userAgent || "";
    const isInApp = /Zalo|MiuiBrowser|XiaoMi|FBAN|FBAV|Line\//i.test(ua);
    if (isInApp) {
      $("inAppBrowserBanner").style.display = "flex";
    }
    $("copyChromeLinkBtn").onclick = async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("✅ Đã sao chép link! Bé mở Google Chrome rồi dán vào nhé.");
      } catch {
        showToast("Link ứng dụng: " + window.location.href);
      }
    };

    // PWA beforeinstallprompt (Redmi Chrome 1-tap install)
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      ui.deferredPrompt = e;
      $("pwaInstallBanner").style.display = "flex";
    });
    $("pwaInstallBtn").onclick = async () => {
      if (!ui.deferredPrompt) {
        showToast("Trên Chrome Redmi: bấm dấu 3 chấm (⋮) -> Thêm vào màn hình chính!");
        return;
      }
      ui.deferredPrompt.prompt();
      const { outcome } = await ui.deferredPrompt.userChoice;
      if (outcome === "accepted") {
        $("pwaInstallBanner").style.display = "none";
        showToast("🎉 Đang cài App Trà My Anh 11 ra màn hình chính!");
      }
      ui.deferredPrompt = null;
    };
    window.addEventListener("appinstalled", () => {
      $("pwaInstallBanner").style.display = "none";
      showToast("🎉 Đã cài xong App Trà My Anh 11 trên điện thoại!");
    });

    // Register Service Worker
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(err => console.warn("SW register warning:", err));
      });
    }
  }

  // ---------------- BOOTSTRAP ----------------
  applyFontSize();
  updateSpeedUI();
  updateHeaderStars();
  initGlobalEvents();
  render();
})();
