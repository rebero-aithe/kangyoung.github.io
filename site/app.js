(function () {
  const d = window.PORTFOLIO;
  const app = document.getElementById("app");
  const root = document.documentElement;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (items) => (items && items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");
  const section = (id, title, body, extraClass = "") =>
    body ? `<section id="${id}" class="section ${extraClass}"><h2 class="reveal">${title}</h2>${body}</section>` : "";

  const p = d.profile;
  document.title = `${p.name} | ${p.role}`;
  document.getElementById("brand").textContent = p.name;

  /* ── Hero ── */
  const highlights = (p.highlights || []).length
    ? `<div class="highlights">${p.highlights
        .map((h) => `<div class="stat reveal"><div class="stat-value">${esc(h.value)}</div><div class="stat-label">${esc(h.label)}</div></div>`)
        .join("")}</div>`
    : "";

  const hero = `
    <header class="hero" id="top">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="wrap hero-inner">
        <p class="eyebrow reveal">Portfolio</p>
        <h1 class="reveal">${esc(p.name)}</h1>
        <p class="role reveal">${esc(p.role)}</p>
        <p class="summary reveal">${esc(p.summary)}</p>
        <ul class="contacts reveal">
          ${p.contacts.map((c) => `<li><a href="${esc(c.url)}"><span>${esc(c.label)}</span>${esc(c.value)}</a></li>`).join("")}
        </ul>
        ${highlights}
      </div>
      <a class="scroll-hint" href="#skills" aria-label="아래로">↓</a>
    </header>`;

  /* ── Skills ── */
  const skills = (d.skills || []).length
    ? `<div class="skills-grid">${d.skills
        .map(
          (g) => `<div class="skill-card reveal"><div class="skill-group">${esc(g.group)}</div>
            <div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`
        )
        .join("")}</div>`
    : "";

  /* ── 프로젝트 결과 도표 (data.js의 visuals) ── */
  const num = (n) => Number(n) || 0;

  // 수치 비교 막대: from~to 범위가 있으면 연한 색으로 범위를 함께 표시
  const compareVis = (v) => {
    const max = num(v.max) || Math.max(...v.rows.map((r) => num(r.to ?? r.from)));
    const pct = (x) => Math.max(0, Math.min(100, (num(x) / max) * 100));
    const rows = v.rows
      .map((r) => {
        const a = pct(r.from), b = pct(r.to ?? r.from);
        return `<div class="cmp-row${r.highlight ? " is-hl" : ""}">
          <div class="cmp-label">${esc(r.label)}</div>
          <div class="cmp-track" role="img" aria-label="${esc(r.label)}: ${esc(r.text)}">
            <span class="cmp-bar" style="width:${a}%"></span>
            ${b > a ? `<span class="cmp-range" style="left:${a}%;width:${b - a}%"></span>` : ""}
          </div>
          <div class="cmp-value">${esc(r.text)}</div>
        </div>`;
      })
      .join("");
    const ticks = [0, 0.5, 1].map((t) => `<span style="left:${t * 100}%">${Math.round(max * t)}${esc(v.unit || "")}</span>`).join("");
    return `<figure class="vis vis-compare">
      <figcaption>${esc(v.title)}${v.note ? `<b class="vis-note">${esc(v.note)}</b>` : ""}</figcaption>
      ${rows}
      <div class="cmp-axis"><div></div><div class="cmp-ticks">${ticks}</div><div></div></div>
    </figure>`;
  };

  // 단계 흐름도: 화면이 좁으면 세로로 바뀜
  const flowVis = (v) => `<figure class="vis vis-flow">
      <figcaption>${esc(v.title)}</figcaption>
      <ol class="flow">${v.steps
        .map(
          (s, i) => `<li class="flow-step${s.highlight ? " is-hl" : ""}">
            <span class="flow-n">${i + 1}</span>
            <span class="flow-label">${esc(s.label)}</span>
            ${s.sub ? `<span class="flow-sub">${esc(s.sub)}</span>` : ""}
          </li>`
        )
        .join("")}</ol>
    </figure>`;

  const visuals = (list) => {
    if (!list || !list.length) return "";
    const html = list.map((v) => (v.type === "compare" ? compareVis(v) : v.type === "flow" ? flowVis(v) : "")).join("");
    return `<div class="visuals">${html}</div>`;
  };

  /* ── Projects ── */
  const projects = (d.projects || []).length
    ? `<div class="projects-grid">${d.projects
        .map(
          (pr, i) => `
        <article class="project reveal ${i === 0 ? "featured" : ""}" id="project-${i + 1}">
          <div class="project-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div>
          <div class="project-head">
            <h3>${esc(pr.title)}</h3>
            <span class="period">${esc(pr.period)}</span>
          </div>
          <p class="meta">${esc(pr.role)}</p>
          <p class="lead">${esc(pr.summary)}</p>
          ${pr.results?.length ? `<p class="key-result"><span>핵심 성과</span>${esc(pr.results[0])}</p>` : ""}
          <div class="chips summary-chips">${(pr.stack || []).map((s) => `<span class="chip chip-sm">${esc(s)}</span>`).join("")}</div>
          <button class="more-btn" type="button" aria-expanded="false" aria-controls="project-detail-${i + 1}">
            <span class="more-text">세부 내용 보기</span><span class="more-icon" aria-hidden="true"></span>
          </button>
          <div class="project-detail" id="project-detail-${i + 1}" hidden>
            ${visuals(pr.visuals)}
            <dl>
              ${pr.problem ? `<dt>문제</dt><dd>${esc(pr.problem)}</dd>` : ""}
              ${pr.approach?.length ? `<dt>접근</dt><dd>${list(pr.approach)}</dd>` : ""}
              ${pr.results?.length ? `<dt>결과</dt><dd class="results">${list(pr.results)}</dd>` : ""}
              ${pr.decisions ? `<dt>기록</dt><dd>${esc(pr.decisions)}</dd>` : ""}
            </dl>
            ${(pr.links || []).length ? `<div class="links">${pr.links.map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}</div>` : ""}
          </div>
        </article>`
        )
        .join("")}</div>`
    : "";

  /* ── Timeline (경력·학력) ── */
  const timeline = (items, map) => (items && items.length ? `<div class="timeline">${items.map(map).join("")}</div>` : "");

  const experience = timeline(
    d.experience,
    (e) => `<div class="entry reveal">
      <div class="entry-head"><strong>${esc(e.company)}</strong><span class="period">${esc(e.period)}</span></div>
      <p class="meta">${esc(e.position)}</p>${list(e.bullets)}</div>`
  );

  const education = timeline(
    d.education,
    (e) => `<div class="entry reveal">
      <div class="entry-head"><strong>${esc(e.school)}</strong><span class="period">${esc(e.period)}</span></div>
      <p class="meta">${esc(e.major)}${e.note ? ` · ${esc(e.note)}` : ""}</p></div>`
  );

  /* ── 참여 연구과제 (요약 + 펼쳐 보기) ── */
  const rs = d.research;
  const research = rs && rs.items && rs.items.length
    ? (() => {
        const previewN = Math.max(0, num(rs.preview) || 3);
        const rest = rs.items.slice(previewN);
        const rsItem = (r) => `<li><span class="rs-name">${esc(r.title)}${r.tag ? ` <em class="rs-tag">${esc(r.tag)}</em>` : ""}</span></li>`;
        const tagged = rs.items.filter((r) => r.tag);
        const tagNote = [...new Set(tagged.map((r) => r.tag))]
          .map((t) => `${t} 과제 ${tagged.filter((r) => r.tag === t).length}건`).join(" · ");
        return `<div class="research reveal">
          <div class="rs-summary">
            <div class="rs-count"><b>${rs.items.length}</b><span>건</span></div>
            <div class="rs-text">
              <p class="rs-title">연구과제 ${rs.items.length}건 참여${tagNote ? ` <span class="rs-note">· ${esc(tagNote)}</span>` : ""}</p>
              <div class="chips">${(rs.themes || []).map((t) => `<span class="chip chip-sm">${esc(t)}</span>`).join("")}</div>
            </div>
          </div>
          <ol class="rs-list">${rs.items.slice(0, previewN).map(rsItem).join("")}</ol>
          ${rest.length ? `<ol class="rs-list rs-rest" id="research-rest" start="${previewN + 1}" hidden>${rest.map(rsItem).join("")}</ol>
          <button class="more-btn" type="button" aria-expanded="false" aria-controls="research-rest" data-label="전체 과제 보기 (${rs.items.length}건)">
            <span class="more-text">전체 과제 보기 (${rs.items.length}건)</span><span class="more-icon" aria-hidden="true"></span>
          </button>` : ""}
        </div>`;
      })()
    : "";

  const extras = (d.extras || []).length
    ? `<ul class="extras">${d.extras.map((x) => `<li class="reveal"><strong>${esc(x.title)}</strong><span>${esc(x.detail)}</span></li>`).join("")}</ul>`
    : "";

  const sections = [
    ["skills", "기술 스택", skills],
    ["projects", "프로젝트", projects],
    ["experience", "경력", experience],
    ["education", "학력", education],
    ["research", "참여 연구과제", research],
    ["extras", "자격 · 수상 · 활동", extras]
  ].filter((s) => s[2]);

  app.innerHTML =
    hero +
    `<div class="wrap body">${sections.map(([id, t, b]) => section(id, t, b)).join("")}</div>` +
    `<footer class="footer wrap">© ${new Date().getFullYear()} ${esc(p.name)}</footer>`;

  /* ── Nav links ── */
  const navLinks = document.getElementById("nav-links");
  navLinks.innerHTML = sections.map(([id, t]) => `<a href="#${id}" data-target="${id}">${t.split(" · ")[0]}</a>`).join("");

  /* ── 프로젝트 세부 내용 펼치기/접기 ── */
  app.addEventListener("click", (e) => {
    const btn = e.target.closest(".more-btn");
    if (!btn) return;
    const card = btn.closest(".project, .research");
    const detail = document.getElementById(btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector(".more-text").textContent = open ? "접기" : (btn.dataset.label || "세부 내용 보기");
    detail.hidden = !open;
    card.classList.toggle("open", open);
    if (!open && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
  });

  /* ── Theme (화면에서만 적용, 인쇄는 항상 흰 배경 문서) ── */
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch {}
  document.getElementById("theme-btn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });

  /* ── Print / PDF ── */
  document.getElementById("print-btn").addEventListener("click", () => window.print());
  if (location.protocol.startsWith("http")) {
    fetch("portfolio.pdf", { method: "HEAD" })
      .then((r) => { if (r.ok) document.getElementById("pdf-link").hidden = false; })
      .catch(() => {});
  }

  /* ── Scroll reveal ── */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el, i) => { el.style.setProperty("--delay", `${Math.min(i % 6, 5) * 60}ms`); io.observe(el); });
  }
  window.addEventListener("beforeprint", () => reveals.forEach((el) => el.classList.add("in")));

  /* ── 현재 섹션 표시 ── */
  const navMap = new Map([...navLinks.querySelectorAll("a")].map((a) => [a.dataset.target, a]));
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        navMap.forEach((a) => a.classList.remove("active"));
        navMap.get(e.target.id)?.classList.add("active");
      }
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach(([id]) => spy.observe(document.getElementById(id)));

  /* ── 스크롤 시 내비게이션 배경 ── */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  root.dataset.ready = "true";
})();
