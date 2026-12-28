// 프로젝트 상세: project.html?id=project-a#features
document.body.insertAdjacentHTML("afterbegin", navHTML());
$("#footer").outerHTML = footerHTML();

const id = new URLSearchParams(location.search).get("id");
const LIST = PROJECTS.filter(p => p.detail !== false);   // 상세 페이지가 있는 프로젝트만
const pIdx = Math.max(0, LIST.findIndex(p => p.id === id));
const P = LIST[pIdx];
document.title = `${P.title} — ${PROFILE.koreanName} 포트폴리오`;

const TABS = [
  { key: "summary", label: "요약" },
  { key: "features", label: `만든 것 · ${(P.features || []).length}` },
  { key: "trouble", label: `문제 해결 · ${(P.troubles || []).length}` }
];
const TAB_NAME = { summary: "요약", features: "만든 것", trouble: "문제 해결" };

/* ---------- 상단 프로젝트 탭 ---------- */
const next = LIST[(pIdx + 1) % LIST.length];
const ptabs = `
  <div class="ptabs">
    <a href="index.html#projects"><b class="mono">00</b>목록</a>
    ${LIST.map((p, i) => `<a class="${i === pIdx ? "on" : ""}" href="project.html?id=${encodeURIComponent(p.id)}"><b class="mono">${String(i + 1).padStart(2, "0")}</b>${esc(p.title)}</a>`).join("")}
    <a href="project.html?id=${encodeURIComponent(next.id)}"><b class="mono">→</b>Next</a>
  </div>`;

/* ---------- 요약 탭 ---------- */
function summaryPane() {
  // 요약: 영상 + 게임 소개 · 내가 맡은 일 · TECH 만
  return `
  <div class="sumGrid">
    ${P.videoEmbed === false && P.video
      ? `<a class="screen" href="${esc(P.video)}" target="_blank" rel="noopener" title="YouTube에서 보기">${mediaHTML(P.video, P.scene)}<span class="play"></span><span class="ytgo">YouTube에서 보기 ↗</span></a>`
      : `<div class="screen">${mediaHTML(P.video, P.scene, { embed: true, autoplay: !ytId(P.video), controls: !!P.video, label: "대표 영상 자리" })}</div>`}
    <div>
      <div class="box"><h4>게임 소개</h4><p>${P.overview || P.summary}</p></div>
      <div class="box"><h4>내가 맡은 일</h4><ul>${(P.myWork || []).map(w => `<li>${w}</li>`).join("")}</ul></div>
      <div class="box"><h4>TECH</h4>${(P.tech || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    </div>
  </div>`;
}

/* ---------- 만든 것 탭 ---------- */
// 카드 설명용: 태그를 뺀 첫 문단
const plain = html => { const d = document.createElement("div"); d.innerHTML = html.split(/<br\s*\/?>\s*<br\s*\/?>/i)[0]; return d.textContent.trim(); };
function featMedia(f, big) {
  if (f.code) return `<pre class="mono">${esc(f.code)}</pre>`;
  return mediaHTML(f.media, f.scene, { autoplay: big, controls: big && isVideo(f.media) }) + (big ? "" : (f.media && isVideo(f.media) ? `<span class="play" style="width:34px;height:34px"></span>` : ""));
}
function featuresPane() {
  const F = P.features || [];
  if (!F.length) return `<p class="empty">아직 정리한 기능이 없습니다.</p>`;
  return `<div class="grid">${F.map((f, i) => `
    <button class="feat" data-feat="${i}" ${f.media && isVideo(f.media) ? "data-hover" : ""}>
      <div class="fm">${featMedia(f, false)}</div>
      <div class="t"><small>${String(i + 1).padStart(2, "0")} · ${esc(f.desc)}</small><h4>${esc(f.title)}</h4><p>${esc(plain(f.detail || ""))}</p><span class="go">자세히 보기 →</span></div>
    </button>`).join("")}</div>`;
}

/* ---------- 문제 해결 탭 ---------- */
const metricsHTML = c => `<div class="metrics">${(c.metrics || []).map(m => `<div><small>${esc(m.label)}</small><strong>${esc(m.from)} → <em>${esc(m.to)}</em></strong></div>`).join("")}</div>`;
function troublePane() {
  const T = P.troubles || [];
  if (!T.length) return `<p class="empty">아직 정리한 문제 해결 사례가 없습니다.</p>`;
  return T.map((c, i) => `
    <details class="case" ${i === 0 ? "open" : ""}>
      <summary>
        <div><small>CASE ${String(i + 1).padStart(2, "0")}</small><h3>${esc(c.title)}</h3></div>
        <span class="tog">▼</span>
      </summary>
      <div class="cb">
        <div class="ba"><span>${esc(c.before)}</span><em>→</em><b>${esc(c.after)}</b></div>
        <dl class="rows">
          <dt>현 상</dt><dd>${c.symptom}</dd>
          <dt>원 인</dt><dd>${c.cause}</dd>
          ${c.tried ? `<dt>시 도</dt><dd>${c.tried}</dd>` : ""}
          <dt class="hl2">해 결</dt><dd>${c.fix}</dd>
          ${c.verify ? `<dt>검 증</dt><dd>${c.verify}</dd>` : ""}
          ${c.result ? `<dt>결 과</dt><dd>${c.result}</dd>` : ""}
        </dl>
        ${c.media ? `<div class="figure">${mediaHTML(c.media, c.scene, { autoplay: true })}</div>` : ""}
        ${(c.beforeMedia || c.afterMedia) ? `<div class="compare">
          <div class="cm"><span class="tagx bad">수정 전</span>${mediaHTML(c.beforeMedia, c.scene, { autoplay: true, label: "수정 전 영상 자리" })}</div>
          <div class="cm"><span class="tagx good">수정 후</span>${mediaHTML(c.afterMedia, c.scene, { autoplay: true, label: "수정 후 영상 자리" })}</div>
          ${metricsHTML(c)}
        </div>` : (c.metrics || []).length ? `<div class="compare onlyM">${metricsHTML(c)}</div>` : ""}
      </div>
    </details>`).join("");
}

/* ---------- 그리기 ---------- */
$("#detail").innerHTML = `
  ${ptabs}
  <div class="wrap">
    <div class="crumb"><a href="index.html#projects">${esc(P.title.toUpperCase())}</a> &nbsp;›&nbsp; <b id="crumbTab">요약</b></div>
    <h1 class="dTitle">${esc(P.title)}</h1>
    <div class="dSub">${esc(P.subtitle)}</div>
    <div class="dMeta">
      ${[P.period, P.members, P.myRole].filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join("")}
      ${P.status ? `<span class="chip ${P.released ? "ship" : ""}">${esc(P.status)}</span>` : ""}
      ${[[(P.links || {}).play, "웹에서 플레이 ↗"], [(P.links || {}).github, "GitHub ↗"]].filter(x => x[0]).map(([u, t]) => `<a class="chip golink" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join("")}
    </div>
    <div class="stabs" role="tablist">${TABS.map(t => `<button role="tab" data-tab="${t.key}">${t.label}</button>`).join("")}</div>
    <section class="pane" id="pane-summary">${summaryPane()}</section>
    <section class="pane" id="pane-features">${featuresPane()}</section>
    <section class="pane" id="pane-trouble">${troublePane()}</section>
  </div>`;

function openTab(key, push) {
  if (!TAB_NAME[key]) key = "summary";
  $$(".stabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === key));
  $$(".pane").forEach(p => p.classList.toggle("on", p.id === "pane-" + key));
  $("#crumbTab").textContent = TAB_NAME[key];
  // 보이지 않는 탭의 영상은 멈춤
  $$(".pane video").forEach(v => v.closest(".pane").classList.contains("on") && v.autoplay ? v.play().catch(() => {}) : v.pause());
  if (push) history.replaceState(null, "", "#" + key);
}
$$(".stabs button").forEach(b => b.onclick = () => openTab(b.dataset.tab, true));
openTab(location.hash.slice(1), false);
bindHoverVideos($("#pane-features"));

/* ---------- 기능 카드 크게 보기 ---------- */
const modal = $("#modal");
$$("[data-feat]").forEach(b => b.onclick = () => {
  const f = P.features[+b.dataset.feat];
  $("#modalIn").innerHTML = `
    <div class="mm">${featMedia(f, true)}</div>
    <div class="t"><button class="x" aria-label="닫기">×</button><h3>${esc(f.title)}</h3><p>${f.detail || esc(f.desc)}</p></div>`;
  if (f.code) $(".mm", modal).style.aspectRatio = "auto", $(".mm pre", modal).style.position = "static";
  modal.classList.add("on");
  $(".x", modal).onclick = close;
});
function close() { modal.classList.remove("on"); $("#modalIn").innerHTML = ""; }
modal.onclick = e => { if (e.target === modal) close(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
