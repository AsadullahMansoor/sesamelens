(function () {
  "use strict";

  const DATA = window.OS_PROJECT_DATA;
  const ENGINE = window.SesameLensEngine;
  const STORAGE_KEY = "opensesame_ai_intern_profile_v1";

  const ICONS = {
    shield: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 1.5 13 3.5v4c0 3.2-2.1 5.8-5 7-2.9-1.2-5-3.8-5-7v-4L8 1.5z"/></svg>',
    trend: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polyline points="2,11 6,7 9,9.5 14,4"/><polyline points="10.5,4 14,4 14,7.5"/></svg>',
    layers: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="8,2 14,5.5 8,9 2,5.5"/><polyline points="2,9 8,12.5 14,9"/></svg>',
    compass: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6"/><polygon points="10.5,5.5 9,9 5.5,10.5 7,7"/></svg>',
    grid: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="5" height="5"/><rect x="9" y="2" width="5" height="5"/><rect x="2" y="9" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/></svg>',
    message: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 3h11v7.5H6l-3.5 3V3z"/></svg>',
    aperture: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.2"/><line x1="8" y1="2" x2="8" y2="5.8"/><line x1="8" y1="10.2" x2="8" y2="14"/></svg>',
    upload: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 10.5V2.5"/><polyline points="4.5,6 8,2.5 11.5,6"/><path d="M2.5 11.5v2h11v-2"/></svg>',
    arrowRight: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><line x1="2.5" y1="8" x2="13" y2="8"/><polyline points="9,4 13,8 9,12"/></svg>'
  };

  const state = {
    profile: loadProfile(),
    selectedTeamIndex: 0,
    selectedRoadmapIndex: 0,
    selectedStackIndex: 0,
    activeDocId: "ai-policy",
    docText: DATA.sampleDocs["ai-policy"].content,
    department: DATA.sampleDocs["ai-policy"].department,
    targetMinutes: DATA.sampleDocs["ai-policy"].minutes,
    targetLanguages: DATA.sampleDocs["ai-policy"].languages,
    hoursPerTopic: 1.8,
    activeTab: "overview",
    lastAnalysis: null,
    rewriteNotice: null,
    uploadError: null,
    quizChoices: {}
  };

  function loadProfile() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return Object.assign({}, DATA.defaultProfile, JSON.parse(saved));
    } catch (_err) {}
    return Object.assign({}, DATA.defaultProfile);
  }

  function saveProfile(profile) {
    state.profile = profile;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (_err) {}
    renderProfile();
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderProfile() {
    const p = state.profile;
    const isDraft = p.isDraft || [p.name, p.school, p.term, p.email, p.q1Summary, p.q1NextStep, p.q2StrengthTitle, p.q2StarS, p.q2StarT, p.q2StarA, p.q2StarR, p.q3Motivation].some((value) => !value || /\[(?:your|replace|draft)/i.test(value));
    setText("profileName", p.name);
    setText("profileSchool", `${p.school} · ${p.term}`);
    setText("q1SummaryText", p.q1Summary);
    setText("q1NextStepText", p.q1NextStep);
    setText("q2StrengthTitleText", p.q2StrengthTitle);
    setText("q2StarSText", p.q2StarS);
    setText("q2StarTText", p.q2StarT);
    setText("q2StarAText", p.q2StarA);
    setText("q2StarRText", p.q2StarR);
    setText("q3MotivationText", p.q3Motivation);
    setText("footerOwner", `${p.name} · OpenSesame AI Intern Creative Project`);

    const mailLink = document.getElementById("profileEmailLink");
    if (mailLink) {
      mailLink.href = `mailto:${p.email}`;
      mailLink.textContent = p.email;
    }
    const liLink = document.getElementById("profileLinkedInLink");
    if (liLink) liLink.href = p.linkedin || "#";
    const ghLink = document.getElementById("profileGitHubLink");
    if (ghLink) ghLink.href = p.github || "#";

    document.querySelectorAll(".js-draft-badge").forEach((el) => {
      el.style.display = isDraft ? "" : "none";
    });
  }

  /* Optical Calibration Lens (Hero memorable element) */
  function initHeroLens() {
    const frame = document.getElementById("heroLens");
    const viewport = document.getElementById("lensViewport");
    const slider = document.getElementById("lensSlider");
    const pctEl = document.getElementById("lensPct");
    const readout = document.getElementById("lensReadout");
    if (!frame || !viewport || !slider) return;

    function updatePos(rawPct) {
      const pct = Math.max(0, Math.min(100, Math.round(rawPct)));
      frame.style.setProperty("--lens-pos", `${pct}%`);
      slider.value = String(pct);
      if (pctEl) pctEl.textContent = `${pct}%`;
      // As divider moves LEFT, more of the clarified right layer is revealed
      const revealed = 100 - pct;
      const items = Math.max(0, Math.min(5, Math.round((revealed / 100) * 5)));
      if (readout) readout.textContent = `${items} / 5 issues clarified`;
    }

    let dragging = false;
    function moveFromClientX(clientX) {
      const rect = viewport.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      updatePos(pct);
    }

    viewport.addEventListener("pointerdown", (e) => {
      dragging = true;
      viewport.setPointerCapture?.(e.pointerId);
      moveFromClientX(e.clientX);
    });
    viewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moveFromClientX(e.clientX);
    });
    viewport.addEventListener("pointerup", () => { dragging = false; });
    viewport.addEventListener("pointercancel", () => { dragging = false; });
    slider.addEventListener("input", () => updatePos(Number(slider.value)));

    updatePos(40);
  }

  /* Mobile Menu */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* Drawer */
  function openDrawer() {
    const p = state.profile;
    document.getElementById("inpName").value = p.name;
    document.getElementById("inpHeadline").value = p.headline;
    document.getElementById("inpSchool").value = p.school;
    document.getElementById("inpTerm").value = p.term;
    document.getElementById("inpEmail").value = p.email;
    document.getElementById("inpLinkedIn").value = p.linkedin;
    document.getElementById("inpGitHub").value = p.github;
    document.getElementById("inpQ1").value = p.q1Summary;
    document.getElementById("inpQ1Next").value = p.q1NextStep;
    document.getElementById("inpStrengthTitle").value = p.q2StrengthTitle;
    document.getElementById("inpStarS").value = p.q2StarS;
    document.getElementById("inpStarT").value = p.q2StarT;
    document.getElementById("inpStarA").value = p.q2StarA;
    document.getElementById("inpStarR").value = p.q2StarR;
    document.getElementById("inpQ3").value = p.q3Motivation;
    document.getElementById("drawerBackdrop").classList.add("open");
    document.getElementById("profileDrawer").classList.add("open");
    document.getElementById("inpName").focus();
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").classList.remove("open");
    document.getElementById("profileDrawer").classList.remove("open");
  }

  /* Q1 Teams */
  function renderTeams() {
    const chipBox = document.getElementById("teamChips");
    const detailBox = document.getElementById("teamDetail");
    if (!chipBox || !detailBox) return;

    chipBox.innerHTML = DATA.teams
      .map((t, i) => {
        const cls = [
          "team-btn",
          t.primary ? "primary-team" : "",
          i === state.selectedTeamIndex ? "active" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-team-idx="${i}">${ENGINE.escapeHtml(t.name)}</button>`;
      })
      .join("");

    const sel = DATA.teams[state.selectedTeamIndex];
    const ideasHtml = sel.internIdeas
      ? `<ul class="clean-list" style="margin-top:16px;">${sel.internIdeas.map((x) => `<li>${ENGINE.escapeHtml(x)}</li>`).join("")}</ul>`
      : "";

    detailBox.innerHTML = `
      <div class="mono" style="color:${sel.primary ? "var(--pine)" : "var(--graphite)"};font-size:0.875rem;margin-bottom:8px;">${ENGINE.escapeHtml(sel.group)}</div>
      <h3>${ENGINE.escapeHtml(sel.name)}</h3>
      <p style="margin-top:8px;color:var(--graphite);">${ENGINE.escapeHtml(sel.focus)}</p>
      <p style="margin-top:16px;"><strong style="color:var(--ink);">AI &amp; Data Ops connection:</strong> ${ENGINE.escapeHtml(sel.collab)}</p>
      ${ideasHtml}
    `;

    chipBox.querySelectorAll("[data-team-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedTeamIndex = Number(btn.getAttribute("data-team-idx"));
        renderTeams();
      });
    });
  }

  /* Q1 Roadmap */
  function renderRoadmap() {
    const tabsBox = document.getElementById("roadmapTabs");
    const panelBox = document.getElementById("roadmapPanel");
    if (!tabsBox || !panelBox) return;

    tabsBox.innerHTML = DATA.roadmap
      .map(
        (r, i) => `
      <button type="button" class="roadmap-step ${i === state.selectedRoadmapIndex ? "active" : ""}" data-road-idx="${i}">
        <span class="r-phase">${ENGINE.escapeHtml(r.phase)} · ${ENGINE.escapeHtml(r.badge)}</span>
        <span class="r-title">${ENGINE.escapeHtml(r.title)}</span>
      </button>`
      )
      .join("");

    const sel = DATA.roadmap[state.selectedRoadmapIndex];
    panelBox.innerHTML = `
      <h3>${ENGINE.escapeHtml(sel.phase)} — ${ENGINE.escapeHtml(sel.title)}</h3>
      <ul class="clean-list">${sel.deliverables.map((d) => `<li>${ENGINE.escapeHtml(d)}</li>`).join("")}</ul>
      <p class="mono" style="margin-top:16px;color:var(--pine);font-size:0.875rem;">${ENGINE.escapeHtml(sel.output)}</p>
    `;

    tabsBox.querySelectorAll("[data-road-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedRoadmapIndex = Number(btn.getAttribute("data-road-idx"));
        renderRoadmap();
      });
    });
  }

  /* Q2 Values Ledger */
  function renderValues() {
    const box = document.getElementById("valuesGrid");
    if (!box) return;
    box.innerHTML = DATA.values
      .map(
        (v) => `
      <article class="value-row ${v.core ? "is-core" : ""}">
        <div>
          <div class="value-title">${ICONS[v.icon] || ""}<span>${ENGINE.escapeHtml(v.name)}</span></div>
          ${v.core ? '<div class="value-meta">Core value</div>' : ""}
        </div>
        <p>${ENGINE.escapeHtml(v.how)}</p>
        <p style="color:var(--graphite);"><strong style="color:var(--ink);">In SesameLens:</strong> ${ENGINE.escapeHtml(v.proof)}</p>
      </article>`
      )
      .join("");
  }

  /* Q2 6-Layer Stack */
  function renderReliabilityStack() {
    const listBox = document.getElementById("stackButtons");
    const detailBox = document.getElementById("stackDetail");
    if (!listBox || !detailBox) return;

    listBox.innerHTML = DATA.reliabilityStack
      .map(
        (s, i) => `
      <button type="button" class="stack-btn ${i === state.selectedStackIndex ? "active" : ""}" data-stack-idx="${i}">
        <span>${ENGINE.escapeHtml(s.layer)}</span>
        ${ICONS.arrowRight}
      </button>`
      )
      .join("");

    const sel = DATA.reliabilityStack[state.selectedStackIndex];
    detailBox.innerHTML = `
      <div class="mono" style="color:var(--pine);font-size:0.875rem;margin-bottom:8px;">${ENGINE.escapeHtml(sel.layer)}</div>
      <h3>${ENGINE.escapeHtml(sel.title)}</h3>
      <p style="margin-top:16px;color:var(--graphite);">${ENGINE.escapeHtml(sel.detail)}</p>
    `;

    listBox.querySelectorAll("[data-stack-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedStackIndex = Number(btn.getAttribute("data-stack-idx"));
        renderReliabilityStack();
      });
    });
  }

  /* Charts using strictly the 6-color palette */
  function buildRadarSvg(stages) {
    const cx = 190;
    const cy = 152;
    const maxR = 96;
    const n = stages.length;
    const shortLabels = ["Align", "Discover", "Govern", "Design", "Activate", "Prove", "Scale"];

    const pt = (i, ratio) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
    };

    const gridPolys = [0.25, 0.5, 0.75, 1]
      .map((ratio) => {
        const pts = stages.map((_, i) => pt(i, ratio).map((v) => v.toFixed(1)).join(",")).join(" ");
        return `<polygon points="${pts}" fill="none" stroke="rgba(17,22,24,0.14)" stroke-width="1"/>`;
      })
      .join("");

    const spokes = stages
      .map((_, i) => {
        const [x, y] = pt(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(17,22,24,0.14)" stroke-width="1"/>`;
      })
      .join("");

    const dataPts = stages
      .map((s, i) => pt(i, Math.max(0.06, s.score / 100)).map((v) => v.toFixed(1)).join(","))
      .join(" ");

    const dotsAndLabels = stages
      .map((s, i) => {
        const [dx, dy] = pt(i, Math.max(0.06, s.score / 100));
        const [lx, ly] = pt(i, 1.24);
        const anchor = Math.abs(lx - cx) < 12 ? "middle" : lx > cx ? "start" : "end";
        const dotColor = s.score >= 65 ? "#0E5A4C" : s.score >= 35 ? "#4B585E" : "#B44318";
        return `
          <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.5" fill="${dotColor}" stroke="#FFFFFF" stroke-width="1.5"/>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" font-size="12" font-weight="600" fill="#111618" font-family="Instrument Sans, sans-serif">${shortLabels[i]} ${s.score}</text>
        `;
      })
      .join("");

    return `
      <svg viewBox="0 0 380 304" style="width:100%;max-width:400px;display:block;" role="img" aria-label="7-Stage Workforce Reinvention radar chart">
        ${gridPolys}
        ${spokes}
        <polygon points="${dataPts}" fill="rgba(14,90,76,0.14)" stroke="#0E5A4C" stroke-width="2"/>
        ${dotsAndLabels}
      </svg>`;
  }

  function buildDonutSvg(simonPct, marketPct) {
    const r = 64;
    const c = 2 * Math.PI * r;
    const simonLen = (simonPct / 100) * c;
    const marketLen = (marketPct / 100) * c;
    return `
      <svg viewBox="0 0 180 180" style="width:176px;height:176px;display:block;" role="img" aria-label="Simon ${simonPct}% vs Marketplace ${marketPct}%">
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#F4F6F8" stroke-width="20"/>
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#111618" stroke-width="20"
          stroke-dasharray="${simonLen.toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 90 90)"/>
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#0E5A4C" stroke-width="20"
          stroke-dasharray="${marketLen.toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="${(-simonLen).toFixed(2)}" transform="rotate(-90 90 90)"/>
        <text x="90" y="88" text-anchor="middle" font-size="22" font-weight="600" fill="#111618" font-family="JetBrains Mono, monospace">${simonPct}/${marketPct}</text>
        <text x="90" y="108" text-anchor="middle" font-size="11" fill="#4B585E" font-family="Instrument Sans, sans-serif">Simon / Mkt</text>
      </svg>`;
  }

  function buildArchitectureSvg() {
    return `
      <svg viewBox="0 0 860 132" style="width:100%;height:auto;display:block;" role="img" aria-label="SesameLens processing pipeline">
        <defs>
          <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#111618"/>
          </marker>
        </defs>
        <g font-family="Instrument Sans, Segoe UI, sans-serif">
          <rect x="8" y="20" width="136" height="80" rx="6" fill="#F4F6F8" stroke="rgba(17,22,24,0.28)"/>
          <text x="76" y="54" text-anchor="middle" font-size="13" font-weight="600" fill="#111618">1. Source doc</text>
          <text x="76" y="75" text-anchor="middle" font-size="12" fill="#4B585E">.md or .txt</text>
          <line x1="144" y1="60" x2="174" y2="60" stroke="#111618" stroke-width="1.5" marker-end="url(#arr)"/>

          <rect x="178" y="20" width="144" height="80" rx="6" fill="rgba(180,67,24,0.08)" stroke="#B44318"/>
          <text x="250" y="54" text-anchor="middle" font-size="13" font-weight="600" fill="#B44318">2. Redact gate</text>
          <text x="250" y="75" text-anchor="middle" font-size="12" fill="#111618">6 regex classes</text>
          <line x1="322" y1="60" x2="352" y2="60" stroke="#111618" stroke-width="1.5" marker-end="url(#arr)"/>

          <rect x="356" y="20" width="150" height="80" rx="6" fill="#FFFFFF" stroke="rgba(17,22,24,0.28)"/>
          <text x="431" y="54" text-anchor="middle" font-size="13" font-weight="600" fill="#111618">3. Analyzers</text>
          <text x="431" y="75" text-anchor="middle" font-size="12" fill="#4B585E">7-stage · triage · idioms</text>
          <line x1="506" y1="60" x2="536" y2="60" stroke="#111618" stroke-width="1.5" marker-end="url(#arr)"/>

          <rect x="540" y="20" width="144" height="80" rx="6" fill="rgba(14,90,76,0.08)" stroke="#0E5A4C"/>
          <text x="612" y="54" text-anchor="middle" font-size="13" font-weight="600" fill="#0E5A4C">4. Schema + eval</text>
          <text x="612" y="75" text-anchor="middle" font-size="12" fill="#111618">sesamelens.v1</text>
          <line x1="684" y1="60" x2="714" y2="60" stroke="#111618" stroke-width="1.5" marker-end="url(#arr)"/>

          <rect x="718" y="20" width="134" height="80" rx="6" fill="#111618"/>
          <text x="785" y="54" text-anchor="middle" font-size="13" font-weight="600" fill="#FFFFFF">5. Human + v2</text>
          <text x="785" y="75" text-anchor="middle" font-size="12" fill="#F4F6F8">Simon &amp; Claude</text>
        </g>
        <text x="8" y="122" font-size="12" fill="#4B585E" font-family="JetBrains Mono, monospace">Steps 1–4 run locally today with zero external API calls.</text>
      </svg>`;
  }

  /* Workbench error / loading helpers */
  function showUploadError(msg) {
    state.uploadError = msg;
    const box = document.getElementById("wbError");
    if (!box) return;
    if (!msg) {
      box.style.display = "none";
      box.textContent = "";
      return;
    }
    box.style.display = "flex";
    box.innerHTML = `<span><strong>Could not load file:</strong> ${ENGINE.escapeHtml(msg)}</span><button type="button" class="btn-link" id="btnDismissErr" style="min-height:32px;">Dismiss</button>`;
    document.getElementById("btnDismissErr")?.addEventListener("click", () => showUploadError(null));
  }

  function pulseProgress() {
    const bar = document.getElementById("wbProgress");
    const lbl = document.getElementById("wbStatusLabel");
    if (bar) {
      bar.classList.remove("running");
      void bar.offsetWidth;
      bar.classList.add("running");
      setTimeout(() => bar.classList.remove("running"), 380);
    }
    if (lbl) {
      lbl.textContent = "Analyzing locally…";
      setTimeout(() => {
        lbl.textContent = state.lastAnalysis
          ? `Ready · ${state.lastAnalysis.eval_rubric.score} checks passed`
          : "Waiting for text";
      }, 240);
    }
  }

  function renderSamplePills() {
    const box = document.getElementById("samplePills");
    if (!box) return;
    const docs = Object.values(DATA.sampleDocs);
    box.innerHTML =
      docs
        .map(
          (d) =>
            `<button type="button" class="sample-btn ${state.activeDocId === d.id ? "active" : ""}" data-doc-id="${d.id}">${ENGINE.escapeHtml(d.label)}</button>`
        )
        .join("") +
      `<label class="sample-btn" style="cursor:pointer;">
        ${ICONS.upload}
        <span>Upload .md or .txt</span>
        <input id="docFileUpload" type="file" accept=".md,.txt,text/plain,text/markdown" style="display:none;" />
      </label>`;

    box.querySelectorAll("[data-doc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-doc-id");
        const doc = DATA.sampleDocs[id];
        showUploadError(null);
        state.activeDocId = id;
        state.docText = doc.content;
        state.department = doc.department;
        state.targetMinutes = doc.minutes;
        state.targetLanguages = doc.languages;
        state.rewriteNotice = null;
        state.quizChoices = {};
        syncWorkbenchInputs();
        runAnalysis(true);
      });
    });

    const upload = document.getElementById("docFileUpload");
    if (upload) {
      upload.addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const okExt = /\.(md|txt|markdown)$/i.test(file.name);
        if (!okExt) {
          showUploadError(`"${file.name}" is not a .md or .txt file. Choose a plain text document.`);
          ev.target.value = "";
          return;
        }
        if (file.size > 500 * 1024) {
          showUploadError(`"${file.name}" is larger than 500 KB. Paste an excerpt instead.`);
          ev.target.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onerror = () => showUploadError("Browser could not read that file. Try pasting the text directly.");
        reader.onload = () => {
          const content = String(reader.result || "");
          if (!content.trim()) {
            showUploadError(`"${file.name}" is empty.`);
            return;
          }
          showUploadError(null);
          state.activeDocId = "custom";
          state.docText = content;
          state.rewriteNotice = null;
          state.quizChoices = {};
          syncWorkbenchInputs();
          runAnalysis(true);
        };
        reader.readAsText(file);
      });
    }
  }

  function syncWorkbenchInputs() {
    const ta = document.getElementById("docTextarea");
    if (ta && ta.value !== state.docText) ta.value = state.docText;
    const dept = document.getElementById("paramDept");
    if (dept) dept.value = state.department;
    const mins = document.getElementById("paramMinutes");
    if (mins) mins.value = String(state.targetMinutes);
    setText("valMinutes", `${state.targetMinutes} min`);
    const langs = document.getElementById("paramLanguages");
    if (langs) langs.value = String(state.targetLanguages);
    setText("valLanguages", `${state.targetLanguages} langs`);
    const hpt = document.getElementById("paramHoursPerTopic");
    if (hpt) hpt.value = String(state.hoursPerTopic);
    setText("valHoursPerTopic", `${state.hoursPerTopic.toFixed(1)} hrs`);
    renderSamplePills();
  }

  function runAnalysis(animate) {
    if (!state.docText.trim()) {
      state.lastAnalysis = null;
      renderOutputTab();
      setText("wbStatusLabel", "Waiting for text");
      return;
    }
    state.lastAnalysis = ENGINE.analyzeDocument(state.docText, {
      targetMinutes: state.targetMinutes,
      targetLanguages: state.targetLanguages,
      department: state.department,
      hoursPerTopic: state.hoursPerTopic
    });
    if (animate) pulseProgress();
    else setText("wbStatusLabel", `Ready · ${state.lastAnalysis.eval_rubric.score} checks passed`);
    renderOutputTab();
  }

  function renderOutputTab() {
    const body = document.getElementById("outputBody");
    if (!body) return;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-tab") === state.activeTab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (!state.lastAnalysis) {
      body.innerHTML = `
        <div class="empty-state">
          <h3>No document text to inspect</h3>
          <p>Paste a Markdown or plain-text policy above, upload a file, or load one of the four enterprise sample documents to run the pre-flight check.</p>
          <button type="button" class="btn btn-primary" id="btnRestoreSample">Load AI Acceptable Use Policy</button>
        </div>`;
      document.getElementById("btnRestoreSample")?.addEventListener("click", () => {
        const doc = DATA.sampleDocs["ai-policy"];
        state.activeDocId = "ai-policy";
        state.docText = doc.content;
        state.department = doc.department;
        state.targetMinutes = doc.minutes;
        state.targetLanguages = doc.languages;
        syncWorkbenchInputs();
        runAnalysis(true);
      });
      return;
    }

    const res = state.lastAnalysis;
    const pii = res.data_governance_pii;
    const triage = res.build_vs_buy_triage;
    const loc = res.localization_audit;
    const ev = res.eval_rubric;

    if (state.activeTab === "overview") {
      const notice = state.rewriteNotice
        ? `<div class="status-bar"><span>${ENGINE.escapeHtml(state.rewriteNotice)}</span></div>`
        : "";
      body.innerHTML = `
        ${notice}
        <div class="metrics-ledger">
          <div class="metric-item">
            <div class="m-val">${ENGINE.escapeHtml(ev.score)}</div>
            <div class="m-label">Eval gate</div>
            <div class="m-sub">${ev.pass_rate_percent}% checks passing</div>
          </div>
          <div class="metric-item">
            <div class="m-val">${pii.total_sensitive_tokens}</div>
            <div class="m-label">PII tokens masked</div>
            <div class="m-sub">${pii.findings.length} risk categor${pii.findings.length === 1 ? "y" : "ies"}</div>
          </div>
          <div class="metric-item">
            <div class="m-val">${triage.recommended_split_percent.build_custom_in_simon}/${triage.recommended_split_percent.source_from_marketplace}</div>
            <div class="m-label">Simon / Marketplace</div>
            <div class="m-sub">Est. ${triage.estimated_sme_hours_saved} hrs saved</div>
          </div>
          <div class="metric-item">
            <div class="m-val">${loc.readiness_score}/100</div>
            <div class="m-label">Translation ready</div>
            <div class="m-sub">${loc.target_languages} langs · ${loc.idiom_flags.length} idioms</div>
          </div>
        </div>

        <div class="split-2" style="margin-bottom:40px;">
          <div>
            <h3>${ENGINE.escapeHtml(res.document.title)}</h3>
            <p style="color:var(--graphite);margin-top:8px;">
              ${res.document.word_count} words across ${res.document.section_count} section(s). Analyzed for <strong>${ENGINE.escapeHtml(res.document.department)}</strong> using schema <code class="mono">${ENGINE.escapeHtml(res.schema_version)}</code>.
            </p>
          </div>
          <div>
            <h3>Recommended next step</h3>
            <p style="color:var(--graphite);margin-top:8px;">
              ${loc.idiom_flags.length > 0
                ? `Open the Localization tab to rewrite ${loc.idiom_flags.length} English idiom(s) before translating into ${loc.target_languages} languages.`
                : `All flagged idioms are cleared. Export the Simon blueprint or test the grounded policy quiz.`}
            </p>
            <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:8px;">
              <button type="button" class="btn-link js-jump-tab" data-jump="pii">Inspect redaction diff</button>
              <button type="button" class="btn-link js-jump-tab" data-jump="localization">Review localization</button>
            </div>
          </div>
        </div>

        <h3 style="margin-bottom:16px;">Eight-point evaluation rubric</h3>
        <div class="ledger">
          ${ev.checks
            .map(
              (c) => `
            <div class="ledger-row status-col">
              <span class="state-text ${c.passed ? "" : "warn"}">${c.passed ? "PASS" : "REVIEW"}</span>
              <div>
                <div style="font-weight:600;color:var(--ink);">${ENGINE.escapeHtml(c.criterion)}</div>
                <div style="color:var(--graphite);font-size:0.9375rem;">${ENGINE.escapeHtml(c.detail)}</div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      `;
      body.querySelectorAll(".js-jump-tab").forEach((b) =>
        b.addEventListener("click", () => {
          state.activeTab = b.getAttribute("data-jump");
          renderOutputTab();
        })
      );
      return;
    }

    if (state.activeTab === "pii") {
      const chips =
        pii.findings.length === 0
          ? `<span class="plain-tag ok">No pattern-matched sensitive tokens found</span>`
          : pii.findings
              .map(
                (f) =>
                  `<span class="plain-tag ${f.severity === "critical" || f.severity === "high" ? "risk" : ""}">${ENGINE.escapeHtml(f.category)}: ${f.count} (${ENGINE.escapeHtml(f.severity)})</span>`
              )
              .join("");

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:16px;">
          <div>
            <h3>Pre-flight PII and secret redaction</h3>
            <p style="color:var(--graphite);margin-top:8px;">This local pattern scan can miss sensitive information. Review the full output before sharing or using it with an AI service.</p>
          </div>
          <button type="button" class="btn btn-secondary" id="btnCopyRedacted">Copy redacted text</button>
        </div>
        <div class="tag-list">${chips}</div>
        <div class="diff-grid">
          <div class="diff-pane is-raw">
            <div class="diff-head"><span>Raw source</span><span class="mono" style="color:var(--vermilion);">${pii.total_sensitive_tokens} flagged</span></div>
            <pre class="diff-pre">${ENGINE.highlightRawPiiHtml(res._internal.raw_text)}</pre>
          </div>
          <div class="diff-pane is-safe">
            <div class="diff-head"><span>Redacted payload</span><span class="mono" style="color:var(--pine);">Masked</span></div>
            <pre class="diff-pre">${ENGINE.highlightRedactedHtml(res._internal.redacted_text)}</pre>
          </div>
        </div>
      `;
      const copyBtn = document.getElementById("btnCopyRedacted");
      copyBtn?.addEventListener("click", () => {
        if (navigator.clipboard) navigator.clipboard.writeText(res._internal.redacted_text).catch(() => {});
        copyBtn.textContent = "Copied redacted text";
        setTimeout(() => (copyBtn.textContent = "Copy redacted text"), 1800);
      });
      return;
    }

    if (state.activeTab === "stages") {
      const stages = res.workforce_reinvention_7_stages;
      body.innerHTML = `
        <div class="split-2">
          <div>
            <h3 style="margin-bottom:8px;">Workforce Reinvention coverage</h3>
            <p style="color:var(--graphite);margin-bottom:24px;">Solid pine indicates strong (65+), graphite partial (35–64), vermilion gap (&lt;35).</p>
            ${buildRadarSvg(stages)}
          </div>
          <div class="ledger">
            ${stages
              .map((s) => {
                const cls = s.status === "strong" ? "" : s.status === "partial" ? "partial" : "gap";
                const tip =
                  s.status !== "strong" && DATA.stageMeta[s.stage]
                    ? `<p style="margin-top:8px;color:var(--vermilion);font-size:0.9375rem;">Strengthen: ${ENGINE.escapeHtml(DATA.stageMeta[s.stage].tip)}</p>`
                    : "";
                const signals = s.matched_signals.length
                  ? `Signals: ${s.matched_signals.map((x) => `<code>${ENGINE.escapeHtml(x)}</code>`).join(", ")}`
                  : "No matching signals detected.";
                return `
                <div class="ledger-row">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
                    <strong>${ENGINE.escapeHtml(s.stage)}</strong>
                    <span class="mono" style="font-size:0.875rem;color:var(--graphite);">${s.score}/100 (${ENGINE.escapeHtml(s.status)})</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill ${cls}" style="width:${s.score}%"></div></div>
                  <div style="font-size:0.875rem;color:var(--graphite);">${signals}</div>
                  ${tip}
                </div>`;
              })
              .join("")}
          </div>
        </div>
      `;
      return;
    }

    if (state.activeTab === "triage") {
      const split = triage.recommended_split_percent;
      body.innerHTML = `
        <div class="split-2" style="margin-bottom:40px;align-items:center;">
          <div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;">
            ${buildDonutSvg(split.build_custom_in_simon, split.source_from_marketplace)}
            <div>
              <h3>Build custom vs. source</h3>
              <p style="color:var(--graphite);margin-top:8px;">Keep company-specific rules in Simon and pull universal foundations from the 65,000+ Marketplace.</p>
              <div class="mono" style="margin-top:16px;display:grid;gap:4px;font-size:0.9375rem;">
                <div><strong style="color:var(--ink);">${split.build_custom_in_simon}%</strong> Custom in Simon (${triage.simon_custom_modules.length})</div>
                <div><strong style="color:var(--pine);">${split.source_from_marketplace}%</strong> Marketplace (${triage.marketplace_recommendations.length})</div>
              </div>
            </div>
          </div>
          <div class="ruled-block pine-top">
            <div class="mono" style="color:var(--pine);font-size:0.875rem;">Transparent planning heuristic</div>
            <div class="mono" style="font-size:2.25rem;font-weight:600;color:var(--ink);margin:8px 0;">${triage.estimated_sme_hours_saved} hrs saved</div>
            <p style="color:var(--graphite);">Formula: <code>${triage.marketplace_recommendations.length} topics × ${triage.hours_per_topic_assumption.toFixed(1)} hrs/topic</code>. Adjust the slider above to test conservative assumptions.</p>
          </div>
        </div>
        <div class="split-2">
          <div>
            <h3 style="margin-bottom:16px;">Custom in Simon</h3>
            <div class="ledger">
              ${triage.simon_custom_modules
                .map(
                  (m) => `
                <div class="ledger-row">
                  <div style="display:flex;justify-content:space-between;gap:8px;">
                    <strong>${ENGINE.escapeHtml(m.section_title)}</strong>
                    <span class="mono" style="font-size:0.875rem;color:var(--graphite);">${m.word_count}w</span>
                  </div>
                  <p style="color:var(--graphite);font-size:0.9375rem;">${ENGINE.escapeHtml(m.reason)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div>
            <h3 style="margin-bottom:16px;">Source from Marketplace</h3>
            <div class="ledger">
              ${
                triage.marketplace_recommendations.length === 0
                  ? `<div class="ledger-row"><p style="color:var(--graphite);">No universal Marketplace topic overlaps detected.</p></div>`
                  : triage.marketplace_recommendations
                      .map(
                        (r) => `
                    <div class="ledger-row">
                      <strong>${ENGINE.escapeHtml(r.topic)}</strong>
                      <div class="mono" style="font-size:0.875rem;color:var(--pine);">${ENGINE.escapeHtml(r.marketplace_category)}</div>
                      <p style="color:var(--graphite);font-size:0.9375rem;">${ENGINE.escapeHtml(r.rationale)}</p>
                    </div>`
                      )
                      .join("")
              }
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (state.activeTab === "localization") {
      body.innerHTML = `
        <div class="split-2" style="margin-bottom:40px;">
          <div class="ruled-block pine-top">
            <div class="mono" style="font-size:2.5rem;font-weight:600;color:${loc.readiness_score >= 75 ? "var(--pine)" : "var(--vermilion)"};line-height:1;">${loc.readiness_score}/100</div>
            <h3 style="margin-top:8px;">Translation readiness for ${loc.target_languages} language(s)</h3>
            <p style="color:var(--graphite);margin-top:8px;">${ENGINE.escapeHtml(loc.translation_effort_note)}</p>
            <div style="margin-top:24px;">
              ${
                loc.idiom_flags.length > 0
                  ? `<button type="button" class="btn btn-primary" id="btnApplyRewrites">Rewrite ${loc.idiom_flags.length} idiom(s) &amp; re-score</button>`
                  : `<span class="plain-tag ok">No flagged English idioms remaining</span>`
              }
            </div>
          </div>
          <div class="ruled-block">
            <h3>Glossary acronyms to define (${loc.acronyms_to_define_in_glossary.length})</h3>
            <p style="color:var(--graphite);margin:8px 0 16px;">Defining acronyms once prevents drift across translated editions in Simon.</p>
            <div class="tag-list">
              ${
                loc.acronyms_to_define_in_glossary.length
                  ? loc.acronyms_to_define_in_glossary.map((a) => `<span class="plain-tag">${ENGINE.escapeHtml(a)}</span>`).join("")
                  : `<span style="color:var(--graphite);">No uncommon acronyms flagged.</span>`
              }
            </div>
          </div>
        </div>
        <div class="split-2">
          <div>
            <h3 style="margin-bottom:16px;">Flagged idioms (${loc.idiom_flags.length})</h3>
            <div class="ledger">
              ${
                loc.idiom_flags.length === 0
                  ? `<div class="ledger-row"><p style="color:var(--pine);">Clean — no English idioms flagged.</p></div>`
                  : loc.idiom_flags
                      .map(
                        (f) => `
                    <div class="ledger-row">
                      <div><strong style="color:var(--vermilion);">"${ENGINE.escapeHtml(f.matched_text)}"</strong> → <strong style="color:var(--pine);">"${ENGINE.escapeHtml(f.suggested_plain_rewrite)}"</strong></div>
                      <p style="color:var(--graphite);font-size:0.9375rem;">Idioms translate poorly across literal machine translation.</p>
                    </div>`
                      )
                      .join("")
              }
            </div>
          </div>
          <div>
            <h3 style="margin-bottom:16px;">Long sentences over 26 words (${loc.long_sentence_count})</h3>
            <div class="ledger">
              ${
                loc.long_sentence_examples.length === 0
                  ? `<div class="ledger-row"><p style="color:var(--pine);">All sentences are concise.</p></div>`
                  : loc.long_sentence_examples
                      .map(
                        (s) => `
                    <div class="ledger-row">
                      <p>${ENGINE.escapeHtml(s)}</p>
                      <span class="mono" style="font-size:0.875rem;color:var(--graphite);">${s.split(/\s+/).filter(Boolean).length} words — split for cleaner captions</span>
                    </div>`
                      )
                      .join("")
              }
            </div>
          </div>
        </div>
      `;

      document.getElementById("btnApplyRewrites")?.addEventListener("click", () => {
        const beforeScore = loc.readiness_score;
        const { updated, count } = ENGINE.applyPlainRewrites(state.docText);
        state.docText = updated;
        state.activeDocId = "custom";
        syncWorkbenchInputs();
        runAnalysis(true);
        const afterScore = state.lastAnalysis.localization_audit.readiness_score;
        const delta = afterScore - beforeScore;
        state.rewriteNotice = `Rewrote ${count} idiom(s): translation readiness moved ${beforeScore} → ${afterScore} (+${delta} pts), eval gate ${state.lastAnalysis.eval_rubric.score}.`;
        renderOutputTab();
      });
      return;
    }

    if (state.activeTab === "blueprint") {
      const segColors = ["#111618", "#0E5A4C", "#4B585E", "#B44318", "#0E5A4C"];
      const mods = res.simon_blueprint.modules;
      const total = mods.reduce((s, m) => s + m.minutes, 0);
      const quiz = res.simon_blueprint.grounded_quiz_items;

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;">
          <div>
            <h3>Simon micro-course timeline (${total} min total)</h3>
            <p style="color:var(--graphite);margin-top:8px;">Balanced automatically to match your duration slider.</p>
          </div>
          <button type="button" class="btn btn-secondary" id="btnDlBlueprintInline">Download blueprint (.md)</button>
        </div>

        <div class="timeline-bar">
          ${mods
            .map(
              (m, i) =>
                `<div class="timeline-seg" style="width:${(m.minutes / total) * 100}%;background:${segColors[i % segColors.length]};" title="Module ${m.module}: ${ENGINE.escapeHtml(m.title)} (${m.minutes} min)">M${m.module} · ${m.minutes}m</div>`
            )
            .join("")}
        </div>

        <div class="ledger" style="margin-bottom:40px;">
          ${mods
            .map(
              (m) => `
            <div class="ledger-row two-col">
              <span class="mono" style="color:var(--pine);">Module ${m.module} · ${m.minutes} min</span>
              <div>
                <strong>${ENGINE.escapeHtml(m.title)}</strong>
                <div style="color:var(--graphite);font-size:0.9375rem;">${ENGINE.escapeHtml(m.delivery)}</div>
              </div>
            </div>`
            )
            .join("")}
        </div>

        <h3 style="margin-bottom:8px;">Grounded knowledge check (${quiz.length} extracted)</h3>
        <p style="color:var(--graphite);margin-bottom:16px;">Select an answer to reveal the verbatim policy sentence behind it.</p>
        ${
          quiz.length === 0
            ? `<p style="color:var(--graphite);">Add explicit policy rules containing <em>must</em>, <em>never</em>, or <em>do not</em> to generate quiz checks.</p>`
            : quiz
                .map((q) => {
                  const chosen = state.quizChoices[q.id];
                  const options = [
                    { key: "correct", text: q.correct_option, isCorrect: true },
                    { key: "d1", text: q.distractors[0], isCorrect: false },
                    { key: "d2", text: q.distractors[1], isCorrect: false }
                  ];
                  return `
                <div class="quiz-block">
                  <div class="quiz-q">${ENGINE.escapeHtml(q.id)}. ${ENGINE.escapeHtml(q.prompt)}</div>
                  ${options
                    .map((o) => {
                      let cls = "quiz-opt";
                      if (chosen) {
                        if (o.isCorrect) cls += " correct";
                        else if (chosen === o.key) cls += " wrong";
                      }
                      return `<button type="button" class="${cls}" data-qid="${ENGINE.escapeHtml(q.id)}" data-opt="${o.key}">${ENGINE.escapeHtml(o.text)}</button>`;
                    })
                    .join("")}
                  ${
                    chosen
                      ? `<div class="quiz-feedback"><strong>${chosen === "correct" ? "Correct." : "Review this rule."}</strong> Source citation: <em>"${ENGINE.escapeHtml(q.source_rule_grounded)}"</em></div>`
                      : ""
                  }
                </div>`;
                })
                .join("")
        }
      `;

      document.getElementById("btnDlBlueprintInline")?.addEventListener("click", () => {
        downloadFile("simon-blueprint.md", ENGINE.renderSimonBlueprintMarkdown(res), "text/markdown;charset=utf-8");
      });
      body.querySelectorAll("[data-qid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.quizChoices[btn.getAttribute("data-qid")] = btn.getAttribute("data-opt");
          renderOutputTab();
        });
      });
      return;
    }

    if (state.activeTab === "architecture") {
      body.innerHTML = `
        <h3 style="margin-bottom:16px;">Deterministic pre-flight before any LLM</h3>
        <div style="margin-bottom:40px;overflow-x:auto;">${buildArchitectureSvg()}</div>
        <div class="split-2" style="margin-bottom:40px;">
          <div class="ruled-block pine-top">
            <h3>Deterministic today (v1)</h3>
            <ul class="clean-list">
              <li>Regex PII and secret masking across 6 severity-tiered classes</li>
              <li>Inflected idiom detection and plain-English rewrites</li>
              <li>Word-boundary 7-stage scoring (no false <code>sla</code> in translation)</li>
              <li>Minute-balanced course outlines and verbatim rule citations</li>
              <li>5/5 Python tests and exact browser JS parity</li>
            </ul>
          </div>
          <div class="ruled-block">
            <h3>Known limits and Claude v2 plan</h3>
            <ul class="clean-list">
              <li>Regex misses free-text names — add NER/Presidio in production</li>
              <li>Keyword matching misses synonyms — upgrade to Marketplace embeddings</li>
              <li>Currency rule flags benign thresholds like <code>$250.00</code></li>
              <li>Plug redacted JSON into Claude for tone adaptation and richer distractors</li>
            </ul>
          </div>
        </div>
        <div style="background:var(--ink);color:var(--glass);padding:24px;border-radius:var(--r-md);">
          <div class="mono" style="color:var(--frost);font-size:0.875rem;margin-bottom:8px;">Post-redaction Claude prompt contract (v2)</div>
          <pre style="margin:0;white-space:pre-wrap;font-size:0.875rem;line-height:1.65;color:var(--glass);">You are an instructional design assistant for OpenSesame Simon.
Input is versioned structured JSON (sesamelens.v1). A person must review it for sensitive information before sharing.
Rules: (1) Never invent thresholds, contacts, or penalties not in the text.
(2) Rewrite flagged idioms in plain international English for 70+ languages.
(3) Return valid JSON with verbatim "source_citation" quotes for every quiz item.</pre>
        </div>
      `;
    }
  }

  function bindWorkbench() {
    const ta = document.getElementById("docTextarea");
    if (ta) {
      let timer = null;
      ta.addEventListener("input", () => {
        state.docText = ta.value;
        state.activeDocId = "custom";
        state.rewriteNotice = null;
        clearTimeout(timer);
        timer = setTimeout(() => {
          renderSamplePills();
          runAnalysis(false);
        }, 180);
      });
    }

    document.getElementById("btnClearDoc")?.addEventListener("click", () => {
      state.docText = "";
      state.activeDocId = "custom";
      state.rewriteNotice = null;
      showUploadError(null);
      syncWorkbenchInputs();
      runAnalysis(false);
    });

    document.getElementById("paramMinutes")?.addEventListener("input", (e) => {
      state.targetMinutes = Number(e.target.value);
      setText("valMinutes", `${state.targetMinutes} min`);
      runAnalysis(false);
    });

    document.getElementById("paramLanguages")?.addEventListener("input", (e) => {
      state.targetLanguages = Number(e.target.value);
      setText("valLanguages", `${state.targetLanguages} langs`);
      runAnalysis(false);
    });

    document.getElementById("paramHoursPerTopic")?.addEventListener("input", (e) => {
      state.hoursPerTopic = Number(e.target.value);
      setText("valHoursPerTopic", `${state.hoursPerTopic.toFixed(1)} hrs`);
      runAnalysis(false);
    });

    document.getElementById("paramDept")?.addEventListener("change", (e) => {
      state.department = e.target.value;
      runAnalysis(false);
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-tab");
        renderOutputTab();
      });
    });

    document.getElementById("btnRunNow")?.addEventListener("click", () => {
      state.rewriteNotice = null;
      runAnalysis(true);
    });

    document.getElementById("btnDlJson")?.addEventListener("click", () => {
      if (!state.lastAnalysis) return showUploadError("Add document text before downloading a report.");
      downloadFile(
        "sesamelens-report.json",
        JSON.stringify(ENGINE.stripInternal(state.lastAnalysis), null, 2),
        "application/json;charset=utf-8"
      );
    });

    document.getElementById("btnDlRedacted")?.addEventListener("click", () => {
      if (!state.lastAnalysis) return showUploadError("Add document text before downloading redacted output.");
      downloadFile(
        "document-redacted.md",
        state.lastAnalysis._internal.redacted_text,
        "text/markdown;charset=utf-8"
      );
    });

    document.getElementById("btnDlBlueprint")?.addEventListener("click", () => {
      if (!state.lastAnalysis) return showUploadError("Add document text before downloading a Simon blueprint.");
      downloadFile(
        "simon-blueprint.md",
        ENGINE.renderSimonBlueprintMarkdown(state.lastAnalysis),
        "text/markdown;charset=utf-8"
      );
    });
  }

  function bindDrawer() {
    document.getElementById("btnOpenCustomizer")?.addEventListener("click", openDrawer);
    document.getElementById("btnBannerCustomize")?.addEventListener("click", openDrawer);
    document.getElementById("btnEditStar")?.addEventListener("click", openDrawer);
    document.getElementById("btnCloseDrawer")?.addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop")?.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    document.getElementById("btnSaveProfile")?.addEventListener("click", () => {
      saveProfile({
        isDraft: false,
        name: document.getElementById("inpName").value.trim() || DATA.defaultProfile.name,
        headline: document.getElementById("inpHeadline").value.trim(),
        school: document.getElementById("inpSchool").value.trim(),
        term: document.getElementById("inpTerm").value.trim(),
        email: document.getElementById("inpEmail").value.trim(),
        linkedin: document.getElementById("inpLinkedIn").value.trim(),
        github: document.getElementById("inpGitHub").value.trim(),
        q1Summary: document.getElementById("inpQ1").value.trim(),
        q1NextStep: document.getElementById("inpQ1Next").value.trim(),
        q2StrengthTitle: document.getElementById("inpStrengthTitle").value.trim(),
        q2StarS: document.getElementById("inpStarS").value.trim(),
        q2StarT: document.getElementById("inpStarT").value.trim(),
        q2StarA: document.getElementById("inpStarA").value.trim(),
        q2StarR: document.getElementById("inpStarR").value.trim(),
        q3Motivation: document.getElementById("inpQ3").value.trim()
      });
      closeDrawer();
    });

    document.getElementById("btnResetProfile")?.addEventListener("click", () => {
      saveProfile(Object.assign({}, DATA.defaultProfile));
      openDrawer();
    });

    document.getElementById("btnExportProfile")?.addEventListener("click", () => {
      downloadFile(
        "opensesame-profile.json",
        JSON.stringify(state.profile, null, 2),
        "application/json;charset=utf-8"
      );
    });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
    const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY + 120;
        let current = sections[0]?.id;
        for (const s of sections) {
          if (s.offsetTop <= y) current = s.id;
        }
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProfile();
    initHeroLens();
    initMobileMenu();
    renderTeams();
    renderRoadmap();
    renderValues();
    renderReliabilityStack();
    syncWorkbenchInputs();
    bindWorkbench();
    bindDrawer();
    initScrollSpy();
    runAnalysis(false);
  });
})();
