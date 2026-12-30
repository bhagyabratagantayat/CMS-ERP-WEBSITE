import { site } from "../src/data/site.js";
import { moduleGroups, modules, journeyStages, roles } from "../src/data/modules.js";
import { relUrl, escapeHtml } from "./layout.mjs";
import { renderSampleScreen } from "./screens.mjs";
import {
  renderCompleteModuleDirectory,
  renderTwoPortalShowcase
} from "./ecosystemSections.mjs";

function statusBadge(status) {
  if (status === "live") return '<span class="badge badge-live">Live</span>';
  if (status === "rolling-out") return '<span class="badge badge-rollout">In rollout</span>';
  return '<span class="badge badge-planned">Roadmap</span>';
}

function ctaBanner(route, heading = "See how CampusLive works for your institution") {
  return `
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <div class="prose-measure">
            <h2>${escapeHtml(heading)}</h2>
            <p style="margin-top: 0.5rem;">
              Connect with ${escapeHtml(site.company)} to walk through Digital Campus, CMS Finance, and our 29-module architecture.
            </p>
          </div>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <a class="btn btn-primary" href="${relUrl(route, "/contact/")}">Contact Us</a>
            <a class="btn btn-secondary" href="${relUrl(route, "/modules/")}">Explore modules</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderHomePage() {
  const route = "/";

  const journeyTabsHtml = journeyStages
    .map(
      (stage, i) => `
      <button
        type="button"
        class="journey-step"
        role="tab"
        id="journey-tab-${stage.id}"
        aria-controls="journey-panel-${stage.id}"
        aria-selected="${i === 0 ? "true" : "false"}"
        tabindex="${i === 0 ? "0" : "-1"}"
        data-journey-tab
      >
        ${statusBadge(stage.status)}
        <span class="journey-step-title">${escapeHtml(stage.label)}</span>
      </button>
    `
    )
    .join("");

  const journeyPanelsHtml = journeyStages
    .map((stage, i) => {
      const stageModules = stage.moduleSlugs
        .map((slug) => modules.find((m) => m.slug === slug))
        .filter(Boolean)
        .map((m) => {
          const link =
            m.status === "planned"
              ? relUrl(route, "/roadmap/")
              : relUrl(route, `/modules/${m.slug}/`);
          return `<a class="btn btn-secondary btn-sm" href="${link}">${escapeHtml(m.name)} ${statusBadge(m.status)}</a>`;
        })
        .join("");

      return `
      <div
        class="journey-detail"
        role="tabpanel"
        id="journey-panel-${stage.id}"
        aria-labelledby="journey-tab-${stage.id}"
        data-journey-panel
        ${i === 0 ? "" : "hidden"}
      >
        <div>
          <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap; margin-bottom: 0.6rem;">
            <h3>${escapeHtml(stage.shortTitle)}</h3>
            ${statusBadge(stage.status)}
          </div>
          <p class="prose-measure">${escapeHtml(stage.summary)}</p>
          <div class="journey-modules-list">
            ${stageModules}
          </div>
        </div>
        <div>
          ${renderSampleScreen(stage.screenKey)}
        </div>
      </div>
    `;
    })
    .join("");

  const groupCardsHtml = moduleGroups
    .map((group) => {
      const groupMods = modules.filter((m) => m.groupId === group.id);
      const hasActive = groupMods.some((m) => m.status !== "planned");
      const target = hasActive ? relUrl(route, `/modules/#${group.id}`) : relUrl(route, "/roadmap/");
      return `
      <article class="card card-interactive">
        <div class="card-top">
          <h3>${escapeHtml(group.name)}</h3>
          ${hasActive ? '<span class="badge badge-rollout">In rollout</span>' : '<span class="badge badge-planned">Roadmap</span>'}
        </div>
        <p>${escapeHtml(group.outcome)}</p>
        <p style="font-size: 0.84rem; color: var(--ink);">
          ${groupMods.map((m) => escapeHtml(m.name)).join(" · ")}
        </p>
        <a class="link-arrow" href="${target}">${hasActive ? "View modules" : "View roadmap"}</a>
      </article>
    `;
    })
    .join("");

  const roleTabsHtml = roles
    .map(
      (role, i) => `
      <button
        type="button"
        class="role-tab"
        role="tab"
        id="role-tab-${role.id}"
        aria-controls="role-panel-${role.id}"
        aria-selected="${i === 0 ? "true" : "false"}"
        tabindex="${i === 0 ? "0" : "-1"}"
        data-role-tab
      >
        ${escapeHtml(role.name)}
      </button>
    `
    )
    .join("");

  const rolePanelsHtml = roles
    .map(
      (role, i) => `
      <div
        class="role-panel"
        role="tabpanel"
        id="role-panel-${role.id}"
        aria-labelledby="role-tab-${role.id}"
        data-role-panel
        ${i === 0 ? "" : "hidden"}
      >
        <h3>${escapeHtml(role.headline)}</h3>
        <ul class="check-list">
          ${role.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
        <p style="margin-top: 1rem; font-size: 0.88rem;">
          <strong>Connected modules:</strong> ${role.modules.map(escapeHtml).join(", ")}
        </p>
      </div>
    `
    )
    .join("");

  const implSteps = [
    ["1. Discovery", "Map your admission rules, departments, and reporting formats."],
    ["2. Data check", "Review existing student spreadsheets for missing or duplicate fields."],
    ["3. Setup", "Configure branches, academic batches, ID card templates, and user roles."],
    ["4. Migration", "Import verified student rosters into the central directory."],
    ["5. Training", "Walk admission, registrar, and department staff through daily tasks."],
    ["6. Pilot", "Test live intake and ID generation with one department or batch."],
    ["7. Go-live", "Open reporting day workflows across the campus."],
    ["8. Support", "Ongoing assistance for new intakes, exports, and role updates."]
  ];

  const faqs = [
    [
      "Can CampusLive be used only for Hostel Management?",
      "Yes. CampusLive includes a dedicated Hostel Management portal (Room/Bed inventory, Warden Command, Gate Security, Curfew Radar, Mess Planning, and SLA Helpdesk) that can run alongside or independently of academic modules."
    ],
    [
      "How does CampusLive prevent proxy attendance?",
      "Faculty generate a live, rotating QR code in class. Students scan it within the classroom GPS geofence and capture a live selfie, validated atomically with 3-tier persistence."
    ],
    [
      "Do parents get notified about hostel leaves and gate movements?",
      "Yes. CampusLive includes a Parent Portal for approving leave and outpass requests, plus automated alerts for curfew overstays, parcels, and campus notices."
    ],
    [
      "Is there a mobile app for students and staff?",
      "Yes. CampusLive supports both an installable Progressive Web App (PWA) with offline fallback and Capacitor-based Android apps, with English, Hindi, and Odia language support."
    ],
    [
      "Can we migrate our existing student and book data?",
      "Yes. CampusLive supports bulk CSV and Excel imports for students, staff, library books, mess menus, and university exam results."
    ],
    [
      "Does CampusLive support online fee payment gateways?",
      "CampusLive includes fee structure management, student fee ledgers, waivers, payment recording, and numbered digital receipts. Online payment gateway checkout (e.g., Razorpay/UPI) is available as a custom integration."
    ]
  ];

  return `
    <!-- 2. Premium Deep Navy Hero -->
    <section class="hero-navy">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>CampusLive by ${escapeHtml(site.company)}</span>
          <h1>One Intelligent Campus Operating <span class="hero-gradient-text">System — From</span> Reporting Day to Placement.</h1>
          <p class="hero-lead">
            CampusLive by ${escapeHtml(site.company)} unifies Academics, Anti-Proxy QR Attendance, 360° Hostel &amp; Mess Management, Gate Security, Examinations, Library, and Parent Communication across Web, PWA, and Android.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${relUrl(route, "/contact/")}">Contact Us &rarr;</a>
            <a class="btn btn-secondary" href="#book-a-demo">Book a Demo</a>
            <a class="btn btn-secondary" href="#ecosystem-showcase">Explore 29 Modules</a>
          </div>
          <div class="hero-meta">
            <span>Engineering &amp; Degree Colleges</span>
            <span>Universities</span>
            <span>Hostel &amp; PG Organizations</span>
          </div>
        </div>
        <div class="hero-visual-card">
          <div class="hero-artwork-stage">
            <img
              src="${relUrl(route, "/images/campuslive-indian-hero.jpg")}"
              alt="CampusLive Indian university campus ERP ecosystem showing students and floating glassmorphism dashboards"
              width="1600"
              height="900"
            />
            <div class="hero-overlay-top" aria-live="polite">
              <span class="eyebrow-dot" aria-hidden="true"></span>
              <span class="hero-ticker-text" data-hero-ticker>Anti-Proxy QR + GPS Attendance</span>
            </div>
            <div class="hero-overlay-bottom">
              <div class="hero-overlay-title">One Unified Campus OS</div>
              <div class="hero-overlay-pills">
                <span>15+ Modules</span>
                <span>15+ Roles</span>
                <span>Web · PWA · Android</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. ERP Dashboard Visual (CampusLive Digital Campus & CMS Finance Previews) -->
    <section class="section" id="dashboard-preview" data-erp-preview>
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Unified Platform Preview</span>
          <h2>One campus operating system across academics and finance</h2>
          <p>Explore CampusLive Digital Campus workflows alongside CMS Finance reporting (sample data, zero client branding).</p>
        </div>
        <div class="filter-bar" role="tablist" aria-label="ERP dashboard views">
          <button type="button" class="filter-btn" role="tab" aria-selected="true" tabindex="0" data-preview-tab>CampusLive — Student Directory</button>
          <button type="button" class="filter-btn" role="tab" aria-selected="false" tabindex="-1" data-preview-tab>Reporting &amp; Intake</button>
          <button type="button" class="filter-btn" role="tab" aria-selected="false" tabindex="-1" data-preview-tab>Documents &amp; ID Cards</button>
          <button type="button" class="filter-btn" role="tab" aria-selected="false" tabindex="-1" data-preview-tab>CMS Finance — Reports</button>
        </div>
        <div data-preview-panel>${renderSampleScreen("student-records")}</div>
        <div data-preview-panel hidden>${renderSampleScreen("reporting")}</div>
        <div data-preview-panel hidden>${renderSampleScreen("id-cards")}</div>
        <div data-preview-panel hidden>${renderSampleScreen("reports")}</div>
      </div>
    </section>

    <!-- 3.5 CampusLive 50-Second Motion Graphics Overview Video -->
    <section class="section" id="product-video">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">50-Second Product Walkthrough</span>
          <h2>Watch how CampusLive unifies your entire campus</h2>
          <p>See Anti-Proxy QR Attendance, 360° Hostel &amp; Gate Security, Exam Cell Automation, and Omnichannel Alerts in under a minute.</p>
        </div>
        <div class="video-showcase-card">
          <video controls preload="metadata" playsinline poster="${relUrl(route, "/images/campuslive-hero.jpg")}">
            <source src="${relUrl(route, "/videos/campuslive-promo.mp4")}" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        </div>
      </div>
    </section>

    <!-- 4. Why Us Section (CampusLive USP & Differentiators) -->
    <section class="section section-wash" id="why-us">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Why Choose CampusLive</span>
          <h2>Built for real Indian campuses — not generic templates</h2>
          <p>
            CampusLive replaces 6+ disconnected tools with one synchronized operating system built for high-concurrency campus Wi-Fi, residential hostels, and multi-department governance.
          </p>
        </div>
        <div class="grid-3">
          <article class="card card-interactive">
            <h3>True All-in-One Operating System</h3>
            <p>
              Unifies Academics, Live Attendance, Hostels, Exam Cell, Library, Mess, Gate Security, and Fee Ledgers on one student record.
            </p>
          </article>
          <article class="card card-interactive">
            <h3>Anti-Proxy QR + GPS Attendance</h3>
            <p>
              Dynamic rotating QR codes, GPS geofencing, and live selfie verification mark 100+ students in seconds with zero proxy attendance.
            </p>
          </article>
          <article class="card card-interactive">
            <h3>360° Hostel &amp; Curfew Automation</h3>
            <p>
              Room/bed inventory, roommate matching, parent-approved QR gate passes, curfew overstay radar, and Women's Safety silent panic.
            </p>
          </article>
          <article class="card card-interactive">
            <h3>SLA Helpdesk &amp; QR Assets</h3>
            <p>
              QR-tagged lab &amp; hostel assets, technician PIN repair logs, spare parts inventory, and automated multi-level SLA escalations.
            </p>
          </article>
          <article class="card card-interactive">
            <h3>Omnichannel Reach (Zero Missed Alerts)</h3>
            <p>
              Targeted notices with read receipts, SMS, WhatsApp, Email, Web/Android Push, Digital Signage TV, and 7:00 AM Morning Digests.
            </p>
          </article>
          <article class="card card-interactive">
            <h3>PWA, Android &amp; Multilingual</h3>
            <p>
              Installable PWA with offline fallback, Capacitor Android apps, Campus-NAT-aware speed, and English, Hindi, and Odia support.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. 29-Module Explorer -->
    ${renderCompleteModuleDirectory(route, "ecosystem-showcase")}

    <!-- 7. Department-Wise Solutions (Role Switcher) -->
    <section class="section">
      <div class="container" data-roles>
        <div class="section-head">
          <span class="eyebrow">Built for Every Desk</span>
          <h2>Each role sees the tools and records they need</h2>
          <p>
            Switch roles to see how ${escapeHtml(site.productName)} supports leadership, administration, accounts, and campus teams.
          </p>
        </div>
        <div class="role-tabs" role="tablist" aria-label="Campus roles">
          ${roleTabsHtml}
        </div>
        ${rolePanelsHtml}
      </div>
    </section>

    <!-- 8. Student Lifecycle Management (Signature Student Journey Line) -->
    <section class="section section-wash" id="journey">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Student Lifecycle Management</span>
          <h2>One connected record from reporting day to placement</h2>
          <p>
            Select any stage to see which modules run it today and which stages are on our roadmap.
          </p>
        </div>

        <div class="journey-shell" data-journey>
          <div class="journey-track" role="tablist" aria-label="Student journey stages">
            ${journeyTabsHtml}
          </div>
          ${journeyPanelsHtml}
        </div>
      </div>
    </section>

    <!-- 9. ERP Demonstrations (Two Connected Portals) -->
    ${renderTwoPortalShowcase(route)}

    <!-- 10. Security & Access Control -->
    <section class="section" id="security-overview">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Enterprise Governance</span>
          <h2>Role-based access control &amp; institutional data ownership</h2>
          <p>Designed so every department only accesses authorized records, with full accountability.</p>
        </div>
        <div class="grid-4">
          <article class="card">
            <h3>15+ Role Scoped RBAC</h3>
            <p>Server-side page security firewall and scoped access (All, Department, or Hostel) with time-bound special grants.</p>
          </article>
          <article class="card">
            <h3>Campus-NAT Performance</h3>
            <p>Hybrid Redis/in-memory LRU cache and Campus-NAT-aware rate limiting built for peak Wi-Fi attendance concurrency.</p>
          </article>
          <article class="card">
            <h3>Immutable Audit Logs</h3>
            <p>Admin mutations, exam actions, and document signatures are logged with timestamps and verified user IDs.</p>
          </article>
          <article class="card">
            <h3>Data Ownership</h3>
            <p>Node.js/MySQL or PHP Cloud Gateway deployment options with 1-click Excel/PDF exports owned by your institution.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 11. Implementation Process -->
    <section class="section section-wash">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Structured Onboarding</span>
          <h2>Eight-step campus rollout</h2>
          <p>
            We help your staff clean existing spreadsheets, configure templates, and run a pilot before full go-live.
          </p>
        </div>
        <div class="grid-4">
          ${implSteps
            .map(
              ([t, d]) => `
            <div class="card">
              <h3>${escapeHtml(t)}</h3>
              <p>${escapeHtml(d)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- 12. Pricing -->
    <section class="section" id="pricing-overview">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Institutional Pricing</span>
          <h2>Tailored quotes shaped by your campus size and rollout scope</h2>
          <p>No hidden per-export fees. Contact Ayush Technologies for an institutional proposal.</p>
        </div>
        <div class="grid-3">
          <article class="card">
            <span class="badge badge-rollout">Starting Tier</span>
            <h3>Core Rollout</h3>
            <p>Ideal for colleges starting with Reporting &amp; Admission, 360° Student Directory, Documents, ID Cards, and Anti-Ragging.</p>
            <a class="link-arrow" href="${relUrl(route, "/contact/")}">Request quote</a>
          </article>
          <article class="card pricing-featured">
            <span class="badge badge-config">Most Comprehensive</span>
            <h3>Full Campus Suite</h3>
            <p>Connects Digital Campus operations, HOD/Director workflows, Exam Cell, Student Self-Service, and CMS Finance.</p>
            <a class="link-arrow" href="${relUrl(route, "/contact/")}">Request quote</a>
          </article>
          <article class="card">
            <span class="badge badge-planned">Enterprise</span>
            <h3>Multi-Campus Group</h3>
            <p>Centralized governance, shared master controls, and unit-level reporting across multiple colleges or schools.</p>
            <a class="link-arrow" href="${relUrl(route, "/contact/")}">Request quote</a>
          </article>
        </div>
      </div>
    </section>

    <!-- 13. Institutional Readiness & Pilot Standards -->
    <section class="section section-wash">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Institutional Trust</span>
          <h2>Built for real Indian college and university workflows</h2>
          <p>Verified institutional testimonials will be published here as partner colleges complete formal sign-off.</p>
        </div>
        <div class="grid-3">
          <article class="card">
            <h3>Pilot-First Rollout</h3>
            <p>Every deployment begins with a branch-level data audit and live pilot before campus-wide launch.</p>
          </article>
          <article class="card">
            <h3>Zero Fake Metrics</h3>
            <p>We clearly distinguish active rollout modules, configurable workflows, and proposed roadmap items.</p>
          </article>
          <article class="card">
            <h3>Direct Engineering Support</h3>
            <p>Backed directly by Ayush Technologies in Bhubaneswar for onboarding, training, and session updates.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 14. FAQ -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Common Questions</span>
          <h2>Answers for principals, registrars, and IT heads</h2>
        </div>
        <div class="faq-list">
          ${faqs
            .map(
              ([q, a]) => `
            <details class="faq-item">
              <summary>${escapeHtml(q)}</summary>
              <div class="faq-body"><p>${escapeHtml(a)}</p></div>
            </details>
          `
            )
            .join("")}
        </div>
        <div style="margin-top: 1.5rem;">
          <a class="link-arrow" href="${relUrl(route, "/faq/")}">Read all FAQs</a>
        </div>
      </div>
    </section>

    <!-- 15. Book a Demo Section (with Contact Us option preserved) -->
    <section class="section section-wash" id="book-a-demo">
      <div class="container hero-grid" style="align-items: start; gap: 2rem;">
        <div style="display: grid; gap: 1rem;">
          <span class="eyebrow">Book a Live Demo</span>
          <h2>See CampusLive in action for your campus</h2>
          <p class="prose-measure">
            Schedule a 20-minute personalized walkthrough with ${escapeHtml(site.company)} tailored to your college, university, or hostel operations.
          </p>
          <ul class="check-list">
            <li>Student &amp; Parent Portal overview + live QR attendance check-in</li>
            <li>Faculty &amp; HOD console, timetables, and &lt;75% defaulter radar</li>
            <li>Warden &amp; Security command: 360° hostels, gate passes, and curfew radar</li>
            <li>Exam Cell seating, invigilation, SLA helpdesk, and Director analytics</li>
          </ul>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.35rem;">
            <a class="btn btn-secondary" href="${relUrl(route, "/contact/")}">Contact Us</a>
            <a class="btn btn-secondary" href="${relUrl(route, "/demo/")}">Full Demo Form</a>
          </div>
          ${site.email || site.phone ? `<p style="font-size: 0.88rem; color: var(--ink-soft);">Direct desk: ${site.email ? `<a href="mailto:${escapeHtml(site.email)}" style="color: var(--brand-blue); font-weight: 600;">${escapeHtml(site.email)}</a>` : ""}${site.email && site.phone ? " · " : ""}${site.phone ? `<a href="tel:${escapeHtml(site.phone)}" style="color: var(--brand-blue); font-weight: 600;">${escapeHtml(site.phone)}</a>` : ""}</p>` : ""}
        </div>

        <form class="form-card form-grid" data-erp-form="demo" novalidate>
          <div class="hp-field" aria-hidden="true">
            <label for="home-demo-website">Website</label>
            <input id="home-demo-website" name="website" type="text" tabindex="-1" autocomplete="off" />
          </div>
          <h3 style="margin-bottom: 0.25rem;">Book a Demo</h3>
          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="hd-name">Your name *</label>
              <input id="hd-name" name="name" type="text" required autocomplete="name" />
              <span class="field-error" data-error-for="name"></span>
            </div>
            <div class="field">
              <label for="hd-inst">Institution name *</label>
              <input id="hd-inst" name="institution" type="text" required autocomplete="organization" />
              <span class="field-error" data-error-for="institution"></span>
            </div>
          </div>
          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="hd-role">Your role</label>
              <select id="hd-role" name="role">
                <option value="">Select role</option>
                <option>Principal / Director</option>
                <option>Registrar</option>
                <option>HOD / Faculty</option>
                <option>Warden / Hostel Admin</option>
                <option>Finance / Accounts</option>
                <option>IT Head</option>
                <option>Other</option>
              </select>
            </div>
            <div class="field">
              <label for="hd-count">Student count</label>
              <select id="hd-count" name="studentCount">
                <option value="">Select range</option>
                <option>Under 500</option>
                <option>500 – 1,500</option>
                <option>1,500 – 5,000</option>
                <option>5,000+</option>
              </select>
            </div>
          </div>
          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="hd-email">Work email *</label>
              <input id="hd-email" name="email" type="email" required autocomplete="email" />
              <span class="field-error" data-error-for="email"></span>
            </div>
            <div class="field">
              <label for="hd-phone">Phone number *</label>
              <input id="hd-phone" name="phone" type="tel" required autocomplete="tel" />
              <span class="field-error" data-error-for="phone"></span>
            </div>
          </div>
          <div class="field">
            <label for="hd-msg">Modules or priorities</label>
            <textarea id="hd-msg" name="message" style="min-height: 76px;" placeholder="e.g., Live QR Attendance, Hostel &amp; Gate Security, Exam Cell, or Full ERP."></textarea>
          </div>
          <div class="field">
            <label class="check-option" style="background: var(--white);">
              <input type="checkbox" name="consent" required />
              <span>I agree to be contacted by ${escapeHtml(site.company)} to schedule this demo. *</span>
            </label>
            <span class="field-error" data-error-for="consent"></span>
          </div>
          <div data-form-status hidden aria-live="polite"></div>
          <button type="submit" class="btn btn-primary">Book a Demo &rarr;</button>
        </form>
      </div>
    </section>
  `;
}

export function renderModuleDetailPage(mod) {
  const route = `/modules/${mod.slug}/`;
  const related = (mod.relatedSlugs || [])
    .map((s) => modules.find((m) => m.slug === s))
    .filter(Boolean);

  return `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${relUrl(route, "/")}">Home</a> /
          <a href="${relUrl(route, "/modules/")}">Modules</a> /
          <span>${escapeHtml(mod.name)}</span>
        </nav>
        <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem;">
          <h1>${escapeHtml(mod.name)}</h1>
          ${statusBadge(mod.status)}
        </div>
        <p class="hero-lead">${escapeHtml(mod.shortOutcome)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2" style="align-items: start; gap: 2rem;">
        <div style="display: grid; gap: 1.5rem;">
          <div>
            <h2>The problem it solves</h2>
            <p style="margin-top: 0.5rem;">${escapeHtml(mod.problem)}</p>
          </div>
          <div>
            <h2>Who uses this module</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.65rem;">
              ${mod.whoUses.map((u) => `<span class="badge">${escapeHtml(u)}</span>`).join("")}
            </div>
          </div>
          <div>
            <h2>Key capabilities</h2>
            <ul class="check-list">
              ${mod.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
        </div>
        <div>
          ${renderSampleScreen(mod.sampleScreenKey)}
        </div>
      </div>
    </section>

    <section class="section section-wash">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Step-by-Step Workflow</span>
          <h2>How ${escapeHtml(mod.name)} runs day to day</h2>
        </div>
        <div class="grid-3">
          ${mod.workflowSteps
            .map(
              (step, idx) => `
            <div class="step-card">
              <span class="step-num">${idx + 1}</span>
              <p style="color: var(--ink); font-weight: 500;">${escapeHtml(step)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2" style="gap: 2rem;">
        <div class="card">
          <h2>Outputs &amp; exports</h2>
          <ul class="check-list">
            ${mod.outputs.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <h2>Related modules</h2>
          <div style="display: grid; gap: 0.65rem; margin-top: 0.5rem;">
            ${related
              .map(
                (r) => `
              <a class="link-arrow" href="${relUrl(route, `/modules/${r.slug}/`)}">
                ${escapeHtml(r.name)} ${statusBadge(r.status)}
              </a>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    ${ctaBanner(route, `See ${mod.name} in a live walkthrough`)}
  `;
}

export function renderModulesIndexPage() {
  const route = "/modules/";
  const filterButtons = [
    `<button type="button" class="filter-btn" data-group="all" aria-pressed="true">All modules (${modules.length})</button>`,
    ...moduleGroups.map(
      (g) => `<button type="button" class="filter-btn" data-group="${g.id}" aria-pressed="false">${escapeHtml(g.name)}</button>`
    )
  ].join("");

  const cards = modules
    .map((m) => {
      const isPlanned = m.status === "planned";
      const target = isPlanned ? relUrl(route, "/roadmap/") : relUrl(route, `/modules/${m.slug}/`);
      return `
      <article class="card card-interactive" data-module-card data-group-id="${m.groupId}" id="mod-${m.slug}">
        <div class="card-top">
          <span style="font-size: 0.78rem; font-weight: 700; color: var(--ink-soft); text-transform: uppercase;">${escapeHtml(m.group)}</span>
          ${statusBadge(m.status)}
        </div>
        <h3>${escapeHtml(m.name)}</h3>
        <p>${escapeHtml(m.shortOutcome)}</p>
        <a class="link-arrow" href="${target}">${isPlanned ? "View on roadmap" : "Explore module"}</a>
      </article>
    `;
    })
    .join("");

  return `
    <section class="page-hero">
      <div class="container">
        <h1>Modules</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Every module in ${escapeHtml(site.productName)} connects to one student record. Filter by campus area below.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" data-module-filter role="group" aria-label="Filter modules by group">
          ${filterButtons}
        </div>
        <div class="grid-3">
          ${cards}
        </div>
      </div>
    </section>

    ${renderCompleteModuleDirectory(route, "complete-ecosystem")}

    ${ctaBanner(route)}
  `;
}

export function renderPlatformPage() {
  const route = "/platform/";
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Platform architecture</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          How ${escapeHtml(site.productName)} keeps one verified student record at the center of every campus workflow.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <h3>Single source of truth</h3>
          <p>
            A student profile created during reporting intake carries forward to documents, ID cards, anti-ragging compliance, and executive reports.
          </p>
        </article>
        <article class="card">
          <h3>Role-scoped access</h3>
          <p>
            Principals, registrars, admission staff, wardens, and coordinators see only the screens and exports assigned to their role.
          </p>
        </article>
        <article class="card">
          <h3>Clean data flow</h3>
          <p>
            Validation at intake prevents duplicate roll numbers, missing guardian contacts, and mismatched branch codes downstream.
          </p>
        </article>
      </div>
    </section>

    <section class="section section-wash">
      <div class="container">
        <div class="section-head">
          <h2>Connected data flow</h2>
          <p>Reporting creates the record; downstream modules read and enrich it without re-entry.</p>
        </div>
        ${renderSampleScreen("student-records")}
      </div>
    </section>

    ${ctaBanner(route)}
  `;
}

export function renderRoadmapPage() {
  const route = "/roadmap/";
  const planned = modules.filter((m) => m.status === "planned");
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Product roadmap</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Planned modules that extend the unified student record across academics, hostel life, administration, and placement.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        ${planned
          .map(
            (m) => `
          <article class="card">
            <div class="card-top">
              <span style="font-size: 0.78rem; font-weight: 700; color: var(--ink-soft); text-transform: uppercase;">${escapeHtml(m.group)}</span>
              ${statusBadge("planned")}
            </div>
            <h2>${escapeHtml(m.name)}</h2>
            <p>${escapeHtml(m.plannedSummary)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    </section>

    ${ctaBanner(route, "Discuss your campus priorities with our team")}
  `;
}

export function renderSolutionsPage() {
  const route = "/solutions/";
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Solutions by campus role</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Built for college decision makers and daily operators across every department.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        ${roles
          .map(
            (r) => `
          <article class="card" id="${r.id}">
            <h2>${escapeHtml(r.name)}</h2>
            <p>${escapeHtml(r.headline)}</p>
            <ul class="check-list">
              ${r.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
            </ul>
            <p style="font-size: 0.85rem; margin-top: 0.5rem;">
              <strong>Modules:</strong> ${r.modules.map(escapeHtml).join(", ")}
            </p>
          </article>
        `
          )
          .join("")}
      </div>
    </section>

    ${ctaBanner(route)}
  `;
}

export function renderImplementationPage() {
  const route = "/implementation/";
  const phases = [
    ["1. Discovery", "Review your admission intake process, branch codes, and required registers."],
    ["2. Data check", "Audit existing Excel sheets for missing phone numbers, duplicate IDs, or inconsistent branch names."],
    ["3. Setup", "Configure institution profile, academic years, ID card templates, and staff role permissions."],
    ["4. Migration", "Import cleaned student rosters into the central directory and verify counts."],
    ["5. Training", "Run hands-on sessions for admission desks, registrar staff, and department coordinators."],
    ["6. Pilot", "Test live reporting, document verification, and batch ID card PDFs with a sample cohort."],
    ["7. Go-live", "Launch campus-wide reporting and daily compliance tracking."],
    ["8. Support", "Ongoing helpdesk support for exports, new academic sessions, and role updates."]
  ];
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Implementation</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          A structured eight-step rollout designed so your administrative staff can move off spreadsheets cleanly.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        ${phases
          .map(
            ([title, desc]) => `
          <article class="card">
            <h2>${escapeHtml(title)}</h2>
            <p>${escapeHtml(desc)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    </section>

    ${ctaBanner(route)}
  `;
}

export function renderSecurityPage() {
  const route = "/security/";
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Security &amp; data practices</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Practical access controls and data ownership principles for educational institutions.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h2>Multi-layered RBAC &amp; Page Firewall</h2>
          <p>Server-side page security firewall and scoped access (Global, Department, or Hostel) with time-bound special access grants for Exam Cell or Warden duties.</p>
        </article>
        <article class="card">
          <h2>Institution data ownership</h2>
          <p>Runs on Node.js + MySQL/MariaDB or synchronized PHP Cloud Gateway. Your institution retains 100% ownership of all records with 1-click Excel/PDF exports.</p>
        </article>
        <article class="card">
          <h2>Campus-NAT concurrency &amp; caching</h2>
          <p>Hybrid Redis/in-memory LRU cache and Campus-NAT-aware rate limiting keep attendance and portals fast on shared campus Wi-Fi, while blocking caching of passwords, OTPs, and payments.</p>
        </article>
        <article class="card">
          <h2>Audit trails &amp; privacy</h2>
          <p>Admin mutations, exam actions, and Director digital signatures are logged to immutable audit trails. HTTP-only JWT cookies and bcryptjs protect every session.</p>
        </article>
      </div>
    </section>

    ${ctaBanner(route)}
  `;
}

export function renderPricingPage() {
  const route = "/pricing/";
  const factors = [
    ["Student count", "Total active student records managed across your batches."],
    ["Campuses & departments", "Number of campuses, schools, or autonomous institutes under one management."],
    ["Selected modules", "Starting with reporting and student records, or adding roadmap modules as they release."],
    ["Data migration", "Volume and condition of legacy Excel registers to be cleaned and imported."],
    ["Integrations", "Any institution-specific portal links or existing system exports."],
    ["Training & support", "On-site or remote staff onboarding and ongoing academic-year support."]
  ];
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Pricing</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Every institution receives a tailored quote based on campus size and rollout scope—with no hidden per-export fees.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>What shapes your quote</h2>
          <p>Share these details on a demo call to receive an accurate institutional proposal.</p>
        </div>
        <div class="grid-3">
          ${factors
            .map(
              ([t, d]) => `
            <article class="card">
              <h3>${escapeHtml(t)}</h3>
              <p>${escapeHtml(d)}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    ${ctaBanner(route, "Request a tailored institutional quote")}
  `;
}

export function renderAboutPage() {
  const route = "/about/";
  return `
    <section class="page-hero">
      <div class="container">
        <h1>About ${escapeHtml(site.company)}</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Building practical university ERP and student management software focused on daily campus operations.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="card founder-card">
          <img
            class="founder-photo"
            src="${relUrl(route, "/images/founder.jpeg")}"
            alt="Founder of ${escapeHtml(site.company)}"
            width="220"
            height="220"
          />
          <div style="display: grid; gap: 0.75rem;">
            <h2>Why ${escapeHtml(site.productName)} exists</h2>
            <p class="prose-measure">
              ${escapeHtml(site.company)} built ${escapeHtml(site.productName)} in a live engineering college environment to replace fragmented spreadsheets, paper gate registers, and proxy-prone roll calls with one synchronized Digital Campus Operating System.
            </p>
            <p class="prose-measure">
              Available across Web, installable PWA, and Capacitor Android apps with English, Hindi, and Odia support—connecting 15+ operational modules and 15+ institutional roles on one verified student record.
            </p>
          </div>
        </div>
      </div>
    </section>

    ${ctaBanner(route)}
  `;
}

export function renderFaqPage() {
  const route = "/faq/";
  const items = [
    ["Can CampusLive be used only for Hostel Management?", "Yes. CampusLive includes a dedicated Hostel Management portal (Room/Bed inventory, Warden Command, Gate Security, Curfew Radar, Mess Planning, and SLA Helpdesk) that can run alongside or independently of academic modules."],
    ["How does CampusLive prevent proxy attendance?", "Faculty generate a live, rotating QR code in class. Students scan it within the classroom GPS geofence and capture a live selfie, validated atomically with 3-tier persistence."],
    ["Do parents get notified about hostel leaves and gate movements?", "Yes. CampusLive includes a Parent Portal for approving leave and outpass requests, plus automated alerts for curfew overstays, parcels, and campus notices."],
    ["Is there a mobile app for students and staff?", "Yes. CampusLive supports both an installable Progressive Web App (PWA) with offline fallback and Capacitor-based Android apps, with English, Hindi, and Odia language support."],
    ["Can we migrate our existing student and book data?", "Yes. CampusLive supports bulk CSV and Excel imports for students, staff, library books, mess menus, and university exam results."],
    ["Does CampusLive support online fee payment gateways?", "CampusLive includes fee structure management, student fee ledgers, waivers, payment recording, and numbered digital receipts. Online payment gateway checkout (e.g., Razorpay/UPI) is available as a custom integration."]
  ];
  return `
    <section class="page-hero">
      <div class="container">
        <h1>Frequently asked questions</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Clear answers about migration, timeline, training, customization, support, and data ownership.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="faq-list">
          ${items
            .map(
              ([q, a]) => `
            <details class="faq-item">
              <summary>${escapeHtml(q)}</summary>
              <div class="faq-body"><p>${escapeHtml(a)}</p></div>
            </details>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    ${ctaBanner(route)}
  `;
}

export function renderDemoPage() {
  const route = "/demo/";
  const moduleOptions = modules
    .map(
      (m) => `
      <label class="check-option">
        <input type="checkbox" name="modules" value="${escapeHtml(m.name)}" />
        <span>${escapeHtml(m.name)}</span>
      </label>
    `
    )
    .join("");

  return `
    <section class="page-hero">
      <div class="container">
        <h1>Request a demo</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Tell us about your institution and we will walk through ${escapeHtml(site.productName)} with sample data.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 820px;">
        <form class="form-card form-grid" data-erp-form="demo" novalidate>
          <div class="hp-field" aria-hidden="true">
            <label for="demo-website">Website</label>
            <input id="demo-website" name="website" type="text" tabindex="-1" autocomplete="off" />
          </div>

          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="demo-name">Your name *</label>
              <input id="demo-name" name="name" type="text" required autocomplete="name" />
              <span class="field-error" data-error-for="name"></span>
            </div>
            <div class="field">
              <label for="demo-institution">Institution name *</label>
              <input id="demo-institution" name="institution" type="text" required autocomplete="organization" />
              <span class="field-error" data-error-for="institution"></span>
            </div>
          </div>

          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="demo-role">Your role</label>
              <select id="demo-role" name="role">
                <option value="">Select role</option>
                <option>Principal / Director</option>
                <option>Registrar</option>
                <option>Administrator / Office Head</option>
                <option>Finance / Accounts</option>
                <option>IT Head</option>
                <option>Other</option>
              </select>
            </div>
            <div class="field">
              <label for="demo-city">City</label>
              <input id="demo-city" name="city" type="text" autocomplete="address-level2" />
            </div>
          </div>

          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="demo-email">Work email *</label>
              <input id="demo-email" name="email" type="email" required autocomplete="email" />
              <span class="field-error" data-error-for="email"></span>
            </div>
            <div class="field">
              <label for="demo-phone">Phone number *</label>
              <input id="demo-phone" name="phone" type="tel" required autocomplete="tel" />
              <span class="field-error" data-error-for="phone"></span>
            </div>
          </div>

          <div class="field">
            <label for="demo-count">Approximate student count</label>
            <select id="demo-count" name="studentCount">
              <option value="">Select range</option>
              <option>Under 500</option>
              <option>500 – 1,500</option>
              <option>1,500 – 5,000</option>
              <option>5,000+</option>
            </select>
          </div>

          <div class="field">
            <label>Modules of interest</label>
            <div class="checkbox-grid">
              ${moduleOptions}
            </div>
          </div>

          <div class="field">
            <label for="demo-message">Notes or priorities</label>
            <textarea id="demo-message" name="message" placeholder="Tell us about your upcoming intake or current process."></textarea>
          </div>

          <div class="field">
            <label class="check-option" style="background: var(--white);">
              <input type="checkbox" name="consent" required />
              <span>I agree to be contacted by ${escapeHtml(site.company)} regarding this demo request. *</span>
            </label>
            <span class="field-error" data-error-for="consent"></span>
          </div>

          <div data-form-status hidden aria-live="polite"></div>

          <div>
            <button type="submit" class="btn btn-primary">Submit demo request</button>
          </div>
        </form>
      </div>
    </section>
  `;
}

export function renderContactPage() {
  const route = "/contact/";
  const details = [];
  if (site.email) details.push(`<p><strong>Email:</strong> <a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>`);
  if (site.phone) details.push(`<p><strong>Phone:</strong> <a href="tel:${escapeHtml(site.phone)}">${escapeHtml(site.phone)}</a></p>`);
  if (site.whatsapp) details.push(`<p><strong>WhatsApp:</strong> <a href="${escapeHtml(site.whatsapp)}">${escapeHtml(site.whatsapp)}</a></p>`);
  if (site.address) details.push(`<p><strong>Address:</strong> ${escapeHtml(site.address)}</p>`);

  const detailsCard = details.length
    ? `<div class="card" style="display: grid; gap: 0.75rem;">
        <h2>Direct contact</h2>
        <p>${escapeHtml(site.company)} — ${escapeHtml(site.productName)}</p>
        ${details.join("")}
        <p style="font-size: 0.88rem; color: var(--ink-soft);">Reach us directly by email or phone, or submit the institutional walkthrough form.</p>
      </div>`
    : `<div class="card"><h2>${escapeHtml(site.company)}</h2><p>Direct phone and email details will be published here once finalized. Use the inquiry form to reach our team.</p></div>`;

  return `
    <section class="page-hero">
      <div class="container">
        <h1>Contact us</h1>
        <p class="hero-lead" style="margin-top: 0.65rem;">
          Reach ${escapeHtml(site.company)} for ${escapeHtml(site.productName)} walkthroughs, institutional pricing, or onboarding questions.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2" style="align-items: start;">
        ${detailsCard}
        <form class="form-card form-grid" data-erp-form="contact" novalidate>
          <div class="hp-field" aria-hidden="true">
            <label for="contact-website">Website</label>
            <input id="contact-website" name="website" type="text" tabindex="-1" autocomplete="off" />
          </div>
          <div class="field">
            <label for="c-name">Your name *</label>
            <input id="c-name" name="name" type="text" required autocomplete="name" />
            <span class="field-error" data-error-for="name"></span>
          </div>
          <div class="field">
            <label for="c-inst">Institution name *</label>
            <input id="c-inst" name="institution" type="text" required autocomplete="organization" />
            <span class="field-error" data-error-for="institution"></span>
          </div>
          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="c-role">Your role</label>
              <select id="c-role" name="role">
                <option value="">Select role</option>
                <option>Principal / Director</option>
                <option>Registrar</option>
                <option>Administrator / Office Head</option>
                <option>Finance / Accounts</option>
                <option>IT Head</option>
                <option>Other</option>
              </select>
            </div>
            <div class="field">
              <label for="c-count">Student count</label>
              <select id="c-count" name="studentCount">
                <option value="">Select range</option>
                <option>Under 500</option>
                <option>500 – 1,500</option>
                <option>1,500 – 5,000</option>
                <option>5,000+</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="c-email">Work email *</label>
            <input id="c-email" name="email" type="email" required autocomplete="email" />
            <span class="field-error" data-error-for="email"></span>
          </div>
          <div class="field">
            <label for="c-phone">Phone number *</label>
            <input id="c-phone" name="phone" type="tel" required autocomplete="tel" />
            <span class="field-error" data-error-for="phone"></span>
          </div>
          <div class="field">
            <label for="c-msg">Message or modules of interest</label>
            <textarea id="c-msg" name="message" placeholder="Tell us about your campus, upcoming intake, or walkthrough needs."></textarea>
          </div>
          <div class="field">
            <label class="check-option" style="background: var(--white);">
              <input type="checkbox" name="consent" required />
              <span>I agree to be contacted by ${escapeHtml(site.company)} regarding ${escapeHtml(site.productName)}. *</span>
            </label>
            <span class="field-error" data-error-for="consent"></span>
          </div>
          <div data-form-status hidden aria-live="polite"></div>
          <button type="submit" class="btn btn-primary">Send inquiry</button>
        </form>
      </div>
    </section>
  `;
}

export function renderLegalPage(type) {
  const isPrivacy = type === "privacy";
  const heading = isPrivacy ? "Privacy policy" : "Terms of service";
  return `
    <section class="page-hero">
      <div class="container">
        <span class="badge badge-planned" style="margin-bottom: 0.75rem;">${escapeHtml(site.legalNotice)}</span>
        <h1>${heading}</h1>
      </div>
    </section>
    <section class="section">
      <div class="container prose-measure" style="display: grid; gap: 1rem;">
        <div class="alert alert-warning">${escapeHtml(site.legalNotice)}</div>
        <p>
          ${
            isPrivacy
              ? `This draft outlines how ${escapeHtml(site.company)} handles demo request submissions for ${escapeHtml(site.productName)}. Submitted contact information is used solely to respond to institutional inquiries.`
              : `This draft outlines general terms for evaluating the ${escapeHtml(site.productName)} marketing website provided by ${escapeHtml(site.company)}. Institutional software licensing is governed by separate agreements.`
          }
        </p>
      </div>
    </section>
  `;
}

export function render404Page() {
  const route = "/404.html";
  return `
    <section class="section">
      <div class="container prose-measure" style="display: grid; gap: 1rem;">
        <span class="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you requested does not exist or has moved.</p>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a class="btn btn-primary" href="${relUrl(route, "/")}">Back to home</a>
          <a class="btn btn-secondary" href="${relUrl(route, "/modules/")}">Browse modules</a>
        </div>
      </div>
    </section>
  `;
}
