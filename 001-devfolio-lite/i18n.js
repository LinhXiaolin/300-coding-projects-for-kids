/* =====================================================================
   DevFolio Lite — Internationalization (VI / EN)
   Grammatically accurate & professionally localized copy
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "devfolio-lite-lang";
  const SUPPORTED_LANGS = ["vi", "en"];

  const translations = {
    vi: {
      meta: {
        title: "DevFolio Lite | Hồ Sơ Năng Lực Cá Nhân",
        description:
          "DevFolio Lite — Trang portfolio cá nhân chuẩn responsive với tông màu pastel, chế độ Sáng/Tối và hỗ trợ song ngữ Việt – Anh."
      },
      aria: {
        themeToggle: "Chuyển đổi chế độ Sáng và Tối",
        themeSwitchTitle: "Chuyển chế độ Sáng / Tối",
        langSwitch: "Chọn ngôn ngữ hiển thị",
        brandHome: "DevFolio Lite — Trang chủ",
        navToggle: "Mở menu điều hướng",
        mainNav: "Điều hướng chính",
        avatarAlt: "Ảnh chân dung Nguyễn Nhựt Linh",
        projectThumb1: "Ảnh minh họa dự án 1",
        projectThumb2: "Ảnh minh họa dự án 2",
        projectThumb3: "Ảnh minh họa dự án 3"
      },
      theme: {
        light: "Sáng",
        dark: "Tối"
      },
      nav: {
        about: "Giới thiệu",
        skills: "Kỹ năng",
        projects: "Dự án",
        experience: "Học vấn & Kinh nghiệm",
        contact: "Liên hệ"
      },
      hero: {
        badge: "Xin chào, tôi là Nhựt Linh",
        title: "XIN CHÀO!",
        roleHtml:
          "Vai trò / Chuyên môn: <strong>Lập trình viên Web, Thiết kế đồ họa &amp; giao diện, Nhiếp ảnh gia, Quay phim &amp; Dựng phim, Nhân sự Sự kiện, Chuyên viên Quản trị Dữ liệu, Chuyên viên Content Marketing, Kỹ thuật viên</strong>",
        description:
          "Tôi là một lập trình viên trẻ và người sáng tạo nội dung số đa lĩnh vực, kết hợp tư duy kỹ thuật, quản trị dữ liệu và thẩm mỹ thị giác để xây dựng các sản phẩm web hiện đại, tối ưu trải nghiệm người dùng.",
        ctaProjects: "Xem dự án",
        ctaContact: "Liên hệ với tôi",
        metaExp: "Năm kinh nghiệm",
        metaProjects: "Dự án hoàn thành",
        metaSkills: "Kỹ năng cốt lõi",
        codeTag: "Nguyễn Nhựt Linh - Xiaolin",
        location: "Cần Thơ, Việt Nam"
      },
      about: {
        eyebrow: "01. Giới thiệu",
        title: "Về bản thân tôi",
        bioHeading: "Đôi nét về tôi",
        bioP1:
          "Xin chào! Tôi là Nguyễn Nhựt Linh, một lập trình viên trẻ luôn chủ động tìm kiếm cơ hội phát triển sự nghiệp trong lĩnh vực công nghệ thông tin, quản trị dữ liệu và truyền thông số.",
        bioP2:
          "Tôi yêu thích việc học hỏi các công nghệ mới và vận dụng tư duy lập trình để giải quyết những bài toán thực tiễn một cách hiệu quả, chỉn chu và bền vững.",
        tagHobby: "Sở thích: Nhiếp ảnh, Lập trình",
        tagGoal: "Mục tiêu: Phát triển sản phẩm số tối ưu",
        tagStyle: "Phong cách: Tối giản, chỉn chu, hiệu quả",
        infoHeading: "Thông tin cơ bản",
        labelFullName: "Họ và tên",
        valueFullName: "Nguyễn Nhựt Linh",
        labelDob: "Ngày sinh",
        valueDob: "17 tháng 8, 2004",
        labelAddress: "Địa chỉ",
        valueAddress: "Thành phố Cần Thơ, Việt Nam",
        labelEmail: "Email",
        valueEmail: "nhutlinhtechnoblade@gmail.com",
        labelPhone: "Số điện thoại",
        valuePhone: "0963 758 710",
        labelOccupation: "Công việc hiện tại",
        valueOccupationHtml:
          "Chuyên viên Content Marketing<br />Chuyên viên Quản trị Dữ liệu"
      },
      skills: {
        eyebrow: "02. Kỹ năng",
        title: "Công nghệ & Chuyên môn",
        frontendTitle: "Phát triển Frontend",
        frontendDesc:
          "Xây dựng giao diện người dùng hiện đại, chuẩn responsive và tối ưu trải nghiệm trên đa thiết bị.",
        backendTitle: "Backend & Cơ sở dữ liệu",
        backendDesc:
          "Phát triển hệ thống phía máy chủ, xây dựng API và thiết kế, quản trị cơ sở dữ liệu.",
        toolsTitle: "Công cụ & Kỹ năng mềm",
        toolsDesc:
          "Thành thạo các công cụ phát triển phần mềm, sáng tạo nội dung và kỹ năng phối hợp hiệu quả trong làm việc nhóm.",
        softComm: "Giao tiếp hiệu quả",
        softTime: "Quản lý thời gian",
        softResearch: "Tự học & Nghiên cứu",
        softAdapt: "Thích nghi công nghệ mới"
      },
      projects: {
        eyebrow: "03. Dự án",
        title: "Dự án tiêu biểu",
        thumb1: "Ảnh dự án 01",
        title1: "Dự án 1: ...",
        desc1: "...",
        thumb2: "Ảnh dự án 02",
        title2: "Dự án 2: ...",
        desc2: "...",
        thumb3: "Ảnh dự án 03",
        title3: "Dự án 3: ...",
        desc3: "...",
        demoHtml: "Xem Demo &rarr;",
        sourceHtml: "Mã nguồn &rarr;"
      },
      experience: {
        eyebrow: "04. Hành trình",
        title: "Học vấn & Kinh nghiệm",
        // Thêm bao nhiêu mục tùy thích vào mảng items (color: "pink" | "purple" | "sky" | "green" | "red")
        items: [
          {
            color: "pink",
            date: "10/2026 – 12/2026",
            title: "Vị trí / Chức danh: Nhân viên Kỹ thuật",
            org: "Công ty / Tổ chức: Can Tho Eco Resort",
            desc: ""
          },
          {
            color: "red",
            date: "07/2026 – 10/2026",
            title: "Vị trí / Chức danh: Nhân viên Kỹ thuật phần mềm",
            org: "Công ty / Tổ chức: CellphoneS Vietnam",
            desc: ""
          },
          {
            color: "sky",
            date: "05/2025 – 06/2027",
            title: "Chuyên ngành / Bằng cấp: Đại học Công nghệ Thông tin",
            org: "Trường học / Đơn vị đào tạo: Đại học Cần Thơ",
            desc: ""
          },
          {
            color: "green",
            date: "03/2024 – 10/2026",
            title: "Vị trí / Chức danh: Chuyên viên Kỹ thuật",
            org: "Công ty / Tổ chức: Trường Cao đẳng Cần Thơ",
            desc: ""
          },
          {
            color: "green",
            date: "08/2022 – 04/2025",
            title: "Chuyên ngành / Bằng cấp: Cao đẳng Hệ thống Thông tin",
            org: "Trường học / Đơn vị đào tạo: Trường Cao đẳng Cần Thơ",
            desc: ""
          }
        ]
      },
      contact: {
        eyebrow: "05. Liên hệ",
        title: "Kết nối với tôi",
        infoHeading: "Thông tin liên hệ",
        intro:
          "Tôi luôn sẵn sàng trao đổi về các dự án mới, cơ hội hợp tác hoặc vị trí công việc phù hợp. Hãy kết nối với tôi qua các kênh bên dưới.",
        labelEmail: "Email",
        labelPhone: "Điện thoại",
        labelAddress: "Địa chỉ",
        formHeading: "Gửi tin nhắn",
        formNameLabel: "Họ và tên",
        formNamePlaceholder: "Nhập họ và tên của bạn...",
        formEmailLabel: "Email",
        formEmailPlaceholder: "Nhập địa chỉ email của bạn...",
        formMessageLabel: "Nội dung",
        formMessagePlaceholder: "Nhập lời nhắn của bạn...",
        formSubmit: "Gửi tin nhắn"
      },
      footer: {
        creditHtml:
          "&copy; 2027 <strong>DevFolio Lite</strong> &mdash; Thực hiện bởi <span>Nguyễn Nhựt Linh</span>",
        backToTopHtml: "Lên đầu trang &uarr;"
      }
    },

    en: {
      meta: {
        title: "DevFolio Lite | Personal Portfolio",
        description:
          "DevFolio Lite — A responsive pastel personal portfolio featuring Light/Dark mode and bilingual Vietnamese–English support."
      },
      aria: {
        themeToggle: "Toggle Light and Dark mode",
        themeSwitchTitle: "Switch Light / Dark mode",
        langSwitch: "Select display language",
        brandHome: "DevFolio Lite — Home",
        navToggle: "Open navigation menu",
        mainNav: "Primary navigation",
        avatarAlt: "Portrait of Nguyen Nhut Linh",
        projectThumb1: "Project 1 preview image",
        projectThumb2: "Project 2 preview image",
        projectThumb3: "Project 3 preview image"
      },
      theme: {
        light: "Light",
        dark: "Dark"
      },
      nav: {
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact"
      },
      hero: {
        badge: "Hi, I'm Nhut Linh",
        title: "HELLO!",
        roleHtml:
          "Roles &amp; Specialties: <strong>Web Developer, Designer, Photographer, Videographer &amp; Video Editor, Event Staff, Data Governance Specialist, Content Marketing Specialist, Technician</strong>",
        description:
          "I am a versatile young developer and digital creator who bridges software engineering, data governance, and visual storytelling to build clean, modern, user-focused web experiences.",
        ctaProjects: "View Projects",
        ctaContact: "Contact Me",
        metaExp: "Years of Experience",
        metaProjects: "Completed Projects",
        metaSkills: "Core Skills",
        codeTag: "Nguyen Nhut Linh - Xiaolin",
        location: "Can Tho, Vietnam"
      },
      about: {
        eyebrow: "01. About",
        title: "About Me",
        bioHeading: "A Little About Myself",
        bioP1:
          "Hello! I'm Nguyen Nhut Linh, an ambitious young developer actively seeking opportunities to grow my career across software development, data governance, and digital marketing.",
        bioP2:
          "I am passionate about continuous learning and applying structured problem-solving through code to deliver reliable, thoughtful, and impactful solutions.",
        tagHobby: "Interests: Photography, Programming",
        tagGoal: "Goal: Building impactful digital products",
        tagStyle: "Style: Clean, detail-oriented, effective",
        infoHeading: "Personal Information",
        labelFullName: "Full Name",
        valueFullName: "Nguyen Nhut Linh",
        labelDob: "Date of Birth",
        valueDob: "August 17, 2004",
        labelAddress: "Location",
        valueAddress: "Can Tho City, Vietnam",
        labelEmail: "Email",
        valueEmail: "nhutlinhtechnoblade@gmail.com",
        labelPhone: "Phone",
        valuePhone: "+84 963 758 710",
        labelOccupation: "Current Roles",
        valueOccupationHtml:
          "Content Marketing Specialist<br />Data Governance Specialist"
      },
      skills: {
        eyebrow: "02. Skills",
        title: "Technologies & Expertise",
        frontendTitle: "Frontend Development",
        frontendDesc:
          "Building modern, responsive user interfaces with a strong focus on usability and performance across devices.",
        backendTitle: "Backend & Databases",
        backendDesc:
          "Developing server-side applications, designing APIs, and managing relational database systems.",
        toolsTitle: "Tools & Soft Skills",
        toolsDesc:
          "Proficient in modern development and creative suites alongside essential soft skills for collaborative environments.",
        softComm: "Effective Communication",
        softTime: "Time Management",
        softResearch: "Self-Learning & Research",
        softAdapt: "Adaptability to New Tech"
      },
      projects: {
        eyebrow: "03. Projects",
        title: "Featured Projects",
        thumb1: "Project Preview 01",
        title1: "Project 1: ...",
        desc1: "...",
        thumb2: "Project Preview 02",
        title2: "Project 2: ...",
        desc2: "...",
        thumb3: "Project Preview 03",
        title3: "Project 3: ...",
        desc3: "...",
        demoHtml: "Live Demo &rarr;",
        sourceHtml: "Source Code &rarr;"
      },
      experience: {
        eyebrow: "04. Journey",
        title: "Education & Experience",
        // Add as many entries as needed to the items array (color: "pink" | "purple" | "sky" | "green" | "red")
        items: [
          {
            color: "pink",
            date: "10/2026 – 12/2026",
            title: "Role / Position: Technician",
            org: "Company / Organization: Can Tho Eco Resort",
            desc: ""
          },
          {
            color: "red",
            date: "07/2026 – 10/2026",
            title: "Role / Position: Software Technician",
            org: "Company / Organization: CellphoneS Vietnam",
            desc: ""
          },
          {
            color: "sky",
            date: "05/2025 – 06/2027",
            title: "Major / Degree: Bachelor's Degree in Information Technology",
            org: "University / Institution: Can Tho University",
            desc: ""
          },
          {
            color: "green",
            date: "03/2024 – 10/2026",
            title: "Role / Position: Technical Specialist",
            org: "Company / Organization: Can Tho College",
            desc: ""
          },
          {
            color: "green",
            date: "08/2022 – 04/2025",
            title: "Major / Degree: Associate Degree in Information Systems",
            org: "University / Institution: Can Tho College",
            desc: ""
          }
        ]
      },
      contact: {
        eyebrow: "05. Contact",
        title: "Get in Touch",
        infoHeading: "Contact Information",
        intro:
          "I am always open to discussing new projects, creative collaborations, or career opportunities. Feel free to reach out through any of the channels below.",
        labelEmail: "Email",
        valueEmail: "nhutlinhtechnoblade@gmail.com",
        labelPhone: "Phone",
        labelAddress: "Location",
        formHeading: "Send a Message",
        formNameLabel: "Full Name",
        formNamePlaceholder: "Enter your full name...",
        formEmailLabel: "Email Address",
        formEmailPlaceholder: "Enter your email address...",
        formMessageLabel: "Message",
        formMessagePlaceholder: "Write your message here...",
        formSubmit: "Send Message"
      },
      footer: {
        creditHtml:
          "&copy; 2027 <strong>DevFolio Lite</strong> &mdash; Crafted by <span>Nguyen Nhut Linh</span>",
        backToTopHtml: "Back to Top &uarr;"
      }
    }
  };

  function getValue(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  const TIMELINE_COLORS = ["pink", "purple", "sky", "green", "red"];
  const COLOR_ALIASES = { blue: "sky" };

  function renderTimeline(items) {
    const container = document.getElementById("experience-timeline");
    if (!container || !Array.isArray(items)) return;

    container.textContent = "";
    items.forEach(function (item, index) {
      const requested = COLOR_ALIASES[item.color] || item.color;
      const color = TIMELINE_COLORS.includes(requested)
        ? requested
        : TIMELINE_COLORS[index % TIMELINE_COLORS.length];

      const article = document.createElement("article");
      article.className = "timeline-item";

      const dot = document.createElement("div");
      dot.className = "timeline-dot dot-" + color;
      dot.setAttribute("aria-hidden", "true");

      const content = document.createElement("div");
      content.className = "card timeline-content";

      if (item.date) {
        const dateEl = document.createElement("span");
        dateEl.className = "timeline-date date-" + color;
        dateEl.textContent = item.date;
        content.appendChild(dateEl);
      }

      if (item.title) {
        const titleEl = document.createElement("h3");
        titleEl.textContent = item.title;
        content.appendChild(titleEl);
      }

      if (item.org) {
        const orgEl = document.createElement("p");
        orgEl.className = "timeline-org";
        orgEl.textContent = item.org;
        content.appendChild(orgEl);
      }

      if (item.desc) {
        const descEl = document.createElement("p");
        descEl.className = "timeline-desc";
        descEl.textContent = item.desc;
        content.appendChild(descEl);
      }

      article.appendChild(dot);
      article.appendChild(content);
      container.appendChild(article);
    });
  }

  function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) {
      lang = "vi";
    }

    const dict = translations[lang];
    document.documentElement.lang = lang;

    if (dict.meta && dict.meta.title) {
      document.title = dict.meta.title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta && dict.meta.description) {
      metaDesc.setAttribute("content", dict.meta.description);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = getValue(dict, el.getAttribute("data-i18n"));
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const value = getValue(dict, el.getAttribute("data-i18n-html"));
      if (value !== undefined) {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const value = getValue(dict, el.getAttribute("data-i18n-placeholder"));
      if (value !== undefined) {
        el.setAttribute("placeholder", value);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const value = getValue(dict, el.getAttribute("data-i18n-aria"));
      if (value !== undefined) {
        el.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const value = getValue(dict, el.getAttribute("data-i18n-title"));
      if (value !== undefined) {
        el.setAttribute("title", value);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const value = getValue(dict, el.getAttribute("data-i18n-alt"));
      if (value !== undefined) {
        el.setAttribute("alt", value);
      }
    });

    if (dict.experience && Array.isArray(dict.experience.items)) {
      renderTimeline(dict.experience.items);
    }

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage errors
    }
    return "vi";
  }

  document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll("[data-lang-btn]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    applyLanguage(detectInitialLanguage());
  });
})();
