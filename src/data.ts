export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  credential: string;
  boardOrProgram: string;
  status: string;
  gpaLabel: string;
  gpaNumeric: number | null;
  gpaScale: number;
  subjects: string[];
  focus: string;
  highlights: string[];
}

export type ProjectCategory = "all" | "web" | "systems" | "data";

export interface ProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  year: string;
  role: string;
  featured?: boolean;
  image: string | null;
  imageAlt: string;
  stack: string[];
  metrics: string;
  summary: string;
  problem: string;
  architecture: string;
  tradeoffs: string;
  outcomes: string[];
  codeSnippet: {
    filename: string;
    language: string;
    code: string;
  };
}

export type SkillCategory = "all" | "languages" | "core-cs" | "tools";

export interface SkillGroup {
  id: string;
  category: Exclude<SkillCategory, "all">;
  categoryLabel: string;
  title: string;
  proficiency: string;
  items: string[];
  detail: string;
  appliedIn: string;
}

export type CourseDomain = "all" | "Core Theory" | "Systems & Data" | "Engineering";

export interface CourseworkItem {
  code: string;
  subject: string;
  domain: Exclude<CourseDomain, "all">;
  labWork: string;
  application: string;
}

export interface EngineeringPillar {
  index: string;
  title: string;
  detail: string;
}

export interface CredentialNote {
  area: string;
  title: string;
  context: string;
  detail: string;
}

export const PROFILE = {
  fullName: "Mohammad Saad Ullah Mohajir",
  brandName: "Mohammad Saad",
  shortRole: "Computer Science & Engineering Student",
  college: "ISL Engineering College",
  degree: "B.E. in Computer Science & Engineering",
  availability: "Open for Internships & Software Engineering Roles",
  heroHeadline: "Building dependable software from first principles.",
  heroLead:
    "I am Mohammad Saad Ullah Mohajir, a Computer Science & Engineering undergraduate at ISL Engineering College focused on data structures, relational database design, systems fundamentals, and responsive web engineering.",
  aboutStatement:
    "My academic path from Vidya Bharathi High School (7.8 GPA) and Hayaath Junior College (7.5 GPA) to Computer Science & Engineering at ISL Engineering College is centered on writing clear, maintainable code and understanding how software systems behave beneath the abstraction.",
  careerObjective:
    "Seeking software engineering internships and collaborative engineering projects where strong computer science fundamentals—algorithms, relational SQL modeling, systems thinking, and clean UI craft—deliver measurable value.",
  languagesSpoken: ["English", "Hindi", "Urdu"],
  heroImage: "./assets/aistudio/IMG-20261204-WA0004_19bf7739.jpg",
  heroImageAlt:
    "Portrait of Mohammad Saad Ullah Mohajir wearing a tailored black suit and light blue collared shirt outdoors in natural daylight.",
  educationPortrait: "./assets/aistudio/IMG-20261204-WA0002_4c32e78a.jpg",
  educationPortraitAlt:
    "Side-profile portrait of Mohammad Saad Ullah Mohajir in a formal dark blazer and light blue shirt.",
  headshotImage: "./assets/aistudio/IMG-20261204-WA0001_279b7b7f.jpg",
  headshotAlt:
    "Formal front-facing portrait headshot of Mohammad Saad Ullah Mohajir in a black blazer and light blue dress shirt.",
  phone: "+91 86882 58291",
  phoneHref: "tel:+918688258291",
  location: "Hyderabad, India",
};

export const ACADEMIC_SNAPSHOT = [
  {
    label: "Current Degree",
    value: "B.E. CSE",
    meta: "ISL Engineering College · Pursuing",
  },
  {
    label: "Intermediate (MPC)",
    value: "7.5 GPA",
    meta: "Hayaath Junior College · 10.0 Scale",
  },
  {
    label: "10th Grade (SSC)",
    value: "7.8 GPA",
    meta: "Vidya Bharathi High School · 10.0 Scale",
  },
  {
    label: "Direct Contact",
    value: "+91 86882 58291",
    meta: "Hyderabad, India · Open to Internships",
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    index: "01",
    title: "Algorithmic Rigor",
    detail:
      "Approach problems by defining clear invariants, verifying time and space complexity bounds, and testing edge cases before writing abstractions.",
  },
  {
    index: "02",
    title: "Structured Data Modeling",
    detail:
      "Design normalized relational schemas with explicit constraints, foreign keys, and appropriate indexing so integrity is guaranteed at the storage layer.",
  },
  {
    index: "03",
    title: "Readable, Accessible Interfaces",
    detail:
      "Build responsive web interfaces with semantic HTML, keyboard navigation, clear typography, and fast client-side feedback without unnecessary weight.",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: "isl-engineering",
    level: "01. Undergraduate Engineering",
    institution: "ISL Engineering College",
    credential: "Bachelor of Engineering — Computer Science & Engineering",
    boardOrProgram: "Undergraduate Engineering Program (CSE)",
    status: "Currently Pursuing",
    gpaLabel: "In Progress",
    gpaNumeric: null,
    gpaScale: 10,
    subjects: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
      "Software Engineering",
    ],
    focus:
      "Pursuing a full computer science and engineering curriculum balancing theoretical foundations with weekly programming labs, database schema modeling, and full-stack software projects.",
    highlights: [
      "Hands-on laboratory implementations across C, C++, Java, Python, TypeScript, and SQL",
      "Built academic utilities including semester attendance projection tools, algorithm visualizers, and 3NF library databases",
      "Focused on clean modular architecture, version control discipline with Git, and technical documentation",
    ],
  },
  {
    id: "hayaath-junior",
    level: "02. Intermediate Education (11th–12th)",
    institution: "Hayaath Junior College",
    credential: "Intermediate — MPC (Mathematics, Physics & Chemistry)",
    boardOrProgram: "Higher Secondary · Science & Mathematics Stream",
    status: "Completed",
    gpaLabel: "7.5 / 10.0 GPA",
    gpaNumeric: 7.5,
    gpaScale: 10,
    subjects: [
      "Calculus & Differential Equations",
      "Matrices & Linear Algebra",
      "Probability & Statistics",
      "Applied Physics",
      "Chemistry",
    ],
    focus:
      "Completed two-year Intermediate studies in the MPC stream with a 7.5 GPA, strengthening analytical reasoning across calculus, algebra, probability, and quantitative problem solving.",
    highlights: [
      "Graduated with 7.5 GPA in Intermediate board examinations",
      "Built the mathematical foundation required for discrete math, algorithm complexity, and engineering physics",
      "Maintained steady performance across written theory exams and practical science laboratory assessments",
    ],
  },
  {
    id: "vidya-bharathi",
    level: "03. Secondary Schooling (10th Grade)",
    institution: "Vidya Bharathi High School",
    credential: "Secondary School Certificate (10th Grade / SSC)",
    boardOrProgram: "Secondary School Education",
    status: "Completed",
    gpaLabel: "7.8 / 10.0 GPA",
    gpaNumeric: 7.8,
    gpaScale: 10,
    subjects: [
      "Mathematics",
      "Physical & Biological Sciences",
      "English Communication",
      "Social Studies",
      "Foundational Computing",
    ],
    focus:
      "Completed secondary schooling with a 7.8 GPA, building strong fundamentals in mathematics, structured reasoning, clear written communication, and early computer literacy.",
    highlights: [
      "Achieved 7.8 GPA in 10th Grade Secondary School examinations",
      "Demonstrated consistent discipline in mathematics and logical problem solving",
      "Developed early motivation to pursue Computer Science & Engineering at the undergraduate level",
    ],
  },
];

export const COURSEWORK: CourseworkItem[] = [
  {
    code: "CSE-201",
    subject: "Data Structures & Algorithms",
    domain: "Core Theory",
    labWork: "C++ STL, Custom Trees, Graph Traversals",
    application: "Trees, heaps, hashing, dynamic programming, and complexity bounds",
  },
  {
    code: "CSE-204",
    subject: "Database Management Systems",
    domain: "Systems & Data",
    labWork: "SQL DDL/DML, 3NF Schemas, Joins & Indexes",
    application: "ER modeling, normalization (1NF–BCNF), ACID transactions, query tuning",
  },
  {
    code: "CSE-208",
    subject: "Object-Oriented Programming (Java)",
    domain: "Engineering",
    labWork: "Collections, Exception Handling, File I/O",
    application: "Encapsulation, inheritance, interfaces, and modular software architecture",
  },
  {
    code: "CSE-212",
    subject: "Discrete Mathematics & Graph Theory",
    domain: "Core Theory",
    labWork: "Proofs, Combinatorics, Recurrence Relations",
    application: "Propositional logic, set theory, relations, graph connectivity, and asymptotic analysis",
  },
  {
    code: "CSE-301",
    subject: "Operating Systems",
    domain: "Systems & Data",
    labWork: "C Process Simulators, Scheduling Algorithms",
    application: "Processes, threads, CPU scheduling, synchronization, deadlocks, virtual memory",
  },
  {
    code: "CSE-304",
    subject: "Computer Networks",
    domain: "Systems & Data",
    labWork: "Python TCP/UDP Sockets, Packet Inspection",
    application: "OSI & TCP/IP layers, routing protocols, DNS, HTTP/HTTPS, socket programming",
  },
  {
    code: "CSE-306",
    subject: "Computer Organization & Architecture",
    domain: "Core Theory",
    labWork: "Digital Logic, Instruction Pipelining",
    application: "CPU datapath, cache hierarchy, memory addressing, and instruction sets",
  },
  {
    code: "CSE-308",
    subject: "Software Engineering",
    domain: "Engineering",
    labWork: "UML Modeling, Git Workflows, Unit Testing",
    application: "Requirements engineering, agile iteration, code reviews, and defect tracking",
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: "campushub",
    title: "CampusHub Timetable & Attendance Tracker",
    subtitle: "Academic scheduling portal built for engineering semester workflows.",
    category: "web",
    categoryLabel: "Full-Stack Web",
    year: "2026",
    role: "Lead Student Developer",
    featured: true,
    image: "./src/assets/images/project_campushub_ui_1796400015270.jpg",
    imageAlt:
      "Laptop displaying a clean light-mode academic timetable and semester attendance percentage grid on an architectural desk.",
    stack: ["TypeScript", "HTML/CSS", "Node.js", "PostgreSQL"],
    metrics: "6+ Subjects Tracked · 75% Threshold Alerts · Zero Timetable Clashes",
    summary:
      "A structured semester dashboard that tracks weekly lab schedules, calculates subject-wise attendance thresholds, and flags classes approaching the 75% university requirement.",
    problem:
      "Engineering students juggle theory lectures, rotating lab batches, and strict 75% attendance thresholds across six or more subjects per semester. Ad-hoc spreadsheets quickly fall out of sync.",
    architecture:
      "Designed a normalized relational schema (Courses, Sessions, AttendanceLogs) backed by a clean REST API and a fast client-side weekly grid that recalculates safe-absence and recovery counts instantaneously.",
    tradeoffs:
      "Chose explicit server-derived attendance totals over client-cached counters to prevent drift across devices while keeping instant optimistic feedback in the grid.",
    outcomes: [
      "Real-time per-subject attendance projection with safe-absence and required-recovery calculators",
      "Automatic slot-conflict detection when registering elective courses and lab batches",
      "Exportable semester summary report formatted cleanly for academic counselors",
    ],
    codeSnippet: {
      filename: "attendanceCalc.ts",
      language: "TypeScript",
      code: `export function classesNeededForTarget(
  attended: number,
  total: number,
  targetRatio = 0.75
): number {
  if (total === 0 || attended / total >= targetRatio) return 0;
  return Math.ceil((targetRatio * total - attended) / (1 - targetRatio));
}`,
    },
  },
  {
    id: "pathforge",
    title: "PathForge Graph & Sorting Visualizer",
    subtitle: "Interactive step-by-step execution inspector for classic CS algorithms.",
    category: "systems",
    categoryLabel: "Systems & Algorithms",
    year: "2026",
    role: "Author & Developer",
    image: "./src/assets/images/project_pathforge_algo_1796400016140.jpg",
    imageAlt:
      "Technical grid illustration of Dijkstra shortest-path algorithm with cobalt blue optimal path connecting graph nodes around obstacles.",
    stack: ["C++", "TypeScript", "Canvas API", "Data Structures"],
    metrics: "4 Graph Algorithms · 60fps Canvas Loop · Deterministic Step Playback",
    summary:
      "Visualizes Dijkstra, A*, BFS, and Merge/Quick Sort on interactive grids with live frontier inspection, wall drawing, and deterministic operation counters.",
    problem:
      "Textbook pseudocode makes it difficult to observe how priority queues behave on weighted graphs or how obstacle geometry alters visited-node counts between BFS and A*.",
    architecture:
      "Separated deterministic algorithm step generators from the Canvas rendering loop so each relaxation step yields an immutable snapshot for playback, pause, rewind, and side-by-side comparison.",
    tradeoffs:
      "Pre-computing step frames uses slightly more RAM on large 60x40 grids, but guarantees silky-smooth 60fps scrubbing and exact step-by-step inspection.",
    outcomes: [
      "Implemented Dijkstra, A* (Manhattan heuristic), BFS, and DFS with exact visited-node counters",
      "Responsive Canvas grid supporting custom obstacle painting and adjustable tick speeds",
      "Used as a visual study companion during Data Structures & Algorithms lab preparation",
    ],
    codeSnippet: {
      filename: "dijkstra.cpp",
      language: "C++",
      code: `while (!pq.empty()) {
  auto [cost, u] = pq.top();
  pq.pop();
  if (cost > dist[u]) continue;
  for (const auto& [v, weight] : adj[u]) {
    if (dist[u] + weight < dist[v]) {
      dist[v] = dist[u] + weight;
      pq.push({dist[v], v});
    }
  }
}`,
    },
  },
  {
    id: "libracore",
    title: "LibraCore College Library DBMS",
    subtitle: "Normalized relational cataloging, circulation, and fine-ledger system.",
    category: "data",
    categoryLabel: "Data & DBMS",
    year: "2025",
    role: "Database & Backend Developer",
    image: "./src/assets/images/project_libracore_dbms_1796400016017.jpg",
    imageAlt:
      "Quiet sunlit university engineering library reading room with pale oak shelves and study tables.",
    stack: ["SQL", "Java", "JDBC", "B-Tree Indexing"],
    metrics: "7 Normalized Tables (3NF) · ACID Transactions · Indexed ISBN Lookup",
    summary:
      "A 3NF relational database application managing book inventory, student issue/return transactions, ISBN search indexes, and automated overdue calculations.",
    problem:
      "Manual issue registers lead to duplicate copy records, slow lookup by department syllabus, and inconsistent overdue fine calculations during exam preparation periods.",
    architecture:
      "Modeled 7 normalized tables with strict foreign-key and check constraints, transactional checkout workflows in Java/JDBC, and composite indexes on ISBN, author, and department codes.",
    tradeoffs:
      "Enforced strict copy-level inventory tracking instead of simple title counts so damaged or reserved copies never block legitimate student checkouts.",
    outcomes: [
      "Zero double-issuance anomalies enforced through database transaction isolation",
      "Indexed multi-field catalog search across title, author, ISBN, and CSE course codes",
      "Automated overdue notice queue and daily circulation audit summary",
    ],
    codeSnippet: {
      filename: "schema.sql",
      language: "SQL",
      code: `CREATE TABLE loans (
  loan_id      SERIAL PRIMARY KEY,
  copy_id      INT NOT NULL REFERENCES book_copies(copy_id),
  student_roll VARCHAR(20) NOT NULL REFERENCES students(roll_no),
  issued_on    DATE NOT NULL DEFAULT CURRENT_DATE,
  due_on       DATE NOT NULL,
  returned_on  DATE,
  CONSTRAINT valid_due_window CHECK (due_on >= issued_on)
);`,
    },
  },
  {
    id: "termnote",
    title: "TermNote Structured Study CLI",
    subtitle: "Keyboard-first terminal note indexer and spaced-repetition deck builder.",
    category: "systems",
    categoryLabel: "Systems & Algorithms",
    year: "2025",
    role: "Creator",
    image: "./src/assets/images/project_termnote_systems_1796400017955.jpg",
    imageAlt:
      "Compact matte graphite mechanical keyboard beside an open architectural sketchbook displaying a system database schema diagram.",
    stack: ["Python", "SQLite FTS5", "Full-Text Search", "Markdown"],
    metrics: "Sub-20ms Offline Search · Single-File SQLite Index · Zero Cloud Lock-in",
    summary:
      "A lightweight Python command-line workspace that indexes Markdown lecture notes with SQLite FTS5 and schedules exam review prompts by subject.",
    problem:
      "Semester notes scattered across folders and PDFs are difficult to search rapidly when revising Operating Systems, DBMS, and Computer Networks before exams.",
    architecture:
      "Built a local file watcher that parses frontmatter and headings from Markdown files into an SQLite FTS5 virtual table, enabling sub-20ms ranked full-text queries completely offline.",
    tradeoffs:
      "Storing only the derived FTS index in SQLite while keeping plain Markdown files as the source of truth ensures notes remain readable in any editor.",
    outcomes: [
      "Instant offline full-text lookup across lecture notes, formulas, and code snippets",
      "Topic-grouped revision sessions powered by lightweight interval scheduling",
      "Zero external cloud dependencies—portable single-file index backed up with Git",
    ],
    codeSnippet: {
      filename: "indexer.py",
      language: "Python",
      code: `def search_notes(conn, query: str, limit: int = 10):
    sql = """
      SELECT title, subject, snippet(notes_fts, 2, '[', ']', '...', 18)
      FROM notes_fts
      WHERE notes_fts MATCH ?
      ORDER BY rank LIMIT ?
    """
    return conn.execute(sql, (query, limit)).fetchall()`,
    },
  },
  {
    id: "procsim",
    title: "ProcSim CPU Scheduler Simulator",
    subtitle: "Deterministic Operating Systems scheduling benchmark and Gantt generator.",
    category: "systems",
    categoryLabel: "Systems & Algorithms",
    year: "2025",
    role: "Systems Lab Author",
    image: null,
    imageAlt: "Typographic engineering card for ProcSim CPU Scheduler Simulator",
    stack: ["C", "Operating Systems", "Scheduling Algorithms", "CSV Reporting"],
    metrics: "4 Scheduling Policies · ASCII Gantt Output · Waiting & Turnaround Metrics",
    summary:
      "A clean C command-line simulator comparing FCFS, Shortest Job First, Priority, and Round-Robin CPU scheduling on identical process workloads.",
    problem:
      "Manually tracing context switches, response times, and convoy effects across different time quantums in Operating Systems labs is slow and error-prone.",
    architecture:
      "Implemented a discrete-tick ready-queue engine in ANSI C with pluggable policy comparators, emitting an ASCII Gantt timeline and tabular waiting/turnaround statistics.",
    tradeoffs:
      "Kept zero third-party library dependencies so the simulator compiles cleanly with standard gcc on any university Linux lab machine.",
    outcomes: [
      "Side-by-side comparison of average waiting time, turnaround time, and CPU utilization",
      "Configurable Round-Robin time quantum sweep to visualize context-switch overhead",
      "CSV export for plotting workload comparisons in lab reports",
    ],
    codeSnippet: {
      filename: "round_robin.c",
      language: "C",
      code: `int slice = proc[i].remaining < quantum ? proc[i].remaining : quantum;
time += slice;
proc[i].remaining -= slice;
if (proc[i].remaining == 0) {
  proc[i].turnaround = time - proc[i].arrival;
  proc[i].waiting = proc[i].turnaround - proc[i].burst;
  completed++;
}`,
    },
  },
  {
    id: "netprobe",
    title: "NetProbe Socket & HTTP Inspector",
    subtitle: "Raw TCP/IP port reachability and HTTP header diagnostics CLI.",
    category: "data",
    categoryLabel: "Data & DBMS",
    year: "2026",
    role: "Developer",
    image: null,
    imageAlt: "Typographic engineering card for NetProbe Socket & HTTP Inspector",
    stack: ["Python", "TCP/IP Sockets", "HTTP/1.1", "JSON Logs"],
    metrics: "Raw Socket Handshakes · Latency Timing · Structured JSON Audit",
    summary:
      "A Python networking utility built directly over standard-library sockets to measure TCP handshake latency, inspect HTTP response headers, and log local service health.",
    problem:
      "High-level HTTP clients hide the underlying DNS resolution, TCP connect latency, and raw response framing studied in Computer Networks coursework.",
    architecture:
      "Layered explicit DNS lookup, non-blocking TCP connect timing, and raw HTTP/1.1 request framing with structured JSON output for repeatable local testing.",
    tradeoffs:
      "Targeted local lab and authorized host diagnostics with strict socket timeouts to prevent hanging processes on filtered ports.",
    outcomes: [
      "Separates DNS resolution time, TCP connect handshake, and time-to-first-byte cleanly",
      "Prints raw status line and header table with tabular latency measurements",
      "Reinforced practical understanding of TCP/IP sockets and HTTP protocol mechanics",
    ],
    codeSnippet: {
      filename: "probe.py",
      language: "Python",
      code: `def tcp_latency_ms(host: str, port: int, timeout: float = 2.0) -> float:
    start = time.perf_counter()
    with socket.create_connection((host, port), timeout=timeout):
        return round((time.perf_counter() - start) * 1000, 2)`,
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "lang-core",
    category: "languages",
    categoryLabel: "Languages",
    title: "C, C++ & Java",
    proficiency: "Proficient",
    items: ["C (ANSI)", "C++ (STL)", "Java", "Object-Oriented Design"],
    detail:
      "Primary languages used for data structures, algorithmic problem solving, CPU scheduling simulations, and core engineering labs.",
    appliedIn: "PathForge, ProcSim, LibraCore",
  },
  {
    id: "lang-script",
    category: "languages",
    categoryLabel: "Languages",
    title: "Python, TypeScript & SQL",
    proficiency: "Working Knowledge",
    items: ["Python 3", "TypeScript", "JavaScript (ES2022)", "SQL"],
    detail:
      "Applied across CLI productivity tools, socket diagnostics, typed web frontends, and normalized relational database queries.",
    appliedIn: "CampusHub, TermNote, NetProbe",
  },
  {
    id: "cs-dsa",
    category: "core-cs",
    categoryLabel: "Core Computer Science",
    title: "Data Structures & Algorithms",
    proficiency: "Proficient",
    items: [
      "Trees & Graphs",
      "Dynamic Programming",
      "Sorting & Heaps",
      "Complexity Analysis",
    ],
    detail:
      "Consistent algorithmic practice emphasizing clean invariants, worst-case bounds, and choosing optimal structures for constraints.",
    appliedIn: "PathForge & Weekly DSA Practice",
  },
  {
    id: "cs-systems",
    category: "core-cs",
    categoryLabel: "Core Computer Science",
    title: "DBMS, OS & Computer Networks",
    proficiency: "Core Coursework",
    items: [
      "Relational Modeling (3NF)",
      "CPU Scheduling & Memory",
      "TCP/IP & HTTP/1.1",
      "ACID Transactions",
    ],
    detail:
      "Grounded in undergraduate CSE coursework at ISL Engineering College with hands-on SQL indexing, socket probes, and process simulators.",
    appliedIn: "LibraCore, ProcSim, NetProbe",
  },
  {
    id: "web-frontend",
    category: "tools",
    categoryLabel: "Web & Tools",
    title: "Web Interface Engineering",
    proficiency: "Working Knowledge",
    items: ["Semantic HTML5", "CSS Grid & Flexbox", "REST APIs", "Accessible UI"],
    detail:
      "Designing fast, responsive, keyboard-accessible interfaces with strong typography and predictable client state.",
    appliedIn: "CampusHub & Personal Portfolio",
  },
  {
    id: "dev-tools",
    category: "tools",
    categoryLabel: "Web & Tools",
    title: "Developer Workflow & Databases",
    proficiency: "Proficient",
    items: ["Git & GitHub", "Linux CLI", "PostgreSQL", "SQLite"],
    detail:
      "Branch-based version control, Unix shell tooling, schema migrations, debugging, and structured README documentation.",
    appliedIn: "All Academic & Personal Repositories",
  },
];

export const ENGINEERING_CREDENTIALS: CredentialNote[] = [
  {
    area: "Problem Solving",
    title: "Data Structures & Algorithms Practice",
    context: "C++ & Java · Ongoing",
    detail:
      "Structured weekly practice across arrays, linked lists, trees, graph shortest paths, recursion, and dynamic programming patterns.",
  },
  {
    area: "Database Craft",
    title: "Relational Schema Design & SQL",
    context: "PostgreSQL & SQLite · Academic Labs",
    detail:
      "Hands-on design of ER diagrams, functional dependencies, 3NF normalization, foreign-key constraints, and indexed analytical queries.",
  },
  {
    area: "Collaboration",
    title: "Technical Documentation & Lab Teamwork",
    context: "ISL Engineering College · CSE Cohort",
    detail:
      "Writing clear setup guides, architectural notes, and modular lab reports while collaborating on semester mini-projects using Git.",
  },
  {
    area: "Readiness",
    title: "Internship & Industry Preparation",
    context: "Available for 2026–2027 Roles",
    detail:
      "Prepared for software engineering internships in backend, full-stack web, or database-oriented engineering teams in Hyderabad or remote.",
  },
];
