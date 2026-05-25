(function () {
  const STORAGE_KEY = "pm-excellence-progress";
  const TOTAL = PM_CURRICULUM.sessions.length;

  let progress = loadProgress();
  let activeFilter = "all";
  let currentSessionId = null;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { completed: [], startedAt: new Date().toISOString() };
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function getNextAvailableDay() {
    if (progress.completed.length === 0) return 1;
    const max = Math.max(...progress.completed);
    return Math.min(max + 1, TOTAL);
  }

  function isUnlocked(session) {
    if (session.day === 1) return true;
    return progress.completed.includes(session.day - 1);
  }

  function isCompleted(session) {
    return progress.completed.includes(session.day);
  }

  function isToday(session) {
    return session.day === getNextAvailableDay() && !isCompleted(session);
  }

  function renderPhases() {
    const grid = document.getElementById("phases-grid");
    if (!grid) return;
    grid.innerHTML = PM_CURRICULUM.phases
      .map(
        (p) => `
      <article class="phase-card">
        <p class="phase-range">${p.range}</p>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
      </article>`
      )
      .join("");
  }

  function renderTools() {
    const grid = document.getElementById("tools-grid");
    if (!grid) return;
    grid.innerHTML = PM_CURRICULUM.tools
      .map(
        (t) => `
      <article class="tool-card">
        <div class="tool-icon" style="background:${t.color}">${t.abbr}</div>
        <h3>${t.name}</h3>
        <p>${t.focus}</p>
        <p class="tool-sessions">${t.sessions}</p>
      </article>`
      )
      .join("");
  }

  function renderCerts() {
    const grid = document.getElementById("certs-grid");
    if (!grid) return;
    grid.innerHTML = PM_CURRICULUM.certifications
      .map(
        (c) => `
      <article class="cert-card">
        <span class="cert-badge">${c.org}</span>
        <h3>${c.name}</h3>
        <p>${c.description}</p>
        <div class="cert-meta">
          <span class="cert-tag">${c.sessions}</span>
          ${c.tags.map((tag) => `<span class="cert-tag">${tag}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function updateProgressUI() {
    const count = progress.completed.length;
    const pct = Math.round((count / TOTAL) * 100);
    const pctEl = document.getElementById("progress-percent");
    const fill = document.getElementById("progress-fill");
    const bar = document.getElementById("progress-bar");
    const detail = document.getElementById("progress-detail");

    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fill) fill.style.width = `${pct}%`;
    if (bar) {
      bar.setAttribute("aria-valuenow", String(pct));
    }
    if (detail) {
      const next = getNextAvailableDay();
      if (count >= TOTAL) {
        detail.textContent = "Félicitations — parcours terminé !";
      } else {
        detail.textContent = `Séance ${count} sur ${TOTAL} · Prochaine : jour ${next}`;
      }
    }
  }

  function renderSessions() {
    const list = document.getElementById("session-list");
    if (!list) return;

    const filtered = PM_CURRICULUM.sessions.filter((s) => {
      if (activeFilter === "all") return true;
      return s.category === activeFilter;
    });

    list.innerHTML = filtered
      .map((session) => {
        const unlocked = isUnlocked(session);
        const completed = isCompleted(session);
        const today = isToday(session);

        let status = "locked";
        let statusLabel = "Verrouillée";
        if (completed) {
          status = "done";
          statusLabel = "Terminée";
        } else if (unlocked) {
          status = "available";
          statusLabel = today ? "Aujourd'hui" : "Disponible";
        }

        const classes = [
          "session-item",
          completed ? "completed" : "",
          today ? "today" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return `
        <button type="button" class="${classes}"
          data-session-id="${session.id}"
          ${unlocked ? "" : "disabled"}
          role="listitem">
          <span class="session-day">${session.day}</span>
          <div class="session-info">
            <h4>${session.title}</h4>
            <p>${session.duration} · ${categoryLabel(session.category)}</p>
          </div>
          <span class="session-status ${status}">${statusLabel}</span>
        </button>`;
      })
      .join("");

    list.querySelectorAll("[data-session-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.sessionId);
        openSession(id);
      });
    });
  }

  function categoryLabel(cat) {
    const labels = {
      fundamentals: "Fondamentaux",
      tools: "Outils",
      agile: "Agile & Scrum",
      cert: "Certification",
    };
    return labels[cat] || cat;
  }

  function openSession(id) {
    const session = PM_CURRICULUM.sessions.find((s) => s.id === id);
    if (!session || !isUnlocked(session)) return;

    currentSessionId = id;
    const modal = document.getElementById("session-modal");
    const dayEl = document.getElementById("modal-day");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const completeBtn = document.getElementById("modal-complete-btn");

    dayEl.textContent = `Séance ${session.day} · ${session.duration}`;
    titleEl.textContent = session.title;

    const toolLine = session.tool
      ? `<p><strong>Outil :</strong> ${toolToLabel(session.tool)}</p>`
      : "";
    const certLine = session.cert
      ? `<p><strong>Certification :</strong> ${session.cert.toUpperCase()}</p>`
      : "";

    bodyEl.innerHTML = `
      ${toolLine}${certLine}
      <p>${session.summary}</p>
      <h4>Objectifs</h4>
      <ul>${session.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
      ${session.content
        .map(
          (block) => `
        <h4>${block.heading}</h4>
        <p>${block.text}</p>`
        )
        .join("")}
      <div class="exercise-box">
        <h4>Exercice du jour</h4>
        <p>${session.exercise}</p>
      </div>`;

    if (isCompleted(session)) {
      completeBtn.textContent = "Séance déjà terminée";
      completeBtn.disabled = true;
    } else {
      completeBtn.textContent = "Marquer comme terminée";
      completeBtn.disabled = false;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function toolToLabel(tool) {
    const t = PM_CURRICULUM.tools.find((x) => x.id === tool);
    return t ? t.name : tool;
  }

  function closeModal() {
    const modal = document.getElementById("session-modal");
    modal.hidden = true;
    document.body.style.overflow = "";
    currentSessionId = null;
  }

  function completeSession() {
    if (!currentSessionId) return;
    if (!progress.completed.includes(currentSessionId)) {
      progress.completed.push(currentSessionId);
      progress.completed.sort((a, b) => a - b);
      saveProgress();
    }
    closeModal();
    updateProgressUI();
    renderSessions();
  }

  function scrollToPlatform() {
    document.getElementById("plateforme")?.scrollIntoView({ behavior: "smooth" });
  }

  function openTodaySession() {
    scrollToPlatform();
    const nextDay = getNextAvailableDay();
    const session = PM_CURRICULUM.sessions.find((s) => s.day === nextDay);
    if (session && isUnlocked(session)) {
      setTimeout(() => openSession(session.id), 400);
    }
  }

  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");
    toggle?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function initFilters() {
    document.querySelectorAll(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderSessions();
      });
    });
  }

  function initActions() {
    document.querySelectorAll('[data-action="start-training"]').forEach((el) => {
      el.addEventListener("click", openTodaySession);
    });
    document.querySelectorAll('[data-action="open-today"]').forEach((el) => {
      el.addEventListener("click", openTodaySession);
    });
    document.querySelectorAll('[data-action="close-modal"]').forEach((el) => {
      el.addEventListener("click", closeModal);
    });
    document
      .getElementById("modal-complete-btn")
      ?.addEventListener("click", completeSession);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function init() {
    renderPhases();
    renderTools();
    renderCerts();
    updateProgressUI();
    renderSessions();
    initNav();
    initFilters();
    initActions();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
