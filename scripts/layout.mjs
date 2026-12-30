import { site } from "../src/data/site.js";

/**
 * Compute a relative URL from `fromRoute` (e.g. "/modules/reporting-admission/")
 * to `targetRoute` (e.g. "/demo/" or "/brand/logo.png").
 */
export function relUrl(fromRoute, targetRoute) {
  const cleanFrom = fromRoute === "/404.html" ? "/" : fromRoute;
  const fromParts = cleanFrom.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  const depth = fromParts.length;
  const prefix = depth === 0 ? "./" : "../".repeat(depth);
  const cleanTarget = targetRoute.replace(/^\/+/, "");
  return `${prefix}${cleanTarget}`;
}

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildJsonLd(canonical) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.company,
    url: site.domain || canonical,
    logo: site.domain ? `${site.domain}${site.logoPath}` : undefined
  };
  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.productName,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: site.company
    },
    description: site.tagline
  };
  return `<script type="application/ld+json">${JSON.stringify([org, app])}</script>`;
}

export function renderLayout({ route, title, description, activeNav = "", bodyHtml }) {
  const fullTitle = `${title} | ${site.productName} by ${site.company}`;
  const canonical = site.domain ? `${site.domain.replace(/\/$/, "")}${route}` : "";
  const ogImage = site.domain ? `${site.domain.replace(/\/$/, "")}${site.ogImagePath}` : relUrl(route, site.ogImagePath);
  const logoSrc = relUrl(route, site.logoPath);
  const mainJsSrc = relUrl(route, "src/scripts/main.js");

  const navItems = [
    { id: "platform", label: "Platform", href: "/platform/" },
    { id: "modules", label: "Modules", href: "/modules/" },
    { id: "why-us", label: "Why Us", href: "/#why-us" },
    { id: "solutions", label: "Solutions", href: "/solutions/" },
    { id: "implementation", label: "Implementation", href: "/implementation/" },
    { id: "pricing", label: "Pricing", href: "/pricing/" }
  ];

  const desktopNavHtml = navItems
    .map((item) => {
      const current = activeNav === item.id ? ' aria-current="page"' : "";
      if (item.id === "modules") {
        return `<div class="nav-dropdown" data-nav-dropdown>
            <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" data-dropdown-btn>
              Modules
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="nav-dropdown-menu" hidden data-dropdown-menu>
              <a href="${relUrl(route, "/modules/")}">All 29 Modules<span>Explore Categories A–E</span></a>
              <a href="${relUrl(route, "/modules/attendance/")}">Live QR Attendance<span>Anti-proxy QR + GPS + Selfie</span></a>
              <a href="${relUrl(route, "/modules/hostel/")}">Hostel &amp; Gate Security<span>360° tours &amp; curfew radar</span></a>
              <a href="${relUrl(route, "/modules/reporting-admission/")}">Reporting &amp; Admission<span>Guided intake &amp; verification</span></a>
              <a href="${relUrl(route, "/roadmap/")}">Product Roadmap<span>Planned &amp; AI capabilities</span></a>
            </div>
          </div>`;
      }
      return `<a href="${relUrl(route, item.href)}"${current}>${item.label}</a>`;
    })
    .join("\n          ");

  const mobileNavHtml = navItems
    .map((item) => {
      const current = activeNav === item.id ? ' aria-current="page"' : "";
      return `<a href="${relUrl(route, item.href)}"${current}>${item.label}</a>`;
    })
    .join("\n          ");

  const loginBtn = site.erpLoginUrl
    ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(site.erpLoginUrl)}" rel="noopener noreferrer">ERP Login</a>`
    : "";

  const contactItems = [];
  if (site.email) contactItems.push(`<li><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></li>`);
  if (site.phone) contactItems.push(`<li><a href="tel:${escapeHtml(site.phone)}">${escapeHtml(site.phone)}</a></li>`);
  if (site.whatsapp) contactItems.push(`<li><a href="${escapeHtml(site.whatsapp)}" rel="noopener noreferrer">WhatsApp</a></li>`);
  if (site.address) contactItems.push(`<li><span>${escapeHtml(site.address)}</span></li>`);
  contactItems.push(`<li><a href="${relUrl(route, "/demo/")}">Book a Demo</a></li>`);
  contactItems.push(`<li><a href="${relUrl(route, "/contact/")}">Contact Us</a></li>`);

  const contactCol = contactItems.length
    ? `<div class="footer-col">
        <h3>Contact</h3>
        <ul class="footer-links">${contactItems.join("")}</ul>
      </div>`
    : `<div class="footer-col">
        <h3>Connect</h3>
        <ul class="footer-links">
          <li><a href="${relUrl(route, "/contact/")}">Contact us</a></li>
        </ul>
      </div>`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(fullTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="theme-color" content="${site.themeColor}" />
    ${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : ""}
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(fullTitle)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    ${canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : ""}
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <link rel="icon" type="image/png" href="${logoSrc}" />
    ${buildJsonLd(canonical)}
    <script type="module" src="${mainJsSrc}"></script>
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-link" href="${relUrl(route, "/")}">
          <img class="brand-logo" src="${logoSrc}" alt="${escapeHtml(site.company)} logo" width="44" height="44" />
          <span class="brand-text">
            <span class="brand-product">${escapeHtml(site.productName)}</span>
            <span class="brand-company">by ${escapeHtml(site.company)}</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${desktopNavHtml}
        </nav>

        <div class="header-actions">
          ${loginBtn}
          <a class="btn btn-primary btn-sm" href="${relUrl(route, "/contact/")}">Contact Us &rarr;</a>
        </div>

        <button
          type="button"
          class="menu-toggle"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="mobile-nav-drawer"
          data-menu-open
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>

    <div
      id="mobile-nav-drawer"
      class="mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden="true"
      data-open="false"
      data-mobile-drawer
    >
      <div class="mobile-drawer-panel">
        <div class="mobile-drawer-head">
          <span class="brand-product">${escapeHtml(site.productName)}</span>
          <button type="button" class="menu-toggle" aria-label="Close navigation menu" data-menu-close>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <nav class="mobile-nav-list" aria-label="Mobile menu">
          <a href="${relUrl(route, "/")}">Home</a>
          ${mobileNavHtml}
          <a href="${relUrl(route, "/roadmap/")}">Roadmap</a>
          <a href="${relUrl(route, "/faq/")}">FAQ</a>
          <a href="${relUrl(route, "/about/")}">About</a>
          <a href="${relUrl(route, "/demo/")}">Book a Demo</a>
          <a href="${relUrl(route, "/contact/")}">Contact</a>
        </nav>
        <div style="margin-top: auto; display: grid; gap: 0.65rem;">
          ${loginBtn}
          <a class="btn btn-secondary" href="${relUrl(route, "/demo/")}">Book a Demo</a>
          <a class="btn btn-primary" href="${relUrl(route, "/contact/")}">Contact Us</a>
        </div>
      </div>
    </div>

    <main id="main-content">
      ${bodyHtml}
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a class="brand-link" href="${relUrl(route, "/")}" style="margin-bottom: 0.75rem;">
              <img class="brand-logo" src="${logoSrc}" alt="${escapeHtml(site.company)} logo" width="40" height="40" />
              <span class="brand-text">
                <span class="brand-product">${escapeHtml(site.productName)}</span>
                <span class="brand-company">${escapeHtml(site.company)}</span>
              </span>
            </a>
            <p class="prose-measure" style="font-size: 0.92rem;">
              ${escapeHtml(site.tagline)}
            </p>
          </div>

          <div class="footer-col">
            <h3>Product</h3>
            <ul class="footer-links">
              <li><a href="${relUrl(route, "/platform/")}">Platform overview</a></li>
              <li><a href="${relUrl(route, "/modules/")}">All modules</a></li>
              <li><a href="${relUrl(route, "/roadmap/")}">Roadmap</a></li>
              <li><a href="${relUrl(route, "/solutions/")}">Solutions by role</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Institution</h3>
            <ul class="footer-links">
              <li><a href="${relUrl(route, "/implementation/")}">Implementation</a></li>
              <li><a href="${relUrl(route, "/security/")}">Security</a></li>
              <li><a href="${relUrl(route, "/pricing/")}">Pricing</a></li>
              <li><a href="${relUrl(route, "/faq/")}">FAQ</a></li>
              <li><a href="${relUrl(route, "/about/")}">About ${escapeHtml(site.company)}</a></li>
            </ul>
          </div>

          ${contactCol}
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${escapeHtml(site.company)}. All rights reserved.</span>
          <div style="display: flex; gap: 1.25rem; flex-wrap: wrap;">
            <a href="${relUrl(route, "/privacy/")}">Privacy</a>
            <a href="${relUrl(route, "/terms/")}">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  </body>
</html>`;
}
