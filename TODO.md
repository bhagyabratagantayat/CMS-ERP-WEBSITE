# TODO — Missing Inputs & Verification Items

Items below were left empty or unverified because they were not provided in the workspace or spec. Update `src/data/site.js` (and `src/data/modules.js` where noted) once ready.

## 1. Contact & Login Configuration (`src/data/site.js`)
- [ ] `email`: Official sales/support email address (currently `""` — hidden in UI)
- [ ] `phone`: Official phone number (currently `""` — hidden in UI)
- [ ] `whatsapp`: WhatsApp number/link for demo inquiries (currently `""` — hidden in UI)
- [ ] `address`: Office address for Ayush Technologies (currently `""` — hidden in UI)
- [ ] `erpLoginUrl`: Production ERP portal login URL (currently `""` — Login button hidden in header)
- [ ] `domain`: Confirm final production domain (currently placeholder `https://campuserp.ayushtechnologies.in`)

## 2. Demo & Contact Form Backend (`src/data/site.js`)
- [ ] `formEndpoint`: Provide a live HTTPS endpoint that accepts JSON `POST` requests for `/demo` and `/contact`.
- [ ] **Server-side requirement:** Ensure the backend behind `formEndpoint` validates all required fields, checks the honeypot field, and applies rate limiting (e.g., per-IP throttling) to prevent spam.

## 3. Legal & Security Review
- [ ] `/privacy` and `/terms`: Currently marked **"Draft — pending legal review"**. Have legal counsel review and approve final text.
- [ ] `/security`: Confirm hosting region, backup retention schedule, encryption details, and role-audit policies before adding any specific compliance or SLA claims.

## 4. Product Assets & Statuses
- [ ] Replace illustrative HTML/CSS sample screens with real, anonymized screenshots in `public/screens/` (never use real student data).
- [ ] Promote modules in `src/data/modules.js` from `"rolling-out"` to `"live"` only after running and verifying them with test data.
- [ ] Replace temporary product name `"Campus ERP"` in `src/data/site.js` when the final product name is chosen.
