(() => {
  const STORAGE_KEYS = {
    theme: "counterApp.theme",
    state: "counterApp.state",
    lang: "counterApp.lang",
  };

  const SUPPORTED_LANGS = ["vi", "en"];

  const TRANSLATIONS = {
    vi: {
      locale: "vi-VN",
      pageTitle: "Counter App — Ứng dụng đếm số",
      header: {
        subtitle: "Đây là một ứng dụng đếm đơn giản",
      },
      theme: {
        light: "Sáng",
        dark: "Tối",
      },
      aria: {
        langSwitch: "Chọn ngôn ngữ hiển thị",
        themeToggle: "Chuyển đổi chế độ Sáng và Tối",
        themeTitle: "Chuyển đổi chế độ Sáng / Tối",
        counterCard: "Bộ đếm số",
        controls: "Điều khiển bộ đếm",
        decrease: "Giảm giá trị",
        reset: "Đặt lại về 0",
        increase: "Tăng giá trị",
        stepSection: "Chọn bước nhảy",
        stepPresets: "Bước nhảy nhanh",
        stepInput: "Nhập bước nhảy tùy chỉnh",
        stats: "Thống kê",
      },
      card: {
        badge: "TickCount",
        caption: "Giá trị hiện tại",
        statusPositive: "Số dương",
        statusNegative: "Số âm",
        statusZero: "Bằng 0",
      },
      controls: {
        decrease: "Giảm",
        reset: "Đặt lại",
        increase: "Tăng",
      },
      step: {
        title: "Bước nhảy",
      },
      stats: {
        clicks: "Lần bấm",
        min: "Thấp nhất",
        max: "Cao nhất",
      },
      shortcuts: {
        hintHtml:
          "Phím tắt: <kbd>↑</kbd> / <kbd>+</kbd> tăng · <kbd>↓</kbd> / <kbd>-</kbd> giảm · <kbd>R</kbd> đặt lại",
      },
      footer: {
        authorLabel: "Tác giả",
        authorValue: "Nguyễn Nhựt Linh",
        descLabel: "Mô tả",
        descValue: "Đây là một ứng dụng đếm đơn giản",
        noteLabel: "Ghi chú",
        noteValue: "Ý tưởng từ một bài tập lập trình",
      },
    },

    en: {
      locale: "en-US",
      pageTitle: "Counter App — Simple Number Counter",
      header: {
        subtitle: "A simple counter application",
      },
      theme: {
        light: "Light",
        dark: "Dark",
      },
      aria: {
        langSwitch: "Select display language",
        themeToggle: "Toggle Light and Dark mode",
        themeTitle: "Switch Light / Dark mode",
        counterCard: "Number counter",
        controls: "Counter controls",
        decrease: "Decrease value",
        reset: "Reset to 0",
        increase: "Increase value",
        stepSection: "Select step size",
        stepPresets: "Quick step presets",
        stepInput: "Enter custom step size",
        stats: "Statistics",
      },
      card: {
        badge: "TickCount",
        caption: "Current Value",
        statusPositive: "Positive",
        statusNegative: "Negative",
        statusZero: "Zero",
      },
      controls: {
        decrease: "Decrease",
        reset: "Reset",
        increase: "Increase",
      },
      step: {
        title: "Step Size",
      },
      stats: {
        clicks: "Clicks",
        min: "Lowest",
        max: "Highest",
      },
      shortcuts: {
        hintHtml:
          "Shortcuts: <kbd>↑</kbd> / <kbd>+</kbd> increase · <kbd>↓</kbd> / <kbd>-</kbd> decrease · <kbd>R</kbd> reset",
      },
      footer: {
        authorLabel: "Author",
        authorValue: "Nguyen Nhut Linh",
        descLabel: "Description",
        descValue: "A simple counter application",
        noteLabel: "Note",
        noteValue: "Inspired by a programming exercise",
      },
    },
  };

  // DOM elements
  const htmlEl = document.documentElement;
  const langButtons = document.querySelectorAll("[data-lang-btn]");
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const counterValueEl = document.getElementById("counterValue");
  const statusBadgeEl = document.getElementById("statusBadge");
  const decreaseBtn = document.getElementById("decreaseBtn");
  const resetBtn = document.getElementById("resetBtn");
  const increaseBtn = document.getElementById("increaseBtn");
  const stepChips = document.querySelectorAll(".step-chip");
  const customStepInput = document.getElementById("customStep");
  const stepHintEl = document.getElementById("stepHint");
  const statClicksEl = document.getElementById("statClicks");
  const statMinEl = document.getElementById("statMin");
  const statMaxEl = document.getElementById("statMax");

  // App state
  let currentLang = "vi";
  let state = {
    count: 0,
    step: 1,
    clicks: 0,
    min: 0,
    max: 0,
  };

  let popTimer = null;

  // ---------- Language Handling ----------
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    return "vi";
  }

  function updateThemeLabel() {
    const theme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    themeLabel.textContent = TRANSLATIONS[currentLang].theme[theme];
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "vi";
    const dict = TRANSLATIONS[currentLang];

    htmlEl.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute("data-i18n"));
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute("data-i18n-html"));
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute("data-i18n-aria"));
      if (value !== undefined) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute("data-i18n-title"));
      if (value !== undefined) el.setAttribute("title", value);
    });

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_KEYS.lang, currentLang);
    } catch {
      // Ignore storage errors
    }

    updateThemeLabel();
    render(false);
  }

  // ---------- Theme Handling ----------
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    updateThemeLabel();
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  }

  // ---------- State Persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.state);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.count === "number" && Number.isFinite(parsed.count)) {
        state.count = parsed.count;
      }
      if (typeof parsed.step === "number" && parsed.step >= 1 && parsed.step <= 9999) {
        state.step = Math.floor(parsed.step);
      }
      if (typeof parsed.clicks === "number" && parsed.clicks >= 0) {
        state.clicks = Math.floor(parsed.clicks);
      }
      if (typeof parsed.min === "number" && Number.isFinite(parsed.min)) {
        state.min = parsed.min;
      }
      if (typeof parsed.max === "number" && Number.isFinite(parsed.max)) {
        state.max = parsed.max;
      }
    } catch {
      // Bỏ qua nếu dữ liệu lưu trữ không hợp lệ
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(state));
    } catch {
      // Bỏ qua nếu không thể ghi vào localStorage
    }
  }

  // ---------- UI Rendering ----------
  function triggerPop() {
    counterValueEl.classList.remove("is-pop");
    void counterValueEl.offsetWidth; // Force reflow
    counterValueEl.classList.add("is-pop");

    clearTimeout(popTimer);
    popTimer = setTimeout(() => {
      counterValueEl.classList.remove("is-pop");
    }, 170);
  }

  function getStatusClass(value) {
    if (value > 0) return "is-positive";
    if (value < 0) return "is-negative";
    return "is-zero";
  }

  function getStatusText(value) {
    const card = TRANSLATIONS[currentLang].card;
    if (value > 0) return card.statusPositive;
    if (value < 0) return card.statusNegative;
    return card.statusZero;
  }

  function formatNumber(num) {
    return num.toLocaleString(TRANSLATIONS[currentLang].locale);
  }

  function updateStepUI() {
    customStepInput.value = state.step;
    stepHintEl.textContent = `+${state.step} / −${state.step}`;

    stepChips.forEach((chip) => {
      const chipStep = Number(chip.dataset.step);
      chip.classList.toggle("is-active", chipStep === state.step);
    });
  }

  function render(animate = false) {
    const statusClass = getStatusClass(state.count);

    counterValueEl.textContent = formatNumber(state.count);
    counterValueEl.classList.remove("is-zero", "is-positive", "is-negative");
    counterValueEl.classList.add(statusClass);

    statusBadgeEl.textContent = getStatusText(state.count);
    statusBadgeEl.classList.remove("is-zero", "is-positive", "is-negative");
    statusBadgeEl.classList.add(statusClass);

    statClicksEl.textContent = formatNumber(state.clicks);
    statMinEl.textContent = formatNumber(state.min);
    statMaxEl.textContent = formatNumber(state.max);

    updateStepUI();

    if (animate) {
      triggerPop();
    }
  }

  // ---------- Counter Actions ----------
  function changeCount(delta) {
    state.count += delta;
    state.clicks += 1;
    if (state.count < state.min) state.min = state.count;
    if (state.count > state.max) state.max = state.count;

    saveState();
    render(true);
  }

  function resetCount() {
    state.count = 0;
    state.clicks = 0;
    state.min = 0;
    state.max = 0;

    saveState();
    render(true);
  }

  function setStep(newStep) {
    const sanitized = Math.min(9999, Math.max(1, Math.floor(newStep) || 1));
    state.step = sanitized;
    saveState();
    updateStepUI();
  }

  // ---------- Event Listeners ----------
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  themeToggleBtn.addEventListener("click", toggleTheme);

  increaseBtn.addEventListener("click", () => changeCount(state.step));
  decreaseBtn.addEventListener("click", () => changeCount(-state.step));
  resetBtn.addEventListener("click", resetCount);

  stepChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setStep(Number(chip.dataset.step));
    });
  });

  customStepInput.addEventListener("input", () => {
    const val = Number(customStepInput.value);
    if (Number.isFinite(val) && val >= 1) {
      state.step = Math.min(9999, Math.floor(val));
      saveState();
      stepHintEl.textContent = `+${state.step} / −${state.step}`;
      stepChips.forEach((chip) => {
        chip.classList.toggle("is-active", Number(chip.dataset.step) === state.step);
      });
    }
  });

  customStepInput.addEventListener("blur", () => {
    setStep(Number(customStepInput.value));
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable);

    if (isTyping) return;

    if (event.key === "ArrowUp" || event.key === "+" || event.key === "=") {
      event.preventDefault();
      changeCount(state.step);
    } else if (event.key === "ArrowDown" || event.key === "-") {
      event.preventDefault();
      changeCount(-state.step);
    } else if (event.key === "r" || event.key === "R") {
      event.preventDefault();
      resetCount();
    }
  });

  // ---------- Init ----------
  loadState();
  applyTheme(getInitialTheme());
  applyLanguage(getInitialLang());
})();
