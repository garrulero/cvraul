/**
 * ============================================================================
 *  MAIN.JS — 100% alimentado por CV_DATA + Rastreador exacto de sección activa
 * ============================================================================
 */

import { CV_DATA } from "./cv-data.js";
import { initAll3DScenes } from "./scenes3d.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("on"), 2500);
}

const aimEl = $("#aim3d");
const tagEl = $("#hero3dTag");
const tagK = $("#tagK");
const tagV = $("#tagV");

function updateAim(payload) {
  if (!aimEl || !tagEl) return;
  if (!payload) {
    aimEl.classList.remove("on");
    tagEl.classList.remove("on");
    return;
  }
  aimEl.style.transform = `translate3d(${payload.x}px, ${payload.y}px, 0) scale(1)`;
  aimEl.classList.add("on");

  const tx = Math.min(window.innerWidth - 250, Math.max(16, payload.x + 32));
  const ty = Math.max(72, payload.y - 40);
  tagEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
  tagK.textContent = payload.k;
  tagV.textContent = payload.v;
  tagEl.classList.add("on");
}

/* ── 1. HIDRATACIÓN DESDE CV_DATA ───────────────────────────────────────── */
function hydrateCV() {
  const { meta, hero, experience, stack, education, facts } = CV_DATA;

  document.title = meta.pageTitle;
  $$('[data-bind="brand"]').forEach((el) => {
    el.innerHTML = `${meta.brandLeft} <span class="sep">|</span> ${meta.brandRight}`;
  });

  // 00 · Hero
  $("#heroFullName").textContent = meta.fullName;
  $("#heroRoleShort").textContent = meta.roleShort;
  if ($("#heroPhoto")) $("#heroPhoto").src = meta.photo;
  $("#heroLead").textContent = hero.lead;
  $("#heroLocation").textContent = `${meta.location} · ${meta.languages}`;

  const kpiWrap = $(".hero-kpis");
  if (kpiWrap && hero.kpis) {
    kpiWrap.innerHTML = hero.kpis
      .map(
        (k) => `
      <div class="kpi-box tick">
        <strong class="num">${k.value}</strong>
        <span>${k.label}</span>
      </div>`
      )
      .join("");
  }

  const extractYearLabel = (period) => {
    const years = period.match(/\d{4}/g);
    if (!years || !years.length) return "";
    return years.length > 1 && years[0] !== years[years.length - 1]
      ? `${years[0]}–${years[years.length - 1]}`
      : years[0];
  };

  // 01 · Experiencia Profesional (con fechas sobre la espina global)
  $("#expList").innerHTML = experience
    .map(
      (job, i) => `
      <div class="spine-row ${i === 0 ? "is-reached is-current" : ""}" data-spine-item>
        <div class="sp-left">
          <span class="sp-big-lbl num">${extractYearLabel(job.period)}</span>
          <span class="sp-sub-lbl num">${job.period}</span>
        </div>
        <div class="sp-rail" aria-hidden="true">
          <span class="sp-node"></span>
        </div>
        <div class="sp-content">
          <article class="exp-card sp-box tick">
            <div class="exp-card-top">
              <div>
                <h3 class="exp-role">${job.role}</h3>
                <div class="exp-meta-line">
                  <strong>${job.company}</strong>
                  <span>·</span>
                  <span>${job.location}</span>
                </div>
              </div>
              <div class="exp-metric-pill"><strong>${job.metric}</strong></div>
            </div>
            <ul class="exp-bullets">
              ${job.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="chip-row">
              ${job.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
            </div>
          </article>
        </div>
      </div>`
    )
    .join("");

  // 03 · Stack Tecnológico (3 bloques sobre la misma espina)
  const stackSubs = ["Python · ML · LLMs", "SQL · ETL · Power BI", "n8n · APIs · Server"];
  $("#stackGrid").innerHTML = stack
    .map(
      (col, i) => `
      <div class="spine-row" data-spine-item>
        <div class="sp-left">
          <span class="sp-big-lbl num">Pilar ${col.num}</span>
          <span class="sp-sub-lbl">${stackSubs[i] || ""}</span>
        </div>
        <div class="sp-rail" aria-hidden="true">
          <span class="sp-node"></span>
        </div>
        <div class="sp-content">
          <div class="stack-card sp-box tick">
            <div class="stack-head">
              <h3 class="stack-title">${col.title}</h3>
              <span class="stack-num num">${col.num}</span>
            </div>
            <div class="stack-items">
              ${col.items.map((item) => `<span class="stack-pill">${item}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>`
    )
    .join("");

  // 04 · Formación (CON FECHAS en la espina) + Perfil clave
  $("#eduStack").innerHTML = `
    ${education
      .map(
        (e) => `
      <div class="spine-row" data-spine-item>
        <div class="sp-left">
          <span class="sp-big-lbl num">${extractYearLabel(e.dates)}</span>
          <span class="sp-sub-lbl num">${e.dates}</span>
        </div>
        <div class="sp-rail" aria-hidden="true">
          <span class="sp-node"></span>
        </div>
        <div class="sp-content">
          <article class="edu-card sp-box tick">
            <div class="edu-top">
              <span class="edu-badge">${e.badge}</span>
              <span class="edu-dates num">${e.dates}</span>
            </div>
            <h3 class="edu-title">${e.title}</h3>
            <div class="edu-school">${e.school}</div>
            <p class="edu-desc">${e.desc}</p>
          </article>
        </div>
      </div>`
      )
      .join("")}
    <div class="spine-row" data-spine-item>
      <div class="sp-left">
        <span class="sp-big-lbl">Perfil</span>
        <span class="sp-sub-lbl">Idiomas &amp; LGD</span>
      </div>
      <div class="sp-rail" aria-hidden="true">
        <span class="sp-node"></span>
      </div>
      <div class="sp-content">
        <div class="facts-box sp-box tick">
          <div class="facts-grid">
            ${facts
              .map(
                (f) => `
              <div class="fact-item">
                <span class="fact-k">${f.k}</span>
                <strong class="fact-v">${f.v}</strong>
                <span class="fact-sub">${f.sub}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  // 06 · Contacto y Footer
  $("#contactEmailCard").href = `mailto:${meta.email}`;
  $("#contactEmailText").textContent = meta.email;
  $("#contactPhoneCard").href = `tel:${meta.phone.replace(/\s+/g, "")}`;
  $("#contactPhoneText").textContent = meta.phone;
  $("#contactSub").textContent = `${meta.availability} · ${meta.location}`;

  $("#linkLinkedin").href = meta.linkedin;
  $("#linkGithub").href = meta.github;
  $("#footerLinkedin").href = meta.linkedin;
  $("#footerGithub").href = meta.github;

  // Enlazar todos los botones de descarga al PDF exacto del CV
  if (meta.pdfUrl) {
    ["#navPdfLink", "#mobilePdfLink", "#heroPdfLink", "#finPdfLink", "#footerPdfLink"].forEach((id) => {
      const a = $(id);
      if (!a) return;
      a.href = meta.pdfUrl;
      a.setAttribute("download", meta.pdfFilename || "CV-Raul-Rojo-Valle.pdf");
    });
  }

  hydratePrintCV();
}

function hydratePrintCV() {
  const { meta, hero, experience, projects, stack, education } = CV_DATA;
  const el = $("#printCv");
  if (!el) return;

  el.innerHTML = `
    <div class="pcv-head">
      <div style="flex:1;">
        <h1 class="pcv-name">${meta.fullName}</h1>
        <p class="pcv-role">${meta.roleTitle}</p>
        <div class="pcv-contact">
          ${meta.location} · ${meta.phone} · ${meta.email}<br/>
          ${meta.linkedin.replace("https://", "")} · ${meta.github.replace("https://", "")}
        </div>
      </div>
      <img class="pcv-photo" src="${meta.photo}" alt="${meta.fullName}" />
    </div>

    <div class="pcv-sec">
      <h3>Perfil Profesional</h3>
      <p style="font-size:11px;margin:0;line-height:1.5;">${hero.lead}</p>
    </div>

    <div class="pcv-sec">
      <h3>Experiencia Profesional</h3>
      ${experience
        .map(
          (j) => `
        <div class="pcv-role-item">
          <div class="pcv-role-top">
            <span>${j.role} — ${j.company} (${j.location})</span>
            <span>${j.period}</span>
          </div>
          <ul>${j.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        </div>`
        )
        .join("")}
    </div>

    <div class="pcv-grid2">
      <div class="pcv-sec">
        <h3>Proyectos Destacados</h3>
        ${projects
          .map(
            (p) => `
          <div style="margin-bottom:8px;">
            <div style="font-size:11px;font-weight:700;">${p.label} <span style="color:#0D7490;">(${p.metrics})</span></div>
            <div style="font-size:10px;color:#333;">${p.summary}</div>
          </div>`
          )
          .join("")}
      </div>

      <div class="pcv-sec">
        <h3>Formación, Idiomas y Datos de Interés</h3>
        ${education
          .map(
            (e) => `
          <div style="margin-bottom:7px;font-size:10.5px;">
            <strong>${e.title}</strong> · ${e.school} (${e.dates})<br/>
            <span style="color:#444;">${e.desc}</span>
          </div>`
          )
          .join("")}
        <div style="margin-top:8px;font-size:10.5px;line-height:1.45;">
          <strong>Idiomas:</strong> ${meta.languages}<br/>
          <strong>Datos de interés:</strong> ${meta.extraInfo}
        </div>
      </div>
    </div>

    <div class="pcv-sec">
      <h3>Stack Tecnológico</h3>
      <div class="pcv-grid2">
        ${stack
          .map((s) => `<div style="font-size:10.5px;"><strong>${s.title}:</strong> ${s.items.join(", ")}</div>`)
          .join("")}
      </div>
    </div>
  `;
}

/* ── 2. PROYECTOS INTERACTIVOS (02 · PROYECTOS sobre la espina + 3D) ────── */
let selectProjectFn = () => {};

function initProjects(setArchMode) {
  const items = CV_DATA.projects;
  const listEl = $("#projList");
  const modeTag = $("#archModeTag");
  const modeMetric = $("#archModeMetric");
  const shortTags = ["Visión YOLOv8", "Multi-Agente", "SQL & BI"];

  listEl.innerHTML = items
    .map(
      (p, i) => `
      <div class="spine-row" data-spine-item data-proj-idx="${i}">
        <div class="sp-left">
          <span class="sp-big-lbl num">Proyecto ${p.num}</span>
          <span class="sp-sub-lbl">${shortTags[i] || ""}</span>
        </div>
        <div class="sp-rail" aria-hidden="true">
          <span class="sp-node"></span>
        </div>
        <div class="sp-content">
          <article class="proj-card sp-box tick ${i === 0 ? "is-active" : ""}" data-idx="${i}" tabindex="0">
            <div class="proj-top">
              <span class="proj-num num">PROYECTO ${p.num}</span>
              <span class="proj-metric num">${p.metrics}</span>
            </div>
            <h3 class="proj-title">${p.label}</h3>
            <p class="proj-desc">${p.summary}</p>
            <div class="proj-foot">
              <div class="chip-row">${p.stack.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
              ${
                p.linkHref
                  ? `<a class="proj-link" href="${p.linkHref}" ${
                      p.external ? 'target="_blank" rel="noopener"' : ""
                    }>${p.linkLabel}</a>`
                  : ""
              }
            </div>
          </article>
        </div>
      </div>`
    )
    .join("");

  const cards = $$(".proj-card", listEl);

  function select(idx) {
    const it = items[idx];
    if (!it) return;
    cards.forEach((c, i) => c.classList.toggle("is-active", i === idx));
    if (modeTag) modeTag.textContent = `${it.num} · ${it.label.toUpperCase()}`;
    if (modeMetric) modeMetric.textContent = it.metrics;
    setArchMode(it.mode);
  }

  selectProjectFn = select;

  cards.forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      select(i);
    });
    card.addEventListener("mouseenter", () => select(i));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(i);
      }
    });
  });

  select(0);
}

/* ── 3. CONSULTA RÁPIDA DEL CV (05 · CONSULTAR) ─────────────────────────── */
function initQuickQA() {
  const { presets, keywordReplies } = CV_DATA.qa;
  const topicsEl = $("#qaTopics");
  const bodyEl = $("#qaBody");
  const formEl = $("#qaForm");
  const inputEl = $("#qaInput");

  topicsEl.innerHTML = presets
    .map(
      (p, i) =>
        `<button type="button" class="qa-tab ${i === 0 ? "is-active" : ""}" data-id="${p.id}">${p.tab}</button>`
    )
    .join("");

  function renderAnswer({ question, answer, citations }) {
    bodyEl.innerHTML = `
      <div class="qa-q">${question}</div>
      <div class="qa-a">${answer}</div>
      <div class="qa-tags">
        ${citations.map((c) => `<span class="qa-cite">${c}</span>`).join("")}
      </div>
    `;
  }

  function setTab(id) {
    $$(".qa-tab", topicsEl).forEach((b) => b.classList.toggle("is-active", b.dataset.id === id));
  }

  $$(".qa-tab", topicsEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = presets.find((x) => x.id === btn.dataset.id);
      if (!p) return;
      setTab(p.id);
      renderAnswer(p);
    });
  });

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = inputEl.value.trim();
    if (!q) return;
    const norm = q.toLowerCase();

    const kw = keywordReplies.find((k) => k.keywords.some((w) => norm.includes(w)));
    if (kw) {
      setTab("");
      renderAnswer({ question: q, answer: kw.answer, citations: kw.citations });
    } else if (norm.includes("yolo") || norm.includes("vision") || norm.includes("visión") || norm.includes("python") || norm.includes("ml")) {
      setTab("vision");
      renderAnswer({ ...presets[0], question: q });
    } else if (norm.includes("sql") || norm.includes("power") || norm.includes("bi") || norm.includes("erp") || norm.includes("sga") || norm.includes("ceinor") || norm.includes("rdt")) {
      setTab("sqlbi");
      renderAnswer({ ...presets[1], question: q });
    } else if (norm.includes("n8n") || norm.includes("llm") || norm.includes("rag") || norm.includes("agente") || norm.includes("flowise")) {
      setTab("agentes");
      renderAnswer({ ...presets[2], question: q });
    } else {
      setTab("");
      renderAnswer({
        question: q,
        answer: `Soy <strong>${CV_DATA.meta.fullName}</strong> (${CV_DATA.meta.roleTitle}). Combino <strong>+5 años en SQL Server (450+ empresas ERP/SGA)</strong> con <strong>YOLOv8 (97,2% precisión)</strong>, Power BI y <strong>agentes IA en n8n y LLMs</strong>.`,
        citations: ["450+ empresas SQL", "YOLOv8 · 97.2% Precisión", "Agentes IA & n8n"],
      });
    }
    inputEl.value = "";
  });

  renderAnswer(presets[0]);
}

/* ── 4. RASTREADOR EXACTO DE SECCIÓN ACTIVA AL SCROLLEAR ────────────────── */
function initScrollTracker() {
  const topbar = $("#topbar");
  const nowPillText = $("#nowPillText");
  const progressFill = $("#scrollProgressFill");
  const secRail = $("#secRail");
  const membraneWrap = $("#membraneWrap");
  const membranePath = $("#membranePath");
  const finEl = $("#contacto");
  const finDisc = $("#finDisc");

  const sections = $$("main section[id]");
  const topLinks = $$(".topbar-links a");
  const drawerLinks = $$("#mobileDrawer a");
  const railItems = $$(".rail-item");
  let lastAutoProjIdx = -1;

  let ticking = false;

  const update = () => {
    ticking = false;
    const sy = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // Barra de progreso superior 0% → 100%
    const pct = Math.min(100, Math.max(0, (sy / maxScroll) * 100));
    if (progressFill) progressFill.style.width = `${pct.toFixed(1)}%`;

    // Determinar sección actual (línea de lectura al 28% superior)
    const readingLine = vh * 0.28;
    let activeSec = sections[0];
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= readingLine) {
        activeSec = sec;
      }
    }
    if (sy + vh >= document.documentElement.scrollHeight - 40) {
      activeSec = sections[sections.length - 1];
    }

    const id = activeSec.id;
    const label = activeSec.dataset.sectionName || id;
    const theme = activeSec.dataset.theme || "light";

    if (nowPillText && nowPillText.textContent !== label) {
      nowPillText.textContent = label;
    }

    const isDark = theme === "dark";
    const isAcc = theme === "accent";
    topbar.classList.toggle("is-dark", isDark);
    topbar.classList.toggle("is-acc", isAcc);
    if (secRail) {
      secRail.classList.toggle("is-dark", isDark);
      secRail.classList.toggle("is-acc", isAcc);
    }

    topLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.sec === id));
    drawerLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.sec === id));
    railItems.forEach((a) => a.classList.toggle("is-active", a.dataset.sec === id));

    // Espina vertical naranja transversal ÚNICA (01 Experiencia → 05 Consultar)
    const spineScope = $("#spineScope");
    const globalSpine = $("#globalSpine");
    const globalSpineFill = $("#globalSpineFill");
    const globalSpineHead = $("#globalSpineHead");
    const spineHeads = $$(".spine-head-row", spineScope || document);
    const spineItems = $$("[data-spine-item]", spineScope || document);

    if (spineScope && globalSpine && globalSpineFill && globalSpineHead && spineHeads.length && spineItems.length) {
      const scopeRect = spineScope.getBoundingClientRect();
      const firstDot = $(".sp-sec-dot", spineHeads[0]);
      const lastNode = $(".sp-node", spineItems[spineItems.length - 1]);

      if (firstDot && lastNode) {
        const firstRect = firstDot.getBoundingClientRect();
        const lastRect = lastNode.getBoundingClientRect();
        const railCenterX = firstRect.left + firstRect.width / 2 - scopeRect.left;
        const startY = firstRect.top + firstRect.height / 2 - scopeRect.top;
        const endY = lastRect.top + lastRect.height / 2 - scopeRect.top;
        const totalH = Math.max(1, endY - startY);

        globalSpine.style.left = `${railCenterX.toFixed(1)}px`;
        globalSpine.style.top = `${startY.toFixed(1)}px`;
        globalSpine.style.height = `${totalH.toFixed(1)}px`;

        // Punto de lectura al 48% de la ventana
        const anchorInScope = vh * 0.48 - scopeRect.top;
        const fillH = Math.max(0, Math.min(totalH, anchorInScope - startY));
        globalSpineFill.style.height = `${fillH.toFixed(1)}px`;
        globalSpineHead.style.transform = `translateY(${fillH.toFixed(1)}px)`;

        const currentHeadY = startY + fillH;

        // Iluminar diamantes de cabecera de sección
        spineHeads.forEach((hd, i) => {
          const d = $(".sp-sec-dot", hd);
          if (!d) return;
          const dr = d.getBoundingClientRect();
          const cy = dr.top + dr.height / 2 - scopeRect.top;
          hd.classList.toggle("is-reached", currentHeadY >= cy - 10 || i === 0);
        });

        // Iluminar cada caja (.spine-row) al paso de la línea naranja
        let currentIdx = -1;
        spineItems.forEach((item, i) => {
          const node = $(".sp-node", item);
          if (!node) return;
          const nr = node.getBoundingClientRect();
          const cy = nr.top + nr.height / 2 - scopeRect.top;
          const reached = currentHeadY >= cy - 12;
          item.classList.toggle("is-reached", reached);
          if (reached) currentIdx = i;
        });

        spineItems.forEach((item, i) => {
          const isCurr = i === currentIdx;
          item.classList.toggle("is-current", isCurr);
          // En 02 Proyectos, sincronizar el cubo 3D automáticamente con la caja iluminada
          if (isCurr && item.dataset.projIdx !== undefined) {
            const pIdx = Number(item.dataset.projIdx);
            if (pIdx !== lastAutoProjIdx) {
              lastAutoProjIdx = pIdx;
              selectProjectFn(pIdx);
            }
          }
        });
      }
    }

    if (membraneWrap && membranePath) {
      const r = membraneWrap.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, 1 - r.top / vh));
      const ctrlY = Math.round(105 - p * 105);
      membranePath.setAttribute("d", `M0,120 L0,64 Q720,${ctrlY} 1440,64 L1440,120 Z`);
    }

    if (finEl && finDisc) {
      const fr = finEl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh - fr.top) / (vh * 0.85)));
      const eased = 1 - Math.pow(1 - p, 2.2);
      finDisc.style.transform = `scale(${(0.05 + eased * 3.8).toFixed(3)})`;
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

/* ── 5. CONTROLES GLOBALES ──────────────────────────────────────────────── */
function initControls() {
  const toggleBtn = $("#menuToggle");
  const drawer = $("#mobileDrawer");
  if (toggleBtn && drawer) {
    const closeDrawer = () => {
      drawer.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "Menú";
    };
    toggleBtn.addEventListener("click", () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      toggleBtn.setAttribute("aria-expanded", String(opening));
      toggleBtn.textContent = opening ? "Cerrar ×" : "Menú";
    });
    $$("a, button", drawer).forEach((el) => el.addEventListener("click", closeDrawer));
  }

  $("#copyEmailBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CV_DATA.meta.email);
      showToast(`Email copiado: ${CV_DATA.meta.email}`);
    } catch {
      showToast(`Email: ${CV_DATA.meta.email}`);
    }
  });

  // Notificar al descargar el PDF original del CV
  ["#navPdfLink", "#mobilePdfLink", "#heroPdfLink", "#finPdfLink", "#footerPdfLink"].forEach((id) => {
    $(id)?.addEventListener("click", () => {
      showToast("Descargando CV-Raul-Rojo-Valle.pdf…");
    });
  });

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if ((e.key === "g" || e.key === "G") && tag !== "INPUT" && tag !== "TEXTAREA") {
      const on = $("#gridOverlay")?.classList.toggle("on");
      showToast(on ? "Rejilla suiza activada (pulsa G para ocultar)" : "Rejilla suiza oculta");
    }
  });
}

/* ── ARRANQUE ───────────────────────────────────────────────────────────── */
async function boot() {
  let setArchModeRef = () => {};
  hydrateCV();
  initProjects((mode) => setArchModeRef(mode));
  initQuickQA();
  initControls();
  initScrollTracker();

  const ctrl3d = await initAll3DScenes({
    cvData: CV_DATA,
    onAimUpdate: updateAim,
  });
  setArchModeRef = ctrl3d.setArchMode;
  selectProjectFn(0);
}

boot();
