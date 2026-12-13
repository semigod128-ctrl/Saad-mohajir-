import {
  ACADEMIC_SNAPSHOT,
  COURSEWORK,
  EDUCATION,
  ENGINEERING_CREDENTIALS,
  ENGINEERING_PILLARS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CourseDomain,
  type ProjectCategory,
  type SkillCategory,
} from "./data";

type ThemeMode = "light" | "dark";

interface AppState {
  theme: ThemeMode;
  courseFilter: CourseDomain;
  projectFilter: ProjectCategory;
  skillFilter: SkillCategory;
  activeProjectId: string | null;
  cvModalOpen: boolean;
  mobileMenuOpen: boolean;
  contactSubmitted: boolean;
  lastSubmittedName: string;
  lastSubmittedTopic: string;
}

const THEME_STORAGE_KEY = "saad-cv-theme";

function detectInitialTheme(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

const state: AppState = {
  theme: detectInitialTheme(),
  courseFilter: "all",
  projectFilter: "all",
  skillFilter: "all",
  activeProjectId: null,
  cvModalOpen: false,
  mobileMenuOpen: false,
  contactSubmitted: false,
  lastSubmittedName: "",
  lastSubmittedTopic: "",
};

let lastFocusedElement: HTMLElement | null = null;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function applyTheme(mode: ThemeMode, persist = true): void {
  state.theme = mode;
  document.documentElement.classList.toggle("dark", mode === "dark");

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage failures in restricted contexts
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

function buildPlainTextCv(): string {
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

function renderCvSheetMarkup(): string {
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

function renderCourseworkRows(): string {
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

function renderProjectsGrid(): string {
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

function renderSkillsGrid(): string {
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

function renderContactFormArea(): string {
  if (state.contactSubmitted) {
    return `
      <div class="form-confirmation" role="status" aria-live="polite">
        <h3 class="form-confirmation-title">Inquiry recorded</h3>
        <p class="form-confirmation-copy">
          Thank you, ${escapeHtml(state.lastSubmittedName)}. Your ${escapeHtml(
            state.lastSubmittedTopic.toLowerCase()
          )} message for Mohammad Saad Ullah Mohajir has been validated. For immediate conversation, you can also call directly at <span class="mono">${escapeHtml(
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

function renderMainContent(): void {
  const main = document.getElementById("main-content");
  if (!main) return;

  const webCount = PROJECTS.filter((p) => p.category === "web").length;
  const sysCount = PROJECTS.filter((p) => p.category === "systems").length;
  const dataCount = PROJECTS.filter((p) => p.category === "data").length;

  main.innerHTML = `
    <!-- Hero Section + 4-Column Academic Snapshot Strip + Engineering Pillars -->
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
              <span>${escapeHtml(PROFILE.college)}</span>
              <span class="mono">B.E. CSE · ${escapeHtml(PROFILE.location)}</span>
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

function renderFooter(): void {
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
        <a href="#contact">Contact</a>
        <button type="button" class="text-action" id="footer-open-cv">Download CV</button>
      </div>
    </div>
  `;

  document.getElementById("footer-open-cv")?.addEventListener("click", () => openCvModal());
}

function renderPrintTarget(): void {
  const printTarget = document.getElementById("print-only-cv");
  if (!printTarget) return;
  printTarget.innerHTML = renderCvSheetMarkup();
}

function attachImageFallbacks(root: ParentNode): void {
  const images = root.querySelectorAll<HTMLImageElement>("img[data-fallback-img]");
  images.forEach((img) => {
    const showFallback = (): void => {
      img.hidden = true;
      const fallback = img.nextElementSibling as HTMLElement | null;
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

function openProjectModal(projectId: string): void {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  lastFocusedElement = document.activeElement as HTMLElement | null;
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
  closeBtn?.addEventListener("click", closeAllModals);
  closeBtn?.focus();
}

function openCvModal(): void {
  lastFocusedElement = document.activeElement as HTMLElement | null;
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

  document.getElementById("close-cv-modal")?.addEventListener("click", closeAllModals);
  document.getElementById("modal-print-cv")?.addEventListener("click", () => {
    window.print();
  });

  const copyBtn = document.getElementById("modal-copy-cv");
  copyBtn?.addEventListener("click", async () => {
    const ok = await copyTextToClipboard(buildPlainTextCv());
    if (copyBtn) {
      copyBtn.textContent = ok ? "Copied" : "Copy failed";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy Text";
      }, 2200);
    }
  });

  document.getElementById("modal-print-cv")?.focus();
}

function closeAllModals(): void {
  const projectModal = document.getElementById("project-modal");
  const cvModal = document.getElementById("cv-modal");
  if (projectModal) projectModal.hidden = true;
  if (cvModal) cvModal.hidden = true;
  state.activeProjectId = null;
  state.cvModalOpen = false;
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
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
  } catch {
    return false;
  }
}

function toggleMobileMenu(): void {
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

function closeMobileMenu(): void {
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

function updateCourseworkUI(): void {
  const tbody = document.getElementById("coursework-tbody");
  if (tbody) {
    tbody.innerHTML = renderCourseworkRows();
  }
  document.querySelectorAll<HTMLButtonElement>("[data-course-filter]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.courseFilter === state.courseFilter));
  });
}

function updateProjectListUI(): void {
  const grid = document.getElementById("projects-grid");
  if (grid) {
    grid.innerHTML = renderProjectsGrid();
    attachImageFallbacks(grid);
    bindProjectCardClicks();
  }
  document.querySelectorAll<HTMLButtonElement>("[data-project-filter]").forEach((btn) => {
    btn.setAttribute(
      "aria-pressed",
      String(btn.dataset.projectFilter === state.projectFilter)
    );
  });
}

function updateSkillsGridUI(): void {
  const grid = document.getElementById("skills-grid");
  if (grid) {
    grid.innerHTML = renderSkillsGrid();
  }
  document.querySelectorAll<HTMLButtonElement>("[data-skill-filter]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.skillFilter === state.skillFilter));
  });
}

function bindProjectCardClicks(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-open-project]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.openProject;
      if (id) openProjectModal(id);
    });
  });
}

function bindContactForm(): void {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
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

  const nameInput = document.getElementById("contact-name") as HTMLInputElement | null;
  const emailInput = document.getElementById("contact-email") as HTMLInputElement | null;
  const topicInput = document.getElementById("contact-topic") as HTMLSelectElement | null;
  const messageInput = document.getElementById("contact-message") as HTMLTextAreaElement | null;
  const counter = document.getElementById("message-char-count");

  const setFieldError = (
    input: HTMLInputElement | HTMLTextAreaElement | null,
    errorId: string,
    message: string | null
  ): void => {
    const errEl = document.getElementById(errorId);
    if (input) {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (errEl) {
      errEl.textContent = message ?? "";
      errEl.hidden = !message;
    }
  };

  messageInput?.addEventListener("input", () => {
    if (counter) {
      counter.textContent = `${messageInput.value.length} / 600`;
    }
    if (messageInput.value.trim().length >= 12) {
      setFieldError(messageInput, "error-message", null);
    }
  });

  nameInput?.addEventListener("input", () => {
    if (nameInput.value.trim().length >= 2) {
      setFieldError(nameInput, "error-name", null);
    }
  });

  emailInput?.addEventListener("input", () => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      setFieldError(emailInput, "error-email", null);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameVal = nameInput?.value.trim() ?? "";
    const emailVal = emailInput?.value.trim() ?? "";
    const topicVal = topicInput?.value ?? "General Message";
    const msgVal = messageInput?.value.trim() ?? "";

    let firstInvalid: HTMLElement | null = null;

    if (nameVal.length < 2) {
      setFieldError(nameInput, "error-name", "Please enter your name (at least 2 characters).");
      firstInvalid ??= nameInput;
    } else {
      setFieldError(nameInput, "error-name", null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(emailInput, "error-email", "Please enter a valid email address.");
      firstInvalid ??= emailInput;
    } else {
      setFieldError(emailInput, "error-email", null);
    }

    if (msgVal.length < 12) {
      setFieldError(
        messageInput,
        "error-message",
        "Please include a brief message (at least 12 characters)."
      );
      firstInvalid ??= messageInput;
    } else {
      setFieldError(messageInput, "error-message", null);
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    state.contactSubmitted = true;
    state.lastSubmittedName = nameVal;
    state.lastSubmittedTopic = topicVal;

    const card = document.getElementById("contact-form-card");
    if (card) {
      card.innerHTML = renderContactFormArea();
      bindContactForm();
    }
  });
}

function bindDynamicHandlers(): void {
  document.getElementById("hero-open-cv")?.addEventListener("click", () => openCvModal());
  document.getElementById("edu-open-cv")?.addEventListener("click", () => openCvModal());
  document.getElementById("contact-open-cv")?.addEventListener("click", () => openCvModal());

  document.getElementById("copy-phone-btn")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    const ok = await copyTextToClipboard(PROFILE.phone);
    btn.textContent = ok ? "Copied" : "Failed";
    window.setTimeout(() => {
      btn.textContent = "Copy";
    }, 2000);
  });

  document.getElementById("copy-cv-summary")?.addEventListener("click", async () => {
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

  document.querySelectorAll<HTMLButtonElement>("[data-course-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.courseFilter as CourseDomain | undefined;
      if (next && next !== state.courseFilter) {
        state.courseFilter = next;
        updateCourseworkUI();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-project-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.projectFilter as ProjectCategory | undefined;
      if (next && next !== state.projectFilter) {
        state.projectFilter = next;
        updateProjectListUI();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-skill-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.skillFilter as SkillCategory | undefined;
      if (next && next !== state.skillFilter) {
        state.skillFilter = next;
        updateSkillsGridUI();
      }
    });
  });

  bindProjectCardClicks();
  bindContactForm();
}

function setupScrollSpy(): void {
  const sections = ["overview", "education", "projects", "skills", "contact"]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-target]"));

  const setActive = (id: string): void => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.navTarget === id);
    });
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function bindGlobalChrome(): void {
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark", true);
  });

  document.getElementById("open-cv-header")?.addEventListener("click", () => openCvModal());
  document.getElementById("open-cv-mobile")?.addEventListener("click", () => openCvModal());
  document.getElementById("mobile-menu-btn")?.addEventListener("click", toggleMobileMenu);

  document.querySelectorAll<HTMLAnchorElement>(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.getElementById("project-modal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeAllModals();
  });

  document.getElementById("cv-modal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeAllModals();
  });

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

function init(): void {
  applyTheme(state.theme, false);
  renderMainContent();
  renderFooter();
  renderPrintTarget();
  bindGlobalChrome();
  setupScrollSpy();
}

init();
