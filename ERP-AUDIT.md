# ERP Audit — Campus ERP (Ayush Technologies)

**Audit date:** 2026-12-28  
**Audited workspace:** `D:\TEST PROJECT\CMS ERP WEBSITE`

## Workspace Findings

No ERP application source code, backend services, or database schemas are present inside `D:\TEST PROJECT\CMS ERP WEBSITE`. Because no live ERP modules could be executed or tested with test data in this workspace, **zero modules are marked `live`**.

All module statuses in `src/data/modules.js` follow the verified baseline:
- `rolling-out` for modules actively in rollout
- `planned` for modules on the product roadmap

## Module Inventory & Status

| Group | Module | Status | Screens / Workflow Notes | Source Reference |
|---|---|---|---|---|
| Joining | Reporting and admission | `rolling-out` | Multi-step intake, field validation, document upload, review queue, student record creation | `ayush-campus-erp-website-spec.md` (Section 3) |
| Student records | Student management | `rolling-out` | Unified profiles, search, controlled updates, branch data cleanup, exports | `ayush-campus-erp-website-spec.md` (Section 3) |
| Student records | Documents and ID cards | `rolling-out` | Document upload/download, ID card templates, batch PDF export | `ayush-campus-erp-website-spec.md` (Section 3) |
| Student records | Anti-ragging | `rolling-out` | Declaration entry and staff acknowledgement workflow | `ayush-campus-erp-website-spec.md` (Section 3) |
| Academics | Faculty and academics | `planned` | Courses, timetable, faculty profiles, marks | `ayush-campus-erp-website-spec.md` (Section 3) |
| Academics | Attendance | `planned` | Daily marking, summaries, shortage exceptions | `ayush-campus-erp-website-spec.md` (Section 3) |
| Campus life | Hostel | `planned` | Room allocation, resident records, warden roles | `ayush-campus-erp-website-spec.md` (Section 3) |
| Campus life | Night roll call | `planned` | Evening student marking, warden monitoring, exceptions | `ayush-campus-erp-website-spec.md` (Section 3) |
| Campus life | Mess | `planned` | Menu, meal records, opt-outs | `ayush-campus-erp-website-spec.md` (Section 3) |
| Campus life | Security and gate | `planned` | Visitor entry, gate pass | `ayush-campus-erp-website-spec.md` (Section 3) |
| Administration | Fees and accounts | `planned` | Fee structure, receipts, dues, reconciliation | `ayush-campus-erp-website-spec.md` (Section 3) |
| Administration | Assets | `planned` | Asset register, allocation, maintenance | `ayush-campus-erp-website-spec.md` (Section 3) |
| Administration | Notices | `planned` | Targeted notices, delivery record | `ayush-campus-erp-website-spec.md` (Section 3) |
| Career | Placement | `planned` | Companies, drives, eligibility, applications, results | `ayush-campus-erp-website-spec.md` (Section 3) |
| Insight | Reports | `rolling-out` | Filters, totals, Excel export, role-based access | `ayush-campus-erp-website-spec.md` (Section 3) |

## Next Step for Owner

Once the ERP repositories (`BEC FINAL ERP MODULE`, `BEC REPORTING APP`, `BEC ACCOUNT`, `PLACEMENT APP`) are tested end-to-end with test data, update `status` in `src/data/modules.js` from `"rolling-out"` or `"planned"` to `"live"` and cite the verified files here.
