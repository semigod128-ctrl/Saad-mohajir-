export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  credential: string;
  status: string;
  gpaLabel: string;
  gpaNumeric: number | null;
  gpaScale: number;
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
  image: string;
  imageAlt: string;
  stack: string[];
  summary: string;
  problem: string;
  architecture: string;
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
}

export interface CourseworkItem {
  code: string;
  subject: string;
  domain: string;
  application: string;
}

export const PROFILE = {
  fullName: "Mohammad Saad Ullah Mohajir",
  brandName: "Mohammad Saad",
  shortRole: "Computer Science & Engineering Student",
  college: "ISL Engineering College",
  degree: "B.E. in Computer Science & Engineering",
  availability: "Open for Internships & Software Engineering Projects",
  heroHeadline: "Building dependable software from first principles.",
  heroLead:
    "I am Mohammad Saad Ullah Mohajir, a Computer Science & Engineering undergraduate at ISL Engineering College focused on data structures, relational systems, and clear web interfaces.",
  aboutStatement:
    "My academic path from Vidya Bharathi High School (7.8 GPA) and Hayaath Junior College (7.5 GPA) to Computer Science & Engineering at ISL Engineering College centers on writing clean, testable code and understanding how software behaves underneath the abstraction.",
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
    label: "Primary Focus",
    value: "Full-Stack & CS",
    meta: "Algorithms · Databases · Web Systems",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: "isl-engineering",
    level: "01. Undergraduate Engineering",
    institution: "ISL Engineering College",
    credential: "Bachelor of Engineering — Computer Science & Engineering",
    status: "Currently Pursuing",
    gpaLabel: "In Progress",
    gpaNumeric: null,
    gpaScale: 10,
    focus:
      "Core computer science curriculum covering algorithms, operating systems, database architecture, computer networks, and software engineering lab projects.",
    highlights: [
      "Hands-on lab implementations in C, C++, Java, Python, and SQL",
      "Active project work in full-stack web engineering and relational data modeling",
      "Strong emphasis on algorithmic complexity analysis and structured system design",
    ],
  },
  {
    id: "hayaath-junior",
    level: "02. Intermediate Education",
    institution: "Hayaath Junior College",
    credential: "Intermediate (MPC — Mathematics, Physics & Chemistry)",
    status: "Completed",
    gpaLabel: "7.5 / 10.0 GPA",
    gpaNumeric: 7.5,
    gpaScale: 10,
    focus:
      "Built analytical fluency in calculus, matrices, probability, and applied physics—forming the mathematical groundwork for computer science and engineering.",
    highlights: [
      "Graduated with 7.5 GPA across Mathematics, Physics, and Chemistry",
      "Developed systematic problem-solving habits for quantitative engineering coursework",
    ],
  },
  {
    id: "vidya-bharathi",
    level: "03. Secondary Schooling",
    institution: "Vidya Bharathi High School",
    credential: "Secondary School Certificate (10th Grade / SSC)",
    status: "Completed",
    gpaLabel: "7.8 / 10.0 GPA",
    gpaNumeric: 7.8,
    gpaScale: 10,
    focus:
      "Completed foundational schooling with consistent academic discipline across mathematics, general science, English communication, and introductory computing.",
    highlights: [
      "Achieved 7.8 GPA in 10th Grade board examinations",
      "Built early interest in structured logic, mathematics, and computing fundamentals",
    ],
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
    summary:
      "A structured semester dashboard that tracks weekly lab schedules, calculates subject-wise attendance thresholds, and flags classes approaching the 75% requirement.",
    problem:
      "Engineering students juggle theory lectures, rotating lab batches, and strict 75% attendance thresholds across six or more subjects per semester. Spreadsheets quickly become out of sync.",
    architecture:
      "Designed a normalized relational schema (Courses, Sessions, AttendanceLogs) backed by a REST API and a fast client-side weekly grid that recalculates safe-miss and recovery counts instantaneously.",
    outcomes: [
      "Real-time per-subject attendance projection with safe-absence and required-classes calculators",
      "Conflict detection when registering elective and lab slots on the weekly schedule grid",
      "Exportable semester summary report formatted cleanly for academic advisors",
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
    summary:
      "Visualizes Dijkstra, A*, BFS, and Merge/Quick Sort on interactive grids with live frontier inspection, wall drawing, and deterministic operation counters.",
    problem:
      "Textbook pseudocode makes it hard to observe how priority queues behave on weighted graphs or how obstacle geometry changes visited-node counts between BFS and A*.",
    architecture:
      "Separated deterministic algorithm step generators from the Canvas rendering loop so each relaxation step yields an immutable snapshot for playback, pause, and side-by-side comparison.",
    outcomes: [
      "Implemented Dijkstra, A* (Manhattan heuristic), BFS, and DFS with exact visited-node telemetry",
      "60fps Canvas grid rendering supporting custom obstacle painting and adjustable tick speeds",
      "Used by classmates during Data Structures & Algorithms lab preparation",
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
    summary:
      "A 3NF relational database application managing book inventory, student issue/return transactions, ISBN search indexes, and automated overdue calculations.",
    problem:
      "Manual issue registers create duplicate copy entries, slow book lookup by department syllabus, and inconsistent overdue fine calculations during exam weeks.",
    architecture:
      "Modeled 7 normalized tables with foreign-key integrity constraints, transactional checkout stored procedures, and composite indexes on ISBN, author, and department tags.",
    outcomes: [
      "Zero double-issuance anomalies enforced through ACID transaction isolation",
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
    stack: ["Python", "SQLite", "Full-Text Search", "Markdown"],
    summary:
      "A lightweight Python command-line workspace that indexes Markdown lecture notes with SQLite FTS5 and schedules exam review prompts by topic.",
    problem:
      "Semester notes scattered across folders and PDFs are difficult to search rapidly when revising Operating Systems, DBMS, and Computer Networks before exams.",
    architecture:
      "Built a local watcher that parses YAML frontmatter and headings from Markdown files into an SQLite FTS5 virtual table, enabling sub-20ms full-text queries offline.",
    outcomes: [
      "Instant offline full-text lookup across lecture notes, formulas, and code snippets",
      "Topic-grouped revision sessions powered by lightweight interval scheduling",
      "Zero external cloud dependencies—portable single-file SQLite index",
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
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "lang-core",
    category: "languages",
    categoryLabel: "Languages",
    title: "C, C++ & Java",
    proficiency: "Proficient",
    items: ["C", "C++ (STL)", "Java", "Object-Oriented Design"],
    detail:
      "Primary languages for data structures, algorithmic problem solving, memory management fundamentals, and university engineering labs.",
  },
  {
    id: "lang-script",
    category: "languages",
    categoryLabel: "Languages",
    title: "Python, TypeScript & SQL",
    proficiency: "Working Knowledge",
    items: ["Python 3", "TypeScript", "JavaScript (ES2022)", "SQL"],
    detail:
      "Used for scripting, CLI utilities, responsive web applications, and writing structured relational database queries.",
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
      "Sorting & Searching",
      "Time/Space Complexity",
    ],
    detail:
      "Daily problem-solving practice focused on clean invariants, edge-case testing, and choosing the right data structure for the constraint.",
  },
  {
    id: "cs-systems",
    category: "core-cs",
    categoryLabel: "Core Computer Science",
    title: "Systems, DBMS & Networks",
    proficiency: "Core Coursework",
    items: [
      "Relational Modeling (3NF)",
      "OS Scheduling & Memory",
      "TCP/IP & HTTP",
      "ACID Transactions",
    ],
    detail:
      "Grounded in undergraduate CSE fundamentals at ISL Engineering College with hands-on SQL indexing and process-scheduling exercises.",
  },
  {
    id: "web-frontend",
    category: "tools",
    categoryLabel: "Web & Tools",
    title: "Web Interface Engineering",
    proficiency: "Working Knowledge",
    items: ["Semantic HTML5", "Modern CSS Grid", "REST APIs", "Accessible UI"],
    detail:
      "Building responsive, keyboard-accessible, fast-loading web applications without unnecessary complexity.",
  },
  {
    id: "dev-tools",
    category: "tools",
    categoryLabel: "Web & Tools",
    title: "Developer Workflow & Tooling",
    proficiency: "Proficient",
    items: ["Git & GitHub", "Linux CLI", "VS Code", "SQLite / PostgreSQL"],
    detail:
      "Version control branching workflows, Unix shell navigation, debugging, and clean technical documentation.",
  },
];

export const COURSEWORK: CourseworkItem[] = [
  {
    code: "CSE-201",
    subject: "Data Structures & Algorithms",
    domain: "Core Computer Science",
    application: "Trees, heaps, graph traversals, hashing, complexity bounds",
  },
  {
    code: "CSE-204",
    subject: "Database Management Systems",
    domain: "Data Systems",
    application: "ER modeling, normalization (1NF–BCNF), SQL, transactions",
  },
  {
    code: "CSE-301",
    subject: "Operating Systems",
    domain: "Systems",
    application: "Processes, threads, CPU scheduling, deadlocks, virtual memory",
  },
  {
    code: "CSE-304",
    subject: "Computer Networks",
    domain: "Infrastructure",
    application: "OSI/TCP-IP stack, routing algorithms, HTTP, socket programming",
  },
  {
    code: "CSE-308",
    subject: "Software Engineering",
    domain: "Engineering Practice",
    application: "Requirements modeling, modular design, testing, version control",
  },
];
