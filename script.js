(function () {
  "use strict";

  /* ==========================================================================
     1. PORTFOLIO DATA
     ========================================================================== */
  const PROFILE = {
    fullName: "Mohammad Saad Ullah Mohajir",
    brandName: "Mohammad Saad",
    shortRole: "Computer Science & Engineering Student",
    college: "ISL Engineering College",
    degree: "B.E. in Computer Science & Engineering",
    availability: "Open for Internships & Software Engineering Roles",
    heroHeadline: "Building dependable software from first principles.",
    heroLead:
      "I am Mohammad Saad Ullah Mohajir, a Computer Science & Engineering undergraduate at ISL Engineering College focused on Python, data structures, relational database design, systems fundamentals, and responsive web engineering.",
    aboutStatement:
      "My academic path from Vidya Bharathi High School (7.8 GPA) and Hayaath Junior College (7.5 GPA) to Computer Science & Engineering at ISL Engineering College is centered on writing clear, maintainable code and understanding how software systems behave beneath the abstraction.",
    careerObjective:
      "Seeking software engineering internships and collaborative engineering projects where strong computer science fundamentals—Python, algorithms, relational SQL modeling, systems thinking, and clean UI craft—deliver measurable value.",
    languagesSpoken: ["English", "Hindi", "Urdu"],
    heroImage: "./images/portrait-hero.jpg",
    heroImageAlt:
      "Portrait of Mohammad Saad Ullah Mohajir wearing a tailored black suit and light blue collared shirt outdoors in natural daylight.",
    educationPortrait: "./images/portrait-blazer.jpg",
    educationPortraitAlt:
      "Side-profile portrait of Mohammad Saad Ullah Mohajir in a formal dark blazer and light blue shirt.",
    headshotImage: "./images/portrait-headshot.jpg",
    headshotAlt:
      "Formal front-facing portrait headshot of Mohammad Saad Ullah Mohajir in a black blazer and light blue dress shirt.",
    phone: "+91 86882 58291",
    phoneHref: "tel:+918688258291",
    location: "Hyderabad, India",
  };

  const ACADEMIC_SNAPSHOT = [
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

  const ENGINEERING_PILLARS = [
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

  const EDUCATION = [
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
        "Hands-on laboratory implementations across C, C++, Java, Python, JavaScript, and SQL",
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

  const COURSEWORK = [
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
    {
      code: "CSE-310",
      subject: "Python Programming & Automation",
      domain: "Engineering",
      labWork: "Python 3 CLI Tools, HTTP Servers, SQLite & JSON",
      application: "Scripting, standard-library networking, file parsing, and backend automation",
    },
  ];

  const PROJECTS = [
    {
      id: "campushub",
      title: "CampusHub Timetable & Attendance Tracker",
      subtitle: "Academic scheduling portal built for engineering semester workflows.",
      category: "web",
      categoryLabel: "Full-Stack Web",
      year: "2026",
      role: "Lead Student Developer",
      featured: true,
      image: "./images/project-campushub.jpg",
      imageAlt:
        "Laptop displaying a clean light-mode academic timetable and semester attendance percentage grid on an architectural desk.",
      stack: ["JavaScript", "HTML/CSS", "Node.js", "PostgreSQL"],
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
        filename: "attendanceCalc.js",
        language: "JavaScript",
        code: `function classesNeededForTarget(attended, total, targetRatio = 0.75) {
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
      image: "./images/project-pathforge.jpg",
      imageAlt:
        "Technical grid illustration of Dijkstra shortest-path algorithm with cobalt blue optimal path connecting graph nodes around obstacles.",
      stack: ["C++", "JavaScript", "Canvas API", "Data Structures"],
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
      image: "./images/project-libracore.jpg",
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
      image: "./images/project-termnote.jpg",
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

  const SKILL_GROUPS = [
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
      title: "Python 3, JavaScript & SQL",
      proficiency: "Proficient",
      items: ["Python 3 (Stdlib & CLI)", "JavaScript (ES6+)", "HTML5 / CSS3", "SQL"],
      detail:
        "Applied across Python HTTP servers, SQLite FTS5 indexing, TCP socket diagnostics, responsive web frontends, and normalized relational queries.",
      appliedIn: "TermNote, NetProbe, Portfolio app.py & CampusHub",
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

  const ENGINEERING_CREDENTIALS = [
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

  /* ==========================================================================
     2. STATE & UTILITIES
     ========================================================================== */
  const THEME_STORAGE_KEY = "saad-cv-theme";

  const state = {
    theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
    courseFilter: "all",
    projectFilter: "all",
    skillFilter: "all",
    activeProjectId: null,
    cvModalOpen: false,
    mobileMenuOpen: false,
    contactSubmitted: false,
    lastSubmittedName: "",
    lastSubmittedTopic: "",
    lastSubmittedViaPython: false,
  };

  let lastFocusedElement = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTheme(mode, persist) {
    state.theme = mode;
    document.documentElement.classList.toggle("dark", mode === "dark");

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch (_err) {
        // Ignore storage errors in restricted contexts
      }
    }

    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
      const isDark = mode === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      toggleBtn.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function buildPlainTextCv() {
    const eduLines = EDUCATION.map(
      (e) =>
        `- ${e.institution} | ${e.credential} | ${e.gpaLabel} (${e.status})\n  Subjects: ${e.subjects.join(", ")}`
    ).join("\n");

    const skillLines = SKILL_GROUPS.map(
      (s) => `- ${s.title} (${s.proficiency}): ${s.items.join(", ")}`
    ).join("\n");

    const courseLines = COURSEWORK.map(
      (c) => `- ${c.code} ${c.subject}: ${c.application}`
    ).join("\n");

    const projLines = PROJECTS.map(
      (p) => `- ${p.title} (${p.year}) [${p.stack.join(", ")}]: ${p.summary}`
    ).join("\n");

    return [
      PROFILE.fullName.toUpperCase(),
      `${PROFILE.degree} — ${PROFILE.college}`,
      `${PROFILE.location} | Phone: ${PROFILE.phone} | Languages: ${PROFILE.languagesSpoken.join(", ")}`,
      "",
      "PROFILE & OBJECTIVE",
      PROFILE.aboutStatement,
      PROFILE.careerObjective,
      "",
      "EDUCATION",
      eduLines,
      "",
      "TECHNICAL SKILLS",
      skillLines,
      "",
      "CORE UNDERGRADUATE COURSEWORK",
      courseLines,
      "",
      "SELECTED ENGINEERING PROJECTS",
      projLines,
    ].join("\n");
  }

  /* ==========================================================================
     3. VIEW RENDERERS
     ========================================================================== */
  function renderCvSheetMarkup() {
    return `
      <div class="cv-sheet">
        <div class="cv-sheet-header">
          <div>
            <h2 class="cv-sheet-name">${escapeHtml(PROFILE.fullName)}</h2>
            <p class="cv-sheet-role">${escapeHtml(PROFILE.degree)} · ${escapeHtml(PROFILE.college)}</p>
            <div class="cv-sheet-contact">
              ${escapeHtml(PROFILE.location)} <span class="meta-sep">·</span> <span class="mono">${escapeHtml(PROFILE.phone)}</span> <span class="meta-sep">·</span> Languages: ${escapeHtml(PROFILE.languagesSpoken.join(", "))}
            </div>
          </div>
          <img
            class="cv-sheet-photo"
            src="${escapeHtml(PROFILE.headshotImage)}"
            alt="${escapeHtml(PROFILE.headshotAlt)}"
            referrerpolicy="no-referrer"
          />
        </div>

        <div class="cv-sec">
          <h3 class="cv-sec-title">Profile &amp; Career Objective</h3>
          <p class="case-text">${escapeHtml(PROFILE.aboutStatement)} ${escapeHtml(PROFILE.careerObjective)}</p>
        </div>

        <div class="cv-sec">
          <h3 class="cv-sec-title">Education</h3>
          ${EDUCATION.map(
            (edu) => `
            <div class="cv-edu-item">
              <div>
                <div class="cv-edu-inst">${escapeHtml(edu.institution)}</div>
                <div class="cv-edu-deg">${escapeHtml(edu.credential)} · ${escapeHtml(edu.status)}</div>
                <div class="cv-edu-deg">Key Subjects: ${escapeHtml(edu.subjects.slice(0, 4).join(", "))}</div>
              </div>
              <div class="cv-edu-gpa">${escapeHtml(edu.gpaLabel)}</div>
            </div>
          `
          ).join("")}
        </div>

        <div class="cv-sec">
          <h3 class="cv-sec-title">Selected Engineering Projects</h3>
          ${PROJECTS.map(
            (proj) => `
            <div class="cv-proj-item">
              <div class="cv-proj-head">
                <span class="cv-proj-name">${escapeHtml(proj.title)} (${escapeHtml(proj.year)})</span>
                <span class="cv-proj-stack">${escapeHtml(proj.stack.join(" · "))}</span>
              </div>
              <p class="cv-proj-desc">${escapeHtml(proj.summary)} — ${escapeHtml(proj.outcomes[0])}</p>
            </div>
          `
          ).join("")}
        </div>

        <div class="cv-sec">
          <h3 class="cv-sec-title">Technical Skills</h3>
          <div class="cv-skills-list">
            ${SKILL_GROUPS.map(
              (group) => `
              <div class="cv-skill-line">
                <strong>${escapeHtml(group.title)}:</strong>
                <span>${escapeHtml(group.items.join(", "))}</span>
              </div>
            `
            ).join("")}
          </div>
        </div>

        <div class="cv-sec">
          <h3 class="cv-sec-title">Core Computer Science Coursework</h3>
          <p class="case-text">${escapeHtml(COURSEWORK.map((c) => c.subject).join(" · "))}</p>
        </div>
      </div>
    `;
  }

  function renderCourseworkRows() {
    const filtered =
      state.courseFilter === "all"
        ? COURSEWORK
        : COURSEWORK.filter((c) => c.domain === state.courseFilter);

    return filtered
      .map(
        (c) => `
        <tr>
          <td class="cell-code">${escapeHtml(c.code)}</td>
          <td class="cell-strong">${escapeHtml(c.subject)}</td>
          <td>${escapeHtml(c.domain)}</td>
          <td>${escapeHtml(c.labWork)}</td>
          <td>${escapeHtml(c.application)}</td>
        </tr>
      `
      )
      .join("");
  }

  function renderProjectsGrid() {
    const filtered =
      state.projectFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === state.projectFilter);

    return filtered
      .map((proj, index) => {
        const isFeatured = state.projectFilter === "all" && index === 0 && proj.featured;
        const visualMarkup = proj.image
          ? `
            <img
              class="project-thumb"
              src="${escapeHtml(proj.image)}"
              alt="${escapeHtml(proj.imageAlt)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              data-fallback-img
            />
            <div class="img-fallback" hidden>
              <span class="mono">${escapeHtml(proj.categoryLabel)}</span>
              <span class="img-fallback-title">${escapeHtml(proj.title)}</span>
            </div>
          `
          : `
            <div class="project-typographic-cover">
              <div class="typo-cover-top">
                <span>${escapeHtml(proj.codeSnippet.filename)}</span>
                <span>${escapeHtml(proj.codeSnippet.language)}</span>
              </div>
              <div class="typo-cover-code">${escapeHtml(
                proj.codeSnippet.code.split("\n").slice(0, 6).join("\n")
              )}</div>
              <div class="typo-cover-foot">${escapeHtml(proj.metrics)}</div>
            </div>
          `;

        return `
          <button
            type="button"
            class="project-card ${isFeatured ? "project-card--featured" : ""}"
            data-open-project="${escapeHtml(proj.id)}"
            aria-label="Inspect case study for ${escapeHtml(proj.title)}"
          >
            <div class="project-thumb-wrap">
              ${visualMarkup}
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span>${escapeHtml(proj.categoryLabel)}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span class="tabular">${escapeHtml(proj.year)}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span>${escapeHtml(proj.role)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-metrics-line">${escapeHtml(proj.metrics)}</p>
              <p class="project-summary">${escapeHtml(proj.summary)}</p>
              <div class="project-stack">
                <span class="project-stack-text">${escapeHtml(proj.stack.join(" · "))}</span>
                <span class="project-open-cue">Inspect architecture &rarr;</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderSkillsGrid() {
    const filtered =
      state.skillFilter === "all"
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((g) => g.category === state.skillFilter);

    return filtered
      .map(
        (group) => `
        <article class="skill-card">
          <div class="skill-meta-row">
            <span>${escapeHtml(group.categoryLabel)}</span>
            <span class="skill-level">${escapeHtml(group.proficiency)}</span>
          </div>
          <h3 class="skill-title">${escapeHtml(group.title)}</h3>
          <p class="skill-detail">${escapeHtml(group.detail)}</p>
          <p class="skill-applied"><strong>Applied in:</strong> ${escapeHtml(group.appliedIn)}</p>
          <div class="skill-items">${escapeHtml(group.items.join(" · "))}</div>
        </article>
      `
      )
      .join("");
  }

  function renderContactFormArea() {
    if (state.contactSubmitted) {
      const deliveryNote = state.lastSubmittedViaPython
        ? "saved directly via the Python server"
        : "validated and recorded";
      return `
        <div class="form-confirmation" role="status" aria-live="polite">
          <h3 class="form-confirmation-title">Inquiry recorded</h3>
          <p class="form-confirmation-copy">
            Thank you, ${escapeHtml(state.lastSubmittedName)}. Your ${escapeHtml(
              state.lastSubmittedTopic.toLowerCase()
            )} message for Mohammad Saad Ullah Mohajir has been ${deliveryNote}. For immediate conversation, you can also call directly at <span class="mono">${escapeHtml(
              PROFILE.phone
            )}</span>.
          </p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-contact-form">
            Send another inquiry
          </button>
        </div>
      `;
    }

    return `
      <form id="contact-form" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="contact-name">Your name</label>
            <input
              class="form-control"
              id="contact-name"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="e.g. Ayesha Khan"
              required
            />
            <p class="field-error" id="error-name" hidden></p>
          </div>

          <div class="form-group">
            <label class="form-label" for="contact-email">Email address</label>
            <input
              class="form-control"
              id="contact-email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="name@company.com"
              required
            />
            <p class="field-error" id="error-email" hidden></p>
          </div>

          <div class="form-group form-group--full">
            <label class="form-label" for="contact-topic">Opportunity type</label>
            <select class="form-control" id="contact-topic" name="topic">
              <option value="Software Engineering Internship">Software Engineering Internship</option>
              <option value="Technical Project Collaboration">Technical Project Collaboration</option>
              <option value="Campus / Academic Inquiry">Campus / Academic Inquiry</option>
              <option value="General Message">General Message</option>
            </select>
          </div>

          <div class="form-group form-group--full">
            <div class="field-meta-row">
              <label class="form-label" for="contact-message">Message</label>
              <span class="char-count" id="message-char-count">0 / 600</span>
            </div>
            <textarea
              class="form-control"
              id="contact-message"
              name="message"
              maxlength="600"
              placeholder="Share details about the internship role, project scope, or timeline."
              required
            ></textarea>
            <p class="field-error" id="error-message" hidden></p>
          </div>
        </div>

        <div class="form-footer-row">
          <p class="form-note">Direct phone contact available at <span class="mono">${escapeHtml(PROFILE.phone)}</span>.</p>
          <button type="submit" class="btn btn-primary">Send Inquiry</button>
        </div>
      </form>
    `;
  }

  function renderMainContent() {
    const main = document.getElementById("main-content");
    if (!main) return;

    const webCount = PROJECTS.filter((p) => p.category === "web").length;
    const sysCount = PROJECTS.filter((p) => p.category === "systems").length;
    const dataCount = PROJECTS.filter((p) => p.category === "data").length;

    main.innerHTML = `
      <!-- Hero Section -->
      <section class="hero-section" id="overview" aria-labelledby="hero-heading">
        <div class="container">
          <div class="hero-split">
            <div class="hero-copy">
              <p class="hero-kicker">
                <span>${escapeHtml(PROFILE.shortRole)}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span>${escapeHtml(PROFILE.college)}</span>
              </p>
              <h1 class="hero-title" id="hero-heading">${escapeHtml(PROFILE.fullName)}</h1>
              <p class="hero-subtitle">${escapeHtml(PROFILE.heroHeadline)}</p>
              <p class="hero-lead">${escapeHtml(PROFILE.heroLead)}</p>
              <div class="hero-cta-row">
                <a class="btn btn-primary" href="#projects">Explore Projects</a>
                <button type="button" class="text-action" id="hero-open-cv">
                  Open Printable CV &rarr;
                </button>
                <a class="text-action mono" href="${escapeHtml(PROFILE.phoneHref)}">${escapeHtml(PROFILE.phone)}</a>
              </div>
            </div>

            <figure class="hero-media">
              <div class="hero-photo-wrap">
                <img
                  class="hero-photo"
                  src="${escapeHtml(PROFILE.heroImage)}"
                  alt="${escapeHtml(PROFILE.heroImageAlt)}"
                  referrerpolicy="no-referrer"
                  data-fallback-img
                />
                <div class="img-fallback" hidden>
                  <span class="mono">B.E. Computer Science &amp; Engineering</span>
                  <span class="img-fallback-title">${escapeHtml(PROFILE.fullName)}</span>
                </div>
              </div>
              <figcaption class="hero-photo-caption">
                <span>${escapeHtml(PROFILE.college)} · B.E. CSE</span>
                <a class="caption-gallery-link" href="./gallery.html">Pictures Gallery &rarr;</a>
              </figcaption>
            </figure>
          </div>

          <div class="snapshot-strip" aria-label="Academic summary">
            ${ACADEMIC_SNAPSHOT.map(
              (item) => `
              <div class="snapshot-item">
                <div class="snapshot-label">${escapeHtml(item.label)}</div>
                <div class="snapshot-value">${escapeHtml(item.value)}</div>
                <div class="snapshot-meta">${escapeHtml(item.meta)}</div>
              </div>
            `
            ).join("")}
          </div>

          <div class="profile-detail-band">
            <div>
              <h2 class="profile-objective-title">Engineering Focus &amp; Career Objective</h2>
              <p class="profile-objective-text">${escapeHtml(PROFILE.careerObjective)}</p>
              <div class="profile-meta-inline">
                <span>Languages: ${escapeHtml(PROFILE.languagesSpoken.join(" · "))}</span>
                <span class="meta-sep" aria-hidden="true">/</span>
                <span>Based in ${escapeHtml(PROFILE.location)}</span>
              </div>
            </div>

            <div class="pillars-grid" aria-label="Core engineering principles">
              ${ENGINEERING_PILLARS.map(
                (pillar) => `
                <div class="pillar-item">
                  <div class="pillar-num">${escapeHtml(pillar.index)}</div>
                  <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
                  <p class="pillar-detail">${escapeHtml(pillar.detail)}</p>
                </div>
              `
              ).join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- 01. Education & Academic Record -->
      <section class="content-section" id="education" aria-labelledby="education-heading">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-kicker">01. Academic Background</p>
              <h2 class="section-title" id="education-heading">Education &amp; Academic Record</h2>
              <p class="section-desc">${escapeHtml(PROFILE.aboutStatement)}</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="edu-open-cv">
              View Full Academic CV
            </button>
          </div>

          <div class="education-layout">
            <div class="edu-ledger">
              ${EDUCATION.map(
                (edu) => `
                <article class="edu-row">
                  <div>
                    <div class="edu-level">${escapeHtml(edu.level)}</div>
                    <h3 class="edu-institution">${escapeHtml(edu.institution)}</h3>
                    <p class="edu-credential">${escapeHtml(edu.credential)}</p>
                    <p class="edu-program">${escapeHtml(edu.boardOrProgram)}</p>
                  </div>
                  <div class="edu-score-col">
                    <div class="edu-gpa">${escapeHtml(edu.gpaLabel)}</div>
                    <div class="edu-status">${escapeHtml(edu.status)}</div>
                  </div>
                  <div class="edu-details">
                    <p class="edu-focus">${escapeHtml(edu.focus)}</p>
                    <p class="edu-subjects-line">
                      <strong>Key Subjects:</strong> ${escapeHtml(edu.subjects.join(" · "))}
                    </p>
                    <ul class="edu-highlights">
                      ${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                    </ul>
                  </div>
                </article>
              `
              ).join("")}
            </div>

            <aside class="edu-sidebar" aria-label="Academic performance summary">
              <div class="portrait-card">
                <div class="portrait-card-img-wrap">
                  <img
                    class="portrait-card-img"
                    src="${escapeHtml(PROFILE.educationPortrait)}"
                    alt="${escapeHtml(PROFILE.educationPortraitAlt)}"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    data-fallback-img
                  />
                  <div class="img-fallback" hidden>
                    <span class="mono">Academic Profile</span>
                    <span class="img-fallback-title">${escapeHtml(PROFILE.fullName)}</span>
                  </div>
                </div>
                <div class="portrait-card-body">
                  <h3 class="gpa-summary-title">Verified Board GPA Record</h3>
                  <div class="gpa-meter-list">
                    <div>
                      <div class="gpa-meter-head">
                        <span class="gpa-meter-name">Vidya Bharathi High School (10th)</span>
                        <span class="gpa-meter-val">7.8 / 10.0</span>
                      </div>
                      <div class="gpa-track" role="progressbar" aria-valuenow="7.8" aria-valuemin="0" aria-valuemax="10" aria-label="10th Grade GPA 7.8 out of 10">
                        <div class="gpa-fill" style="width: 78%"></div>
                      </div>
                    </div>

                    <div>
                      <div class="gpa-meter-head">
                        <span class="gpa-meter-name">Hayaath Junior College (Inter)</span>
                        <span class="gpa-meter-val">7.5 / 10.0</span>
                      </div>
                      <div class="gpa-track" role="progressbar" aria-valuenow="7.5" aria-valuemin="0" aria-valuemax="10" aria-label="Intermediate GPA 7.5 out of 10">
                        <div class="gpa-fill" style="width: 75%"></div>
                      </div>
                    </div>
                  </div>
                  <p class="gpa-footnote">
                    Currently pursuing B.E. in Computer Science &amp; Engineering at ISL Engineering College with focus on software systems and algorithms.
                  </p>
                </div>
              </div>
            </aside>
          </div>

          <div class="coursework-block">
            <div class="subsection-bar">
              <h3 class="subsection-title">Core Computer Science Coursework &amp; Lab Work</h3>
              <div class="segmented-bar" role="group" aria-label="Filter coursework by domain">
                <button type="button" class="segmented-btn" data-course-filter="all" aria-pressed="${state.courseFilter === "all"}">All (${COURSEWORK.length})</button>
                <button type="button" class="segmented-btn" data-course-filter="Core Theory" aria-pressed="${state.courseFilter === "Core Theory"}">Core Theory</button>
                <button type="button" class="segmented-btn" data-course-filter="Systems & Data" aria-pressed="${state.courseFilter === "Systems & Data"}">Systems &amp; Data</button>
                <button type="button" class="segmented-btn" data-course-filter="Engineering" aria-pressed="${state.courseFilter === "Engineering"}">Engineering</button>
              </div>
            </div>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th scope="col">Code</th>
                    <th scope="col">Course Subject</th>
                    <th scope="col">Domain</th>
                    <th scope="col">Lab Deliverables</th>
                    <th scope="col">Core Concepts</th>
                  </tr>
                </thead>
                <tbody id="coursework-tbody">
                  ${renderCourseworkRows()}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- 02. Selected Engineering Projects -->
      <section class="content-section" id="projects" aria-labelledby="projects-heading">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-kicker">02. Engineering Portfolio</p>
              <h2 class="section-title" id="projects-heading">Selected Projects &amp; Technical Case Studies</h2>
              <p class="section-desc">
                Six academic and self-directed software builds covering web workflows, algorithms, relational databases, OS scheduling, and socket networking. Select any card to read the problem statement, architecture, design trade-offs, and code excerpt.
              </p>
            </div>
            <div class="segmented-bar" role="group" aria-label="Filter projects by category" id="project-filters">
              <button type="button" class="segmented-btn" data-project-filter="all" aria-pressed="${state.projectFilter === "all"}">All (${PROJECTS.length})</button>
              <button type="button" class="segmented-btn" data-project-filter="web" aria-pressed="${state.projectFilter === "web"}">Full-Stack Web (${webCount})</button>
              <button type="button" class="segmented-btn" data-project-filter="systems" aria-pressed="${state.projectFilter === "systems"}">Systems &amp; Algos (${sysCount})</button>
              <button type="button" class="segmented-btn" data-project-filter="data" aria-pressed="${state.projectFilter === "data"}">Data &amp; Net (${dataCount})</button>
            </div>
          </div>

          <div class="projects-grid" id="projects-grid">
            ${renderProjectsGrid()}
          </div>
        </div>
      </section>

      <!-- 03. Technical Skills Matrix & Readiness -->
      <section class="content-section" id="skills" aria-labelledby="skills-heading">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-kicker">03. Technical Foundations</p>
              <h2 class="section-title" id="skills-heading">Skills, Tooling &amp; Engineering Readiness</h2>
              <p class="section-desc">
                Programming languages, core computer science subjects, and development tooling applied across laboratory work and personal builds.
              </p>
            </div>
            <div class="segmented-bar" role="group" aria-label="Filter skills by category" id="skill-filters">
              <button type="button" class="segmented-btn" data-skill-filter="all" aria-pressed="${state.skillFilter === "all"}">All</button>
              <button type="button" class="segmented-btn" data-skill-filter="languages" aria-pressed="${state.skillFilter === "languages"}">Languages</button>
              <button type="button" class="segmented-btn" data-skill-filter="core-cs" aria-pressed="${state.skillFilter === "core-cs"}">Core CS</button>
              <button type="button" class="segmented-btn" data-skill-filter="tools" aria-pressed="${state.skillFilter === "tools"}">Web &amp; Tools</button>
            </div>
          </div>

          <div class="skills-grid" id="skills-grid">
            ${renderSkillsGrid()}
          </div>

          <div class="credentials-block">
            <h3 class="subsection-title">Continuous Practice, Lab Strengths &amp; Internship Readiness</h3>
            <div class="credentials-grid">
              ${ENGINEERING_CREDENTIALS.map(
                (item) => `
                <article class="credential-card">
                  <div class="credential-meta">
                    <span class="credential-area">${escapeHtml(item.area)}</span>
                    <span>${escapeHtml(item.context)}</span>
                  </div>
                  <h4 class="credential-title">${escapeHtml(item.title)}</h4>
                  <p class="credential-detail">${escapeHtml(item.detail)}</p>
                </article>
              `
              ).join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- 04. Recruiter Summary & Contact Inquiry -->
      <section class="content-section" id="contact" aria-labelledby="contact-heading">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-kicker">04. Connect &amp; Opportunities</p>
              <h2 class="section-title" id="contact-heading">Internships, Projects &amp; Direct Contact</h2>
              <p class="section-desc">
                Available for software engineering internships, collaborative student builds, and technical interviews.
              </p>
            </div>
          </div>

          <div class="contact-layout">
            <div class="recruiter-panel">
              <div class="recruiter-head">
                <img
                  class="recruiter-avatar"
                  src="${escapeHtml(PROFILE.headshotImage)}"
                  alt="${escapeHtml(PROFILE.headshotAlt)}"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                />
                <div>
                  <h3 class="recruiter-name">${escapeHtml(PROFILE.fullName)}</h3>
                  <p class="recruiter-role">${escapeHtml(PROFILE.shortRole)} · ${escapeHtml(PROFILE.college)}</p>
                </div>
              </div>

              <dl class="facts-list">
                <div class="fact-row">
                  <dt>Degree</dt>
                  <dd>${escapeHtml(PROFILE.degree)}</dd>
                </div>
                <div class="fact-row">
                  <dt>College</dt>
                  <dd>${escapeHtml(PROFILE.college)}</dd>
                </div>
                <div class="fact-row">
                  <dt>Intermediate</dt>
                  <dd>Hayaath Junior College · 7.5 GPA</dd>
                </div>
                <div class="fact-row">
                  <dt>10th Grade</dt>
                  <dd>Vidya Bharathi High School · 7.8 GPA</dd>
                </div>
                <div class="fact-row">
                  <dt>Phone</dt>
                  <dd>
                    <div class="phone-inline-group">
                      <a class="text-action mono" style="min-height:auto;padding:0;" href="${escapeHtml(PROFILE.phoneHref)}">${escapeHtml(PROFILE.phone)}</a>
                      <button type="button" class="inline-copy-btn" id="copy-phone-btn">Copy</button>
                    </div>
                  </dd>
                </div>
                <div class="fact-row">
                  <dt>Languages</dt>
                  <dd>${escapeHtml(PROFILE.languagesSpoken.join(" · "))}</dd>
                </div>
                <div class="fact-row">
                  <dt>Location</dt>
                  <dd>${escapeHtml(PROFILE.location)}</dd>
                </div>
                <div class="fact-row">
                  <dt>Availability</dt>
                  <dd>Open for Internships &amp; Projects</dd>
                </div>
              </dl>

              <div class="recruiter-actions">
                <button type="button" class="btn btn-primary btn-sm" id="contact-open-cv">
                  Print / Save PDF CV
                </button>
                <button type="button" class="btn btn-secondary btn-sm" id="copy-cv-summary">
                  Copy Plain-Text CV
                </button>
                <p class="copy-feedback" id="copy-feedback" role="status" aria-live="polite"></p>
              </div>
            </div>

            <div class="contact-form-card" id="contact-form-card">
              ${renderContactFormArea()}
            </div>
          </div>
        </div>
      </section>
    `;

    attachImageFallbacks(main);
    bindDynamicHandlers();
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-left">
          <span class="footer-brand">${escapeHtml(PROFILE.fullName)}</span>
          <span class="footer-meta">Computer Science &amp; Engineering · ${escapeHtml(PROFILE.college)} · <a href="${escapeHtml(PROFILE.phoneHref)}" class="mono">${escapeHtml(PROFILE.phone)}</a></span>
        </div>
        <div class="footer-links">
          <a href="#overview">Overview</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="./gallery.html">Gallery</a>
          <a href="#contact">Contact</a>
          <button type="button" class="text-action" id="footer-open-cv">Download CV</button>
        </div>
      </div>
    `;

    const footerCvBtn = document.getElementById("footer-open-cv");
    if (footerCvBtn) footerCvBtn.addEventListener("click", openCvModal);
  }

  function renderPrintTarget() {
    const printTarget = document.getElementById("print-only-cv");
    if (!printTarget) return;
    printTarget.innerHTML = renderCvSheetMarkup();
  }

  function attachImageFallbacks(root) {
    const images = root.querySelectorAll("img[data-fallback-img]");
    images.forEach((img) => {
      const showFallback = () => {
        img.hidden = true;
        const fallback = img.nextElementSibling;
        if (fallback && fallback.classList.contains("img-fallback")) {
          fallback.hidden = false;
        }
      };
      img.addEventListener("error", showFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });
  }

  /* ==========================================================================
     4. MODALS & CLIPBOARD
     ========================================================================== */
  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;
    state.activeProjectId = projectId;

    const modal = document.getElementById("project-modal");
    const dialog = document.getElementById("project-modal-dialog");
    if (!modal || !dialog) return;

    const heroMediaHtml = project.image
      ? `
        <div class="modal-hero-img-wrap">
          <img
            class="modal-hero-img"
            src="${escapeHtml(project.image)}"
            alt="${escapeHtml(project.imageAlt)}"
            referrerpolicy="no-referrer"
          />
        </div>
      `
      : "";

    dialog.innerHTML = `
      <div class="modal-topbar">
        <h2 class="modal-topbar-title" id="project-modal-title">${escapeHtml(project.title)}</h2>
        <div class="modal-topbar-actions">
          <button type="button" class="modal-close-btn" id="close-project-modal" aria-label="Close project details">
            Close &times;
          </button>
        </div>
      </div>
      <div class="modal-content">
        ${heroMediaHtml}

        <div class="project-meta">
          <span>${escapeHtml(project.categoryLabel)}</span>
          <span class="meta-sep">·</span>
          <span class="tabular">${escapeHtml(project.year)}</span>
          <span class="meta-sep">·</span>
          <span>${escapeHtml(project.role)}</span>
          <span class="meta-sep">·</span>
          <span class="mono">${escapeHtml(project.stack.join(" / "))}</span>
        </div>

        <p class="hero-subtitle" style="margin-top: 8px; max-width: none;">${escapeHtml(project.subtitle)}</p>
        <p class="project-metrics-line">${escapeHtml(project.metrics)}</p>

        <div class="case-grid">
          <div>
            <h3 class="case-label">Problem Context</h3>
            <p class="case-text">${escapeHtml(project.problem)}</p>
          </div>
          <div>
            <h3 class="case-label">System Architecture</h3>
            <p class="case-text">${escapeHtml(project.architecture)}</p>
          </div>
        </div>

        <div class="case-tradeoff-box">
          <h3 class="case-label">Key Engineering Trade-Off</h3>
          <p class="case-text">${escapeHtml(project.tradeoffs)}</p>
        </div>

        <h3 class="case-label">Key Implementation Outcomes</h3>
        <ul class="case-outcomes">
          ${project.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
        </ul>

        <div class="code-block">
          <div class="code-block-head">
            <span>${escapeHtml(project.codeSnippet.filename)}</span>
            <span>${escapeHtml(project.codeSnippet.language)}</span>
          </div>
          <pre><code>${escapeHtml(project.codeSnippet.code)}</code></pre>
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = document.getElementById("close-project-modal");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeAllModals);
      closeBtn.focus();
    }
  }

  function openCvModal() {
    lastFocusedElement = document.activeElement;
    state.cvModalOpen = true;
    closeMobileMenu();

    const modal = document.getElementById("cv-modal");
    const dialog = document.getElementById("cv-modal-dialog");
    if (!modal || !dialog) return;

    dialog.innerHTML = `
      <div class="modal-topbar">
        <h2 class="modal-topbar-title" id="cv-modal-title">Curriculum Vitae — ${escapeHtml(PROFILE.fullName)}</h2>
        <div class="modal-topbar-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="modal-copy-cv">Copy Text</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-print-cv">Print / Save PDF</button>
          <button type="button" class="modal-close-btn" id="close-cv-modal" aria-label="Close CV preview">&times;</button>
        </div>
      </div>
      <div class="modal-content">
        ${renderCvSheetMarkup()}
      </div>
    `;

    modal.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = document.getElementById("close-cv-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeAllModals);

    const printBtn = document.getElementById("modal-print-cv");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
      printBtn.focus();
    }

    const copyBtn = document.getElementById("modal-copy-cv");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const ok = await copyTextToClipboard(buildPlainTextCv());
        copyBtn.textContent = ok ? "Copied" : "Copy failed";
        window.setTimeout(() => {
          copyBtn.textContent = "Copy Text";
        }, 2200);
      });
    }
  }

  function closeAllModals() {
    const projectModal = document.getElementById("project-modal");
    const cvModal = document.getElementById("cv-modal");
    if (projectModal) projectModal.hidden = true;
    if (cvModal) cvModal.hidden = true;
    state.activeProjectId = null;
    state.cvModalOpen = false;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  async function copyTextToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_err) {
      // Fallback below
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  /* ==========================================================================
     5. INTERACTIVE HANDLERS & INIT
     ========================================================================== */
  function toggleMobileMenu() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    const drawer = document.getElementById("mobile-nav-drawer");
    const btn = document.getElementById("mobile-menu-btn");
    if (drawer) drawer.hidden = !state.mobileMenuOpen;
    if (btn) {
      btn.setAttribute("aria-expanded", String(state.mobileMenuOpen));
      const label = btn.querySelector(".mobile-menu-label");
      if (label) label.textContent = state.mobileMenuOpen ? "Close" : "Menu";
    }
  }

  function closeMobileMenu() {
    if (!state.mobileMenuOpen) return;
    state.mobileMenuOpen = false;
    const drawer = document.getElementById("mobile-nav-drawer");
    const btn = document.getElementById("mobile-menu-btn");
    if (drawer) drawer.hidden = true;
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      const label = btn.querySelector(".mobile-menu-label");
      if (label) label.textContent = "Menu";
    }
  }

  function updateCourseworkUI() {
    const tbody = document.getElementById("coursework-tbody");
    if (tbody) tbody.innerHTML = renderCourseworkRows();
    document.querySelectorAll("[data-course-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.courseFilter === state.courseFilter));
    });
  }

  function updateProjectListUI() {
    const grid = document.getElementById("projects-grid");
    if (grid) {
      grid.innerHTML = renderProjectsGrid();
      attachImageFallbacks(grid);
      bindProjectCardClicks();
    }
    document.querySelectorAll("[data-project-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.projectFilter === state.projectFilter));
    });
  }

  function updateSkillsGridUI() {
    const grid = document.getElementById("skills-grid");
    if (grid) grid.innerHTML = renderSkillsGrid();
    document.querySelectorAll("[data-skill-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.skillFilter === state.skillFilter));
    });
  }

  function bindProjectCardClicks() {
    document.querySelectorAll("[data-open-project]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.openProject;
        if (id) openProjectModal(id);
      });
    });
  }

  function bindContactForm() {
    const form = document.getElementById("contact-form");
    const resetBtn = document.getElementById("reset-contact-form");

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.contactSubmitted = false;
        const card = document.getElementById("contact-form-card");
        if (card) {
          card.innerHTML = renderContactFormArea();
          bindContactForm();
        }
      });
      return;
    }

    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const topicInput = document.getElementById("contact-topic");
    const messageInput = document.getElementById("contact-message");
    const counter = document.getElementById("message-char-count");

    function setFieldError(input, errorId, message) {
      const errEl = document.getElementById(errorId);
      if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errEl) {
        errEl.textContent = message || "";
        errEl.hidden = !message;
      }
    }

    if (messageInput) {
      messageInput.addEventListener("input", () => {
        if (counter) counter.textContent = `${messageInput.value.length} / 600`;
        if (messageInput.value.trim().length >= 12) {
          setFieldError(messageInput, "error-message", null);
        }
      });
    }

    if (nameInput) {
      nameInput.addEventListener("input", () => {
        if (nameInput.value.trim().length >= 2) {
          setFieldError(nameInput, "error-name", null);
        }
      });
    }

    if (emailInput) {
      emailInput.addEventListener("input", () => {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
          setFieldError(emailInput, "error-email", null);
        }
      });
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const topicVal = topicInput ? topicInput.value : "General Message";
      const msgVal = messageInput ? messageInput.value.trim() : "";

      let firstInvalid = null;

      if (nameVal.length < 2) {
        setFieldError(nameInput, "error-name", "Please enter your name (at least 2 characters).");
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, "error-name", null);
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, "error-email", "Please enter a valid email address.");
        firstInvalid = firstInvalid || emailInput;
      } else {
        setFieldError(emailInput, "error-email", null);
      }

      if (msgVal.length < 12) {
        setFieldError(
          messageInput,
          "error-message",
          "Please include a brief message (at least 12 characters)."
        );
        firstInvalid = firstInvalid || messageInput;
      } else {
        setFieldError(messageInput, "error-message", null);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      let savedViaPython = false;
      try {
        const res = await fetch("./api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            topic: topicVal,
            message: msgVal,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          savedViaPython = Boolean(data && data.saved);
        }
      } catch (_err) {
        // Static hosting (e.g. GitHub Pages) falls back gracefully to client-side confirmation
      }

      state.contactSubmitted = true;
      state.lastSubmittedName = nameVal;
      state.lastSubmittedTopic = topicVal;
      state.lastSubmittedViaPython = savedViaPython;

      const card = document.getElementById("contact-form-card");
      if (card) {
        card.innerHTML = renderContactFormArea();
        bindContactForm();
      }
    });
  }

  function bindDynamicHandlers() {
    const heroCvBtn = document.getElementById("hero-open-cv");
    if (heroCvBtn) heroCvBtn.addEventListener("click", openCvModal);

    const eduCvBtn = document.getElementById("edu-open-cv");
    if (eduCvBtn) eduCvBtn.addEventListener("click", openCvModal);

    const contactCvBtn = document.getElementById("contact-open-cv");
    if (contactCvBtn) contactCvBtn.addEventListener("click", openCvModal);

    const copyPhoneBtn = document.getElementById("copy-phone-btn");
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener("click", async () => {
        const ok = await copyTextToClipboard(PROFILE.phone);
        copyPhoneBtn.textContent = ok ? "Copied" : "Failed";
        window.setTimeout(() => {
          copyPhoneBtn.textContent = "Copy";
        }, 2000);
      });
    }

    const copyCvBtn = document.getElementById("copy-cv-summary");
    if (copyCvBtn) {
      copyCvBtn.addEventListener("click", async () => {
        const feedback = document.getElementById("copy-feedback");
        const ok = await copyTextToClipboard(buildPlainTextCv());
        if (feedback) {
          feedback.textContent = ok
            ? "Plain-text CV copied to clipboard."
            : "Clipboard unavailable — use Print / Save PDF CV.";
          window.setTimeout(() => {
            feedback.textContent = "";
          }, 3000);
        }
      });
    }

    document.querySelectorAll("[data-course-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.courseFilter;
        if (next && next !== state.courseFilter) {
          state.courseFilter = next;
          updateCourseworkUI();
        }
      });
    });

    document.querySelectorAll("[data-project-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.projectFilter;
        if (next && next !== state.projectFilter) {
          state.projectFilter = next;
          updateProjectListUI();
        }
      });
    });

    document.querySelectorAll("[data-skill-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.skillFilter;
        if (next && next !== state.skillFilter) {
          state.skillFilter = next;
          updateSkillsGridUI();
        }
      });
    });

    bindProjectCardClicks();
    bindContactForm();
  }

  function setupScrollSpy() {
    const sections = ["overview", "education", "projects", "skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navLinks = Array.from(document.querySelectorAll("[data-nav-target]"));

    function setActive(id) {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.navTarget === id);
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0] && visible[0].target.id) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  function bindGlobalChrome() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    const headerCvBtn = document.getElementById("open-cv-header");
    if (headerCvBtn) headerCvBtn.addEventListener("click", openCvModal);

    const mobileCvBtn = document.getElementById("open-cv-mobile");
    if (mobileCvBtn) mobileCvBtn.addEventListener("click", openCvModal);

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMobileMenu);

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    const projectModal = document.getElementById("project-modal");
    if (projectModal) {
      projectModal.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) closeAllModals();
      });
    }

    const cvModal = document.getElementById("cv-modal");
    if (cvModal) {
      cvModal.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) closeAllModals();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.activeProjectId || state.cvModalOpen) {
          closeAllModals();
        } else if (state.mobileMenuOpen) {
          closeMobileMenu();
        }
      }
    });
  }

  function init() {
    applyTheme(state.theme, false);
    renderMainContent();
    renderFooter();
    renderPrintTarget();
    bindGlobalChrome();
    setupScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
