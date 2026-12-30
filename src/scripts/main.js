import "../styles/main.css";
import { site } from "../data/site.js";

/**
 * Mobile Navigation Drawer with focus management and Escape handling.
 */
function initMobileDrawer() {
  const openBtn = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-menu-close]");
  if (!openBtn || !drawer || !closeBtn) return;

  let lastFocused = null;
  const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function openDrawer() {
    lastFocused = document.activeElement;
    drawer.setAttribute("data-open", "true");
    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeDrawer() {
    drawer.setAttribute("data-open", "false");
    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (drawer.getAttribute("data-open") !== "true") return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key === "Tab") {
      const items = Array.from(drawer.querySelectorAll(focusableSelector));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/**
 * Interactive tablist helper (used by Student Journey Line & Role Switcher).
 */
function initTabs(containerSelector, tabSelector, panelSelector) {
  const root = document.querySelector(containerSelector);
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll(tabSelector));
  const panels = Array.from(root.querySelectorAll(panelSelector));
  if (!tabs.length || !panels.length) return;

  function activate(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
      if (active && moveFocus) tab.focus();
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activate(idx, false));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        next = (idx + 1) % tabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        next = (idx - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") {
        next = 0;
      } else if (e.key === "End") {
        next = tabs.length - 1;
      }
      if (next !== null) {
        e.preventDefault();
        activate(next, true);
      }
    });
  });
}

/**
 * Module group filter on /modules/.
 */
function initModuleFilter() {
  const bar = document.querySelector("[data-module-filter]");
  if (!bar) return;
  const buttons = Array.from(bar.querySelectorAll("[data-group]"));
  const cards = Array.from(document.querySelectorAll("[data-module-card]"));

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.getAttribute("data-group");
      buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      cards.forEach((card) => {
        const cardGroup = card.getAttribute("data-group-id");
        card.hidden = group !== "all" && cardGroup !== group;
      });
    });
  });
}

/**
 * Demo & Contact form validation + JSON POST to site.formEndpoint.
 */
function initForms() {
  const forms = document.querySelectorAll("[data-erp-form]");
  if (!forms.length) return;

  forms.forEach((form) => {
    const statusBox = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const formType = form.getAttribute("data-erp-form") || "demo";

    function setError(name, msg) {
      const field = form.elements.namedItem(name);
      const errEl = form.querySelector(`[data-error-for="${name}"]`);
      if (field && typeof field.setAttribute === "function") {
        field.setAttribute("aria-invalid", msg ? "true" : "false");
      }
      if (errEl) errEl.textContent = msg || "";
    }

    function validate() {
      let valid = true;
      const required = ["name", "institution", "email", "phone"];
      required.forEach((key) => {
        const el = form.elements.namedItem(key);
        if (!el) return;
        const val = (el.value || "").trim();
        if (!val) {
          setError(key, "This field is required.");
          valid = false;
        } else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setError(key, "Enter a valid email address.");
          valid = false;
        } else if (key === "phone" && val.replace(/\D/g, "").length < 7) {
          setError(key, "Enter a valid phone number.");
          valid = false;
        } else {
          setError(key, "");
        }
      });

      const consent = form.elements.namedItem("consent");
      if (consent) {
        if (!consent.checked) {
          setError("consent", "Please confirm permission to contact you.");
          valid = false;
        } else {
          setError("consent", "");
        }
      }
      return valid;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate()) {
        if (statusBox) {
          statusBox.className = "alert alert-error";
          statusBox.textContent = "Please fix the highlighted fields before submitting.";
          statusBox.hidden = false;
        }
        return;
      }

      const hp = form.elements.namedItem("website");
      if (hp && hp.value.trim() !== "") {
        return;
      }

      if (!site.formEndpoint) {
        const fallbacks = [];
        if (site.email) fallbacks.push(`email us at ${site.email}`);
        if (site.phone) fallbacks.push(`call us on ${site.phone}`);
        const tail = fallbacks.length ? ` Please ${fallbacks.join(" or ")}.` : "";
        if (statusBox) {
          statusBox.className = "alert alert-warning";
          statusBox.textContent = `Direct form submission is being connected.${tail}`;
          statusBox.hidden = false;
        }
        return;
      }

      const data = new FormData(form);
      const payload = {
        formType,
        product: site.productName,
        name: (data.get("name") || "").toString().trim(),
        institution: (data.get("institution") || "").toString().trim(),
        role: (data.get("role") || "").toString().trim(),
        email: (data.get("email") || "").toString().trim(),
        phone: (data.get("phone") || "").toString().trim(),
        city: (data.get("city") || "").toString().trim(),
        studentCount: (data.get("studentCount") || "").toString().trim(),
        modules: data.getAll("modules").map(String),
        message: (data.get("message") || "").toString().trim(),
        consent: Boolean(data.get("consent"))
      };

      const origText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending request...";
      }

      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (statusBox) {
          statusBox.className = "alert alert-success";
          statusBox.textContent = "Thank you. Your request has been received.";
          statusBox.hidden = false;
        }
        form.reset();
      } catch {
        if (statusBox) {
          statusBox.className = "alert alert-error";
          statusBox.textContent = "Could not send your request right now. Please try again shortly.";
          statusBox.hidden = false;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      }
    });
  });
}

function initNavDropdown() {
  const wraps = document.querySelectorAll("[data-nav-dropdown]");
  if (!wraps.length) return;

  wraps.forEach((wrap) => {
    const btn = wrap.querySelector("[data-dropdown-btn]");
    const menu = wrap.querySelector("[data-dropdown-menu]");
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      menu.hidden = !open;
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(menu.hidden);
    });

    wrap.addEventListener("mouseenter", () => setOpen(true));
    wrap.addEventListener("mouseleave", () => setOpen(false));

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  });
}

function initScrollReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const sections = document.querySelectorAll("main > section:not(:first-child)");
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -32px 0px" }
  );

  sections.forEach((sec) => {
    sec.classList.add("reveal-ready");
    observer.observe(sec);
  });
}

function initHeroTicker() {
  const el = document.querySelector("[data-hero-ticker]");
  if (!el) return;
  const phrases = [
    "Anti-Proxy QR + GPS Attendance",
    "360° Hostel & Curfew Radar",
    "Automated Exam Seating & Results",
    "Parent-Approved QR Gate Passes",
    "15+ Role-Based Campus Portals"
  ];
  let idx = 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => {
    idx = (idx + 1) % phrases.length;
    el.classList.add("is-fading");
    setTimeout(() => {
      el.textContent = phrases[idx];
      el.classList.remove("is-fading");
    }, 220);
  }, 3000);
}

initMobileDrawer();
initNavDropdown();
initScrollReveal();
initHeroTicker();
initTabs("[data-journey]", "[data-journey-tab]", "[data-journey-panel]");
initTabs("[data-roles]", "[data-role-tab]", "[data-role-panel]");
initTabs("[data-erp-preview]", "[data-preview-tab]", "[data-preview-panel]");
initTabs("[data-ai-tabs]", "[data-ai-tab]", "[data-ai-panel]");
initModuleFilter();
initEcosystemFilter();
initForms();

/**
 * Additive category filter for the Complete ERP Ecosystem showcase.
 */
function initEcosystemFilter() {
  const roots = document.querySelectorAll("[data-ecosystem]");
  if (!roots.length) return;

  roots.forEach((root) => {
    const buttons = Array.from(root.querySelectorAll("[data-eco-tab]"));
    const blocks = Array.from(root.querySelectorAll("[data-eco-block]"));
    if (!buttons.length || !blocks.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-eco-tab");
        buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        blocks.forEach((block) => {
          const id = block.getAttribute("data-eco-block");
          block.hidden = target !== "all" && id !== target;
        });
      });
    });
  });
}
