// 메인 페이지: HOME(대표 영상) → Projects (소개·이력은 about.html)
$("#footer").outerHTML = footerHTML();
const P = PROFILE;
const projUrl = p => `project.html?id=${encodeURIComponent(p.id)}`;

/* ---------- HOME ---------- */
(function hero() {
  const nm = esc(P.koreanName);
  $("#heroText").innerHTML = `
    <div class="eyebrow">${esc(P.role)}</div>
    <div class="lead">${esc(P.heroLead || "")}</div>
    <h1>${nm}입니다.</h1>
    <p class="intro">${P.tagline}</p>
    <div class="cta">
      <a class="btn pri" href="#projects">포트폴리오 보기 &nbsp;→</a>
      <a class="btn ghost" href="about.html">${icon("user")}소개 · 이력</a>
      <span class="icons">${P.github ? `<a class="btn ghost ic" href="${esc(P.github)}" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">${GITHUB_MARK}</a>` : ""}
      ${P.email ? `<a class="btn ghost ic" href="mailto:${esc(P.email)}" title="${esc(P.email)}" aria-label="이메일 ${esc(P.email)}">${icon("mail")}</a>` : ""}</span>
    </div>`;

  const items = PROJECTS.filter(p => p.featured);
  if (!items.length) { $("#heroBg").remove(); $("#heroNav").remove(); return; }
  const screen = $("#scScreen"), stage = $(".stage"), pp = $("#scPP");
  const isYt = p => ytId(p.video) && p.videoEmbed !== false;
  let idx = 0, paused = false, t = 0, player = null, started = false;

  $("#scTabs").innerHTML = items.map((p, i) => `
    <button class="tab" data-i="${i}">
      <span class="line"><i></i></span>
      <span class="tt"><em>${String(i + 1).padStart(2, "0")}</em><strong>${esc(p.title)}</strong></span>
      <small>${esc(p.showcaseLine || p.subtitle || "")}</small>
    </button>`).join("");
  const tabs = $$("#scTabs .tab");

  function setPaused(v) {
    paused = v;
    pp.classList.toggle("paused", v);
    pp.setAttribute("aria-label", v ? "재생" : "일시정지");
  }

  // 유튜브 플레이어 제어용 공식 스크립트 (유튜브 영상이 있을 때 한 번만 불러옴)
  let ytApi = null;
  const loadYt = () => ytApi ||= new Promise((ok, fail) => {
    window.onYouTubeIframeAPIReady = () => ok(window.YT);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = fail;
    document.head.append(s);
  });

  function show(i) {
    idx = (i + items.length) % items.length;
    const p = items[idx], poster = ytThumb(p.video) || (p.gallery || [])[0] || "";
    t = 0; player = null; started = false; setPaused(false);
    stage.classList.remove("ready");
    const [tone, tone2, soft] = p.heroColor || ["#0f1219", "#232b3d", "#d0d5e0"];
    $("#home").style.setProperty("--tone", tone);
    $("#home").style.setProperty("--tone2", tone2);
    $("#home").style.setProperty("--soft", soft || "#d0d5e0");
    $("#scPoster").style.backgroundImage = poster ? `url("${poster}")` : "";
    tabs.forEach((b, n) => {
      b.classList.toggle("on", n === idx);
      b.setAttribute("aria-current", n === idx);
      $("i", b).style.width = "0";
    });
    $("#scMore").href = projUrl(p);
    $("#scMore").hidden = p.detail === false;
    $("#scYt").href = p.video || "#";
    $("#scYt").hidden = !ytId(p.video);

    screen.innerHTML = mediaHTML(p.video, p.scene, { autoplay: true, background: true, embed: p.videoEmbed !== false });
    const begin = () => { started = true; stage.classList.add("ready"); };
    const v = $("video", screen), frame = $("iframe", screen);
    if (v) {
      v.loop = items.length === 1;
      v.addEventListener("playing", begin);
      v.addEventListener("ended", () => show(idx + 1));
      v.play().catch(() => {});
    } else if (frame) {
      frame.tabIndex = -1;
      loadYt().then(YT => {
        if (!frame.isConnected) return;                    // 그사이 다른 영상으로 넘어감
        const pl = new YT.Player(frame, { events: {
          onReady: () => { if (!frame.isConnected) return; player = pl; pl.mute(); paused ? pl.pauseVideo() : pl.playVideo(); },
          onStateChange: e => {
            if (!frame.isConnected) return;
            // 시작할 때 잠깐 뜨는 유튜브 아이콘이 사라진 뒤에 보여 줌 (그동안은 썸네일)
            if (e.data === 1 && !started) { started = true; setTimeout(() => frame.isConnected && begin(), 4500); }
            if (e.data === 0) show(idx + 1);
          }
        } });
      }).catch(begin);                                     // 스크립트가 막혀도 영상은 보이게
    } else begin();
  }

  // 진행 막대. 유튜브는 p.showSeconds(기본 60초) 보여 준 뒤, 영상이 없으면 8초 뒤 다음으로
  setInterval(() => {
    const p = items[idx], v = $("video", screen);
    if (paused) return;
    let dur = isYt(p) ? (p.showSeconds || 60) : 8;
    if (v) { t = v.currentTime; dur = v.duration || 0; }
    else if (player && started) { t = player.getCurrentTime(); dur = Math.min(dur, player.getDuration() || dur); }
    else t += .2;
    $("i", tabs[idx]).style.width = (dur ? Math.min(t / dur, 1) * 100 : 0) + "%";
    if (!v && t >= dur) show(idx + 1);
  }, 200);

  tabs.forEach((b, n) => b.onclick = () => { if (n !== idx) show(n); });
  $("#scPrev").onclick = () => show(idx - 1);
  $("#scNext").onclick = () => show(idx + 1);
  pp.onclick = () => {
    setPaused(!paused);
    const v = $("video", screen);
    if (v) paused ? v.pause() : v.play().catch(() => {});
    else if (player) paused ? player.pauseVideo() : player.playVideo();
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
