(() => {
  const STORAGE_KEYS = {
    theme: "calcly.theme",
    history: "calcly.history",
    lang: "calcly.lang",
  };

  const SUPPORTED_LANGS = ["vi", "en"];
  const MAX_DIGITS = 14;
  const MAX_HISTORY = 8;

  const OP_SYMBOLS = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷",
  };

  const TRANSLATIONS = {
    vi: {
      pageTitle: "Calcly — Máy tính bỏ túi",
      header: {
        subtitle: "Máy tính bỏ túi thông minh & gọn nhẹ",
      },
      theme: {
        light: "Sáng",
        dark: "Tối",
      },
      aria: {
        langSwitch: "Chọn ngôn ngữ hiển thị",
        themeToggle: "Chuyển đổi chế độ Sáng và Tối",
        themeTitle: "Chuyển đổi chế độ Sáng / Tối",
        calcCard: "Máy tính bỏ túi cơ bản",
        historyPanel: "Lịch sử tính toán",
        keypad: "Bàn phím số và phép tính",
        clear: "Xóa tất cả",
        backspace: "Xóa một ký tự",
        percent: "Phần trăm",
        divide: "Chia",
        multiply: "Nhân",
        subtract: "Trừ",
        add: "Cộng",
        toggleSign: "Đổi dấu",
        decimal: "Dấu thập phân",
        equals: "Bằng",
      },
      card: {
        badge: "Máy tính cơ bản",
      },
      history: {
        toggleLabel: "Lịch sử",
        title: "Phép tính gần đây",
        clear: "Xóa",
        empty: "Chưa có phép tính nào.",
        reuseTitle: "Bấm để dùng lại kết quả này",
      },
      errors: {
        generic: "Lỗi",
        divideByZero: "Không thể chia cho 0",
      },
      shortcuts: {
        hintHtml:
          "Hỗ trợ bàn phím: <kbd>0–9</kbd> · <kbd>+</kbd> <kbd>-</kbd> <kbd>*</kbd> <kbd>/</kbd> · <kbd>Enter</kbd> · <kbd>Esc</kbd>",
      },
      footer: {
        authorLabel: "Tác giả",
        authorValue: "Nguyễn Nhựt Linh",
        descLabel: "Mô tả",
        descValue: "Ứng dụng máy tính bỏ túi hỗ trợ lịch sử và bàn phím",
        noteLabel: "Ghi chú",
        noteValue: "Ý tưởng từ một bài tập lập trình",
      },
    },

    en: {
      pageTitle: "Calcly — Pocket Calculator",
      header: {
        subtitle: "Clean & lightweight pocket calculator",
      },
      theme: {
        light: "Light",
        dark: "Dark",
      },
      aria: {
        langSwitch: "Select display language",
        themeToggle: "Toggle Light and Dark mode",
        themeTitle: "Switch Light / Dark mode",
        calcCard: "Basic pocket calculator",
        historyPanel: "Calculation history",
        keypad: "Number and operator keypad",
        clear: "Clear all",
        backspace: "Backspace",
        percent: "Percent",
        divide: "Divide",
        multiply: "Multiply",
        subtract: "Subtract",
        add: "Add",
        toggleSign: "Toggle sign",
        decimal: "Decimal point",
        equals: "Equals",
      },
      card: {
        badge: "Standard",
      },
      history: {
        toggleLabel: "History",
        title: "Recent Calculations",
        clear: "Clear",
        empty: "No calculations yet.",
        reuseTitle: "Click to reuse this result",
      },
      errors: {
        generic: "Error",
        divideByZero: "Cannot divide by 0",
      },
      shortcuts: {
        hintHtml:
          "Keyboard: <kbd>0–9</kbd> · <kbd>+</kbd> <kbd>-</kbd> <kbd>*</kbd> <kbd>/</kbd> · <kbd>Enter</kbd> · <kbd>Esc</kbd>",
      },
      footer: {
        authorLabel: "Author",
        authorValue: "Nguyen Nhut Linh",
        descLabel: "Description",
        descValue: "Pocket calculator with history & keyboard support",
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

  const expressionTextEl = document.getElementById("expressionText");
  const resultTextEl = document.getElementById("resultText");
  const historyToggleBtn = document.getElementById("historyToggle");
  const historyCountEl = document.getElementById("historyCount");
  const historyPanelEl = document.getElementById("historyPanel");
  const historyListEl = document.getElementById("historyList");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");

  const keypadEl = document.querySelector(".keypad");
  const opButtons = document.querySelectorAll(".key-op");

  // Calculator state
  let currentLang = "vi";
  let currentValue = "0";
  let previousValue = null;
  let operator = null;
  let waitingForOperand = false;
  let expressionText = "";
  let hasError = false;
  let errorCode = null;
  let history = loadHistory();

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
    renderHistory();
    renderDisplay();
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

  // ---------- Number Formatting & Math ----------
  function cleanFloat(num) {
    if (!Number.isFinite(num)) return null;
    const rounded = Number(num.toPrecision(12));
    return Object.is(rounded, -0) ? 0 : rounded;
  }

  function formatDisplay(valStr) {
    const errors = TRANSLATIONS[currentLang].errors;
    if (valStr === "-" || valStr === "-0") return valStr;

    const num = Number(valStr);
    if (!Number.isFinite(num)) return errors.generic;

    if (Math.abs(num) >= 1e12 || (Math.abs(num) > 0 && Math.abs(num) < 1e-7)) {
      return num.toExponential(6).replace(/\.?0+e/, "e");
    }

    const hasTrailingDot = valStr.endsWith(".");
    const [intPart, decPart] = valStr.split(".");
    const formattedInt = Number(intPart).toLocaleString("en-US");

    if (hasTrailingDot) return `${formattedInt}.`;
    if (decPart !== undefined) return `${formattedInt}.${decPart}`;
    return formattedInt;
  }

  function compute(a, b, op) {
    switch (op) {
      case "+":
        return cleanFloat(a + b);
      case "-":
        return cleanFloat(a - b);
      case "*":
        return cleanFloat(a * b);
      case "/":
        if (b === 0) return null;
        return cleanFloat(a / b);
      default:
        return b;
    }
  }

  // ---------- History ----------
  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]");
      return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY) : [];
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

  function addHistory(expr, res) {
    history = [{ expr, res }, ...history].slice(0, MAX_HISTORY);
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    const histDict = TRANSLATIONS[currentLang].history;
    historyCountEl.textContent = String(history.length);
    historyListEl.innerHTML = "";

    if (history.length === 0) {
      const empty = document.createElement("span");
      empty.className = "history-empty";
      empty.textContent = histDict.empty;
      historyListEl.appendChild(empty);
      return;
    }

    history.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.title = histDict.reuseTitle;

      const exprSpan = document.createElement("span");
      exprSpan.className = "history-expr";
      exprSpan.textContent = item.expr;

      const resSpan = document.createElement("span");
      resSpan.className = "history-res";
      resSpan.textContent = `= ${formatDisplay(String(item.res))}`;

      btn.appendChild(exprSpan);
      btn.appendChild(resSpan);

      btn.addEventListener("click", () => {
        hasError = false;
        errorCode = null;
        currentValue = String(item.res);
        previousValue = null;
        operator = null;
        waitingForOperand = false;
        expressionText = `${item.expr} =`;
        renderDisplay();
      });

      historyListEl.appendChild(btn);
    });
  }

  // ---------- Render Display ----------
  function renderDisplay() {
    const errors = TRANSLATIONS[currentLang].errors;
    const formatted = hasError
      ? errorCode === "divideByZero"
        ? errors.divideByZero
        : errors.generic
      : formatDisplay(currentValue);
    resultTextEl.textContent = formatted;
    resultTextEl.classList.toggle("is-error", hasError);
    resultTextEl.classList.toggle("is-compact", !hasError && formatted.length > 10);

    expressionTextEl.textContent = expressionText || "\u00A0";

    opButtons.forEach((btn) => {
      btn.classList.toggle("is-active", !hasError && waitingForOperand && btn.dataset.op === operator);
    });
  }

  // ---------- Calculator Actions ----------
  function clearAll() {
    currentValue = "0";
    previousValue = null;
    operator = null;
    waitingForOperand = false;
    expressionText = "";
    hasError = false;
    errorCode = null;
    renderDisplay();
  }

  function inputDigit(digit) {
    if (hasError) {
      clearAll();
    }

    if (waitingForOperand) {
      currentValue = digit;
      waitingForOperand = false;
    } else {
      const rawDigits = currentValue.replace(/[^0-9]/g, "");
      if (rawDigits.length >= MAX_DIGITS) return;
      currentValue = currentValue === "0" ? digit : currentValue + digit;
    }

    renderDisplay();
  }

  function inputDecimal() {
    if (hasError) {
      clearAll();
    }

    if (waitingForOperand) {
      currentValue = "0.";
      waitingForOperand = false;
    } else if (!currentValue.includes(".")) {
      currentValue += ".";
    }

    renderDisplay();
  }

  function handleBackspace() {
    if (hasError) {
      clearAll();
      return;
    }
    if (waitingForOperand) return;

    if (currentValue.length <= 1 || (currentValue.length === 2 && currentValue.startsWith("-"))) {
      currentValue = "0";
    } else {
      currentValue = currentValue.slice(0, -1);
    }

    renderDisplay();
  }

  function toggleSign() {
    if (hasError) return;
    if (currentValue === "0") return;

    currentValue = currentValue.startsWith("-")
      ? currentValue.slice(1)
      : `-${currentValue}`;
    renderDisplay();
  }

  function applyPercent() {
    if (hasError) return;
    const num = Number(currentValue);
    if (!Number.isFinite(num)) return;

    const result = cleanFloat(num / 100);
    currentValue = String(result);
    renderDisplay();
  }

  function chooseOperator(nextOp) {
    if (hasError) {
      clearAll();
      return;
    }

    const inputNum = Number(currentValue);

    if (previousValue === null) {
      previousValue = inputNum;
    } else if (operator && !waitingForOperand) {
      const result = compute(previousValue, inputNum, operator);
      if (result === null) {
        hasError = true;
        errorCode = "divideByZero";
        expressionText = `${formatDisplay(String(previousValue))} ${OP_SYMBOLS[operator]} 0`;
        previousValue = null;
        operator = null;
        waitingForOperand = false;
        renderDisplay();
        return;
      }
      previousValue = result;
      currentValue = String(result);
    }

    operator = nextOp;
    waitingForOperand = true;
    expressionText = `${formatDisplay(String(previousValue))} ${OP_SYMBOLS[operator]}`;
    renderDisplay();
  }

  function evaluateEquals() {
    if (hasError || operator === null || previousValue === null) return;

    const secondNum = Number(currentValue);
    const exprLabel = `${formatDisplay(String(previousValue))} ${OP_SYMBOLS[operator]} ${formatDisplay(String(secondNum))}`;
    const result = compute(previousValue, secondNum, operator);

    if (result === null) {
      hasError = true;
      errorCode = "divideByZero";
      expressionText = `${exprLabel} =`;
      previousValue = null;
      operator = null;
      waitingForOperand = false;
      renderDisplay();
      return;
    }

    expressionText = `${exprLabel} =`;
    currentValue = String(result);
    previousValue = null;
    operator = null;
    waitingForOperand = true;

    addHistory(exprLabel, result);
    renderDisplay();
  }

  // ---------- Event Listeners ----------
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  themeToggleBtn.addEventListener("click", toggleTheme);

  historyToggleBtn.addEventListener("click", () => {
    const isHidden = historyPanelEl.hidden;
    historyPanelEl.hidden = !isHidden;
    historyToggleBtn.setAttribute("aria-expanded", String(isHidden));
  });

  clearHistoryBtn.addEventListener("click", () => {
    history = [];
    saveHistory();
    renderHistory();
  });

  keypadEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    if (btn.dataset.digit !== undefined) {
      inputDigit(btn.dataset.digit);
    } else if (btn.dataset.op) {
      chooseOperator(btn.dataset.op);
    } else if (btn.dataset.action === "decimal") {
      inputDecimal();
    } else if (btn.dataset.action === "clear") {
      clearAll();
    } else if (btn.dataset.action === "backspace") {
      handleBackspace();
    } else if (btn.dataset.action === "percent") {
      applyPercent();
    } else if (btn.dataset.action === "toggle-sign") {
      toggleSign();
    } else if (btn.dataset.action === "equals") {
      evaluateEquals();
    }
  });

  document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
      event.preventDefault();
      inputDigit(key);
    } else if (key === "." || key === ",") {
      event.preventDefault();
      inputDecimal();
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
      event.preventDefault();
      chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      evaluateEquals();
    } else if (key === "Backspace") {
      event.preventDefault();
      handleBackspace();
    } else if (key === "Escape" || key === "Delete") {
      event.preventDefault();
      clearAll();
    } else if (key === "%") {
      event.preventDefault();
      applyPercent();
    }
  });

  // ---------- Init ----------
  applyTheme(getInitialTheme());
  applyLanguage(getInitialLang());
})();
