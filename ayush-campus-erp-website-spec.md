# Build spec: marketing website for Campus ERP by Ayush Technologies

## 0. Instructions to the agent

Build the complete website described here in one continuous run.

- Do not stop to ask questions. When information is missing, use the config defaults in section 2, leave the item hidden, and record it in `TODO.md`.
- Work in this order: setup, design tokens, shared components, home page, module template, module pages, other pages, forms, SEO, QA.
- Finish only when every item in section 12 passes. If an item cannot pass (for example, a missing logo or form endpoint), record why in `TODO.md` and continue.
- Do not deploy, push to a remote, or touch any existing ERP code, database or Firebase project.
- Never invent customers, statistics, testimonials, certifications, prices, uptime figures or integrations.

## 1. Product and goal

- **Company:** Ayush Technologies
- **Product:** a modular ERP for colleges and universities, covering a student from reporting (joining the college) to placement
- **Goal of the site:** get college decision makers to request a demo
- **Buyers:** principal, director, registrar, administrator, finance head
- **Evaluators:** IT head, department coordinators
- **Users:** students, faculty, wardens, accounts, placement, security
- **Core message:** "From reporting day to placement, one record for every student."

## 2. Single source of truth: `src/data/site.ts`

All names, contacts and module statuses live in this file. No page hardcodes them.

```ts
export const site = {
  company: "Ayush Technologies",
  productName: "Campus ERP",
  email: "",        // hidden when empty
  phone: "",        // hidden when empty
  whatsapp: "",     // hidden when empty
  address: "",      // hidden when empty
  erpLoginUrl: "",  // Login button hidden when empty
  formEndpoint: ""  // see section 8
};
```

`src/data/modules.ts` holds each module with `status: "live" | "rolling-out" | "planned"`.

- `live`: shown normally
- `rolling-out`: shown with an "In rollout" label
- `planned`: listed only under "Roadmap", with no feature claims or mock screens

Initial values are below. The owner must test each module before changing a status to `live`.

## 3. Modules

| Group | Module | Initial status | Features to describe |
|---|---|---|---|
| Joining | Reporting and admission | rolling-out | Multi-step form, validation, document upload, review, student record creation |
| Student records | Student management | rolling-out | Profiles, search, updates, exports, branch data cleanup |
| Student records | Documents and ID cards | rolling-out | Document upload and download, ID card templates, batch PDF |
| Student records | Anti-ragging | rolling-out | Declaration and acknowledgement workflow |
| Academics | Faculty and academics | planned | Courses, timetable, faculty profiles, marks |
| Academics | Attendance | planned | Marking, summaries, exceptions |
| Campus life | Hostel | planned | Room allocation, resident records, warden roles |
| Campus life | Night roll call | planned | Student marking, warden monitoring, exceptions |
| Campus life | Mess | planned | Menu, meal records, opt-outs |
| Campus life | Security and gate | planned | Visitor entry, gate pass |
| Administration | Fees and accounts | planned | Fee structure, receipts, dues, reconciliation |
| Administration | Assets | planned | Asset register, allocation, maintenance |
| Administration | Notices | planned | Targeted notices, delivery record |
| Career | Placement | planned | Companies, drives, eligibility, applications, results |
| Insight | Reports | rolling-out | Filters, totals, Excel export, role-based access |

## 4. Brand and design

**Logo:** use `public/brand/logo.png` (or `.svg`). Extract its sky blue and set it as `--sky`. If the file is missing, use the fallback values and show the company name as text. Never redraw or invent a logo.

**Palette:** white and sky blue. No navy or royal blue sections, and no dark theme.

| Token | Fallback | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Page background |
| `--sky` | `#38BDF8` | Primary buttons, lines, active states |
| `--sky-wash` | `#F0F9FF` | Alternate section background |
| `--sky-line` | `#BAE6FD` | Borders |
| `--ink` | `#17242D` | All body text and headings |
| `--ink-soft` | `#4A5A66` | Secondary text |

Sky blue text on white is hard to read, so never use it for text. Primary buttons use a sky fill with `--ink` text.

**Type:** Plus Jakarta Sans for headings, Inter for body, both self-hosted. Body 16-18px, line length under 75 characters.

**Signature element:** a "student journey" line running from Reporting to Placement. It is horizontal on desktop and vertical on mobile. Selecting a stage shows its modules and a sample screen. Stages with planned modules carry a "Roadmap" label. Spend the visual effort here and keep everything else quiet.

**Avoid:** stock photos, gradient blobs, a grid of 20 identical icon cards, fade-in on every section, fake dashboards presented as real.

**Product visuals:** build sample screens in HTML and CSS with fictional data, each captioned "Illustrative view, sample data". Put real screenshots in `public/screens/` to replace them. Never use real student data.

## 5. Originality rule

FretBox (fretbox.in) is a reference for information architecture only: clear module grouping, role-based pages, a workflow told step by step, FAQ and demo calls to action.

Do not copy its text, headlines, images, video, logo, colors, section designs, animations, customer names, numbers or certificates. Do not mention or compare with FretBox anywhere on the site. Do not download or hotlink its assets.

## 6. Tech stack

- Astro with TypeScript and Tailwind CSS, static output
- Small vanilla TypeScript islands for the menu, journey line and forms
- Content in typed data files
- No database and no Firebase connection from this site

## 7. Pages

| Route | Content |
|---|---|
| `/` | Home, see below |
| `/platform` | How modules share one student record, roles, data flow |
| `/modules` | All modules grouped, filterable by group |
| `/modules/[slug]` | One page per `live` or `rolling-out` module |
| `/roadmap` | Planned modules, one short paragraph each, no dates |
| `/solutions` | One section each for management, registrar, accounts, warden, placement, faculty, student |
| `/implementation` | Discovery, data check, setup, migration, training, pilot, go-live, support |
| `/security` | Only verifiable practices; unconfirmed items go to `TODO.md` |
| `/pricing` | No figures. Quote factors: student count, campuses, modules, migration, integrations, training, support |
| `/about` | Ayush Technologies and why the product exists, no invented history |
| `/faq` | Migration, timeline, training, customization, support, data ownership |
| `/demo` | Demo request form |
| `/contact` | Contact details from config and a short form |
| `/privacy`, `/terms` | Drafts clearly marked "pending legal review" |
| `/404` | Link back home and to modules |

### Home page order

1. Header: Platform, Modules, Solutions, Implementation, Pricing, "Request a demo"
2. Hero: core message, two-line explanation, "Request a demo" and "See the modules", one sample screen
3. Student journey line
4. The problem: separate registers and spreadsheets, re-typed data, late reports
5. Module groups with outcomes
6. Role switcher: what each role does in the product
7. One workflow shown step by step: a new student reports, documents are checked, the record is created, the ID card is generated
8. Reports sample screen
9. Implementation steps
10. Six FAQs
11. Final demo call to action and footer

### Module page template

Problem, who uses it, workflow steps, features, sample screen, outputs (PDF, export, report), related modules, demo button.

### Copy rules

Plain English, short sentences, sentence case. Describe what a user can do. Avoid "revolutionary", "seamless", "cutting-edge", "best" and "AI-powered". No lorem ipsum.

## 8. Demo form

- Fields: name, institution, role, email, phone, city, approximate student count, modules of interest, message, consent checkbox
- Required: name, institution, email, phone, consent
- Include a honeypot field, inline errors, and loading, success and failure states
- POST JSON to `site.formEndpoint`
- If the endpoint is empty, never show a success message. Show "Online requests are not set up yet" with email or WhatsApp links if configured
- Note in `TODO.md` that the server behind the endpoint must validate and rate-limit requests

## 9. Responsive behavior

- Design mobile first and test at 360, 390, 768, 1024, 1440 and 1920px
- No horizontal page scroll at any width
- Mobile menu with focus handling and Escape to close
- Touch targets at least 44px
- Wide tables and sample screens reflow or scroll inside their own container
- Allow pinch zoom

## 10. Accessibility and performance

- WCAG AA contrast, semantic HTML, keyboard access, visible focus, skip link
- Respect `prefers-reduced-motion`
- Lighthouse mobile targets: Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+
- Optimized images with set dimensions

## 11. SEO

Unique title and description per page, one H1, canonical URLs, sitemap, robots.txt, Open Graph image, Organization and SoftwareApplication structured data without ratings. Target phrases used naturally: college ERP software, university ERP, student management system, hostel management software. Read the domain from one config value.

## 12. Acceptance checklist

- [ ] `npm run build` and type check pass with no errors
- [ ] All routes exist, with no dead links or `#` placeholders
- [ ] Checked in a real browser at every width in section 9, with screenshots reviewed and defects fixed
- [ ] Menu, journey line, role switcher, filters and forms work by keyboard and touch
- [ ] Module statuses in the UI match `modules.ts`
- [ ] No invented claims and no FretBox material
- [ ] Lighthouse run and scores written in `README.md`
- [ ] `README.md` explains setup, editing content and replacing screenshots
- [ ] `TODO.md` lists every missing input and unverified claim
