// ─────────────────────────────────────────────────────────────
// [임시 기능] "내 포트폴리오 / 예시" 탭 전환
// 수정이 끝나면 이 파일과 sample-data.js를 지우고,
// index.html에서 sample-data.js, tabs.js 두 줄을 지우면 됩니다.
// ─────────────────────────────────────────────────────────────
(function () {
  const KEY = "portfolio-view";
  const params = new URLSearchParams(location.search);
  let view = "mine";
  try { view = sessionStorage.getItem(KEY) || "mine"; } catch {}
  if (params.get("view") === "sample") view = "sample";

  // 예시 탭이면 app.js가 예시 데이터를 그리도록 바꿔치기
  if (view === "sample" && window.PORTFOLIO_SAMPLE) window.PORTFOLIO = window.PORTFOLIO_SAMPLE;

  const style = document.createElement("style");
  style.textContent = `
    .view-tabs { position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 60;
      display: flex; gap: 4px; padding: 4px; border-radius: 999px;
      background: var(--nav-bg, rgba(0,0,0,.7)); border: 1px solid var(--line-strong, #444);
      backdrop-filter: blur(14px); box-shadow: 0 10px 30px -10px rgba(0,0,0,.5); }
    .view-tabs button { font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap;
      min-height: 36px; padding: 0 16px; border-radius: 999px; border: 0;
      background: transparent; color: var(--muted, #999); }
    .view-tabs button[aria-selected="true"] { background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #0a0c11; }
    .view-tabs button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .view-sample-badge { position: fixed; top: 64px; left: 50%; transform: translateX(-50%); z-index: 55;
      font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 999px;
      background: #f5b83d; color: #1a1300; }
    @media print { .view-tabs, .view-sample-badge { display: none !important; } }
  `;
  document.head.appendChild(style);

  function switchTo(next) {
    if (next === view) return;
    let stored = false;
    try { sessionStorage.setItem(KEY, next); stored = true; } catch {}
    if (params.has("view") || !stored) {
      if (next === "sample") params.set("view", "sample"); else params.delete("view");
      const q = params.toString();
      location.href = location.pathname + (q ? "?" + q : "");
    } else {
      location.reload();
    }
  }

  function mount() {
    const bar = document.createElement("div");
    bar.className = "view-tabs";
    bar.setAttribute("role", "tablist");
    bar.innerHTML =
      `<button type="button" role="tab" aria-selected="${view === "mine"}" data-v="mine">내 포트폴리오</button>` +
      `<button type="button" role="tab" aria-selected="${view === "sample"}" data-v="sample">예시 (참고용)</button>`;
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v]");
      if (b) switchTo(b.dataset.v);
    });
    document.body.appendChild(bar);

    if (view === "sample") {
      const badge = document.createElement("div");
      badge.className = "view-sample-badge";
      badge.textContent = "예시 화면입니다 · 실제 내용이 아니에요";
      document.body.appendChild(badge);
    }
  }

  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
