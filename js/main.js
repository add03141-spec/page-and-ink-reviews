/**
 * Page & Ink — Homepage Dynamic Renderer
 * Loads data/articles.json and powers featured reviews, category filtering, and search.
 * Pure Vanilla ES6 · Zero external dependencies · GitHub Pages compatible
 */

(function () {
  "use strict";

  const ICON_SVGS = {
    ereader: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="18" y="8" width="28" height="48" rx="4"/><path d="M25 20h14M25 28h14M25 36h9"/></svg>`,
    colorereader: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="18" y="8" width="28" height="48" rx="4"/><circle cx="32" cy="28" r="8"/><path d="M25 46h14"/></svg>`,
    enote: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="10" width="30" height="44" rx="4"/><path d="M48 44 L56 14l4 2-8 30-6 4z"/></svg>`,
    waterproof: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="18" y="10" width="28" height="44" rx="4"/><path d="M12 58c4-3 8-3 12 0s8 3 12 0 8-3 12 0"/></svg>`,
    pocket: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="22" y="14" width="20" height="36" rx="4"/><path d="M28 26h8M28 33h8"/></svg>`,
    booklight: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 54V30a12 12 0 0 1 24 0"/><circle cx="44" cy="36" r="6"/><path d="M14 54h14"/></svg>`,
    pageturner: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="22" width="20" height="14" rx="3"/><path d="M38 29h10M44 22l6 7-6 7"/></svg>`,
    protector: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="18" y="8" width="28" height="48" rx="4"/><path d="M18 20 L46 8M18 34 L46 22"/></svg>`,
    pillow: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 50V28a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v22"/><path d="M10 50h44M22 36h20"/></svg>`,
    case: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="10" width="32" height="44" rx="5"/><path d="M24 10v44"/></svg>`,
    floorstand: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="22" y="6" width="20" height="26" rx="3"/><path d="M32 32v6a10 10 0 0 1-10 10v4"/><path d="M12 56h24"/></svg>`,
    glasses: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="20" cy="36" r="10"/><circle cx="44" cy="36" r="10"/><path d="M30 32a4 4 0 0 1 4 0M10 32l-4-8M54 32l4-8"/></svg>`,
    pagetabs: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 10h28v44H14z"/><path d="M42 16h8v8h-8M42 30h8v8h-8M42 44h8v8h-8"/><path d="M20 20h14M20 28h14"/></svg>`,
    stylus: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M44 8l12 12-28 28-14 4 4-14z"/><path d="M38 14l12 12M14 50l-4 6"/></svg>`,
    grip: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10h24v44H20z"/><path d="M20 22c8 6 16 6 24 0M20 42c8-6 16-6 24 0"/></svg>`,
    magnifier: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="28" cy="28" r="16"/><path d="M40 40 L56 56M20 28h16M28 20v16"/></svg>`,
    bookstand: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 14c6-3 12-3 18 0 6-3 12-3 18 0v34c-6-3-12-3-18 0-6-3-12-3-18 0z"/><path d="M32 14v34M18 56h28"/></svg>`,
    default: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10h24a6 6 0 0 1 6 6v38H22a6 6 0 0 1-6-6V10z"/><path d="M16 48a6 6 0 0 1 6-6h24"/></svg>`,
  };

  const ARROW_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;

  const state = {
    articles: [],
    activeCategory: "All",
    searchQuery: ""
  };

  const els = {
    featuredGrid: document.getElementById("featured-grid"),
    articlesGrid: document.getElementById("articles-grid"),
    resultsMeta: document.getElementById("results-meta"),
    searchInput: document.getElementById("article-search"),
    filterButtons: document.querySelectorAll("[data-filter]"),
    navFilterLinks: document.querySelectorAll("[data-nav-filter]"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    siteNav: document.getElementById("site-nav"),
    yearSpan: document.getElementById("current-year")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getCategoryClass(category) {
    return category === "Reading Accessories" ? "pet" : "tech";
  }

  function getIconSvg(iconKey) {
    return ICON_SVGS[iconKey] || ICON_SVGS.default;
  }

  function getCardImage(item) {
    const slug = (item.url || "").split("/").pop().replace(/\.html$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) return "";
    return `<img class="card-art-img" src="images/pins/${slug}.svg" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.remove()">`;
  }

  function renderFeatured() {
    if (!els.featuredGrid) return;
    const featured = state.articles.filter((item) => item.featured).slice(0, 3);
    if (!featured.length) {
      els.featuredGrid.innerHTML = "";
      return;
    }

    const [lead, ...secondary] = featured;
    const leadCat = getCategoryClass(lead.category);

    const leadHtml = `
      <a class="featured-card featured-lead" href="${escapeHtml(lead.url)}">
        <div class="card-art card-art--${leadCat}">
          <span class="card-art-label">Editor's Pick</span>
          ${getCardImage(lead)}
          ${getIconSvg(lead.icon)}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="cat-tag cat-tag--${leadCat}">${escapeHtml(lead.category)}</span>
            <span>${escapeHtml(formatDate(lead.date))}${lead.readTime ? " · " + escapeHtml(lead.readTime) : ""}</span>
          </div>
          <h3>${escapeHtml(lead.title)}</h3>
          <p class="card-summary">${escapeHtml(lead.summary)}</p>
          <span class="card-footer-link">Read full buying guide ${ARROW_SVG}</span>
        </div>
      </a>
    `;

    const secondaryHtml = secondary
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="featured-card featured-sub" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">Featured</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");

    els.featuredGrid.innerHTML = `
      ${leadHtml}
      <div class="featured-secondary-stack">${secondaryHtml}</div>
    `;
  }

  function getFilteredArticles() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.articles.filter((article) => {
      const matchesCat =
        state.activeCategory === "All" || article.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderGrid() {
    if (!els.articlesGrid) return;
    const filtered = getFilteredArticles();

    if (els.resultsMeta) {
      const catLabel =
        state.activeCategory === "All" ? "all categories" : state.activeCategory;
      const queryPart = state.searchQuery.trim()
        ? ` matching "${state.searchQuery.trim()}"`
        : "";
      els.resultsMeta.textContent = `Showing ${filtered.length} ${
        filtered.length === 1 ? "review" : "reviews"
      } in ${catLabel}${queryPart}.`;
    }

    if (!filtered.length) {
      els.articlesGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching reviews found</h3>
          <p>Try clearing your search keyword or switching to <strong>All Reviews</strong>.</p>
          <button type="button" class="btn-secondary" id="reset-filters-btn">Show all reviews</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "All";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          syncActiveButtons();
          renderGrid();
        });
      }
      return;
    }

    els.articlesGrid.innerHTML = filtered
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="article-card" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">${escapeHtml(item.category)}</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read full review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function syncActiveButtons() {
    els.filterButtons.forEach((btn) => {
      const active = btn.getAttribute("data-filter") === state.activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    els.navFilterLinks.forEach((link) => {
      const active = link.getAttribute("data-nav-filter") === state.activeCategory;
      link.classList.toggle("active", active);
    });
  }

  function setCategory(category, shouldScroll) {
    state.activeCategory = category;
    syncActiveButtons();
    renderGrid();
    if (shouldScroll) {
      const catalog = document.getElementById("reviews-catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindEvents() {
    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.getAttribute("data-filter") || "All", false);
      });
    });

    els.navFilterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetCat = link.getAttribute("data-nav-filter");
        if (targetCat && els.articlesGrid) {
          event.preventDefault();
          setCategory(targetCat, true);
          if (els.siteNav) els.siteNav.classList.remove("open");
          if (els.mobileMenuBtn) els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderGrid();
      });
    }

    if (els.mobileMenuBtn && els.siteNav) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const isOpen = els.siteNav.classList.toggle("open");
        els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function applyUrlCategoryParam() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "Tech & Gadgets" || cat === "Pet Gear") {
      state.activeCategory = cat;
      syncActiveButtons();
      return true;
    }
    return false;
  }

  async function init() {
    if (els.yearSpan) {
      els.yearSpan.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    const hasParam = applyUrlCategoryParam();

    try {
      const response = await fetch("data/articles.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("articles.json must contain a JSON array");
      }
      state.articles = data.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      renderFeatured();
      renderGrid();
      if (hasParam) {
        const catalog = document.getElementById("reviews-catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (error) {
      if (els.articlesGrid) {
        els.articlesGrid.innerHTML = `
          <div class="empty-state">
            <h3>Unable to load reviews</h3>
            <p>Please serve this site over HTTP (for example via GitHub Pages or <code>python3 -m http.server</code>) so <code>data/articles.json</code> can load properly.</p>
          </div>
        `;
      }
      console.error("Failed to load data/articles.json:", error);
    }
  }

  init();
})();
