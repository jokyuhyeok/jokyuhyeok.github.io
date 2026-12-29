// 메인 페이지: HOME(대표 영상) → Projects (소개·이력은 about.html)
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
    <div class="cta">
      <a class="btn pri" href="#projects">포트폴리오 보기 &nbsp;→</a>
      <a class="btn ghost" href="about.html">${icon("user")}소개 · 이력</a>
      ${P.github ? `<a class="btn ghost" href="${esc(P.github)}" target="_blank" rel="noopener">${GITHUB_MARK}GitHub</a>` : ""}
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

/* ---------- Projects ---------- */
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
