// 메인 페이지: HOME(대표 영상) → 스크린샷 띠 → 01 About → 02 Projects → 03 Career & Contact
document.body.insertAdjacentHTML("afterbegin", sideHTML(true, "home"));
$("#footer").outerHTML = footerHTML();
const P = PROFILE;
const projUrl = p => `project.html?id=${encodeURIComponent(p.id)}`;

/* ---------- HOME ---------- */
(function hero() {
  const nm = esc(P.koreanName);
  $("#heroText").innerHTML = `
    <div class="eyebrow">${esc(P.role.toUpperCase())}</div>
    <div class="lead">${esc(P.heroLead || "")}</div>
    <h1><span class="grad">${nm}</span>입니다<span class="dot">.</span></h1>
    <p class="intro">${P.tagline}</p>
    <div class="hskills">${(P.heroSkills || (P.skills || []).flatMap(s => s.items.slice(0, 2))).map(i => `<span class="chip">${esc(i)}</span>`).join("")}</div>
    <div class="cta">
      <a class="btn pri" href="#projects">포트폴리오 보기 &nbsp;→</a>
      ${P.github ? `<a class="btn ghost" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
      ${P.email ? `<a class="btn ghost" href="mailto:${esc(P.email)}">${icon("mail")}${esc(P.email)}</a>` : ""}
    </div>`;

  const items = PROJECTS.filter(p => p.featured);
  if (!items.length) { $("#showcase").remove(); return; }
  let idx = 0, timer = null, paused = false;
  const screen = $("#scScreen"), bar = $("#scBar i"), pp = $("#scPP");

  function show(i) {
    idx = (i + items.length) % items.length;
    const p = items[idx];
    clearInterval(timer);
    screen.innerHTML = mediaHTML(p.video, p.scene, { autoplay: true, embed: p.videoEmbed !== false, label: "대표 영상 자리" });
    $("#scTitle").textContent = p.title;
    $("#scTitle").href = projUrl(p);
    $("#scLine").textContent = p.showcaseLine || p.subtitle || "";
    $("#scCount").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
    const v = $("video", screen);
    if (v) {
      v.loop = items.length === 1;
      v.addEventListener("timeupdate", () => bar.style.width = (v.currentTime / v.duration * 100 || 0) + "%");
      v.addEventListener("play", () => pp.textContent = "❚❚");
      v.addEventListener("pause", () => pp.textContent = "▶");
      v.addEventListener("ended", () => show(idx + 1));
      v.play().catch(() => {});
    } else {
      // 유튜브 영상은 p.showSeconds(기본 60초) 보여 준 뒤, 영상이 없으면 8초 뒤 다음으로
      const dur = ytId(p.video) && p.videoEmbed !== false ? (p.showSeconds || 60) : 8;
      let t = 0; paused = false; pp.textContent = "❚❚";
      timer = setInterval(() => { if (paused) return; t += .1; bar.style.width = (t / dur * 100) + "%"; if (t >= dur) show(idx + 1); }, 100);
    }
  }
  $("#scPrev").onclick = () => show(idx - 1);
  $("#scNext").onclick = () => show(idx + 1);
  pp.onclick = () => { const v = $("video", screen); if (v) return v.paused ? v.play() : v.pause(); paused = !paused; pp.textContent = paused ? "▶" : "❚❚"; };
  $("#scBar").onclick = e => {
    const v = $("video", screen); if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = (e.clientX - r.left) / r.width * v.duration;
  };
  show(0);
})();

/* ---------- 스크린샷 띠 ---------- */
(function strip() {
  // 각 프로젝트의 gallery 이미지. 없으면 기능 카드 장면, 그것도 없으면 프로젝트 장면 자리표시
  let shots = [];
  PROJECTS.filter(p => p.detail !== false).forEach(p => {
    const g = (p.gallery || []).map(src => ({ p, src, scene: p.scene }));
    if (g.length) shots.push(...g);
    else {
      const f = (p.features || []).filter(f => !f.code).map(f => ({ p, src: f.media, scene: f.scene || p.scene }));
      shots.push(...(f.filter(s => s.src).length ? f.filter(s => s.src) : [{ p, src: p.thumb || p.video, scene: p.scene }]));
    }
  });
  if (!shots.length) { $(".strip").remove(); return; }
  while (shots.length < 8) shots = shots.concat(shots);           // 화면을 채울 만큼 반복
  const one = shots.map(s => `<a class="shot" href="${projUrl(s.p)}">${mediaHTML(s.src, s.scene, { autoplay: isVideo(s.src) })}<span>${esc(s.p.title)}</span></a>`).join("");
  $("#track").innerHTML = one + one;                               // 끊김 없이 돌도록 두 번
  $$("#track .shot").forEach((a, i) => { if (i >= shots.length) a.setAttribute("aria-hidden", "true"), a.tabIndex = -1; });
})();

/* ---------- 01 About ---------- */
$("#photo").innerHTML = P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.koreanName)} 사진">` : `<span class="ini">${esc((P.koreanName || "N").slice(0, 1))}</span>`;
$("#aboutHead").innerHTML = P.aboutHeadline;
const info = (ic, label, value, href) => {
  const tag = href ? "a" : "div", h = href ? ` href="${esc(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}` : "";
  return `<${tag} class="info"${h}><span class="ico">${icon(ic)}</span><div><small>${esc(label)}</small><strong>${esc(value)}</strong></div></${tag}>`;
};
$("#infos").innerHTML = [
  info("user", "이름", P.koreanName),
  info("box", "지원 분야", P.field),
  P.email && info("mail", "이메일", P.email),
  P.school && info("pin", "학교 / 전공", P.school)
].filter(Boolean).join("");
$("#strengths").innerHTML = (P.strengths || []).map(s => `<div class="str"><h4>${esc(s.icon || "")} ${esc(s.title)}</h4><p>${s.desc}</p></div>`).join("");

/* ---------- 02 Projects ---------- */
(function list() {
  const box = $("#projectList");
  const filters = { all: () => true, team: p => p.team === "team", solo: p => p.team === "solo", released: p => p.released };
  const link = (href, t) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${t}</a>` : "";
  const card = p => {
    const l = p.links || {}, has = p.detail !== false;
    const name = `${esc(p.title)}${p.subtitle ? " — " + esc(p.subtitle) : ""}`;
    return `
    <article class="card${has ? "" : " noLink"}" ${has ? `data-href="${projUrl(p)}"` : ""}>
      ${has ? `<a class="thumb" href="${projUrl(p)}" data-hover>${mediaHTML(p.thumb || p.video, p.scene)}<span class="play"></span></a>`
             : `<div class="thumb">${mediaHTML(p.thumb || p.video, p.scene, { label: p.title })}</div>`}
      <div class="body">
        <h3>${has ? `<a href="${projUrl(p)}">${name}</a>` : `<span>${name}</span>`}${p.status ? `<span class="status ${p.released ? "ship" : ""}">${esc(p.status)}</span>` : ""}</h3>
        <div class="meta">${[p.period, p.members, p.myRole].filter(Boolean).map(esc).join(" · ")}</div>
        <p class="sum">${p.summary}</p>
        <ul class="hl">${(p.highlights || []).map(h => `<li>${h}</li>`).join("")}</ul>
        <div>${(p.tech || []).map(t => `<span class="chip plain">${esc(t)}</span>`).join("")}</div>
        <div class="links">${link(l.play, "웹에서 플레이 ↗")}${link(l.github, "GitHub ↗")}${link(l.video, "플레이 영상 ▶")}${link(l.store, "스토어 ↗")}${has ? `<a class="more" href="${projUrl(p)}">상세 보기 →</a>` : ""}</div>
      </div>
    </article>`;
  };
  function render(key) {
    const items = PROJECTS.filter(filters[key]);
    box.innerHTML = items.length ? items.map(card).join("") : `<p class="empty">해당하는 프로젝트가 없습니다.</p>`;
    bindHoverVideos(box);
    // 카드의 빈 곳 어디를 눌러도 상세로 (GitHub 같은 링크는 그대로 동작)
    $$(".card[data-href]", box).forEach(c => {
      c.addEventListener("click", e => {
        if (e.target.closest("a")) return;
        if (getSelection().toString()) return;               // 글자를 드래그해 복사할 때는 이동하지 않음
        if (e.ctrlKey || e.metaKey) open(c.dataset.href, "_blank"); else location.href = c.dataset.href;
      });
    });
  }
  $$("#filters button").forEach(b => b.onclick = () => {
    $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
    render(b.dataset.f);
  });
  render("all");
})();

/* ---------- 03 Career & Contact ---------- */
$("#careerList").innerHTML = (P.career || []).filter(g => g.items && g.items.length).map(g => `
  <div class="tl"><h4>${esc(g.group)}</h4><ol>${g.items.map(it =>
    `<li><div class="p">${esc(it.period)}</div><strong>${esc(it.title)}</strong><span>${esc(it.desc || "")}</span></li>`).join("")}</ol></div>`).join("");
$("#contactList").innerHTML = [
  P.email && info("mail", "Email", P.email, "mailto:" + P.email),
  P.github && info("github", "GitHub", P.github.replace(/^https?:\/\//, ""), P.github),
  P.blog && info("pen", "Blog", P.blog.replace(/^https?:\/\//, ""), P.blog),
  P.resume && info("file", "이력서", "PDF 열기", P.resume)
].filter(Boolean).join("");

/* ---------- 사이드바: 지금 보고 있는 섹션 표시 ---------- */
(function spy() {
  const links = $$(".side nav a");
  const secs = MENU.map(m => document.getElementById(m.id)).filter(Boolean);
  function update() {
    let cur = secs[0].id;
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) cur = secs[secs.length - 1].id;
    else secs.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.id; });
    links.forEach(a => a.classList.toggle("on", a.dataset.sec === cur));
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
