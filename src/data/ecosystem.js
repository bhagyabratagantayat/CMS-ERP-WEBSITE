/**
 * Additive data module for the Complete ERP Ecosystem Showcase.
 * Preserves all exact module names across Categories A–E.
 * Does not modify or remove existing data in src/data/modules.js.
 */

export const ecosystemCategories = [
  {
    id: "master-admin",
    code: "A",
    name: "Master Administration & Control",
    department: "Management, Principal, Director & IT Admin",
    summary: "Centralized institutional governance, role permissions, fee rules, and campus-wide configuration.",
    modules: [
      {
        name: "Master Control Console",
        department: "Principal / Director / Super Admin",
        description: "Central administrative console to oversee campus operations, manage department access, and monitor institutional readiness across units.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Fee & System Settings",
        department: "Admin & Finance Configuration",
        description: "Configure academic sessions, fee heads, institutional rules, and system-wide parameters from one controlled settings desk.",
        statusNote: "Configurable per institution"
      }
    ]
  },
  {
    id: "directory-academic",
    code: "B",
    name: "Directory & Academic Management",
    department: "Registrar, HODs, Library & Campus Admin",
    summary: "Unified student profiles, subject catalogs, campus units, library dues, and scholarship records.",
    modules: [
      {
        name: "Students Directory (360°)",
        department: "Registrar / Admin / Coordinators",
        description: "Complete 360-degree student profile view combining admission details, academic branch, contact records, and institutional status.",
        statusNote: "Core directory (in rollout)"
      },
      {
        name: "BEC Subject Catalog",
        department: "Academic Cell / HODs",
        description: "Structured catalog of subjects, branch mappings, semester codes, and credit definitions used across registration and exams.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Library Fines",
        department: "Library & Accounts Desk",
        description: "Track overdue book fines, pending library dues, and clearance status linked directly to each student record.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Scholarship Management",
        department: "Scholarship Cell / Registrar",
        description: "Maintain student scholarship categories, eligibility records, and institutional disbursement tracking in one register.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Campus Management",
        department: "Administration / Facilities",
        description: "Organize campus buildings, academic blocks, departments, and institutional unit structures under one roof.",
        statusNote: "Configurable per institution"
      }
    ]
  },
  {
    id: "registration-approvals",
    code: "C",
    name: "Registration & Approval Workflows",
    department: "Accounts, HODs, Director, Exam Cell & Verification Desk",
    summary: "Move multi-department student requests, clearances, verifications, and exam workflows online.",
    modules: [
      {
        name: "Accounts Fee Clearance",
        department: "Accounts Department",
        description: "Verify fee status and issue digital clearance before students proceed to subject registration or examination steps.",
        statusNote: "Workflow module"
      },
      {
        name: "HOD Review Portal",
        department: "Heads of Department",
        description: "Department-level review queue for HODs to inspect student subject registrations, academic requests, and branch records.",
        statusNote: "Workflow module"
      },
      {
        name: "Director Approvals",
        department: "Director / Principal Office",
        description: "Executive approval desk for reviewing escalated requests, final institutional sign-offs, and policy exceptions.",
        statusNote: "Workflow module"
      },
      {
        name: "College Exam Cell",
        department: "Controller of Examinations",
        description: "Coordinate examination administration, candidate lists, and exam-related institutional workflows from one desk.",
        statusNote: "Workflow module"
      },
      {
        name: "Student Verification Management",
        department: "Admission & Registrar Desk",
        description: "Structured document and profile verification queue to confirm student eligibility and flag missing records.",
        statusNote: "Core workflow (in rollout)"
      },
      {
        name: "Certificate Management",
        department: "Registrar / Student Section",
        description: "Manage institutional certificate requests, verification stages, and issuance records without manual registers.",
        statusNote: "Workflow module"
      },
      {
        name: "Examination & Marks",
        department: "Exam Cell / Faculty",
        description: "Organize examination records, internal/semester marks entry, and result-ready student data.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Scholarship Tracker",
        department: "Scholarship & Student Welfare",
        description: "Follow scholarship applications through verification, departmental review, and approval milestones.",
        statusNote: "Workflow module"
      }
    ]
  },
  {
    id: "finance-accounts",
    code: "D",
    name: "Finance & Accounts Management",
    department: "Finance Head, Accounts Office & Management",
    summary: "Clear visibility into institutional fee collections, numbered receipts, and pending dues.",
    modules: [
      {
        name: "Accounts Dashboard",
        department: "Finance Head / Accounts",
        description: "Central financial overview showing collection summaries, fee clearance progress, and pending account items.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Fee Receipts Register",
        department: "Accounts Counter",
        description: "Searchable register of issued fee receipts, payment references, and student-wise transaction history.",
        statusNote: "Configurable per institution"
      },
      {
        name: "Reports & Defaulters",
        department: "Accounts & Management",
        description: "Filterable financial reports and defaulter lists by batch, branch, or semester for timely follow-up.",
        statusNote: "Configurable per institution"
      }
    ]
  },
  {
    id: "student-portal",
    code: "E",
    name: "Student Portal & Self-Service",
    department: "Students",
    summary: "A dedicated self-service experience giving students one place for academics, fees, and campus requests.",
    modules: [
      {
        name: "Student Dashboard",
        department: "Student Self-Service",
        description: "Personalized home view showing registration status, notices, academic summary, and pending actions.",
        statusNote: "Student portal"
      },
      {
        name: "Student Profile",
        department: "Student Self-Service",
        description: "View verified personal, admission, and academic details linked to the official college record.",
        statusNote: "Student portal"
      },
      {
        name: "Address Details",
        department: "Student Self-Service",
        description: "Maintain permanent and correspondence address records with guardian contact details.",
        statusNote: "Student portal"
      },
      {
        name: "Change Password",
        department: "Student Self-Service",
        description: "Self-service account credential management so students keep their portal access secure.",
        statusNote: "Student portal"
      },
      {
        name: "Payment",
        department: "Student Self-Service",
        description: "View fee dues, initiate institutional payments, and access receipt history from one screen.",
        statusNote: "Student portal"
      },
      {
        name: "Subject Registration",
        department: "Student Self-Service",
        description: "Submit semester subject selections online for HOD review and academic registration.",
        statusNote: "Student portal"
      },
      {
        name: "Backlog Registration",
        department: "Student Self-Service",
        description: "Apply for backlog or supplementary subject registrations through a guided digital form.",
        statusNote: "Student portal"
      },
      {
        name: "Health & Medical",
        department: "Student Self-Service",
        description: "Record essential student health, blood group, and emergency medical details for campus safety.",
        statusNote: "Student portal"
      },
      {
        name: "Education Loan Assistance",
        department: "Student Self-Service",
        description: "Submit requests for bonafide or fee-structure documents needed for bank education loans.",
        statusNote: "Student portal"
      },
      {
        name: "Certificate Services",
        department: "Student Self-Service",
        description: "Request bonafide, transfer, or study certificates online and track approval status.",
        statusNote: "Student portal"
      },
      {
        name: "Library & Books",
        department: "Student Self-Service",
        description: "Check issued library books, return due dates, and any pending library fine status.",
        statusNote: "Student portal"
      }
    ]
  }
];
