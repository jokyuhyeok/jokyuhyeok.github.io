// 메인 페이지: HOME(대표 영상) → Projects (소개·이력은 about.html)
$("#footer").outerHTML = footerHTML();
const P = PROFILE;
const projUrl = p => `project.html?id=${encodeURIComponent(p.id)}`;

/* ---------- HOME ---------- */
// 유튜브 플레이어 제어용 공식 스크립트 (유튜브 영상이 있을 때 한 번만 불러옴)
let ytApi = null;
const loadYt = () => ytApi ||= new Promise((ok, fail) => {
  window.onYouTubeIframeAPIReady = () => ok(window.YT);
  const s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  s.onerror = fail;
  document.head.append(s);
});

// 페이지 색: 위에서 재생 중인 게임의 색. 프로젝트 칸에 커서를 올린 동안은 그 프로젝트의 색
const tint = { playing: null, hover: null };
function applyTint() {
  const [tone, tone2, soft] = (tint.hover || tint.playing || {}).heroColor || ["#0f1219", "#232b3d", "#d0d5e0"];
  const st = document.documentElement.style;
  st.setProperty("--tone", tone);
  st.setProperty("--tone2", tone2);
  st.setProperty("--soft", soft || "#d0d5e0");
}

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
  const src = p => p.heroVideo || p.video;                   // 첫 화면용 짧은 영상이 있으면 그것을 재생
  const posterOf = p => p.heroVideo ? p.heroVideo.replace(/\.mp4$/, ".jpg") : ytThumb(p.video) || (p.gallery || [])[0] || "";
  const isYt = p => ytId(src(p)) && p.videoEmbed !== false;
  let idx = 0, paused = false, away = false, t = 0, player = null, started = false;   // away: 첫 화면이 스크롤로 안 보이는 동안

  function setPaused(v) {
    paused = v;
    pp.classList.toggle("paused", v);
    pp.setAttribute("aria-label", v ? "재생" : "일시정지");
  }

  // 다음 게임 영상을 미리 받아 두어 넘어갈 때 끊기지 않게
  const kept = {};
  function preload(p) {
    if (!p.heroVideo || kept[p.id]) return;
    const v = kept[p.id] = document.createElement("video");
    v.muted = true; v.preload = "auto"; v.src = p.heroVideo;
    new Image().src = posterOf(p);
  }

  function show(i) {
    idx = (i + items.length) % items.length;
    const p = items[idx], poster = posterOf(p);
    t = 0; player = null; started = false; setPaused(false);
    stage.classList.remove("ready");
    tint.playing = p; applyTint();
    $("#scPoster").style.backgroundImage = poster ? `url("${poster}")` : "";
    $("#scTitle").textContent = p.title;
    $("#scLine").textContent = p.showcaseLine || p.subtitle || "";
    $("#scMore").href = projUrl(p);
    $("#scMore").hidden = p.detail === false;
    $("#scMore").setAttribute("aria-label", `${p.title} 상세 보기`);
    $("#scYt").setAttribute("aria-label", `${p.title} YouTube에서 보기`);
    $("#scYt").href = p.video || "#";
    $("#scYt").hidden = !ytId(p.video);

    screen.innerHTML = mediaHTML(src(p), p.scene, { autoplay: true, background: true, embed: p.videoEmbed !== false });
    const begin = () => { started = true; stage.classList.add("ready"); };
    const v = $("video", screen), frame = $("iframe", screen);
    if (v) {
      v.loop = items.length === 1;
      v.addEventListener("playing", begin);
      v.addEventListener("canplaythrough", () => preload(items[(idx + 1) % items.length]), { once: true });
      v.addEventListener("ended", () => show(idx + 1));
      v.play().catch(() => {});
    } else if (frame) {
      frame.tabIndex = -1;
      loadYt().then(YT => {
        if (!frame.isConnected) return;                    // 그사이 다른 영상으로 넘어감
        const pl = new YT.Player(frame, { events: {
          onReady: () => { if (!frame.isConnected) return; player = pl; pl.mute(); paused || away ? pl.pauseVideo() : pl.playVideo(); },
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

  // 자동으로 다음 게임으로. 유튜브는 p.showSeconds(기본 60초) 보여 준 뒤, 영상이 없으면 8초 뒤 다음으로
  setInterval(() => {
    const p = items[idx], v = $("video", screen);
    if (paused || away) return;
    let dur = isYt(p) ? (p.showSeconds || 60) : 8;
    if (v) { t = v.currentTime; dur = v.duration || 0; }
    else if (player && started) { t = player.getCurrentTime(); dur = Math.min(dur, player.getDuration() || dur); }
    else t += .2;
    if (!v && t >= dur) show(idx + 1);
  }, 200);

  $("#scPrev").onclick = () => show(idx - 1);
  $("#scNext").onclick = () => show(idx + 1);
  pp.onclick = () => {
    setPaused(!paused);
    const v = $("video", screen);
    if (v) paused ? v.pause() : v.play().catch(() => {});
    else if (player) paused ? player.pauseVideo() : player.playVideo();
  };
  show(0);

  // 아래를 읽는 동안에는 영상과 자동 넘김을 멈추고, 돌아오면 이어서 재생
  new IntersectionObserver(([e]) => {
    if (away === !e.isIntersecting) return;
    away = !e.isIntersecting;
    if (paused) return;                                    // 직접 멈춘 영상은 그대로 둠
    const v = $("video", screen);
    if (v) away ? v.pause() : v.play().catch(() => {});
    else if (player && away) player.pauseVideo();
    else if (player) {
      // 다시 켤 때 뜨는 유튜브 표시는 썸네일로 가렸다가 사라진 뒤에 보여 줌
      stage.classList.remove("ready"); started = false;
      player.playVideo();
    }
  }).observe(stage);
})();

/* ---------- Projects: 스크롤로 내려 보는 큰 칸 ---------- */
(function deck() {
  const box = $("#projectList"), scene = $("#sceneBg");
  const has = p => p.detail !== false;                       // 상세 페이지가 있는 프로젝트

  const ib = (href, ic, t) => href ? `<a class="ib" href="${esc(href)}" target="_blank" rel="noopener" title="${t}" aria-label="${t}">${ic}</a>` : "";
  const goBtn = (href, name) => `<a href="${href}">${name}</a>`;
  const html = p => {
    const l = p.links || {}, poster = ytThumb(p.video) || p.thumb || (p.gallery || [])[0] || "";
    return `
    <article class="pcard${has(p) ? "" : " noLink"}">
      <div class="txt">
        <h3>${has(p) ? `<a href="${projUrl(p)}">${esc(p.title)}</a>` : esc(p.title)}</h3>
        ${p.myRole ? `<div class="role">${esc(p.myRole)}</div>` : ""}
        <div class="meta">${[p.subtitle, p.status, p.period, p.members].filter(Boolean).map(esc).join(" · ")}</div>
        <p class="sum">${p.summary}</p>
        <ul class="hl">${(p.highlights || []).map(h => `<li>${h.title ? `<strong>${esc(h.title)}</strong>${h.desc}` : h}</li>`).join("")}</ul>
      </div>
      ${p.video || poster ? `<div class="mov"${poster ? ` style="background-image:url('${esc(poster)}')"` : ""}>
        <div class="live"></div>
        <button class="snd" aria-label="소리 켜기" hidden>${icon("mute")}</button>
      </div>` : `<div class="mov none" aria-hidden="true">${esc(p.title)}</div>`}
      ${has(p) ? `<div class="goto">
        ${goBtn(projUrl(p), "구현 내용")}
        ${(p.troubles || []).length ? goBtn(projUrl(p) + "&view=trouble", "문제 해결") : ""}
      </div>` : ""}
      <div class="foot">
        <div class="tech">${(p.tech || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="ibs">${ib(l.play, icon("game"), "웹에서 플레이")}${ib(l.video, icon("yt"), "YouTube에서 보기")}${ib(l.github, GITHUB_MARK, "GitHub")}</div>
      </div>
    </article>`;
  };

  box.innerHTML = PROJECTS.map(html).join("");
  $$(".pcard", box).forEach((c, i) => setup(c, PROJECTS[i]));

  jump($$(".pcard", box));

  // PROJECTS 옆 바로가기: 누르면 그 칸으로 이동. 목록을 보는 동안 화면 위에 남아 있음
  function jump(cards) {
    const head = $("#projHead"), nav = $("#jump");
    nav.innerHTML = PROJECTS.map((p, i) => `<button><em>${String(i + 1).padStart(2, "0")}</em>${esc(p.title)}</button>`).join("");
    const btns = $$("button", nav);
    let picked = -1, now = -1;                               // picked: 방금 누른 칸 (직접 스크롤하기 전까지 유지)
    function update() {
      const top = head.getBoundingClientRect().top, line = head.offsetHeight + innerHeight * .3;
      head.classList.toggle("stuck", top <= 0);
      let i = picked;
      if (i < 0) cards.forEach((c, n) => { if (c.getBoundingClientRect().top <= line) i = n; });
      if (i === now) return;
      now = i;
      btns.forEach((b, n) => { b.classList.toggle("on", n === i); b.setAttribute("aria-current", n === i); });
      const b = btns[i];
      if (b) nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
    }
    btns.forEach((b, i) => b.onclick = () => {
      picked = i; update();
      cards[i].style.scrollMarginTop = head.offsetHeight - 6 + "px";   // 위에 붙은 바로가기에 가리지 않게
      cards[i].scrollIntoView({ block: "start" });
    });
    ["wheel", "touchmove", "keydown"].forEach(e => addEventListener(e, () => picked = -1, { passive: true }));
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  // 커서를 올리면 칸이 커지고, 페이지 배경이 그 프로젝트의 장면과 색으로 바뀜 (bg, heroColor 가 있을 때)
  function hot(c, p, on) {
    c.classList.toggle("hot", on);
    if (on && p.bg) scene.style.backgroundImage = `url("${p.bg}")`;
    scene.classList.toggle("on", !!(on && p.bg));
    tint.hover = on && p.heroColor ? p : null;
    applyTint();
  }

  function setup(c, p) {
    c.addEventListener("mouseenter", () => matchMedia("(hover:hover)").matches && hot(c, p, true));
    c.addEventListener("mouseleave", () => hot(c, p, false));
    c.addEventListener("focusin", e => e.target.matches(":focus-visible") && hot(c, p, true));
    c.addEventListener("focusout", () => !c.matches(":hover") && hot(c, p, false));
    if (has(p)) c.addEventListener("click", e => {
      if (e.target.closest("a,button") || getSelection().toString()) return;   // 버튼이나 글자 드래그는 이동하지 않음
      if (e.ctrlKey || e.metaKey) open(projUrl(p), "_blank"); else location.href = projUrl(p);
    });
    if (p.video) media(c, p);
  }

  // 영상은 칸이 화면에 보일 때 불러와 재생
  function media(c, p) {
    const slot = $(".live", c), snd = $(".snd", c);
    let live = null, muted = true;                           // live: 이 칸의 영상 { play, pause, mute }
    const ready = () => { slot.classList.add("on"); snd.hidden = false; };
    function setMuted(on) {
      muted = on; live && live.mute(on);
      snd.innerHTML = icon(on ? "mute" : "sound");
      snd.setAttribute("aria-label", on ? "소리 켜기" : "소리 끄기");
    }
    snd.onclick = () => setMuted(!muted);

    function start() {
      if (p.bg) new Image().src = p.bg;                       // 커서를 올렸을 때 바로 보이게 미리 받아 둠
      slot.innerHTML = mediaHTML(p.video, p.scene, { autoplay: true, background: true, embed: p.videoEmbed !== false });
      const v = $("video", slot), frame = $("iframe", slot);
      if (v) {
        live = { play: () => v.play().catch(() => {}), pause: () => { setMuted(true); v.pause(); }, mute: on => v.muted = on };
        v.addEventListener("playing", ready, { once: true });
        live.play();
      } else if (frame) {
        frame.tabIndex = -1;
        live = { play() {}, pause() {}, mute() {} };
        loadYt().then(YT => {
          let first = true;
          const pl = new YT.Player(frame, { events: {
            onReady: () => {
              // 멈췄다 켜면 유튜브 표시가 뜨므로, 화면 밖에서는 멈추지 않고 소리만 끔
              live = { play() {}, pause: () => setMuted(true), mute: on => on ? pl.mute() : pl.unMute() };
              pl.mute(); pl.playVideo();
            },
            onStateChange: e => {
              if (e.data === 1 && first) { first = false; setTimeout(ready, 4500); }   // 유튜브 아이콘이 사라진 뒤에
              if (e.data === 0) { pl.seekTo(0); pl.playVideo(); }
            }
          } });
        }).catch(ready);
      }
    }

    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) live ? live.play() : start(); else if (live) live.pause();
    }, { threshold: .35 }).observe(c);
  }
})();
