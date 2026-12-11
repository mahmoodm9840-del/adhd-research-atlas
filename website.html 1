(function () {
  const DATA = window.ADHD_DATA;
  const ENGINE = window.THERAPY_ENGINE;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Reading Aids & Progress */
  function initReadingControls() {
    const progressBar = document.getElementById("readingProgressBar");
    const themeBtn = document.getElementById("themeToggleBtn");
    const focusBtn = document.getElementById("focusSpacingBtn");

    window.addEventListener("scroll", () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    });

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
      themeBtn.classList.toggle("active", isDark);
    });

    focusBtn.addEventListener("click", () => {
      document.body.classList.toggle("focus-reading");
      focusBtn.classList.toggle("active", document.body.classList.contains("focus-reading"));
    });

    // Scrollspy for top nav
    const navLinks = Array.from(document.querySelectorAll(".primary-nav a"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* 2. Myth vs Evidence */
  function initMyths() {
    const grid = document.getElementById("mythGrid");
    grid.innerHTML = DATA.myths
      .map(
        (m, idx) => `
      <div class="myth-item" data-idx="${idx}" tabindex="0" role="button" aria-expanded="false">
        <div class="myth-top">
          <span>"${escapeHtml(m.myth)}"</span>
          <span class="myth-tag">Myth</span>
        </div>
        <div class="myth-evidence">
          <strong>Empirical Reality:</strong> ${escapeHtml(m.evidence)}
        </div>
      </div>`
      )
      .join("");

    grid.querySelectorAll(".myth-item").forEach((el) => {
      const toggle = () => {
        const open = el.classList.toggle("revealed");
        el.setAttribute("aria-expanded", String(open));
        el.querySelector(".myth-tag").textContent = open ? "Evidence" : "Myth";
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  /* 3. DSM-5-TR Symptom Explorer */
  function initSymptomExplorer() {
    let activeDomain = "all";
    let activeAge = "child";

    const listEl = document.getElementById("symptomList");
    const bannerEl = document.getElementById("symptomThresholdBanner");

    function render() {
      const thresholdText =
        activeAge === "child"
          ? "<strong>Children &amp; Adolescents (&le; 16 years):</strong> Requires <strong>&ge; 6 of 9</strong> symptoms in Inattention and/or Hyperactivity-Impulsivity, persisting &ge; 6 months, with several symptoms present before age 12 across &ge; 2 settings."
          : "<strong>Older Adolescents &amp; Adults (&ge; 17 years):</strong> Diagnostic threshold drops to <strong>&ge; 5 of 9</strong> symptoms per domain (DSM-5-TR), recognizing developmental shifts in adult presentation (e.g., internal restlessness replacing climbing).";
      bannerEl.innerHTML = thresholdText;

      const items = DATA.dsmSymptoms.filter((s) => activeDomain === "all" || s.domain === activeDomain);
      listEl.innerHTML = items
        .map(
          (s) => `
        <div class="symptom-card">
          <div class="symptom-meta">
            <span>${escapeHtml(s.id)}</span>
            <span class="${s.domain === "inattention" ? "domain-inatt" : "domain-hyper"}">${
            s.domain === "inattention" ? "Inattention" : "Hyperactivity-Impulsivity"
          }</span>
          </div>
          <p>${escapeHtml(s.text)}</p>
          ${
            activeAge === "adult"
              ? `<div class="symptom-adult-note"><strong>Adult / Teen Manifestation:</strong> ${escapeHtml(s.adultNote)}</div>`
              : ""
          }
        </div>`
        )
        .join("");
    }

    document.getElementById("symptomDomainFilter").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-domain]");
      if (!btn) return;
      activeDomain = btn.dataset.domain;
      e.currentTarget.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });

    document.getElementById("symptomAgeToggle").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-age]");
      if (!btn) return;
      activeAge = btn.dataset.age;
      e.currentTarget.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });

    render();
  }

  /* 4. Prevalence Benchmarks & Simulator */
  function initPrevalence() {
    const chartEl = document.getElementById("prevalenceChart");
    chartEl.innerHTML = DATA.prevalenceBenchmarks
      .map(
        (b) => `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${escapeHtml(b.label)}</span>
          <span>${b.rate}%</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.min(100, (b.rate / 8) * 100)}%"></div>
        </div>
        <div class="bar-sub">${escapeHtml(b.note)}</div>
      </div>`
      )
      .join("");

    const critEl = document.getElementById("simCriteria");
    const infEl = document.getElementById("simInformant");
    const ageEl = document.getElementById("simAge");
    const outEl = document.getElementById("simOutput");

    function updateSim() {
      const crit = critEl.value;
      const inf = infEl.value;
      const age = ageEl.value;

      let rate = 5.29;
      let headline = "DSM Child/Adolescent Standardized Baseline";
      let explain = "Matches Polanczyk et al. (2007, 2014) pooled global child/adolescent estimate (~5.3%) with full diagnostic criteria and cross-setting impairment.";

      if (age === "adult_persistent") {
        rate = crit === "icd10" ? 1.1 : 2.58;
        headline = "Persistent Adult ADHD (with Documented Childhood Onset)";
        explain = "Song et al. (2021, J. Glob. Health) estimated 2.58% persistent adult ADHD globally (~139.8M adults); strict ICD-10 triad criteria yield lower figures.";
      } else if (age === "adult_symptomatic") {
        rate = 6.76;
        headline = "Symptomatic Adult ADHD (Current Symptoms Regardless of Childhood Documentation)";
        explain = "Song et al. (2021) estimated 6.76% (~366.3M adults) meet current symptom thresholds when retrospective childhood confirmation is unavailable.";
      } else {
        if (crit === "icd10") {
          rate = inf === "single" ? 2.4 : 1.6;
          headline = "Restrictive ICD-10 Hyperkinetic Disorder Triad";
          explain = "Because ICD-10 mandates simultaneous inattention, overactivity, and impulsivity before age 7, purely inattentive presentations are excluded—dropping measured rates to ~1.5–2%.";
        } else if (crit === "screen") {
          rate = inf === "single" ? 4.8 : 3.4;
          headline = "Broad Multi-Disorder Child Psychiatric Survey";
          explain = "Polanczyk et al. (2015, JCPP) showed multi-disorder interviews yield a lower pooled ADHD rate (3.4%) than ADHD-dedicated diagnostic protocols (5.3%).";
        } else {
          rate = inf === "single" ? 8.8 : 5.29;
          headline = inf === "single" ? "Inflated Estimate (Missing Dual-Informant / Impairment Filter)" : "Standardized DSM Global Benchmark";
          explain =
            inf === "single"
              ? "Polanczyk et al. (2007) found omitting strict cross-setting impairment or relying on a single rating scale significantly inflates prevalence estimates above the ~5.3% true benchmark."
              : "Matches Polanczyk et al. (2007, 2014) pooled global child/adolescent estimate (~5.29%) with full diagnostic criteria.";
        }
      }

      outEl.innerHTML = `
        <div class="sim-rate">~${rate}%</div>
        <strong>${escapeHtml(headline)}</strong>
        <p class="small muted" style="margin:0.4rem 0 0">${escapeHtml(explain)}</p>
      `;
    }

    [critEl, infEl, ageEl].forEach((el) => el.addEventListener("change", updateSim));
    updateSim();
  }

  /* 5. Causes / Etiology & Brain Circuit SVG */
  function initEtiology() {
    const detailEl = document.getElementById("etiologyDetail");
    const tabsEl = document.getElementById("etiologyTabs");

    function renderTab(key) {
      const d = DATA.etiologyTabs[key];
      detailEl.innerHTML = `
        <h3>${escapeHtml(d.title)}</h3>
        <p>${escapeHtml(d.summary)}</p>
        <ul class="evidence-list">
          ${d.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
        <div class="cite-tag">${escapeHtml(d.citation)}</div>
      `;
    }

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      tabsEl.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderTab(btn.dataset.tab);
    });
    renderTab("genetics");

    const svg = document.getElementById("brainCircuitSvg");
    const nodeBox = document.getElementById("brainNodeInfo");

    function renderNode(key) {
      const n = DATA.brainNodes[key];
      nodeBox.innerHTML = `<strong>${escapeHtml(n.name)}</strong><p style="margin:0.35rem 0 0">${escapeHtml(n.role)}</p>`;
    }

    svg.addEventListener("click", (e) => {
      const g = e.target.closest(".brain-node");
      if (!g) return;
      svg.querySelectorAll(".brain-node").forEach((n) => n.classList.toggle("active", n === g));
      renderNode(g.dataset.node);
    });
    renderNode("pfc");
  }

  /* 6. Historical Timeline */
  function initHistory() {
    const rail = document.getElementById("timelineRail");
    const detail = document.getElementById("timelineDetail");

    rail.innerHTML = DATA.historyEras
      .map(
        (era, i) => `
      <button type="button" class="era-btn ${i === 0 ? "active" : ""}" data-idx="${i}">
        <strong>${escapeHtml(era.year)}</strong>
        <span>${escapeHtml(era.short)}</span>
      </button>`
      )
      .join("");

    function renderEra(idx) {
      const era = DATA.historyEras[idx];
      detail.innerHTML = `
        <div class="badge badge-accent">${escapeHtml(era.year)} &bull; ${escapeHtml(era.author)}</div>
        <h3 style="margin:0.65rem 0 0.5rem">${escapeHtml(era.title)}</h3>
        <p style="margin:0">${escapeHtml(era.body)}</p>
      `;
    }

    rail.addEventListener("click", (e) => {
      const btn = e.target.closest(".era-btn");
      if (!btn) return;
      rail.querySelectorAll(".era-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderEra(Number(btn.dataset.idx));
    });
    renderEra(0);
  }

  /* 7. Classification Interactive Case Tester */
  function initClassificationTester() {
    const chkInatt = document.getElementById("chkInatt");
    const chkHyper = document.getElementById("chkHyper");
    const chkAge9 = document.getElementById("chkAge9");
    const chkMulti = document.getElementById("chkMultiSetting");
    const out = document.getElementById("caseClassifierResult");

    function evaluate() {
      const inatt = chkInatt.checked;
      const hyperOnlyLow = chkHyper.checked; // true = only 2/9 hyperactive symptoms
      const age9 = chkAge9.checked; // onset at age 9 (between 7 & 12)
      const multi = chkMulti.checked;

      const dsmPass = inatt && multi;
      const icd11Pass = inatt && multi;
      const icd10Pass = inatt && !hyperOnlyLow && !age9 && multi;

      out.innerHTML = `
        <div class="class-pill-box">
          <strong>DSM-5-TR</strong>
          <div class="${dsmPass ? "status-yes" : "status-no"}">${
        dsmPass ? (hyperOnlyLow ? "Meets Criteria (Inattentive)" : "Meets Criteria (Combined)") : "Does Not Meet Criteria"
      }</div>
          <div class="muted">${age9 ? "Age 9 passes (<12 rule)." : "Childhood onset met."}</div>
        </div>
        <div class="class-pill-box">
          <strong>ICD-11 (6A05)</strong>
          <div class="${icd11Pass ? "status-yes" : "status-no"}">${
        icd11Pass ? (hyperOnlyLow ? "6A05.0 Inattentive" : "6A05.2 Combined") : "Does Not Meet Criteria"
      }</div>
          <div class="muted">Clinical judgment + &lt;12 onset allows inattentive profile.</div>
        </div>
        <div class="class-pill-box">
          <strong>ICD-10 (F90)</strong>
          <div class="${icd10Pass ? "status-yes" : "status-no"}">${
        icd10Pass ? "Meets F90 Hyperkinetic" : "Excluded from F90"
      }</div>
          <div class="muted">${
            hyperOnlyLow
              ? "Fails strict hyperactivity triad."
              : age9
              ? "Age 9 fails strict <7 onset."
              : !multi
              ? "Requires >1 setting."
              : "Meets strict triad + <7 onset."
          }</div>
        </div>
      `;
    }

    [chkInatt, chkHyper, chkAge9, chkMulti].forEach((c) => c.addEventListener("change", evaluate));
    evaluate();
  }

  /* 8. General Characteristics (1-5) */
  function initCharacteristics() {
    const tabs = document.getElementById("charTabs");
    const stage = document.getElementById("charContent");

    function renderChar(key) {
      const c = DATA.characteristics[key];
      const modelsHtml = c.models
        ? `<div class="model-compare-row">
            ${c.models
              .map(
                (m) => `
              <div class="char-card">
                <h4>${escapeHtml(m.name)}</h4>
                <ul class="evidence-list" style="margin-bottom:0">
                  ${m.points.map((pt) => `<li class="small">${escapeHtml(pt)}</li>`).join("")}
                </ul>
              </div>`
              )
              .join("")}
          </div>`
        : "";

      stage.innerHTML = `
        <h3>${escapeHtml(c.title)}</h3>
        <p class="muted">${escapeHtml(c.intro)}</p>
        <div class="char-subgrid">
          ${c.cards
            .map(
              (card) => `
            <article class="char-card">
              <h4>${escapeHtml(card.heading)}</h4>
              <p class="small">${escapeHtml(card.body)}</p>
              <div class="cite-tag" style="display:inline-block; white-space:normal;">Mechanism: ${escapeHtml(card.mechanism)}</div>
            </article>`
            )
            .join("")}
        </div>
        ${modelsHtml}
      `;
    }

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-char]");
      if (!btn) return;
      tabs.querySelectorAll(".char-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderChar(btn.dataset.char);
    });
    renderChar("physical");
  }

  /* 9. Therapy Pillars & Customized Therapy Generator */
  function initTherapySection() {
    const pillarsGrid = document.getElementById("therapyPillarsGrid");
    pillarsGrid.innerHTML = DATA.therapyPillars
      .map(
        (p) => `
      <article class="pillar-card">
        <span class="badge badge-accent">${escapeHtml(p.badge)}</span>
        <h3 style="margin-top:0.6rem">${escapeHtml(p.title)}</h3>
        <p class="small muted" style="margin:0">${escapeHtml(p.text)}</p>
      </article>`
      )
      .join("");

    const form = document.getElementById("therapyForm");
    const outputEl = document.getElementById("generatedPlanContainer");
    let currentPlan = null;

    function readForm() {
      const traits = Array.from(form.querySelectorAll('input[name="traits"]:checked')).map((c) => c.value);
      return {
        patientLabel: document.getElementById("patientLabel").value.trim(),
        ageGroup: document.getElementById("ageGroup").value,
        presentation: document.getElementById("presentation").value,
        severity: document.getElementById("severity").value,
        medStatus: document.getElementById("medStatus").value,
        primarySetting: document.getElementById("primarySetting").value,
        deliveryFormat: document.getElementById("deliveryFormat").value,
        traits,
        customGoal: document.getElementById("customGoal").value.trim()
      };
    }

    function applyPreset(presetKey) {
      const p = ENGINE.PRESETS[presetKey];
      if (!p) return;
      document.getElementById("patientLabel").value = p.patientLabel;
      document.getElementById("ageGroup").value = p.ageGroup;
      document.getElementById("presentation").value = p.presentation;
      document.getElementById("severity").value = p.severity;
      document.getElementById("medStatus").value = p.medStatus;
      document.getElementById("primarySetting").value = p.primarySetting;
      document.getElementById("deliveryFormat").value = p.deliveryFormat;
      document.getElementById("customGoal").value = p.customGoal;
      form.querySelectorAll('input[name="traits"]').forEach((cb) => {
        cb.checked = p.traits.includes(cb.value);
      });
      renderPlan();
    }

    function renderPlan() {
      const input = readForm();
      currentPlan = ENGINE.generatePlan(input);
      const { foundations, team, modules, accommodations, roadmap, citationsUsed } = currentPlan;

      outputEl.innerHTML = `
        <div class="plan-section-box">
          <h5>Patient Clinical Snapshot &amp; Priorities</h5>
          <div><strong>Case:</strong> ${escapeHtml(input.patientLabel || "Individualized Profile")}</div>
          ${input.customGoal ? `<div class="small" style="margin-top:0.35rem"><strong>Target Goal:</strong> ${escapeHtml(input.customGoal)}</div>` : ""}
          <div class="plan-summary-tags">
            <span class="pill">Stage: ${escapeHtml(input.ageGroup)}</span>
            <span class="pill">Presentation: ${escapeHtml(input.presentation)}</span>
            <span class="pill">Severity: ${escapeHtml(input.severity)}</span>
            <span class="pill">${modules.length} Active Characteristic Module(s)</span>
          </div>
        </div>

        <div class="plan-section-box">
          <h5>1. Guideline-Anchored Treatment Strategy</h5>
          ${foundations
            .map(
              (f) => `
            <div class="module-item">
              <strong>${escapeHtml(f.heading)}</strong>
              <p class="small" style="margin:0.25rem 0">${f.detail}</p>
              <span class="cite-tag">${escapeHtml(f.cite)}</span>
            </div>`
            )
            .join("")}
        </div>

        <div class="plan-section-box">
          <h5>2. Multidisciplinary Care Team</h5>
          <ul class="evidence-list" style="margin:0">
            ${team.map((t) => `<li class="small">${escapeHtml(t)}</li>`).join("")}
          </ul>
        </div>

        <div class="plan-section-box">
          <h5>3. Customized Characteristic Modules (${modules.length})</h5>
          ${modules
            .map(
              (m, idx) => `
            <div class="module-item">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;align-items:center">
                <strong>${idx + 1}. ${escapeHtml(m.title)}</strong>
                <span class="badge badge-accent">${escapeHtml(m.domain)}</span>
              </div>
              <p class="small" style="margin:0.35rem 0">${escapeHtml(m.protocol)}</p>
              <ul class="evidence-list" style="margin:0.25rem 0">
                ${m.activities.map((a) => `<li class="small muted">${escapeHtml(a)}</li>`).join("")}
              </ul>
              <div class="small"><strong>Measurable Target:</strong> ${escapeHtml(m.goal)}</div>
              <div style="margin-top:0.3rem"><span class="cite-tag">${escapeHtml(m.evidence)}</span></div>
            </div>`
            )
            .join("")}
        </div>

        <div class="plan-section-box">
          <h5>4. 12-Week Phased Therapy Roadmap</h5>
          <div class="roadmap-grid">
            ${roadmap
              .map(
                (r) => `
              <div class="roadmap-phase">
                <strong>${escapeHtml(r.phase)}</strong>
                <div>${escapeHtml(r.focus)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="plan-section-box">
          <h5>5. Environmental &amp; Accommodation Toolkit</h5>
          <ul class="evidence-list" style="margin:0">
            ${accommodations.map((a) => `<li class="small">${escapeHtml(a)}</li>`).join("")}
          </ul>
        </div>

        <div class="plan-section-box">
          <h5>6. Evidence Base Used for This Plan</h5>
          <div class="plan-summary-tags">
            ${citationsUsed.map((c) => `<span class="cite-tag">${escapeHtml(c)}</span>`).join("")}
          </div>
          <p class="small muted" style="margin:0.65rem 0 0">
            <em>Disclaimer: This plan synthesizes peer-reviewed guidelines for clinical education and structured care preparation; diagnostic confirmation and medication decisions require a licensed clinician.</em>
          </p>
        </div>
      `;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      renderPlan();
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
    });

    document.getElementById("copyPlanBtn").addEventListener("click", async () => {
      if (!currentPlan) return;
      const md = ENGINE.toMarkdown(currentPlan);
      try {
        await navigator.clipboard.writeText(md);
        const btn = document.getElementById("copyPlanBtn");
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy Markdown"), 1600);
      } catch {
        alert("Clipboard blocked in this browser context; use Download .md instead.");
      }
    });

    document.getElementById("downloadPlanBtn").addEventListener("click", () => {
      if (!currentPlan) return;
      const md = ENGINE.toMarkdown(currentPlan);
      const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "adhd-customized-therapy-plan.md";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("printPlanBtn").addEventListener("click", () => window.print());

    // Initial render
    renderPlan();
  }

  /* 10. Knowledge Check & Bibliography */
  function initQuizAndRefs() {
    const quizEl = document.getElementById("quizContainer");
    const scoreBadge = document.getElementById("quizScoreBadge");
    const answered = new Map();

    quizEl.innerHTML = DATA.quiz
      .map(
        (item, qi) => `
      <div class="quiz-card" data-qi="${qi}">
        <strong>${escapeHtml(item.q)}</strong>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, oi) =>
                `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${escapeHtml(opt)}</button>`
            )
            .join("")}
        </div>
        <div class="quiz-explain" id="qExplain${qi}"></div>
      </div>`
      )
      .join("");

    quizEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".quiz-opt");
      if (!btn) return;
      const qi = Number(btn.dataset.qi);
      const oi = Number(btn.dataset.oi);
      if (answered.has(qi)) return;

      const item = DATA.quiz[qi];
      const isCorrect = oi === item.answer;
      answered.set(qi, isCorrect);

      const card = btn.closest(".quiz-card");
      card.querySelectorAll(".quiz-opt").forEach((b, idx) => {
        if (idx === item.answer) b.classList.add("correct");
        else if (idx === oi) b.classList.add("wrong");
      });

      document.getElementById(`qExplain${qi}`).innerHTML = `<strong>${isCorrect ? "Correct:" : "Review:"}</strong> ${escapeHtml(item.explain)}`;
      const score = Array.from(answered.values()).filter(Boolean).length;
      scoreBadge.textContent = `Score: ${score} / ${DATA.quiz.length}`;
    });

    // References
    const refSearch = document.getElementById("refSearchInput");
    const refCat = document.getElementById("refCategoryFilter");
    const refList = document.getElementById("referencesList");

    function renderRefs() {
      const q = refSearch.value.trim().toLowerCase();
      const cat = refCat.value;
      const filtered = DATA.references.filter((r) => {
        const matchCat = cat === "all" || r.category === cat;
        const text = `${r.authors} ${r.year} ${r.title} ${r.source} ${r.takeaway}`.toLowerCase();
        return matchCat && (!q || text.includes(q));
      });

      refList.innerHTML = filtered.length
        ? filtered
            .map(
              (r) => `
          <article class="ref-item">
            <div class="ref-item-head">
              <strong>${escapeHtml(r.authors)} (${r.year})</strong>
              <span class="badge">${escapeHtml(r.category)}</span>
            </div>
            <div><em>${escapeHtml(r.title)}</em> — ${escapeHtml(r.source)}</div>
            <div class="small muted" style="margin-top:0.35rem">${escapeHtml(r.takeaway)}</div>
          </article>`
            )
            .join("")
        : `<p class="muted">No matching references found for that query.</p>`;
    }

    refSearch.addEventListener("input", renderRefs);
    refCat.addEventListener("change", renderRefs);
    renderRefs();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initReadingControls();
    initMyths();
    initSymptomExplorer();
    initPrevalence();
    initEtiology();
    initHistory();
    initClassificationTester();
    initCharacteristics();
    initTherapySection();
    initQuizAndRefs();
  });
})();
