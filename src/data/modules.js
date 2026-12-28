/**
 * Single source of truth for all ERP modules, groups, journey stages, and roles.
 * Status values: "live" | "rolling-out" | "planned"
 * Keep aligned with ERP-AUDIT.md.
 */

export const moduleGroups = [
  {
    id: "joining",
    name: "Joining",
    outcome: "Turn admission day paperwork into a verified digital student record in one pass."
  },
  {
    id: "student-records",
    name: "Student records",
    outcome: "Keep profiles, documents, ID cards, and anti-ragging declarations in one searchable place."
  },
  {
    id: "academics",
    name: "Academics",
    outcome: "Connect courses, timetables, faculty assignments, and daily attendance to the same student record."
  },
  {
    id: "campus-life",
    name: "Campus life",
    outcome: "Coordinate hostel rooms, night roll call, mess preferences, and campus gate movement."
  },
  {
    id: "administration",
    name: "Administration",
    outcome: "Track fee structures, campus assets, and targeted notices without separate spreadsheets."
  },
  {
    id: "career",
    name: "Career",
    outcome: "Manage company drives, student eligibility, applications, and placement outcomes."
  },
  {
    id: "insight",
    name: "Insight",
    outcome: "Give principals, registrars, and coordinators filtered summaries and clean Excel exports."
  }
];

export const modules = [
  {
    slug: "reporting-admission",
    name: "Reporting and admission",
    group: "Joining",
    groupId: "joining",
    status: "rolling-out",
    shortOutcome: "Guided multi-step reporting intake that creates a verified student record.",
    problem:
      "On joining day, admission desks collect paper forms, photocopy certificates, and re-type student details into spreadsheets. Errors in names, branches, or contact numbers carry forward for years.",
    whoUses: ["Admission desk", "Registrar office", "Department coordinators", "Students"],
    workflowSteps: [
      "Student or staff starts a guided multi-step reporting entry.",
      "Built-in validation checks required academic, identity, and guardian fields.",
      "Supporting admission documents are uploaded and attached to the entry.",
      "An admission officer reviews the submission and flags or approves it.",
      "Approval creates the unified student record ready for ID cards and downstream modules."
    ],
    features: [
      "Multi-step reporting form with clear progress",
      "Field-level validation before submission",
      "Document upload attached directly to the applicant",
      "Staff review queue with approval and correction notes",
      "Automatic student record creation upon verification"
    ],
    outputs: [
      "Verified student profile record",
      "Printable admission reporting summary",
      "Daily intake list export"
    ],
    relatedSlugs: ["student-management", "documents-id-cards", "anti-ragging"],
    sampleScreenKey: "reporting"
  },
  {
    slug: "student-management",
    name: "Student management",
    group: "Student records",
    groupId: "student-records",
    status: "rolling-out",
    shortOutcome: "Central student profiles with fast search, controlled updates, and clean exports.",
    problem:
      "Student lists often live in separate files per department, hostel, and accounts desk. Updating a phone number or correcting a branch code means editing multiple sheets by hand.",
    whoUses: ["Registrar office", "Department coordinators", "Principal / Director", "Admin staff"],
    workflowSteps: [
      "Search any student by name, roll number, branch, or batch.",
      "Open the unified profile showing admission details and current status.",
      "Record approved profile updates with an audit trail.",
      "Run branch or batch data cleanup checks to spot missing fields.",
      "Export filtered student rosters for internal or university reporting."
    ],
    features: [
      "Unified student profiles across departments and batches",
      "Fast search and multi-filter directory",
      "Controlled profile updates with role permissions",
      "Branch and batch data cleanup tools",
      "Clean CSV / Excel roster exports"
    ],
    outputs: [
      "Filtered student directory export",
      "Branch-wise strength summary",
      "Data completeness checklist"
    ],
    relatedSlugs: ["reporting-admission", "documents-id-cards", "reports"],
    sampleScreenKey: "student-records"
  },
  {
    slug: "documents-id-cards",
    name: "Documents and ID cards",
    group: "Student records",
    groupId: "student-records",
    status: "rolling-out",
    shortOutcome: "Digital document vault, ID card templates, and batch PDF generation.",
    problem:
      "Locating a student's transfer certificate or printing ID cards for an entire incoming batch takes days of manual formatting and folder hunting.",
    whoUses: ["Admin office", "Registrar office", "IT / Printing desk", "Students"],
    workflowSteps: [
      "Upload or verify student certificates and passport photos inside the profile.",
      "Select an institution-approved ID card template.",
      "Preview individual or batch cards using live student record fields.",
      "Generate a print-ready batch PDF for the selected branch or intake.",
      "Download archived documents anytime with role-based access."
    ],
    features: [
      "Structured document upload and download per student",
      "Configurable ID card templates",
      "Batch PDF generation for new intakes",
      "Photo and field completeness check before printing"
    ],
    outputs: [
      "Print-ready batch ID card PDF",
      "Verified student document bundle",
      "Missing-document exception list"
    ],
    relatedSlugs: ["reporting-admission", "student-management", "anti-ragging"],
    sampleScreenKey: "id-cards"
  },
  {
    slug: "anti-ragging",
    name: "Anti-ragging",
    group: "Student records",
    groupId: "student-records",
    status: "rolling-out",
    shortOutcome: "Track student anti-ragging declarations and acknowledgement status.",
    problem:
      "Collecting signed anti-ragging undertakings on paper makes it hard to know which students have submitted and which are still pending before classes begin.",
    whoUses: ["Registrar office", "Student welfare / Proctor", "Admission desk", "Students"],
    workflowSteps: [
      "Assign the anti-ragging declaration requirement to incoming or returning batches.",
      "Record student and guardian declaration details and reference numbers.",
      "Staff verifies and marks the acknowledgement in the student record.",
      "Track pending declarations by branch or batch until 100% completion."
    ],
    features: [
      "Digital declaration intake and reference tracking",
      "Staff acknowledgement workflow",
      "Pending vs. completed status filter by branch",
      "Audit-ready compliance export"
    ],
    outputs: [
      "Batch compliance status report",
      "Pending student reminder list",
      "Signed acknowledgement log"
    ],
    relatedSlugs: ["reporting-admission", "student-management", "reports"],
    sampleScreenKey: "anti-ragging"
  },
  {
    slug: "faculty-academics",
    name: "Faculty and academics",
    group: "Academics",
    groupId: "academics",
    status: "planned",
    shortOutcome: "Courses, timetables, faculty profiles, and internal marks.",
    plannedSummary:
      "Organizes course catalogs, semester timetables, faculty assignments, and internal assessment marks on top of the verified student and department directory."
  },
  {
    slug: "attendance",
    name: "Attendance",
    group: "Academics",
    groupId: "academics",
    status: "planned",
    shortOutcome: "Daily class marking, percentage summaries, and shortage exceptions.",
    plannedSummary:
      "Supports daily lecture attendance marking by faculty, automated percentage summaries per subject, and early exception lists for coordinators."
  },
  {
    slug: "hostel",
    name: "Hostel",
    group: "Campus life",
    groupId: "campus-life",
    status: "planned",
    shortOutcome: "Room allocation, resident records, and warden roles.",
    plannedSummary:
      "Manages hostel blocks, room capacities, bed allocation, resident histories, and warden-level oversight linked directly to student profiles."
  },
  {
    slug: "night-roll-call",
    name: "Night roll call",
    group: "Campus life",
    groupId: "campus-life",
    status: "planned",
    shortOutcome: "Evening student marking, warden monitoring, and absence exceptions.",
    plannedSummary:
      "Gives hostel wardens a structured nightly roll-call flow to mark presence, log approved leave, and surface unverified absences immediately."
  },
  {
    slug: "mess",
    name: "Mess",
    group: "Campus life",
    groupId: "campus-life",
    status: "planned",
    shortOutcome: "Meal schedules, daily meal records, and student opt-outs.",
    plannedSummary:
      "Coordinates weekly mess menus, daily meal headcount tracking, and advance student opt-outs so kitchen planning matches actual occupancy."
  },
  {
    slug: "security-gate",
    name: "Security and gate",
    group: "Campus life",
    groupId: "campus-life",
    status: "planned",
    shortOutcome: "Visitor entry logs and student gate pass tracking.",
    plannedSummary:
      "Records campus visitor entries, verifies student out-passes against hostel permissions, and keeps a searchable gate log for security staff."
  },
  {
    slug: "fees-accounts",
    name: "Fees and accounts",
    group: "Administration",
    groupId: "administration",
    status: "planned",
    shortOutcome: "Fee structures, receipts, pending dues, and reconciliation.",
    plannedSummary:
      "Defines category-wise fee structures, issues numbered receipts, tracks semester dues, and supports daily accounts reconciliation."
  },
  {
    slug: "assets",
    name: "Assets",
    group: "Administration",
    groupId: "administration",
    status: "planned",
    shortOutcome: "Campus asset register, room allocation, and maintenance logs.",
    plannedSummary:
      "Maintains a central register of lab equipment, classroom hardware, and hostel inventory with location assignment and maintenance history."
  },
  {
    slug: "notices",
    name: "Notices",
    group: "Administration",
    groupId: "administration",
    status: "planned",
    shortOutcome: "Targeted campus notices with a verifiable delivery record.",
    plannedSummary:
      "Publishes circulars to specific batches, branches, hostels, or staff roles and keeps a clear record of when each notice was issued."
  },
  {
    slug: "placement",
    name: "Placement",
    group: "Career",
    groupId: "career",
    status: "planned",
    shortOutcome: "Companies, placement drives, eligibility, applications, and results.",
    plannedSummary:
      "Connects final-year student records to company profiles, drive eligibility criteria, student applications, interview rounds, and offer outcomes."
  },
  {
    slug: "reports",
    name: "Reports",
    group: "Insight",
    groupId: "insight",
    status: "rolling-out",
    shortOutcome: "Role-based filters, live totals, and structured Excel exports.",
    problem:
      "Leadership often waits days for staff to merge spreadsheets before a trustee meeting or inspection. Numbers rarely match across departments.",
    whoUses: ["Principal / Director", "Registrar office", "Department heads", "Admin office"],
    workflowSteps: [
      "Choose a report view such as branch intake, document status, or anti-ragging compliance.",
      "Filter by academic year, branch, batch, or verification status.",
      "Review live summary totals directly in the browser.",
      "Export a clean Excel sheet formatted for sharing or filing."
    ],
    features: [
      "Multi-parameter filters (year, branch, status)",
      "Live summary counts and breakdowns",
      "Clean Excel export without manual formatting",
      "Role-based access so staff only see authorized records"
    ],
    outputs: [
      "Branch-wise admission summary (.xlsx)",
      "Compliance and pending-item registers",
      "Executive count snapshots"
    ],
    relatedSlugs: ["student-management", "reporting-admission", "anti-ragging"],
    sampleScreenKey: "reports"
  }
];

export const journeyStages = [
  {
    id: "reporting",
    label: "1. Reporting",
    shortTitle: "Reporting day",
    status: "rolling-out",
    summary: "New students complete guided intake, upload certificates, and receive a verified profile.",
    moduleSlugs: ["reporting-admission"],
    screenKey: "reporting"
  },
  {
    id: "records",
    label: "2. Student records & ID",
    shortTitle: "Records, ID & compliance",
    status: "rolling-out",
    summary: "Profiles, verified documents, batch ID cards, and anti-ragging declarations stay together.",
    moduleSlugs: ["student-management", "documents-id-cards", "anti-ragging"],
    screenKey: "id-cards"
  },
  {
    id: "academics",
    label: "3. Academics",
    shortTitle: "Courses & attendance",
    status: "planned",
    summary: "Faculty profiles, timetables, subject allocation, and daily attendance on the same roster.",
    moduleSlugs: ["faculty-academics", "attendance"],
    screenKey: "planned-academics"
  },
  {
    id: "campus-life",
    label: "4. Campus life",
    shortTitle: "Hostel, mess & gate",
    status: "planned",
    summary: "Hostel rooms, night roll call, mess opt-outs, and campus gate passes in one loop.",
    moduleSlugs: ["hostel", "night-roll-call", "mess", "security-gate"],
    screenKey: "planned-campus"
  },
  {
    id: "administration",
    label: "5. Administration",
    shortTitle: "Fees, assets & notices",
    status: "planned",
    summary: "Fee structures, receipts, campus asset registers, and targeted institutional notices.",
    moduleSlugs: ["fees-accounts", "assets", "notices"],
    screenKey: "planned-admin"
  },
  {
    id: "placement",
    label: "6. Placement & reports",
    shortTitle: "Placement & insight",
    status: "rolling-out",
    summary: "Role-based reporting is in rollout now; placement drives and offers extend the same record.",
    moduleSlugs: ["reports", "placement"],
    screenKey: "reports"
  }
];

export const roles = [
  {
    id: "management",
    name: "Principal & Director",
    headline: "See intake, compliance, and departmental totals without waiting for manual sheets.",
    points: [
      "View branch-wise reporting counts and verification progress in one place.",
      "Track anti-ragging and document compliance before classes start.",
      "Export clean Excel summaries for trust and governing body reviews."
    ],
    modules: ["Reports", "Reporting and admission", "Student management"]
  },
  {
    id: "registrar",
    name: "Registrar & Admin",
    headline: "Replace scattered admission folders with one verified student directory.",
    points: [
      "Review incoming reporting forms and approve clean records.",
      "Generate batch ID card PDFs directly from verified student profiles.",
      "Run branch data cleanup and export official rosters in seconds."
    ],
    modules: ["Reporting and admission", "Student management", "Documents and ID cards", "Anti-ragging"]
  },
  {
    id: "accounts",
    name: "Accounts",
    headline: "Connect fee structures and receipts to the exact student record (Roadmap).",
    points: [
      "Planned: maintain category-wise fee schedules and issue numbered receipts.",
      "Planned: track pending dues by batch without re-entering student names.",
      "Planned: reconcile daily collections against verified enrollment."
    ],
    modules: ["Fees and accounts (Roadmap)", "Reports"]
  },
  {
    id: "warden",
    name: "Hostel Warden",
    headline: "Coordinate rooms, night roll call, and gate passes on one student roster (Roadmap).",
    points: [
      "Planned: allocate hostel rooms and view resident guardian contacts.",
      "Planned: conduct structured night roll call and flag unverified absences.",
      "Planned: sync mess opt-outs and gate passes with security."
    ],
    modules: ["Hostel (Roadmap)", "Night roll call (Roadmap)", "Mess (Roadmap)", "Security and gate (Roadmap)"]
  },
  {
    id: "faculty",
    name: "Faculty",
    headline: "Teach from accurate class lists without chasing attendance registers (Roadmap).",
    points: [
      "Planned: view assigned courses and up-to-date branch rosters.",
      "Planned: mark daily attendance and surface shortage exceptions early.",
      "Planned: record internal assessment marks against the same student ID."
    ],
    modules: ["Faculty and academics (Roadmap)", "Attendance (Roadmap)"]
  },
  {
    id: "placement",
    name: "Placement Cell",
    headline: "Run drives and eligibility checks using verified academic profiles (Roadmap).",
    points: [
      "Planned: manage visiting companies and drive schedules.",
      "Planned: filter eligible students automatically from academic records.",
      "Planned: track applications, shortlists, and final offer outcomes."
    ],
    modules: ["Placement (Roadmap)", "Student management"]
  },
  {
    id: "student",
    name: "Student",
    headline: "Submit reporting details once instead of filling the same form at five desks.",
    points: [
      "Complete guided reporting intake and upload certificates online.",
      "Track document verification and anti-ragging acknowledgement status.",
      "Receive accurate ID cards and institutional notices on one profile."
    ],
    modules: ["Reporting and admission", "Documents and ID cards", "Anti-ragging"]
  }
];
