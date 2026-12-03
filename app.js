(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Profile & Hero
  const p = data.profile;
  document.getElementById("brand-name").textContent = p.name;
  document.getElementById("hero-role").textContent = `${p.role}, ${p.location}`;
  document.getElementById("hero-headline").textContent = p.headline;
  document.getElementById("hero-summary").textContent = p.summary;
  document.getElementById("header-cv").href = p.cvPdf;
  document.getElementById("hero-cv").href = p.cvPdf;
  document.getElementById("hero-linkedin").href = p.linkedin;
  document.getElementById("contact-linkedin").href = p.linkedin;
  document.getElementById("contact-email").href = `mailto:${p.email}`;
  document.getElementById("contact-email").textContent = `Email ${p.email}`;
  document.getElementById("footer-copy").textContent = `${p.name} — Roblox Game Developer`;

  document.getElementById("stats-row").innerHTML = p.stats
    .map(
      (st) => `
      <div>
        <div class="stat-value">${esc(st.value)}</div>
        <div class="stat-label">${esc(st.label)}</div>
      </div>`
    )
    .join("");

  // Copy Discord buttons
  const setupCopy = (btnId) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const baseLabel = `Copy Discord: ${p.discord}`;
    btn.textContent = baseLabel;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(p.discord);
        btn.textContent = `Copied: ${p.discord}`;
        setTimeout(() => {
          btn.textContent = baseLabel;
        }, 1800);
      } catch {
        btn.textContent = `Discord: ${p.discord}`;
      }
    });
  };
  setupCopy("copy-discord-btn");
  setupCopy("contact-discord-btn");

  // Flagship stage
  const f = data.flagship;
  document.getElementById("flagship-stage").innerHTML = `
    <div class="stage-media">
      <img src="${esc(f.thumbnail)}" alt="${esc(f.title)} on Roblox" />
      <span class="stage-badge">${esc(f.visits)}</span>
    </div>
    <div class="stage-body">
      <div class="stage-head">
        <h2 class="stage-title">${esc(f.title)}</h2>
        <span class="stage-studio">${esc(f.role)}, ${esc(f.studio)}</span>
      </div>
      <p class="stage-desc">${esc(f.built)}</p>
      <div class="stage-foot">
        <div class="stage-tags">
          ${f.tags.map((t) => `<span class="stage-tag">${esc(t)}</span>`).join("")}
        </div>
        <a class="btn btn-ghost-dark" href="${esc(f.url)}" target="_blank" rel="noopener">
          Play on Roblox
        </a>
      </div>
    </div>
  `;

  // Game cards grouped by studio (newest to oldest) + Studio Filters
  const studios = data.studioOrder || [];
  const filterOptions = ["All", ...studios.map((s) => s.id)];
  let activeFilter = "All";

  const renderCard = (g) => {
    const media = g.thumbnail
      ? `<img src="${esc(g.thumbnail)}" alt="${esc(g.title)} thumbnail" loading="lazy" />`
      : `<div class="thumb-placeholder"><strong>${esc(g.title)}</strong><span>Thumbnail placeholder — edit in data.js</span></div>`;

    const action = g.url
      ? `<a class="game-link" href="${esc(g.url)}" target="_blank" rel="noopener">Play on Roblox</a>`
      : `<span class="game-note">Edit link in data.js</span>`;

    return `
      <article class="game-card">
        <div class="game-thumb">
          ${media}
          <span class="visits-pill">${esc(g.visits)}</span>
        </div>
        <div class="game-content">
          <div class="game-meta">
            <span>${esc(g.studio)}</span>
            <span>${esc(g.period)}</span>
          </div>
          <h3 class="game-title">${esc(g.title)}</h3>
          <p class="game-built">${esc(g.built)}</p>
          <div class="game-tags">
            ${g.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="game-footer">
            <span>${esc(g.role)}</span>
            ${action}
          </div>
        </div>
      </article>
    `;
  };

  const renderGames = () => {
    const featuredEl = document.getElementById("games-featured");
    const gridEl = document.getElementById("games-grid");
    featuredEl.style.display = "none";
    featuredEl.innerHTML = "";
    gridEl.className = "studio-groups";

    const visibleStudios =
      activeFilter === "All"
        ? studios
        : studios.filter((s) => s.id === activeFilter);

    gridEl.innerHTML = visibleStudios
      .map((st) => {
        const items = data.games.filter((g) => g.studioGroup === st.id);
        if (!items.length) return "";
        const colsClass = items.length === 2 ? "games-grid games-grid--two" : "games-grid";
        return `
          <div class="studio-group">
            <div class="studio-group-head">
              <h3>${esc(st.label)}</h3>
              <span class="studio-group-meta">${esc(st.role)}, ${esc(st.period)}</span>
            </div>
            <div class="${colsClass}">
              ${items.map(renderCard).join("")}
            </div>
          </div>
        `;
      })
      .join("");
  };

  const filtersEl = document.getElementById("game-filters");
  const renderFilters = () => {
    filtersEl.innerHTML = filterOptions
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeFilter ? "is-active" : ""}"
          role="tab"
          aria-selected="${cat === activeFilter}"
          data-filter="${esc(cat)}"
        >${esc(cat)}</button>`
      )
      .join("");

    filtersEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderGames();
      });
    });
  };
  renderFilters();
  renderGames();

  // Systems
  document.getElementById("systems-grid").innerHTML = data.systems
    .map(
      (s) => `
      <div class="system-item">
        <span class="system-metric">${esc(s.metric)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
      </div>`
    )
    .join("");

  // Other Unity / Android / Web projects
  document.getElementById("other-projects").innerHTML = data.otherProjects
    .map(
      (o) => `
      <article class="other-card">
        <div class="other-head">
          <h3>${esc(o.title)}</h3>
          ${o.url ? `<a class="game-link" href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.linkLabel || "View project")}</a>` : ""}
        </div>
        <div class="other-stack">${esc(o.stack)} · ${esc(o.period)}</div>
        <p>${esc(o.description)}</p>
      </article>`
    )
    .join("");

  // Experience
  document.getElementById("experience-list").innerHTML = data.experience
    .map(
      (e) => `
      <article class="exp-row">
        <div class="exp-top">
          <h3 class="exp-company">${esc(e.company)}</h3>
          <span class="exp-period">${esc(e.period)} · ${esc(e.location)}</span>
        </div>
        <div class="exp-role">${esc(e.role)}</div>
        <ul class="exp-list">
          ${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  // Education
  const ed = data.education;
  document.getElementById("education-panel").innerHTML = `
    <h3>Education</h3>
    <div style="font-weight: 700; margin-bottom: 2px;">${esc(ed.degree)}</div>
    <div style="color: var(--ink-muted); font-size: 0.92rem;">${esc(ed.school)} · ${esc(ed.location)}</div>
    <div style="color: var(--ink-soft); font-size: 0.86rem; margin-top: 4px;">${esc(ed.period)} · ${esc(ed.gpa)}</div>
  `;

  // Skills
  document.getElementById("skills-panel").innerHTML = `
    <h3>Technical stack</h3>
    ${data.skills
      .map(
        (sg) => `
        <div class="skill-group">
          <div class="skill-group-name">${esc(sg.group)}</div>
          <div class="skill-pills">
            ${sg.items.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("")}
  `;
})();
