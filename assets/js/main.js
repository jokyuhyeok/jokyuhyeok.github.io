// 메인 페이지: 히어로(자동재생 쇼케이스) + 프로젝트 목록 + 소개/기술/연락처
document.body.insertAdjacentHTML("afterbegin", navHTML());
$("#footer").outerHTML = footerHTML();

/* ---------- Hero ---------- */
(function hero() {
  const P = PROFILE;
  const nameLines = P.nameLines.map((l, i) => esc(l) + (i === P.nameLines.length - 1 ? "<i>.</i>" : "")).join("<br>");
  $("#heroText").innerHTML = `
    <div class="eyebrow">01 / PORTFOLIO</div>
    <div class="pill">게임 클라이언트 개발자 · ${esc(P.koreanName)}</div>
    <h1 class="name">${nameLines}</h1>
    <div class="underline"></div>
    <div class="role">${esc(P.role)}</div>
    <p class="intro">${P.tagline}</p>
    <div class="stats">${P.stats.map(s => `<div class="stat"><strong>${esc(s.value)}</strong><small>${esc(s.label)}</small></div>`).join("")}</div>
    <div class="cta">
      <a class="btn pri" href="#projects">프로젝트 목록 &nbsp;↓</a>
      <a class="btn ghost" href="#contact">연락하기 &nbsp;→</a>
    </div>
    <div>${P.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>`;

  const items = PROJECTS.filter(p => p.featured);
  if (!items.length) { $("#showcase").remove(); return; }
  let idx = 0;

  const screen = $("#scScreen"), cap = $("#scCap"), line = $("#scLine"), count = $("#scCount");
  const bar = $("#scBar i"), tCur = $("#scCur"), tDur = $("#scDur"), pp = $("#scPP");
  let timer = null;

  const fmt = s => isFinite(s) ? `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "00:00";

  function show(i) {
    idx = (i + items.length) % items.length;
    const p = items[idx];
    clearInterval(timer);
    screen.innerHTML = mediaHTML(p.video, p.scene, { autoplay: true, label: "대표 영상 자리" });
    cap.innerHTML = `<a href="project.html?id=${encodeURIComponent(p.id)}"><small>PROJECT TRAILER ↗</small><h3>${esc(p.title)}</h3></a>`;
    line.textContent = p.showcaseLine || p.subtitle || "";
    count.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
    const v = $("video", screen);
    if (v) {
      v.addEventListener("timeupdate", () => {
        bar.style.width = (v.currentTime / v.duration * 100 || 0) + "%";
        tCur.textContent = fmt(v.currentTime); tDur.textContent = fmt(v.duration);
      });
      v.addEventListener("play", () => pp.textContent = "❚❚");
      v.addEventListener("pause", () => pp.textContent = "▶");
      // 한 바퀴 돌면 다음 프로젝트로
      v.loop = items.length === 1;
      v.addEventListener("ended", () => show(idx + 1));
      v.play().catch(() => {});
    } else {
      // 영상이 없으면 8초마다 넘김 (자리표시용)
      let t = 0; tDur.textContent = "00:08"; pp.textContent = "❚❚";
      timer = setInterval(() => {
        t += .1; bar.style.width = (t / 8 * 100) + "%"; tCur.textContent = fmt(t);
        if (t >= 8) show(idx + 1);
      }, 100);
    }
  }

  $("#scPrev").onclick = () => show(idx - 1);
  $("#scNext").onclick = () => show(idx + 1);
  pp.onclick = () => {
    const v = $("video", screen);
    if (v) v.paused ? v.play() : v.pause();
  };
  $("#scBar").onclick = e => {
    const v = $("video", screen); if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = (e.clientX - r.left) / r.width * v.duration;
  };
  show(0);
})();

/* ---------- Project list ---------- */
(function list() {
  const box = $("#projectList");
  const filters = { all: () => true, team: p => p.team === "team", solo: p => p.team === "solo", released: p => p.released };

  function card(p) {
    const l = p.links || {};
    const link = (href, text) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : "";
    return `
    <article class="card">
      <a class="thumb" href="project.html?id=${encodeURIComponent(p.id)}" data-hover>
        ${mediaHTML(p.video || p.thumb, p.scene)}<span class="play"></span>
      </a>
      <div class="body">
        <h3><a href="project.html?id=${encodeURIComponent(p.id)}">${esc(p.title)} — ${esc(p.subtitle)}</a><span class="status ${p.released ? "ship" : ""}">${esc(p.status)}</span></h3>
        <div class="meta">${esc(p.period)} · ${esc(p.members)} · ${esc(p.myRole)}</div>
        <p class="sum">${p.summary}</p>
        <ul class="hl">${(p.highlights || []).map(h => `<li>${h}</li>`).join("")}</ul>
        <div>${(p.tech || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <div class="links">
          ${link(l.github, "GitHub ↗")}${link(l.video, "플레이 영상 ▶")}${link(l.store, "스토어 ↗")}
          <a class="more" href="project.html?id=${encodeURIComponent(p.id)}">상세 보기 →</a>
        </div>
      </div>
    </article>`;
  }

  function render(key) {
    const items = PROJECTS.filter(filters[key]);
    box.innerHTML = items.length ? items.map(card).join("") : `<p class="empty">해당하는 프로젝트가 없습니다.</p>`;
    bindHoverVideos(box);
  }
  $$("#filters button").forEach(b => b.onclick = () => {
    $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
    render(b.dataset.f);
  });
  render("all");
})();

/* ---------- About / Skills / Contact ---------- */
$("#aboutText").innerHTML = PROFILE.about.map(p => `<p>${p}</p>`).join("");
$("#skillList").innerHTML = PROFILE.skills.map(s =>
  `<div class="skill"><h4>${esc(s.group.toUpperCase())}</h4>${s.items.map(i => `<span class="chip">${esc(i)}</span>`).join("")}</div>`).join("");
(function contact() {
  const P = PROFILE, b = [];
  if (P.email) b.push(`<a class="btn pri" href="mailto:${esc(P.email)}">${esc(P.email)}</a>`);
  if (P.github) b.push(`<a class="btn ghost" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub ↗</a>`);
  if (P.blog) b.push(`<a class="btn ghost" href="${esc(P.blog)}" target="_blank" rel="noopener">Blog ↗</a>`);
  if (P.resume) b.push(`<a class="btn ghost" href="${esc(P.resume)}" target="_blank" rel="noopener">이력서 PDF ↓</a>`);
  $("#contactBtns").innerHTML = b.join("");
})();
