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
    status: "live",
    shortOutcome: "Guided multi-step reporting intake, CSV/Excel import, and verified student records.",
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
    status: "live",
    shortOutcome: "Central 360° student profiles, batch promotion, fast search, and clean exports.",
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
    status: "live",
    shortOutcome: "Digital document requests, Director e-signature, public /verify, and bulk QR ID cards.",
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
    status: "live",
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
    status: "live",
    shortOutcome: "HOD console, conflict-checked timetables, Classroom LMS notes, and internal marks.",
    problem:
      "Departments struggle with faculty timetable clashes, scattered study notes, and manual internal marks collection.",
    whoUses: ["HOD", "Faculty / Teachers", "Director", "Students"],
    workflowSteps: [
      "HOD assigns multi-subject faculty workloads and builds conflict-checked department timetables.",
      "Faculty view assigned subjects and upload study materials in Classroom LMS.",
      "Faculty submit internal marks through the guided marks workflow.",
      "Students access timetables, notes, and internal marks from their portal."
    ],
    features: [
      "Multi-subject faculty workload allocation",
      "Cross-section conflict-checked department timetable builder",
      "Classroom LMS for study materials and notes",
      "Internal marks entry and HOD/Director oversight"
    ],
    outputs: [
      "Department timetable Excel & PDF exports",
      "Faculty workload summaries",
      "Internal marks registers"
    ],
    relatedSlugs: ["attendance", "student-management", "reports"],
    sampleScreenKey: "student-records"
  },
  {
    slug: "attendance",
    name: "Attendance",
    group: "Academics",
    groupId: "academics",
    status: "live",
    shortOutcome: "Anti-proxy dynamic rotating QR, GPS geofencing, live selfie, and <75% defaulter radar.",
    problem:
      "Manual roll calls waste 10–15 minutes per lecture and remain vulnerable to proxy attendance.",
    whoUses: ["Faculty / Teachers", "Students", "HOD", "Academic Admins"],
    workflowSteps: [
      "Faculty starts a live classroom session generating a dynamic rotating QR code.",
      "Students scan the QR within the classroom GPS geofence and submit a live selfie.",
      "3-tier persistence logs attendance atomically to cache and MySQL.",
      "System updates subject ratios, <75% defaulter radar, and exam eligibility."
    ],
    features: [
      "Dynamic rotating QR codes with GPS geofencing and live selfie check",
      "3-tier fail-safe persistence built for campus Wi-Fi concurrency",
      "Automated <75% attendance defaulter radar",
      "1-click Excel session exports and Capacitor Android attendance app"
    ],
    outputs: [
      "1-click Excel attendance sheets",
      "Subject-wise student attendance ratios",
      "Exam eligibility defaulter lists"
    ],
    relatedSlugs: ["faculty-academics", "reports", "student-management"],
    sampleScreenKey: "reports"
  },
  {
    slug: "hostel",
    name: "Hostel",
    group: "Campus life",
    groupId: "campus-life",
    status: "live",
    shortOutcome: "Room/bed inventory, roommate matching, 360° virtual tours, and Guest House bookings.",
    problem:
      "Managing multi-hostel bed inventories, roommate preferences, and room-change requests on spreadsheets causes allotment disputes.",
    whoUses: ["Chief / Super Warden", "Hostel Wardens", "Students", "Parents"],
    workflowSteps: [
      "Warden configures hostels, floors, rooms, and bed capacities.",
      "Students preview hostels via 360° virtual tours and submit roommate preferences.",
      "Wardens allocate or bulk-reallocate beds and process room-change requests.",
      "System forecasts hostel demand and room shortages automatically."
    ],
    features: [
      "Multi-hostel hierarchy (Hostels -> Floors -> Rooms -> Beds)",
      "Roommate preference matching & room-change workflows",
      "360° panoramic virtual hostel tours",
      "Hostel demand & room shortage forecasting + Guest House bookings"
    ],
    outputs: [
      "Occupancy & vacant bed reports",
      "Hostel demand CSV exports",
      "Resident allocation registers"
    ],
    relatedSlugs: ["mess", "security-gate", "student-management"],
    sampleScreenKey: "student-records"
  },
  {
    slug: "night-roll-call",
    name: "Night roll call",
    group: "Campus life",
    groupId: "campus-life",
    status: "planned",
    shortOutcome: "Evening student marking, warden monitoring, and absence exceptions (currently deactivated).",
    plannedSummary:
      "Digital night roll call workflows are currently deactivated in the backend to optimize database load and remain on the commercial roadmap."
  },
  {
    slug: "mess",
    name: "Mess",
    group: "Campus life",
    groupId: "campus-life",
    status: "live",
    shortOutcome: "Mess menus, meal demand forecasting, vendor portals, and campus cafeteria ordering.",
    problem:
      "Without accurate meal headcounts, hostel kitchens over-prepare food and cafeteria queues slow down.",
    whoUses: ["Mess Managers", "Canteen Vendors", "Students", "Wardens"],
    workflowSteps: [
      "Mess admin publishes daily menus via bulk CSV upload.",
      "Students submit meal preferences, daily ratings, or cafeteria orders.",
      "Vendors view headcount forecasts to plan kitchen preparation.",
      "Admins track cafeteria order statuses and revenue trends."
    ],
    features: [
      "Daily mess menu publishing & bulk CSV upload",
      "Meal demand forecasting & vendor notifications",
      "Daily student mess rating and feedback",
      "Campus cafeteria online menu & order management"
    ],
    outputs: [
      "Meal headcount forecasts",
      "Cafeteria order & revenue exports",
      "Mess feedback summaries"
    ],
    relatedSlugs: ["hostel", "reports", "student-management"],
    sampleScreenKey: "reports"
  },
  {
    slug: "security-gate",
    name: "Security and gate",
    group: "Campus life",
    groupId: "campus-life",
    status: "live",
    shortOutcome: "Parent-approved QR gate passes, curfew overstay radar, visitors, parcels & Women's Safety SOS.",
    problem:
      "Paper outpass registers create curfew blind spots, unverified visitor entries, and lost student parcels.",
    whoUses: ["Security Guards", "Security Head", "Wardens", "Parents", "Students"],
    workflowSteps: [
      "Student requests a gate pass; Parent and Warden approve digitally.",
      "Security scans the QR gate pass at the gate to log OUT/IN timestamps.",
      "Curfew overstay radar alerts wardens and parents if a student is overdue.",
      "Security logs visitors, vehicles, and incoming student parcels with pickup OTPs."
    ],
    features: [
      "QR gate pass scanner & manual code punch",
      "Parent Portal outpass approval & curfew overstay radar",
      "Visitor telemetry, patrol dispatch, and parcel pickup reminders",
      "Women's Safety silent panic alert with GPS & evidence capture"
    ],
    outputs: [
      "Live gate & overdue student logs",
      "Visitor telemetry CSV exports",
      "Parcel delivery & pickup audit logs"
    ],
    relatedSlugs: ["hostel", "notices", "student-management"],
    sampleScreenKey: "reporting"
  },
  {
    slug: "fees-accounts",
    name: "Fees and accounts",
    group: "Administration",
    groupId: "administration",
    status: "live",
    shortOutcome: "Fee structures, student fee ledgers, waivers, payment recording, and digital receipts.",
    problem:
      "Tracking category-wise fee structures, waivers, and student payment receipts across spreadsheets leads to reconciliation errors.",
    whoUses: ["Finance Head", "Accounts Office", "Management", "Students"],
    workflowSteps: [
      "Accounts configures fee structures and assigns them to student batches.",
      "Staff records payments, applies approved waivers, and generates digital receipts.",
      "Students view fee ledgers and download receipts in their portal.",
      "Online payment gateway checkout (Razorpay/UPI) is available as a custom integration."
    ],
    features: [
      "Category-wise fee structure configuration",
      "Student fee ledgers, waivers, and payment recording",
      "Numbered digital receipt generation",
      "Optional custom online payment gateway integration (Roadmap)"
    ],
    outputs: [
      "Fee receipts register",
      "Batch-wise pending dues & defaulter reports",
      "Collection summaries"
    ],
    relatedSlugs: ["reports", "student-management", "reporting-admission"],
    sampleScreenKey: "reports"
  },
  {
    slug: "assets",
    name: "Assets",
    group: "Administration",
    groupId: "administration",
    status: "live",
    shortOutcome: "QR-tagged campus assets, SLA helpdesk escalation, spare parts inventory & technician logs.",
    problem:
      "Unmonitored lab equipment and hostel repair tickets lead to slow maintenance and lost spare parts.",
    whoUses: ["Admins", "Wardens", "Technicians", "Supervisors", "Students"],
    workflowSteps: [
      "Admin tags rooms and lab equipment with QR codes and clones lab inventories.",
      "Students or staff scan QR codes to log categorized maintenance tickets with photos.",
      "Supervisors assign technicians; SLA timers escalate unresolved tickets automatically.",
      "Technicians verify PINs, log spare parts used, and students confirm resolution."
    ],
    features: [
      "QR code tagging & bulk lab asset cloning",
      "SLA-driven helpdesk with automated multi-level escalation",
      "Technician & supervisor portals with PIN-verified repair logs",
      "Spare parts inventory & cleaning check audits"
    ],
    outputs: [
      "Asset health overview",
      "SLA breach & resolution time reports",
      "Inventory movement history"
    ],
    relatedSlugs: ["hostel", "reports", "student-management"],
    sampleScreenKey: "reports"
  },
  {
    slug: "notices",
    name: "Notices",
    group: "Administration",
    groupId: "administration",
    status: "live",
    shortOutcome: "Targeted notices with read receipts, SMS, WhatsApp, Email, Web/Android Push & TV Signage.",
    problem:
      "Paper notice boards and scattered WhatsApp groups miss students and leave no proof of delivery.",
    whoUses: ["Admins", "HODs", "Wardens", "Students", "Parents"],
    workflowSteps: [
      "Admin or HOD targets a notice by hostel, branch, or semester.",
      "CampusLive delivers alerts via Web Push, Android FCM, SMS, WhatsApp, Email, and Digital Signage TV.",
      "Automated 7:00 AM Morning Digest summarizes key daily updates.",
      "Staff tracks read receipts and delivery logs in the admin console."
    ],
    features: [
      "Targeted institutional notices with read receipts",
      "Omnichannel delivery: SMS (Fast2SMS), WhatsApp, Email, Web Push, FCM",
      "Digital Signage TV (/tv) and 7:00 AM Morning Digest cron",
      "Multilingual UI support (English, Hindi, Odia)"
    ],
    outputs: [
      "Notice read-receipt logs",
      "SMS & Email delivery audit trails",
      "Push notification delivery reports"
    ],
    relatedSlugs: ["student-management", "reports", "security-gate"],
    sampleScreenKey: "reports"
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
    status: "live",
    shortOutcome: "Campus Pulse executive console, <75% defaulter radar, and 1-click Excel/PDF exports.",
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
    status: "live",
    summary: "New students complete guided intake, CSV/Excel bulk import, and receive a verified profile.",
    moduleSlugs: ["reporting-admission"],
    screenKey: "reporting"
  },
  {
    id: "records",
    label: "2. Student records & ID",
    shortTitle: "Records, ID & compliance",
    status: "live",
    summary: "360° profiles, verified documents with Director e-signature, bulk QR ID cards, and anti-ragging declarations.",
    moduleSlugs: ["student-management", "documents-id-cards", "anti-ragging"],
    screenKey: "id-cards"
  },
  {
    id: "academics",
    label: "3. Academics & Attendance",
    shortTitle: "Courses, QR attendance & exams",
    status: "live",
    summary: "HOD timetables, Classroom LMS, anti-proxy rotating QR + GPS + selfie attendance, and exam seating.",
    moduleSlugs: ["faculty-academics", "attendance"],
    screenKey: "reports"
  },
  {
    id: "campus-life",
    label: "4. Campus life",
    shortTitle: "Hostel, mess & gate security",
    status: "live",
    summary: "360° hostel rooms, mess demand forecasting, parent-approved QR gate passes, curfew radar, and parcels.",
    moduleSlugs: ["hostel", "mess", "security-gate"],
    screenKey: "student-records"
  },
  {
    id: "administration",
    label: "5. Administration",
    shortTitle: "Fees, QR assets & notices",
    status: "live",
    summary: "Fee ledgers and receipts, QR asset SLA helpdesk, and omnichannel notices (SMS, WhatsApp, Push, TV).",
    moduleSlugs: ["fees-accounts", "assets", "notices"],
    screenKey: "reports"
  },
  {
    id: "placement",
    label: "6. Executive Insight & Roadmap",
    shortTitle: "Campus Pulse & placement",
    status: "live",
    summary: "Director Campus Pulse, <75% defaulter radar, and Excel/PDF exports are live; Placement extends the record.",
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
