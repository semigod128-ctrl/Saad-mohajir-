(function () {
  "use strict";

  const THEME_STORAGE_KEY = "saad-cv-theme";

  const GALLERY_ITEMS = [
    {
      id: "portrait-hero",
      title: "Outdoor Formal Suit Portrait",
      category: "portraits",
      categoryLabel: "Portrait",
      aspect: "portrait",
      src: "./images/portrait-hero.jpg",
      filename: "Mohammad_Saad_Portrait_Hero.jpg",
      objectPosition: "50% 18%",
      caption:
        "Primary portfolio portrait wearing a tailored black suit and light blue collared shirt in natural daylight.",
      usage: "Hero Profile · Speaker & Portfolio Lead",
    },
    {
      id: "portrait-headshot",
      title: "Formal CV Headshot",
      category: "portraits",
      categoryLabel: "Portrait",
      aspect: "portrait",
      src: "./images/portrait-headshot.jpg",
      filename: "Mohammad_Saad_CV_Headshot.jpg",
      objectPosition: "50% 16%",
      caption:
        "Front-facing formal blazer headshot formatted for printable Curriculum Vitae documents and recruiter profiles.",
      usage: "Printable CV · Recruiter Summary",
    },
    {
      id: "portrait-blazer",
      title: "Side-Profile Academic Portrait",
      category: "portraits",
      categoryLabel: "Portrait",
      aspect: "portrait",
      src: "./images/portrait-blazer.jpg",
      filename: "Mohammad_Saad_Academic_Portrait.jpg",
      objectPosition: "50% 18%",
      caption:
        "Formal blazer profile featured alongside the ISL Engineering College, Hayaath Junior College, and Vidya Bharathi academic record.",
      usage: "Education Ledger · Profile Media",
    },
    {
      id: "portrait-candid",
      title: "Candid White-Shirt Portrait",
      category: "portraits",
      categoryLabel: "Portrait",
      aspect: "portrait",
      src: "./images/portrait-candid.jpg",
      filename: "Mohammad_Saad_Candid_Portrait.jpg",
      objectPosition: "50% 22%",
      caption:
        "Natural indoor side-profile portrait in a crisp white collared shirt.",
      usage: "Personal Archive · Informal Bio",
    },
    {
      id: "workspace-desk",
      title: "CSE Engineering Desk & Study Setup",
      category: "projects",
      categoryLabel: "Workspace",
      aspect: "landscape",
      src: "./images/workspace-desk.jpg",
      filename: "CSE_Engineering_Workspace.jpg",
      objectPosition: "50% 50%",
      caption:
        "Minimal study workstation used for systems programming, Python automation, and algorithm design.",
      usage: "Environment · Engineering Monograph",
    },
    {
      id: "project-campushub",
      title: "CampusHub Timetable & Attendance UI",
      category: "projects",
      categoryLabel: "Project Plate",
      aspect: "landscape",
      src: "./images/project-campushub.jpg",
      filename: "Project_CampusHub_UI.jpg",
      objectPosition: "50% 50%",
      caption:
        "Semester scheduling and 75% attendance threshold portal built with JavaScript, HTML/CSS, Node.js, and PostgreSQL.",
      usage: "Full-Stack Web · 2026",
    },
    {
      id: "project-pathforge",
      title: "PathForge Graph & Sorting Visualizer",
      category: "projects",
      categoryLabel: "Project Plate",
      aspect: "landscape",
      src: "./images/project-pathforge.jpg",
      filename: "Project_PathForge_Algorithms.jpg",
      objectPosition: "50% 50%",
      caption:
        "Interactive shortest-path and sorting step inspector visualizing Dijkstra, A*, BFS, and DFS relaxation steps.",
      usage: "C++ & Canvas API · 2026",
    },
    {
      id: "project-libracore",
      title: "LibraCore College Library DBMS",
      category: "projects",
      categoryLabel: "Project Plate",
      aspect: "landscape",
      src: "./images/project-libracore.jpg",
      filename: "Project_LibraCore_DBMS.jpg",
      objectPosition: "50% 50%",
      caption:
        "3NF relational cataloging, transactional issue/return tracking, and B-Tree indexed ISBN search for university libraries.",
      usage: "SQL & Java JDBC · 2025",
    },
    {
      id: "project-termnote",
      title: "TermNote Python CLI & SQLite Indexer",
      category: "projects",
      categoryLabel: "Project Plate",
      aspect: "landscape",
      src: "./images/project-termnote.jpg",
      filename: "Project_TermNote_Python_CLI.jpg",
      objectPosition: "50% 50%",
      caption:
        "Offline-first Python 3 terminal workspace indexing Markdown lecture notes with SQLite FTS5 for sub-20ms exam review.",
      usage: "Python 3 & SQLite FTS5 · 2025",
    },
  ];

  const state = {
    theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
    filter: "all",
    mobileMenuOpen: false,
    activeIndex: -1,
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
        // Ignore storage errors in restricted environments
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

  function getFilteredItems() {
    if (state.filter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === state.filter);
  }

  function attachImageFallbacks(root) {
    root.querySelectorAll("img[data-fallback-img]").forEach((img) => {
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

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const items = getFilteredItems();

    grid.innerHTML = items
      .map(
        (item, index) => `
        <article class="gallery-card">
          <button
            type="button"
            class="gallery-img-trigger"
            data-open-lightbox="${index}"
            aria-label="Inspect ${escapeHtml(item.title)} full size"
          >
            <div class="gallery-img-wrap gallery-img-wrap--${escapeHtml(item.aspect)}">
              <img
                class="gallery-img"
                src="${escapeHtml(item.src)}"
                alt="${escapeHtml(item.caption)}"
                style="object-position: ${escapeHtml(item.objectPosition)}"
                loading="${index < 3 ? "eager" : "lazy"}"
                referrerpolicy="no-referrer"
                data-fallback-img
              />
              <div class="img-fallback" hidden>
                <span class="mono">${escapeHtml(item.categoryLabel)}</span>
                <span class="img-fallback-title">${escapeHtml(item.title)}</span>
              </div>
            </div>
          </button>

          <div class="gallery-card-body">
            <div class="gallery-meta">
              <span>${escapeHtml(item.categoryLabel)}</span>
              <span class="meta-sep" aria-hidden="true">·</span>
              <span>${escapeHtml(item.usage)}</span>
            </div>
            <h2 class="gallery-card-title">${escapeHtml(item.title)}</h2>
            <p class="gallery-card-caption">${escapeHtml(item.caption)}</p>
            <div class="gallery-card-actions">
              <button
                type="button"
                class="text-action gallery-inline-action"
                data-open-lightbox="${index}"
              >
                Inspect full size &rarr;
              </button>
              <a
                class="text-action gallery-inline-action mono"
                href="${escapeHtml(item.src)}"
                download="${escapeHtml(item.filename)}"
              >
                Download JPG
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    attachImageFallbacks(grid);

    grid.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.openLightbox);
        if (!Number.isNaN(idx)) openLightbox(idx);
      });
    });

    document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.galleryFilter === state.filter));
    });
  }

  function renderLightboxContent() {
    const items = getFilteredItems();
    const item = items[state.activeIndex];
    const dialog = document.getElementById("lightbox-dialog");
    if (!item || !dialog) return;

    const total = items.length;
    const positionLabel = `${state.activeIndex + 1} / ${total}`;

    dialog.innerHTML = `
      <div class="modal-topbar">
        <div class="lightbox-heading-group">
          <h2 class="modal-topbar-title" id="lightbox-title">${escapeHtml(item.title)}</h2>
          <span class="mono lightbox-counter">${escapeHtml(positionLabel)} · ${escapeHtml(item.categoryLabel)}</span>
        </div>
        <div class="modal-topbar-actions">
          <a
            class="btn btn-secondary btn-sm"
            href="${escapeHtml(item.src)}"
            download="${escapeHtml(item.filename)}"
          >
            Download JPG
          </a>
          <button
            type="button"
            class="modal-close-btn"
            id="close-lightbox"
            aria-label="Close image viewer"
          >
            Close &times;
          </button>
        </div>
      </div>

      <div class="lightbox-body">
        <div class="lightbox-stage">
          <img
            class="lightbox-img"
            src="${escapeHtml(item.src)}"
            alt="${escapeHtml(item.caption)}"
            referrerpolicy="no-referrer"
          />
        </div>
        <div class="lightbox-footer">
          <div>
            <p class="lightbox-caption">${escapeHtml(item.caption)}</p>
            <p class="lightbox-meta">${escapeHtml(item.usage)} · <span class="mono">${escapeHtml(item.src)}</span></p>
          </div>
          <div class="lightbox-nav-row">
            <button type="button" class="btn btn-secondary btn-sm" id="lightbox-prev" aria-label="Previous picture">
              &larr; Previous
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="lightbox-next" aria-label="Next picture">
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    `;

    const closeBtn = document.getElementById("close-lightbox");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
      closeBtn.focus();
    }

    const prevBtn = document.getElementById("lightbox-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => stepLightbox(-1));
    }

    const nextBtn = document.getElementById("lightbox-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => stepLightbox(1));
    }
  }

  function openLightbox(index) {
    const modal = document.getElementById("lightbox-modal");
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    state.activeIndex = index;
    renderLightboxContent();
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function stepLightbox(delta) {
    const items = getFilteredItems();
    if (!items.length) return;
    state.activeIndex = (state.activeIndex + delta + items.length) % items.length;
    renderLightboxContent();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (modal) modal.hidden = true;
    state.activeIndex = -1;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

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

  function init() {
    applyTheme(state.theme, false);
    renderGallery();

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMobileMenu);

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.galleryFilter;
        if (next && next !== state.filter) {
          state.filter = next;
          renderGallery();
        }
      });
    });

    const modal = document.getElementById("lightbox-modal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (state.activeIndex >= 0) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowRight") stepLightbox(1);
        else if (e.key === "ArrowLeft") stepLightbox(-1);
      } else if (e.key === "Escape" && state.mobileMenuOpen) {
        closeMobileMenu();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
