// 프로젝트 상세: project.html?id=magic-mayhem#1  (# 뒤는 탭 번호)
// 문제 해결:    project.html?id=magic-mayhem&view=trouble  (상세와 따로 있는 페이지)
// 게임 장면 위에 뜨는 창 하나에, 요약과 주제별 탭을 보여 줍니다. 탭 구성은 data.js 의 topics
const LIST = PROJECTS.filter(p => p.detail !== false);   // 상세 페이지가 있는 프로젝트만
const pIdx = Math.max(0, LIST.findIndex(p => p.id === new URLSearchParams(location.search).get("id")));
const P = LIST[pIdx];
const urlOf = (p, fix) => `project.html?id=${encodeURIComponent(p.id)}${fix ? "&view=trouble" : ""}`;
const TROUBLE = !!(P.troubles || []).length && (new URLSearchParams(location.search).get("view") === "trouble" || location.hash === "#trouble");   // #trouble 은 예전 주소
document.title = `${P.title}${TROUBLE ? " 문제 해결" : ""} — ${PROFILE.koreanName} 포트폴리오`;

/* ---------- 배경: 그 게임의 장면과 색 ---------- */
if (P.heroColor) ["--tone", "--tone2", "--soft"].forEach((k, i) => document.documentElement.style.setProperty(k, P.heroColor[i]));
if (P.bg) $("#sceneBg").style.backgroundImage = `url("${P.bg}")`;

/* ---------- 탭 ---------- */
const ALL = [...(P.features || []).map(f => ({ ...f, kind: "made" })), ...(P.troubles || []).map(t => ({ ...t, kind: "fix" }))];
const topics = (P.topics || []).map(t => ({ ...t, list: t.items.map(n => ALL.find(x => x.title === n)).filter(Boolean) }));
const rest = ALL.filter(x => x.kind === "made" && !topics.some(t => t.list.includes(x)));       // topics 에 안 적은 항목도 빠지지 않게
const fixes = ALL.filter(x => x.kind === "fix");                            // 문제 해결은 따로 있는 페이지에 모으고, 주제 탭에는 링크만
if (rest.length) topics.push({ title: topics.length ? "그 외" : "만든 것", list: rest });

/* ---------- 요약 ---------- */
const links = P.links || {};
const ib = (href, ic, t) => href ? `<a class="lb" href="${esc(href)}" target="_blank" rel="noopener">${ic}${t}</a>` : "";
const summaryHTML = `
  <h1>${esc(P.title)}</h1>
  <div class="role">${esc(P.myRole || "")}</div>
  <div class="meta">${[P.subtitle, P.status, P.period, P.members].filter(Boolean).map(esc).join(" · ")}</div>
  <div class="shot wide">${P.videoEmbed === false && P.video ? mediaHTML(P.video, P.scene) : mediaHTML(P.video, P.scene, { embed: true, autoplay: !ytId(P.video), controls: !!P.video })}</div>
  <div class="item"><h2>게임 소개</h2><p>${P.overview || P.summary}</p></div>
  <div class="item"><h2>내가 맡은 일</h2><ul class="hl">${(P.myWork || []).map(w => `<li>${w}</li>`).join("")}</ul></div>
  <div class="item"><h2>사용 기술</h2><div class="tech">${(P.tech || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="lbs">${ib(links.play, icon("game"), "웹에서 플레이")}${ib(links.video, icon("yt"), "YouTube")}${ib(links.github, GITHUB_MARK, "GitHub")}</div></div>`;

/* ---------- 주제 탭 ---------- */
const paras = html => (html || "").split(/<br\s*\/?>\s*<br\s*\/?>/i).map(x => `<p>${x}</p>`).join("");
const codeHTML = (c, lang = "C#") => `<div class="code"><div class="bar">${esc(lang)}</div><pre>${esc(c).replace(lang === "Python" ? /(# .*)$/gm : /(\/\/.*)$/gm, "<i>$1</i>")}</pre></div>`;
const shot = x => x.code ? codeHTML(x.code, x.lang) : x.media ? `<div class="shot">${mediaHTML(x.media, x.scene, { autoplay: true })}</div>` : "";
const row = (k, v, cls = "") => v ? `<div class="${cls}"><dt>${k}</dt><dd>${v}</dd></div>` : "";

const madeHTML = (f, noTitle) => `
  <section class="item">
    ${noTitle ? "" : `<h2>${esc(f.title)}</h2><div class="note">${esc(f.desc)}</div>`}
    ${shot(f)}
    ${paras(f.detail)}
  </section>`;

const num = i => String(i + 1).padStart(2, "0");
const fixLinks = list => list.map(c => {
  const n = fixes.indexOf(c), t = `<em>${num(n)}</em>${esc(c.title)}`;
  return TROUBLE ? `<button data-fix="${n}">${t}</button>` : `<a href="${urlOf(P, true)}#fix${n}">${t}</a>`;
}).join("");
const fixHTML = c => `
  <section class="item" id="fix${fixes.indexOf(c)}">
    ${fixes.length > 1 ? `<nav class="fixNav" aria-label="문제 바로가기">${fixes.map((f, i) => `<button data-fix="${i}" title="${esc(f.title)}" aria-label="${num(i)} ${esc(f.title)}"${f === c ? ' class="on" aria-current="true"' : ""}>${num(i)}</button>`).join("")}</nav>` : ""}
    <h2>${esc(c.title)}</h2>
    <div class="ba"><div><small>전</small>${esc(c.before)}</div><div><small>후</small>${esc(c.after)}</div></div>
    ${shot(c)}
    ${(c.metrics || []).length ? `<div class="nums">${c.metrics.map(m => `<div><small>${esc(m.label)}</small><span>${esc(m.from)}</span> → <b>${esc(m.to)}</b></div>`).join("")}</div>` : ""}
    <dl class="rows">
      ${row("현상", c.symptom)}${row("원인", c.cause)}${row("시도", c.tried)}${row("해결", c.fix, "key")}${row("검증", c.verify)}${row("결과", c.result)}
    </dl>
  </section>`;

const topicHTML = t => {
  const made = t.list.filter(x => x.kind === "made"), rel = fixes.filter(x => t.list.includes(x));
  const lead = t.desc || ((P.highlights || []).find(h => h.title === t.title) || {}).desc;     // 메인 칸의 설명과 같은 글
  return `<h1>${esc(t.title)}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}${made.map((x, i) => madeHTML(x, !i && x.title === t.title)).join("")}
    ${rel.length ? `<section class="item"><div class="tagline">${rel.every(x => x.wip) ? "이 작업에서 해결 중인 문제" : "이 작업에서 해결한 문제"}</div><div class="fixList">${fixLinks(rel)}</div></section>` : ""}`;
};
const troubleHTML = `<h1>문제 해결</h1>
  ${fixes.length > 1 ? `<div class="fixList">${fixLinks(fixes)}</div>` : ""}
  ${fixes.map(fixHTML).join("")}`;

/* ---------- 그리기 ---------- */
const TABS = TROUBLE ? [{ title: "문제 해결", html: troubleHTML }] : [{ title: "요약", html: summaryHTML }, ...topics.map(t => ({ title: t.title, html: topicHTML(t) }))];
const NAV = TROUBLE ? LIST.filter(p => (p.troubles || []).length) : LIST;      // 이전/다음도 보던 종류의 페이지로
const at = n => NAV[(NAV.indexOf(P) + n + NAV.length) % NAV.length];
const go = (p, label) => `<a href="${urlOf(p, TROUBLE)}"><small>${label}</small>${esc(p.title)}</a>`;
$("#panel").innerHTML = `
  <div class="top">
    ${TROUBLE ? `<strong class="of">${esc(P.title)}</strong><a class="lb" href="${urlOf(P)}">상세페이지로 이동 →</a>` : `<div class="ptabs" role="tablist">${TABS.map((t, i) => `<button role="tab" id="tab${i}" aria-controls="pane${i}">${esc(t.title)}</button>`).join("")}</div>`}
    <button class="x" aria-label="닫고 메인으로" title="닫기 (Esc)"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
  </div>
  ${TABS.map((t, i) => `<div class="pane" ${TROUBLE ? "" : `role="tabpanel" aria-labelledby="tab${i}"`} id="pane${i}">${t.html}</div>`).join("")}
  ${NAV.length > 1 ? `<nav class="more">${go(at(-1), "← 이전 프로젝트")}${go(at(1), "다음 프로젝트 →")}</nav>` : ""}
  ${footerHTML()}`;

function openTab(n, user) {
  if (!TABS[n]) n = 0;
  $$(".ptabs button").forEach((b, i) => { b.classList.toggle("on", i === n); b.setAttribute("aria-selected", i === n); });
  $$(".pane").forEach((p, i) => {
    p.hidden = i !== n;
    $$("video", p).forEach(v => i === n ? v.play().catch(() => {}) : v.pause());       // 보이지 않는 탭의 영상은 멈춤
  });
  if (user) {
    history.replaceState(null, "", n ? "#" + n : location.pathname + location.search);
    scrollTo({ top: 0, behavior: "instant" });
    $$(".ptabs button")[n].scrollIntoView({ block: "nearest", inline: "center" });
  }
}
$$(".ptabs button").forEach((b, i) => b.onclick = () => openTab(i, true));
openTab(TROUBLE ? 0 : +location.hash.slice(1) || 0);

// 문제 해결 페이지: 고른 번호의 문제 하나만 보여 줌 (스크롤은 움직이지 않음)
function openFix(n, user) {
  if (!fixes[n]) n = 0;
  fixes.forEach((_, i) => {
    const s = $("#fix" + i);
    s.hidden = i !== n;
    $$("video", s).forEach(v => i === n ? v.play().catch(() => {}) : v.pause());
  });
  $$(".fixList [data-fix]").forEach((b, i) => { b.classList.toggle("on", i === n); b.setAttribute("aria-current", i === n); });
  if (user) history.replaceState(null, "", "#fix" + n);
}
if (TROUBLE) {
  $$("[data-fix]").forEach(b => b.onclick = () => {
    const n = +b.dataset.fix, y = scrollY;
    openFix(n, true);
    if (b.closest(".fixNav")) $$(`#fix${n} .fixNav button`)[n].focus({ preventScroll: true });   // 누른 번호 자리를 그대로 유지
    scrollTo({ top: y, behavior: "instant" });
  });
  openFix(+(location.hash.match(/^#fix(\d+)$/) || [])[1] || 0);     // 상세에서 특정 문제를 눌러 온 경우 그 문제부터
}

/* ---------- 닫기: X, 바깥쪽 누르기, Esc ---------- */
function close() {
  // 메인에서 들어왔으면 보던 자리로 돌아감
  let fromMain = false;
  try { const r = new URL(document.referrer); fromMain = r.origin === location.origin && /\/(index\.html)?$/.test(r.pathname); } catch {}
  if (fromMain && history.length > 1) history.back(); else location.href = "index.html#projects";
}
$("#panel .x").onclick = close;
document.addEventListener("click", e => { if (e.target === document.body || e.target === document.documentElement || e.target.id === "detail") close(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !document.fullscreenElement) close(); });
