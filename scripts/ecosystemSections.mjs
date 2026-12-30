import { ecosystemCategories } from "../src/data/ecosystem.js";
import { relUrl, escapeHtml } from "./layout.mjs";

function browserMockup({ title, badge, body, caption = "Illustrative preview — configuration-dependent" }) {
  return `
    <div class="screen-frame">
      <div class="screen-topbar">
        <span class="screen-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>${escapeHtml(title)}</span>
        <span class="badge badge-rollout">${escapeHtml(badge)}</span>
      </div>
      <div class="screen-body">
        ${body}
      </div>
      <div class="screen-caption">
        <span>${escapeHtml(caption)}</span>
        <span>Sample structure only</span>
      </div>
    </div>
  `;
}

export function renderCompleteModuleDirectory(route, sectionId = "complete-ecosystem") {
  const tabsHtml = [
    `<button type="button" class="filter-btn" data-eco-tab="all" aria-pressed="true">All Categories (29)</button>`,
    ...ecosystemCategories.map(
      (cat) =>
        `<button type="button" class="filter-btn" data-eco-tab="${cat.id}" aria-pressed="false">${cat.code}. ${escapeHtml(cat.name)} (${cat.modules.length})</button>`
    )
  ].join("");

  const categoriesHtml = ecosystemCategories
    .map(
      (cat) => `
      <div class="eco-category-block" data-eco-block="${cat.id}">
        <div class="eco-category-head">
          <div>
            <span class="badge badge-rollout">Category ${escapeHtml(cat.code)}</span>
            <h3 style="margin-top: 0.45rem;">${escapeHtml(cat.name)}</h3>
            <p style="margin-top: 0.25rem;">${escapeHtml(cat.summary)}</p>
          </div>
          <span class="eco-dept-pill">${escapeHtml(cat.department)}</span>
        </div>
        <div class="grid-3" style="margin-top: 1rem;">
          ${cat.modules
            .map(
              (m) => `
            <article class="card card-interactive">
              <div class="card-top">
                <span class="eco-dept-tag">${escapeHtml(m.department)}</span>
                <span class="badge badge-planned">${escapeHtml(m.statusNote)}</span>
              </div>
              <h4>${escapeHtml(m.name)}</h4>
              <p>${escapeHtml(m.description)}</p>
              <a class="link-arrow" href="${relUrl(route, "/contact/")}">Contact us</a>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");

  return `
    <section class="section section-wash" id="${sectionId}" data-ecosystem>
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Complete Product Showcase</span>
          <h2>Explore Our Complete ERP Ecosystem</h2>
          <p>
            Every module is organized by campus function—from Master Control Console and 360° Student Directory to multi-department approval workflows, accounts, and Student Self-Service.
          </p>
        </div>

        <div class="filter-bar" role="group" aria-label="Filter ERP ecosystem categories" data-eco-tabs>
          ${tabsHtml}
        </div>

        <div class="eco-stack">
          ${categoriesHtml}
        </div>

        <div style="margin-top: 2rem; display: flex; flex-wrap: wrap; gap: 0.85rem;">
          <a class="btn btn-primary" href="${relUrl(route, "/contact/")}">Schedule a Walkthrough</a>
          <a class="btn btn-secondary" href="${relUrl(route, "/modules/")}">Explore All Modules</a>
        </div>
      </div>
    </section>
  `;
}

export function renderHomeExpansionSections(route) {
  const adminMasterPreview = browserMockup({
    title: "Master Admin Portal & Administration Sidebar",
    badge: "Admin Console",
    body: `
      <div class="mini-app-shell">
        <aside class="mini-sidebar" aria-label="Sample administration menu">
          <div class="mini-nav-item is-active">Master Control Console</div>
          <div class="mini-nav-item">Fee &amp; System Settings</div>
          <div class="mini-nav-item">Students Directory (360°)</div>
          <div class="mini-nav-item">BEC Subject Catalog</div>
          <div class="mini-nav-item">Campus Management</div>
          <div class="mini-nav-item">Accounts Dashboard</div>
        </aside>
        <div class="mini-main">
          <div class="screen-kpis" style="margin-bottom: 0.75rem;">
            <div class="screen-kpi"><strong>5</strong><span>Active departments</span></div>
            <div class="screen-kpi"><strong>Role RBAC</strong><span>Scoped permissions</span></div>
          </div>
          <p style="font-size: 0.84rem;">
            Centralized governance for principals, directors, and administrators to configure academic sessions, fee rules, and campus units.
          </p>
        </div>
      </div>
    `
  });

  const approvalWorkflowPreview = browserMockup({
    title: "Registration & Approval Workflow Queue",
    badge: "Workflow Preview",
    body: `
      <div class="table-scroll">
        <table class="sample-table">
          <thead>
            <tr><th>Request Type</th><th>HOD Review</th><th>Accounts Clearance</th><th>Director Approval</th></tr>
          </thead>
          <tbody>
            <tr><td>Subject Registration</td><td>Verified</td><td>Cleared</td><td><span class="badge badge-rollout">Approved</span></td></tr>
            <tr><td>Certificate Services</td><td>Forwarded</td><td>No dues</td><td><span class="badge badge-rollout">Ready</span></td></tr>
            <tr><td>Scholarship Tracker</td><td>Recommended</td><td>Checked</td><td><span class="badge badge-planned">In queue</span></td></tr>
          </tbody>
        </table>
      </div>
    `
  });

  const financePreview = browserMockup({
    title: "Finance & Accounts — Receipts & Defaulters",
    badge: "Accounts View",
    body: `
      <div class="screen-kpis">
        <div class="screen-kpi"><strong>Receipts</strong><span>Numbered register</span></div>
        <div class="screen-kpi"><strong>Clearance</strong><span>Fee status check</span></div>
        <div class="screen-kpi"><strong>Defaulters</strong><span>Filterable report</span></div>
      </div>
      <div class="table-scroll">
        <table class="sample-table">
          <thead>
            <tr><th>Category</th><th>Register</th><th>Visibility</th></tr>
          </thead>
          <tbody>
            <tr><td>Accounts Dashboard</td><td>Daily collection summary</td><td>Finance &amp; Management</td></tr>
            <tr><td>Fee Receipts Register</td><td>Searchable receipt log</td><td>Accounts Counter</td></tr>
            <tr><td>Reports &amp; Defaulters</td><td>Semester due tracking</td><td>Accounts &amp; Director</td></tr>
          </tbody>
        </table>
      </div>
    `
  });

  const studentPortalPreview = browserMockup({
    title: "Student Self-Service Portal & Services",
    badge: "Student View",
    body: `
      <div class="portal-cards-mini">
        <div class="portal-mini-item"><strong>Student Dashboard</strong><span>Status &amp; notices</span></div>
        <div class="portal-mini-item"><strong>Subject Registration</strong><span>Online semester form</span></div>
        <div class="portal-mini-item"><strong>Backlog Registration</strong><span>Supplementary apply</span></div>
        <div class="portal-mini-item"><strong>Payment</strong><span>Fee &amp; receipt access</span></div>
        <div class="portal-mini-item"><strong>Certificate Services</strong><span>Track digital requests</span></div>
        <div class="portal-mini-item"><strong>Library &amp; Books</strong><span>Issued books &amp; fines</span></div>
      </div>
    `
  });

  return `
    <!-- EXPANSION 1: Product Positioning Banner -->
    <section class="section" id="digital-campus-ecosystem">
      <div class="container">
        <div class="cta-banner" style="background: linear-gradient(135deg, var(--sky-wash) 0%, var(--white) 100%);">
          <div class="prose-measure">
            <span class="eyebrow">A Complete Digital Campus Management Ecosystem</span>
            <h2 style="margin-top: 0.5rem;">One Campus. Every Department. One Intelligent ERP Platform.</h2>
            <p style="margin-top: 0.65rem;">
              Transform your institution's daily operations with a connected ERP platform that brings student management, academic administration, finance, registration workflows, examination services and student self-service into one centralized digital ecosystem.
            </p>
            <div class="hero-meta" style="margin-top: 0.85rem;">
              <span>Engineering Colleges</span>
              <span>Universities</span>
              <span>Private Colleges</span>
              <span>Educational Institutions</span>
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.65rem; flex-shrink: 0;">
            <a class="btn btn-primary" href="${relUrl(route, "/demo/")}">Request a Demo</a>
            <a class="btn btn-secondary" href="${relUrl(route, "/modules/#complete-ecosystem")}">Explore All Modules</a>
          </div>
        </div>
      </div>
    </section>

    <!-- EXPANSION 2: Complete ERP Ecosystem Showcase -->
    ${renderCompleteModuleDirectory(route, "ecosystem-showcase")}

    <!-- EXPANSION 3: Five Dedicated Feature Showcase Sections -->
    <section class="section" id="feature-showcases">
      <div class="container" style="display: grid; gap: 3.5rem;">
        <!-- Showcase 1 -->
        <div class="hero-grid">
          <div class="section-head" style="margin-bottom: 0;">
            <span class="eyebrow">1. Centralized Administration</span>
            <h2>Complete Control Over Your Institution</h2>
            <p>
              Run Master Control Console, Fee &amp; System Settings, Campus Management, and Students Directory (360°) from one governed administrative layer—without scattered departmental files.
            </p>
            <ul class="check-list">
              <li>Unified institutional configuration and role permissions</li>
              <li>Centralized 360° student records across all departments</li>
              <li>Structured campus, block, and academic unit management</li>
            </ul>
          </div>
          <div>${adminMasterPreview}</div>
        </div>

        <!-- Showcase 2 -->
        <div class="hero-grid">
          <div class="section-head" style="margin-bottom: 0;">
            <span class="eyebrow">2. Smart Academic Management</span>
            <h2>Simplify Academic Operations</h2>
            <p>
              Coordinate BEC Subject Catalog, Examination &amp; Marks, College Exam Cell, Library Fines, and Scholarship Management on top of one accurate student directory.
            </p>
            <ul class="check-list">
              <li>Central subject catalog and branch-wise academic mapping</li>
              <li>Examination, marks, and exam cell coordination</li>
              <li>Scholarship tracking and library fine visibility</li>
            </ul>
          </div>
          <div class="card" style="background: var(--sky-wash);">
            <h3>Academic &amp; Directory Pillars</h3>
            <div class="grid-2" style="margin-top: 0.5rem;">
              <div class="card"><strong>Students Directory (360°)</strong><p style="font-size: 0.86rem;">Complete academic and personal history in one profile.</p></div>
              <div class="card"><strong>BEC Subject Catalog</strong><p style="font-size: 0.86rem;">Consistent subject codes for registration and exams.</p></div>
              <div class="card"><strong>Examination &amp; Marks</strong><p style="font-size: 0.86rem;">Structured exam cell workflows and mark records.</p></div>
              <div class="card"><strong>Scholarship Management</strong><p style="font-size: 0.86rem;">Eligibility and application tracking per student.</p></div>
            </div>
          </div>
        </div>

        <!-- Showcase 3 -->
        <div class="hero-grid">
          <div>${approvalWorkflowPreview}</div>
          <div class="section-head" style="margin-bottom: 0;">
            <span class="eyebrow">3. Digital Approval Workflows</span>
            <h2>Move Institutional Processes Online</h2>
            <p>
              Replace paper signatures and manual desk-to-desk routing with structured digital queues across Accounts Fee Clearance, HOD Review Portal, Director Approvals, Student Verification Management, and Certificate Management.
            </p>
            <ul class="check-list">
              <li>Clear stage-by-stage visibility for every student request</li>
              <li>Department-scoped review queues for HODs, Accounts, and Director</li>
              <li>Verifiable approval history for certificates and verifications</li>
            </ul>
          </div>
        </div>

        <!-- Showcase 4 -->
        <div class="hero-grid">
          <div class="section-head" style="margin-bottom: 0;">
            <span class="eyebrow">4. Finance &amp; Accounts</span>
            <h2>Better Visibility Into Institutional Finances</h2>
            <p>
              Give your finance head and accounts team real-time clarity with Accounts Dashboard, Fee Receipts Register, Reports &amp; Defaulters, and Accounts Fee Clearance.
            </p>
            <ul class="check-list">
              <li>Track fee receipts and student payment history cleanly</li>
              <li>Identify pending dues and defaulters by batch or branch</li>
              <li>Connect fee clearance directly to registration workflows</li>
            </ul>
          </div>
          <div>${financePreview}</div>
        </div>

        <!-- Showcase 5 -->
        <div class="hero-grid">
          <div>${studentPortalPreview}</div>
          <div class="section-head" style="margin-bottom: 0;">
            <span class="eyebrow">5. Student Self-Service Portal</span>
            <h2>Everything Students Need in One Portal</h2>
            <p>
              Clearly separate administrative back-office controls from a clean, student-friendly portal covering Student Dashboard, Profile, Address Details, Change Password, Payment, Subject &amp; Backlog Registration, Health &amp; Medical, Education Loan Assistance, Certificate Services, and Library &amp; Books.
            </p>
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.5rem;">
              <a class="btn btn-primary" href="${relUrl(route, "/demo/")}">Request a Demo</a>
              <a class="btn btn-secondary" href="${relUrl(route, "/contact/")}">Get Product Information</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- EXPANSION 4: Institutional Workflow Chain -->
    <section class="section section-wash" id="institutional-workflow">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Cross-Department Coordination</span>
          <h2>Every Department Connected. Every Process Organized.</h2>
          <p>
            Illustrative example of how a single student request moves cleanly across institutional desks without paper handoffs (workflows are configured per institution).
          </p>
        </div>

        <div class="workflow-chain" aria-label="Illustrative institutional workflow">
          <div class="chain-node"><span>1</span><strong>Student Services</strong><p>Student submits request online</p></div>
          <div class="chain-node"><span>2</span><strong>Subject Registration</strong><p>Courses &amp; credits selected</p></div>
          <div class="chain-node"><span>3</span><strong>HOD Review</strong><p>Department validates eligibility</p></div>
          <div class="chain-node"><span>4</span><strong>Accounts Fee Clearance</strong><p>Fee &amp; dues verified</p></div>
          <div class="chain-node"><span>5</span><strong>Director Approval</strong><p>Executive sign-off recorded</p></div>
          <div class="chain-node"><span>6</span><strong>Processing</strong><p>Exam / certificate updated</p></div>
        </div>
      </div>
    </section>

    <!-- EXPANSION 5: Conversion & Stakeholder Benefits -->
    <section class="section" id="why-campus-erp">
      <div class="container" style="display: grid; gap: 2.5rem;">
        <div class="grid-2">
          <article class="card">
            <span class="eyebrow">Why Choose Campus ERP?</span>
            <h3 style="margin-top: 0.35rem;">Built for Indian Colleges &amp; Universities</h3>
            <ul class="check-list">
              <li>One unified student record from reporting day through academics and placement</li>
              <li>Clear separation between Master Admin governance and Student Self-Service</li>
              <li>Modular rollout so institutions adopt verified workflows at their own pace</li>
            </ul>
          </article>
          <article class="card">
            <span class="eyebrow">Who Can Use This ERP?</span>
            <h3 style="margin-top: 0.35rem;">Designed for Every Academic Institution</h3>
            <ul class="check-list">
              <li>Engineering Colleges &amp; Technical Campuses</li>
              <li>Private &amp; Autonomous Colleges</li>
              <li>Multi-department Universities &amp; Institutes</li>
            </ul>
          </article>
        </div>

        <div class="grid-3">
          <article class="card">
            <h3>Benefits for College Management</h3>
            <p>Clear institutional visibility across admissions, fee collections, approvals, and department-wise compliance without waiting for manual spreadsheets.</p>
          </article>
          <article class="card">
            <h3>Benefits for Administrative Departments</h3>
            <p>Registrars, HODs, Accounts, and Exam Cells work from one verified student directory with digital review queues and clean Excel/PDF exports.</p>
          </article>
          <article class="card">
            <h3>Benefits for Students</h3>
            <p>One self-service portal for profile checks, payments, subject and backlog registration, certificate requests, education loan letters, and library status.</p>
          </article>
        </div>

        <div class="cta-banner">
          <div class="prose-measure">
            <h3>Ready to see how Campus ERP fits your institution?</h3>
            <p style="margin-top: 0.35rem;">Schedule a personalized walkthrough with Ayush Technologies or ask our team about module configuration.</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <a class="btn btn-primary" href="${relUrl(route, "/contact/")}">Contact Ayush Technologies</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderAiCampusIntelligenceSection(route) {
  const capabilities = [
    ["1. AI Campus Assistant", "Role-aware Q&A for staff and students using only authorized records."],
    ["2. Natural Language ERP Search", "Query the 360° directory in plain English without complex filters."],
    ["3. AI Report Generation", "Draft filtered Excel/PDF executive summaries from natural-language prompts."],
    ["4. AI Document Verification", "OCR pre-checks on marksheets & TC, flagging mismatches for staff approval."],
    ["5. Academic Performance Intelligence", "Early-warning indicators for internal marks & backlog risk."],
    ["6. Attendance Intelligence", "Detect shortage trends by branch/subject and draft coordinator alerts."],
    ["7. Fee Collection Intelligence", "Forecast pending dues and prioritize Accounts follow-up queues."],
    ["8. Automated Notification Assistance", "Draft targeted circulars and fee reminders for staff sign-off."],
    ["9. Approval Workflow Assistance", "Summarize pending HOD, Accounts, and Director queues with anomaly flags."],
    ["10. Smart Student Search", "Fuzzy matching across roll numbers, names, and guardian contacts."],
    ["11. AI Analytics Dashboard", "Executive natural-language insights layered over verified KPIs."],
    ["12. Intelligent Admin Automation", "Assisted batch data cleanup and duplicate record detection."]
  ];

  return `
    <section class="section ai-section" id="ai-intelligence" data-ai-tabs>
      <div class="container">
        <div class="section-head">
          <span class="ai-badge">Proposed Architecture / Roadmap</span>
          <h2 style="margin-top: 0.6rem;">AI Campus Intelligence</h2>
          <p>
            Planned AI capabilities designed to assist principals, registrars, accounts teams, and students—strictly bounded by role-based permissions and human approval workflows.
          </p>
        </div>

        <div class="hero-grid" style="align-items: start; gap: 2rem;">
          <div class="ai-card">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">
              <strong>Interactive AI Assistant Concept</strong>
              <span class="ai-badge">Proposed / Sample Data</span>
            </div>

            <div class="ai-prompt-bar" role="tablist" aria-label="Sample AI prompts">
              <button type="button" class="ai-prompt-btn" role="tab" aria-selected="true" tabindex="0" data-ai-tab>Natural Language Search</button>
              <button type="button" class="ai-prompt-btn" role="tab" aria-selected="false" tabindex="-1" data-ai-tab>Document Verification</button>
              <button type="button" class="ai-prompt-btn" role="tab" aria-selected="false" tabindex="-1" data-ai-tab>Fee &amp; Attendance Insight</button>
            </div>

            <div data-ai-panel>
              <p style="font-size: 0.85rem; margin-bottom: 0.75rem;">
                <strong>Prompt (Registrar Role):</strong> "Show B.Tech CSE 2026 students with pending anti-ragging declarations."
              </p>
              <div class="table-scroll">
                <table class="sample-table" style="background: #ffffff; color: #0a1628;">
                  <thead>
                    <tr><th>Roll No.</th><th>Student</th><th>Branch</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>26CSE019</td><td>Riya Sharma</td><td>B.Tech CSE</td><td><span class="badge badge-planned">Pending</span></td></tr>
                    <tr><td>26CSE044</td><td>Vikram Das</td><td>B.Tech CSE</td><td><span class="badge badge-planned">Pending</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div data-ai-panel hidden>
              <p style="font-size: 0.85rem; margin-bottom: 0.75rem;">
                <strong>OCR Pre-Check (Admission Desk):</strong> Comparing uploaded 12th marksheet against intake form.
              </p>
              <div class="ai-card" style="background: var(--sky-wash);">
                <p style="font-size: 0.85rem;"><strong>Name Match:</strong> 99% Verified (Aarav Verma)</p>
                <p style="font-size: 0.85rem;"><strong>Roll Number:</strong> Mismatch flagged for human review</p>
                <p style="font-size: 0.78rem; color: var(--brand-blue); font-weight: 600;">Action required: Staff must Approve or Request Re-upload.</p>
              </div>
            </div>

            <div data-ai-panel hidden>
              <p style="font-size: 0.85rem; margin-bottom: 0.75rem;">
                <strong>Finance &amp; Attendance Summary (Principal Role):</strong> Semester IV overview.
              </p>
              <div class="ai-card" style="background: var(--sky-wash);">
                <p style="font-size: 0.85rem;"><strong>Fee Dues:</strong> 38 students pending clearance before Exam Cell lock.</p>
                <p style="font-size: 0.85rem;"><strong>Attendance Risk:</strong> 14 students below 75% threshold in CSE/ECE.</p>
              </div>
            </div>

            <p style="font-size: 0.76rem; color: var(--ink-soft); margin-top: 0.5rem;">
              Note: Proposed architecture only. AI never bypasses institutional RBAC or auto-approves records.
            </p>
          </div>

          <div class="grid-2" style="gap: 0.85rem;">
            ${capabilities
              .map(
                ([title, desc]) => `
              <div class="ai-card">
                <strong style="font-size: 0.92rem;">${escapeHtml(title)}</strong>
                <p style="font-size: 0.82rem;">${escapeHtml(desc)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div style="margin-top: 2rem; display: flex; flex-wrap: wrap; gap: 0.85rem; align-items: center; justify-content: space-between;">
          <p style="font-size: 0.88rem;">
            RBAC-enforced queries · Human-in-the-loop approvals · Immutable audit logs
          </p>
          <a class="btn btn-primary" href="${relUrl(route, "/contact/")}">Discuss AI Roadmap with Us</a>
        </div>
      </div>
    </section>
  `;
}

export function renderTwoPortalShowcase(route) {
  return `
    <section class="section section-wash" id="portals">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">One Integrated Ecosystem · Two Connected Portals</span>
          <h2>Digital Campus &amp; CMS Finance working on one student record</h2>
          <p>
            CampusLive unites academic operations and institutional finance into one connected platform—so admissions, registrar workflows, fee clearance, and student self-service stay synchronized.
          </p>
        </div>

        <div class="grid-2" style="gap: 1.5rem;">
          <article class="portal-card">
            <div class="card-top">
              <span class="badge badge-rollout">Portal 1</span>
              <span style="font-size: 0.8rem; font-weight: 600; color: var(--ink-soft);">Academic &amp; Student Operations</span>
            </div>
            <h3>Digital Campus</h3>
            <p>
              Powers student onboarding, 360° profiles, attendance, results, HOD &amp; Director approval queues, certificate services, and Student Self-Service.
            </p>
            <img
              src="${relUrl(route, "/screens/digital-campus-documents.png")}"
              alt="Digital Campus Documents and Certificates Portal"
              width="1440"
              height="900"
              class="screen-shot-img"
              loading="lazy"
            />
            <ul class="check-list">
              <li>Student Dashboard, Profile &amp; Address Management</li>
              <li>Subject &amp; Backlog Registration with HOD Review</li>
              <li>Document Verification, ID Cards &amp; Certificate Services</li>
              <li>College Exam Cell, Library &amp; Scholarship Tracking</li>
            </ul>
            <a class="link-arrow" href="${relUrl(route, "/modules/")}">Explore Digital Campus modules</a>
          </article>

          <article class="portal-card">
            <div class="card-top">
              <span class="badge badge-config">Portal 2</span>
              <span style="font-size: 0.8rem; font-weight: 600; color: var(--ink-soft);">Institutional Finance &amp; Accounts</span>
            </div>
            <h3>CMS Finance</h3>
            <p>
              Gives finance heads and accounts counters complete visibility over fee structures, numbered receipts, online student payments, fee clearance, and defaulter tracking.
            </p>
            <ul class="check-list">
              <li>Accounts Dashboard with collection summaries</li>
              <li>Searchable Fee Receipts Register &amp; history</li>
              <li>Automated Accounts Fee Clearance for registrations</li>
              <li>Filterable Reports &amp; Defaulters by batch or branch</li>
            </ul>
            <a class="link-arrow" href="${relUrl(route, "/contact/")}">Schedule a Finance walkthrough</a>
          </article>
        </div>
      </div>
    </section>
  `;
}
