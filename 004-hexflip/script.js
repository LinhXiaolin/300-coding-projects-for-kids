(() => {
  const STORAGE_KEYS = {
    theme: "hexFlip.theme",
    mode: "hexFlip.mode",
    history: "hexFlip.history",
    currentHex: "hexFlip.currentHex",
    customBg: "hexFlip.customBg",
    lang: "hexFlip.lang",
  };

  const SUPPORTED_LANGS = ["vi", "en"];
  const MAX_HISTORY = 10;

  const TRANSLATIONS = {
    vi: {
      pageTitle: "HexFlip — Công cụ Đổi màu & Mã HEX",
      header: {
        subtitle: "Công cụ đổi màu nền & sao chép mã HEX nhanh chóng",
      },
      theme: {
        light: "Sáng",
        dark: "Tối",
      },
      aria: {
        langSwitch: "Chọn ngôn ngữ hiển thị",
        themeToggle: "Chuyển đổi chế độ Sáng và Tối",
        themeTitle: "Chuyển đổi chế độ Sáng / Tối",
        mainCard: "Công cụ đổi màu nền và sao chép mã HEX",
        modeSwitch: "Chế độ tạo màu ngẫu nhiên",
        pickerTitle: "Chọn màu tùy ý",
        colorPicker: "Chọn màu từ bảng màu",
        hexInput: "Nhập mã màu HEX",
        actions: "Thao tác màu",
        resetBgTitle: "Khôi phục nền pastel mặc định",
        formats: "Mã màu chi tiết",
        copyRgbTitle: "Bấm để sao chép RGB",
        copyHslTitle: "Bấm để sao chép HSL",
        presets: "Bảng màu pastel nhanh",
        history: "Lịch sử màu",
      },
      card: {
        badge: "Bộ tạo màu",
      },
      mode: {
        pastel: "Pastel",
        all: "Mọi màu",
      },
      preview: {
        pickColor: "Chọn màu",
        lightText: "Chữ sáng dễ đọc",
        darkText: "Chữ tối dễ đọc",
      },
      actions: {
        flip: "Đổi màu ngẫu nhiên",
        copyHex: "Sao chép HEX",
        copied: "Đã sao chép!",
        resetBg: "Nền mặc định",
      },
      presets: {
        title: "Bảng màu Pastel nhanh",
        hint: "Bấm để áp dụng",
        white: "Trắng",
        pink: "Hồng",
        purple: "Tím",
        sky: "Xanh trời",
        green: "Xanh lá",
        red: "Đỏ",
      },
      history: {
        title: "Màu gần đây",
        clear: "Xóa lịch sử",
        empty: "Chưa có màu nào trong lịch sử.",
        applyTitle: "Áp dụng",
      },
      shortcuts: {
        hintHtml: "Phím tắt: <kbd>Space</kbd> đổi màu · <kbd>C</kbd> sao chép HEX",
      },
      toast: {
        resetBg: "Đã khôi phục nền pastel mặc định",
        copiedPrefix: "Đã sao chép",
        copyError: "Không thể sao chép tự động",
        historyCleared: "Đã xóa lịch sử màu",
      },
      footer: {
        authorLabel: "Tác giả",
        authorValue: "Nguyễn Nhựt Linh",
        descLabel: "Mô tả",
        descValue: "Công cụ tạo màu ngẫu nhiên và sao chép mã HEX/RGB/HSL",
        noteLabel: "Ghi chú",
        noteValue: "Ý tưởng từ một bài tập lập trình",
      },
    },

    en: {
      pageTitle: "HexFlip — Color Flipper & HEX Tool",
      header: {
        subtitle: "Instant background color flipper & HEX code tool",
      },
      theme: {
        light: "Light",
        dark: "Dark",
      },
      aria: {
        langSwitch: "Select display language",
        themeToggle: "Toggle Light and Dark mode",
        themeTitle: "Switch Light / Dark mode",
        mainCard: "Background color flipper and HEX copy tool",
        modeSwitch: "Random color generation mode",
        pickerTitle: "Pick a custom color",
        colorPicker: "Pick a color from palette",
        hexInput: "Enter HEX color code",
        actions: "Color actions",
        resetBgTitle: "Restore default pastel background",
        formats: "Detailed color formats",
        copyRgbTitle: "Click to copy RGB",
        copyHslTitle: "Click to copy HSL",
        presets: "Quick pastel palette",
        history: "Color history",
      },
      card: {
        badge: "Color Generator",
      },
      mode: {
        pastel: "Pastel",
        all: "All Colors",
      },
      preview: {
        pickColor: "Pick Color",
        lightText: "Light text readable",
        darkText: "Dark text readable",
      },
      actions: {
        flip: "Random Color",
        copyHex: "Copy HEX",
        copied: "Copied!",
        resetBg: "Default Bg",
      },
      presets: {
        title: "Quick Pastel Palette",
        hint: "Click to apply",
        white: "White",
        pink: "Pink",
        purple: "Purple",
        sky: "Sky Blue",
        green: "Mint Green",
        red: "Coral Red",
      },
      history: {
        title: "Recent Colors",
        clear: "Clear History",
        empty: "No colors in history yet.",
        applyTitle: "Apply",
      },
      shortcuts: {
        hintHtml: "Shortcuts: <kbd>Space</kbd> flip color · <kbd>C</kbd> copy HEX",
      },
      toast: {
        resetBg: "Default pastel background restored",
        copiedPrefix: "Copied",
        copyError: "Unable to copy automatically",
        historyCleared: "Color history cleared",
      },
      footer: {
        authorLabel: "Author",
        authorValue: "Nguyen Nhut Linh",
        descLabel: "Description",
        descValue: "Random color generator with HEX/RGB/HSL copy",
        noteLabel: "Note",
        noteValue: "Inspired by a programming exercise",
      },
    },
  };

  // DOM elements
  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const langButtons = document.querySelectorAll("[data-lang-btn]");
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  const modeButtons = document.querySelectorAll(".mode-btn");
  const colorPreviewEl = document.getElementById("colorPreview");
  const contrastBadgeEl = document.getElementById("contrastBadge");
  const colorPickerEl = document.getElementById("colorPicker");
  const hexCodeEl = document.getElementById("hexCode");
  const hexInputEl = document.getElementById("hexInput");

  const flipBtn = document.getElementById("flipBtn");
  const copyBtn = document.getElementById("copyBtn");
  const copyBtnText = document.getElementById("copyBtnText");
  const resetBgBtn = document.getElementById("resetBgBtn");

  const rgbValueEl = document.getElementById("rgbValue");
  const hslValueEl = document.getElementById("hslValue");
  const formatButtons = document.querySelectorAll(".format-box");
  const presetChips = document.querySelectorAll(".preset-chip");
  const historyListEl = document.getElementById("historyList");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  const toastEl = document.getElementById("toast");

  // State
  let currentLang = "vi";
  let currentHex = "#E6D6FF";
  let randomMode = "pastel";
  let useCustomBg = false;
  let history = loadHistory();
  let toastTimer = null;
  let copyResetTimer = null;

  try {
    currentHex = localStorage.getItem(STORAGE_KEYS.currentHex) || "#E6D6FF";
    randomMode = localStorage.getItem(STORAGE_KEYS.mode) === "all" ? "all" : "pastel";
    useCustomBg = localStorage.getItem(STORAGE_KEYS.customBg) === "true";
  } catch {
    // Ignore storage errors
  }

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

  function updateContrastLabel() {
    const isDarkSwatch = colorPreviewEl.classList.contains("is-dark-swatch");
    const preview = TRANSLATIONS[currentLang].preview;
    contrastBadgeEl.textContent = isDarkSwatch ? preview.lightText : preview.darkText;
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
    updateContrastLabel();
    renderHistory();
  }

  // ---------- Theme Handling ----------
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage errors
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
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
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  }

  // ---------- Color Conversion & Validation ----------
  function normalizeHex(input) {
    const cleaned = String(input || "").trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
      const expanded = cleaned
        .split("")
        .map((c) => c + c)
        .join("");
      return `#${expanded.toUpperCase()}`;
    }
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
      return `#${cleaned.toUpperCase()}`;
    }
    return null;
  }

  function hexToRgb(hex) {
    const num = parseInt(hex.slice(1), 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;

    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (d !== 0) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rn:
          h = (gn - bn) / d + (gn < bn ? 6 : 0);
          break;
        case gn:
          h = (bn - rn) / d + 2;
          break;
        default:
          h = (rn - gn) / d + 4;
          break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  }

  function hslToHex(h, s, l) {
    const sn = s / 100;
    const ln = l / 100;
    const k = (n) => (n + h / 30) % 12;
    const a = sn * Math.min(ln, 1 - ln);
    const f = (n) => ln - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

    const toHex = (x) =>
      Math.round(255 * x)
        .toString(16)
        .padStart(2, "0")
        .toUpperCase();

    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
  }

  function isDarkColor(r, g, b) {
    // Perceived luminance (ITU-R BT.709)
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return luminance < 0.56;
  }

  function generateRandomHex() {
    if (randomMode === "pastel") {
      const h = Math.floor(Math.random() * 360);
      const s = 68 + Math.floor(Math.random() * 28); // 68% - 95%
      const l = 82 + Math.floor(Math.random() * 12); // 82% - 93%
      return hslToHex(h, s, l);
    }

    const randomInt = Math.floor(Math.random() * 0xffffff);
    return `#${randomInt.toString(16).padStart(6, "0").toUpperCase()}`;
  }

  // ---------- History Persistence ----------
  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item) => normalizeHex(item)).slice(0, MAX_HISTORY);
    } catch {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }

  function pushHistory(hex) {
    history = [hex, ...history.filter((item) => item !== hex)].slice(0, MAX_HISTORY);
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    const histDict = TRANSLATIONS[currentLang].history;
    historyListEl.innerHTML = "";

    if (history.length === 0) {
      const empty = document.createElement("span");
      empty.className = "history-empty";
      empty.textContent = histDict.empty;
      historyListEl.appendChild(empty);
      return;
    }

    history.forEach((hex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.title = `${histDict.applyTitle} ${hex}`;

      const dot = document.createElement("span");
      dot.className = "history-dot";
      dot.style.backgroundColor = hex;

      const label = document.createElement("span");
      label.textContent = hex;

      btn.appendChild(dot);
      btn.appendChild(label);
      btn.addEventListener("click", () => applyColor(hex, { applyToPage: true, record: false }));
      historyListEl.appendChild(btn);
    });
  }

  // ---------- Apply Color & Render ----------
  function applyColor(hex, options = {}) {
    const { applyToPage = true, record = true } = options;
    const validHex = normalizeHex(hex);
    if (!validHex) return;

    currentHex = validHex;
    const { r, g, b } = hexToRgb(validHex);
    const { h, s, l } = rgbToHsl(r, g, b);
    const darkSwatch = isDarkColor(r, g, b);

    colorPreviewEl.style.backgroundColor = validHex;
    colorPreviewEl.classList.toggle("is-dark-swatch", darkSwatch);
    updateContrastLabel();

    hexCodeEl.textContent = validHex;
    hexInputEl.value = validHex;
    colorPickerEl.value = validHex;
    rgbValueEl.textContent = `rgb(${r}, ${g}, ${b})`;
    hslValueEl.textContent = `hsl(${h}, ${s}%, ${l}%)`;

    if (applyToPage) {
      useCustomBg = true;
      bodyEl.classList.add("has-custom-bg");
      bodyEl.style.backgroundColor = validHex;
      try {
        localStorage.setItem(STORAGE_KEYS.customBg, "true");
      } catch {
        // Ignore storage errors
      }
    }

    try {
      localStorage.setItem(STORAGE_KEYS.currentHex, validHex);
    } catch {
      // Ignore storage errors
    }

    if (record) {
      pushHistory(validHex);
    }
  }

  function resetPageBackground() {
    useCustomBg = false;
    bodyEl.classList.remove("has-custom-bg");
    bodyEl.style.backgroundColor = "";
    try {
      localStorage.setItem(STORAGE_KEYS.customBg, "false");
    } catch {
      // Ignore storage errors
    }
    showToast(TRANSLATIONS[currentLang].toast.resetBg);
  }

  // ---------- Clipboard & Toast ----------
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1900);
  }

  async function copyText(text, label = text) {
    const toastDict = TRANSLATIONS[currentLang].toast;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(`${toastDict.copiedPrefix} ${label}`);
      return true;
    } catch {
      showToast(toastDict.copyError);
      return false;
    }
  }

  async function handleCopyHex() {
    const ok = await copyText(currentHex, currentHex);
    if (!ok) return;

    copyBtnText.textContent = TRANSLATIONS[currentLang].actions.copied;
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      copyBtnText.textContent = TRANSLATIONS[currentLang].actions.copyHex;
    }, 1500);
  }

  // ---------- Mode Switch ----------
  function syncModeButtons() {
    modeButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mode === randomMode);
    });
  }

  // ---------- Event Listeners ----------
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  themeToggleBtn.addEventListener("click", toggleTheme);

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      randomMode = btn.dataset.mode === "all" ? "all" : "pastel";
      try {
        localStorage.setItem(STORAGE_KEYS.mode, randomMode);
      } catch {
        // Ignore storage errors
      }
      syncModeButtons();
    });
  });

  flipBtn.addEventListener("click", () => {
    const nextHex = generateRandomHex();
    applyColor(nextHex, { applyToPage: true, record: true });
  });

  copyBtn.addEventListener("click", handleCopyHex);
  resetBgBtn.addEventListener("click", resetPageBackground);

  colorPickerEl.addEventListener("input", () => {
    applyColor(colorPickerEl.value, { applyToPage: true, record: false });
  });

  colorPickerEl.addEventListener("change", () => {
    applyColor(colorPickerEl.value, { applyToPage: true, record: true });
  });

  hexInputEl.addEventListener("input", () => {
    const normalized = normalizeHex(hexInputEl.value);
    if (normalized) {
      applyColor(normalized, { applyToPage: true, record: true });
    }
  });

  hexInputEl.addEventListener("blur", () => {
    hexInputEl.value = currentHex;
  });

  formatButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.copyTarget;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        copyText(targetEl.textContent, targetEl.textContent);
      }
    });
  });

  presetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      applyColor(chip.dataset.hex, { applyToPage: true, record: true });
    });
  });

  clearHistoryBtn.addEventListener("click", () => {
    history = [];
    saveHistory();
    renderHistory();
    showToast(TRANSLATIONS[currentLang].toast.historyCleared);
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable);

    if (isTyping) return;

    if (event.code === "Space") {
      event.preventDefault();
      applyColor(generateRandomHex(), { applyToPage: true, record: true });
    } else if (event.key === "c" || event.key === "C") {
      event.preventDefault();
      handleCopyHex();
    }
  });

  // ---------- Init ----------
  applyTheme(getInitialTheme());
  syncModeButtons();
  applyColor(normalizeHex(currentHex) || "#E6D6FF", {
    applyToPage: useCustomBg,
    record: false,
  });
  applyLanguage(getInitialLang());
})();
