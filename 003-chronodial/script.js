(() => {
  const STORAGE_KEYS = {
    theme: "chronoDial.theme",
    format: "chronoDial.format",
    sweep: "chronoDial.sweep",
    lang: "chronoDial.lang",
  };

  const SUPPORTED_LANGS = ["vi", "en"];
  const SVG_NS = "http://www.w3.org/2000/svg";

  const TRANSLATIONS = {
    vi: {
      locale: "vi-VN",
      pageTitle: "ChronoDial — Đồng hồ Thời gian thực",
      header: {
        subtitle: "Đồng hồ kim & đồng hồ số thời gian thực",
      },
      theme: {
        light: "Sáng",
        dark: "Tối",
      },
      aria: {
        langSwitch: "Chọn ngôn ngữ hiển thị",
        themeToggle: "Chuyển đổi chế độ Sáng và Tối",
        themeTitle: "Chuyển đổi chế độ Sáng / Tối",
        clockGrid: "Đồng hồ số và đồng hồ kim thời gian thực",
        analogCard: "Đồng hồ kim",
        analogSvg: "Mặt đồng hồ kim thời gian thực",
        digitalCard: "Đồng hồ số",
        settingsBar: "Tùy chọn đồng hồ",
        formatGroup: "Định dạng 12 hoặc 24 giờ",
        sweepGroup: "Chế độ kim giây",
        metaGrid: "Thông tin thời gian",
      },
      analog: {
        badge: "Đồng hồ kim",
        live: "Thời gian thực",
        hour: "Giờ",
        minute: "Phút",
        second: "Giây",
      },
      digital: {
        badge: "Đồng hồ số",
        caption: "Giờ hiện tại",
        loadingDate: "Đang tải ngày...",
        periods: {
          morning: "Buổi sáng",
          midday: "Buổi trưa",
          afternoon: "Buổi chiều",
          evening: "Buổi tối",
          night: "Đêm khuya",
        },
      },
      settings: {
        formatLabel: "Định dạng",
        sweepLabel: "Kim giây",
        smooth: "Mượt",
        tick: "Từng giây",
      },
      meta: {
        timezone: "Múi giờ",
        week: "Tuần thứ",
        dayOfYear: "Ngày trong năm",
        weekPrefix: "Tuần",
        dayPrefix: "Ngày",
      },
      footer: {
        authorLabel: "Tác giả",
        authorValue: "Nguyễn Nhựt Linh",
        descLabel: "Mô tả",
        descValue: "Ứng dụng đồng hồ kim & đồng hồ số thời gian thực",
        noteLabel: "Ghi chú",
        noteValue: "Ý tưởng từ một bài tập lập trình",
      },
    },

    en: {
      locale: "en-US",
      pageTitle: "ChronoDial — Real-Time Clock",
      header: {
        subtitle: "Real-time Analog & Digital Clock",
      },
      theme: {
        light: "Light",
        dark: "Dark",
      },
      aria: {
        langSwitch: "Select display language",
        themeToggle: "Toggle Light and Dark mode",
        themeTitle: "Switch Light / Dark mode",
        clockGrid: "Real-time analog and digital clock",
        analogCard: "Analog clock",
        analogSvg: "Real-time analog clock face",
        digitalCard: "Digital clock",
        settingsBar: "Clock settings",
        formatGroup: "12-hour or 24-hour format",
        sweepGroup: "Second hand motion",
        metaGrid: "Time details",
      },
      analog: {
        badge: "Analog",
        live: "Live",
        hour: "Hour",
        minute: "Minute",
        second: "Second",
      },
      digital: {
        badge: "Digital",
        caption: "Current Time",
        loadingDate: "Loading date...",
        periods: {
          morning: "Morning",
          midday: "Midday",
          afternoon: "Afternoon",
          evening: "Evening",
          night: "Late Night",
        },
      },
      settings: {
        formatLabel: "Format",
        sweepLabel: "Second Hand",
        smooth: "Smooth",
        tick: "Tick",
      },
      meta: {
        timezone: "Time Zone",
        week: "Week",
        dayOfYear: "Day of Year",
        weekPrefix: "Week",
        dayPrefix: "Day",
      },
      footer: {
        authorLabel: "Author",
        authorValue: "Nguyen Nhut Linh",
        descLabel: "Description",
        descValue: "Real-time analog & digital clock app",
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

  const dialTicksEl = document.getElementById("dialTicks");
  const dialNumbersEl = document.getElementById("dialNumbers");
  const hourHandEl = document.getElementById("hourHand");
  const minuteHandEl = document.getElementById("minuteHand");
  const secondHandEl = document.getElementById("secondHand");

  const digitalTimeEl = document.getElementById("digitalTime");
  const meridiemBadgeEl = document.getElementById("meridiemBadge");
  const digitalDateEl = document.getElementById("digitalDate");
  const dayPeriodBadgeEl = document.getElementById("dayPeriodBadge");

  const metaTimezoneEl = document.getElementById("metaTimezone");
  const metaWeekEl = document.getElementById("metaWeek");
  const metaDayOfYearEl = document.getElementById("metaDayOfYear");

  const formatButtons = document.querySelectorAll("[data-format]");
  const sweepButtons = document.querySelectorAll("[data-sweep]");

  // Settings state
  let currentLang = "vi";
  let use12Hour = false;
  let smoothSecond = true;
  let lastDateKey = "";

  try {
    use12Hour = localStorage.getItem(STORAGE_KEYS.format) === "12";
    smoothSecond = localStorage.getItem(STORAGE_KEYS.sweep) !== "tick";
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

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "vi";
    const dict = TRANSLATIONS[currentLang];

    htmlEl.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getNestedValue(dict, el.getAttribute("data-i18n"));
      if (value !== undefined) el.textContent = value;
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
    // Force date & metadata re-format in the new language on next frame
    lastDateKey = "";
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

  // ---------- Build Analog Dial ----------
  function buildAnalogFace() {
    const cx = 120;
    const cy = 120;

    // 60 tick marks
    for (let i = 0; i < 60; i++) {
      const isMajor = i % 5 === 0;
      const angleRad = ((i * 6 - 90) * Math.PI) / 180;
      const outerR = 99;
      const innerR = isMajor ? 89 : 94;

      const x1 = cx + innerR * Math.cos(angleRad);
      const y1 = cy + innerR * Math.sin(angleRad);
      const x2 = cx + outerR * Math.cos(angleRad);
      const y2 = cy + outerR * Math.sin(angleRad);

      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", x1.toFixed(2));
      line.setAttribute("y1", y1.toFixed(2));
      line.setAttribute("x2", x2.toFixed(2));
      line.setAttribute("y2", y2.toFixed(2));
      line.setAttribute("class", isMajor ? "tick-major" : "tick-minor");
      dialTicksEl.appendChild(line);
    }

    // 12 hour numerals
    for (let h = 1; h <= 12; h++) {
      const angleRad = ((h * 30 - 90) * Math.PI) / 180;
      const radius = 75;
      const x = cx + radius * Math.cos(angleRad);
      const y = cy + radius * Math.sin(angleRad);

      const text = document.createElementNS(SVG_NS, "text");
      text.setAttribute("x", x.toFixed(2));
      text.setAttribute("y", y.toFixed(2));
      text.setAttribute(
        "class",
        h % 3 === 0 ? "dial-number is-cardinal" : "dial-number"
      );
      text.textContent = String(h);
      dialNumbersEl.appendChild(text);
    }
  }

  // ---------- Date & Time Helpers ----------
  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function getDayPeriod(hour) {
    const periods = TRANSLATIONS[currentLang].digital.periods;
    if (hour >= 5 && hour < 11) return periods.morning;
    if (hour >= 11 && hour < 14) return periods.midday;
    if (hour >= 14 && hour < 18) return periods.afternoon;
    if (hour >= 18 && hour < 22) return periods.evening;
    return periods.night;
  }

  function getUtcOffsetLabel(date) {
    const offsetMinutes = -date.getTimezoneOffset();
    const sign = offsetMinutes >= 0 ? "+" : "-";
    const absMinutes = Math.abs(offsetMinutes);
    const hrs = Math.floor(absMinutes / 60);
    const mins = absMinutes % 60;
    return mins === 0 ? `UTC${sign}${hrs}` : `UTC${sign}${hrs}:${pad2(mins)}`;
  }

  function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60000;
    return Math.floor(diff / 86400000);
  }

  function getIsoWeekNumber(date) {
    const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = temp.getUTCDay() || 7;
    temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
    return Math.ceil(((temp - yearStart) / 86400000 + 1) / 7);
  }

  function formatLocalizedDate(date) {
    const locale = TRANSLATIONS[currentLang].locale;
    const formatted = new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);

    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }

  // ---------- Clock Update Loop ----------
  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ms = now.getMilliseconds();

    // Analog angles
    const smoothSec = smoothSecond ? seconds + ms / 1000 : seconds;
    const secondDeg = smoothSec * 6;
    const minuteDeg = (minutes + smoothSec / 60) * 6;
    const hourDeg = ((hours % 12) + minutes / 60 + seconds / 3600) * 30;

    hourHandEl.setAttribute("transform", `rotate(${hourDeg.toFixed(2)} 120 120)`);
    minuteHandEl.setAttribute("transform", `rotate(${minuteDeg.toFixed(2)} 120 120)`);
    secondHandEl.setAttribute("transform", `rotate(${secondDeg.toFixed(2)} 120 120)`);

    // Digital time
    let displayHour = hours;
    if (use12Hour) {
      const meridiem = hours >= 12 ? "PM" : "AM";
      displayHour = hours % 12 || 12;
      meridiemBadgeEl.textContent = meridiem;
      meridiemBadgeEl.hidden = false;
    } else {
      meridiemBadgeEl.hidden = true;
    }

    digitalTimeEl.textContent = `${pad2(displayHour)}:${pad2(minutes)}:${pad2(seconds)}`;
    dayPeriodBadgeEl.textContent = getDayPeriod(hours);

    // Date & metadata (update once per day, on first render, or after language switch)
    const dateKey = `${currentLang}-${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    if (dateKey !== lastDateKey) {
      lastDateKey = dateKey;
      const meta = TRANSLATIONS[currentLang].meta;
      digitalDateEl.textContent = formatLocalizedDate(now);
      metaTimezoneEl.textContent = getUtcOffsetLabel(now);
      metaWeekEl.textContent = `${meta.weekPrefix} ${getIsoWeekNumber(now)}`;
      metaDayOfYearEl.textContent = `${meta.dayPrefix} ${getDayOfYear(now)}`;
    }

    requestAnimationFrame(updateClock);
  }

  // ---------- Settings Controls ----------
  function syncSettingButtons() {
    formatButtons.forEach((btn) => {
      const is12 = btn.dataset.format === "12";
      btn.classList.toggle("is-active", is12 === use12Hour);
    });

    sweepButtons.forEach((btn) => {
      const isSmooth = btn.dataset.sweep === "smooth";
      btn.classList.toggle("is-active", isSmooth === smoothSecond);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  themeToggleBtn.addEventListener("click", toggleTheme);

  formatButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      use12Hour = btn.dataset.format === "12";
      try {
        localStorage.setItem(STORAGE_KEYS.format, use12Hour ? "12" : "24");
      } catch {
        // Ignore storage errors
      }
      syncSettingButtons();
    });
  });

  sweepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      smoothSecond = btn.dataset.sweep === "smooth";
      try {
        localStorage.setItem(STORAGE_KEYS.sweep, smoothSecond ? "smooth" : "tick");
      } catch {
        // Ignore storage errors
      }
      syncSettingButtons();
    });
  });

  // ---------- Init ----------
  applyTheme(getInitialTheme());
  applyLanguage(getInitialLang());
  buildAnalogFace();
  syncSettingButtons();
  requestAnimationFrame(updateClock);
})();
