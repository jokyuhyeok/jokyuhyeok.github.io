// 공통 도우미 함수
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const isVideo = src => /\.(mp4|webm|mov)(\?|$)/i.test(src || "");

/* 영상/이미지/자리표시 중 하나를 그립니다.
   opts.autoplay: 자동재생 / opts.hover: 마우스를 올리면 재생 / opts.label: 자리표시 글자 */
function mediaHTML(src, scene = "a", opts = {}) {
  if (src && isVideo(src)) {
    const auto = opts.autoplay ? "autoplay" : "";
    const ctl = opts.controls ? "controls" : "";
    return `<div class="media"><video src="${esc(src)}" muted loop playsinline preload="metadata" ${auto} ${ctl}></video></div>`;
  }
  if (src) return `<div class="media"><img src="${esc(src)}" alt="" loading="lazy"></div>`;
  return `<div class="ph ph-${esc(scene || "a")}">${esc(opts.label || "")}</div>`;
}

function navHTML(prefix = "") {
  return `
  <nav class="nav"><div class="wrap">
    <a class="logo" href="${prefix}index.html">${esc(PROFILE.logo)}<i>.</i></a>
    <ul>
      <li><a href="${prefix}index.html#about">About</a></li>
      <li><a href="${prefix}index.html#projects">Projects</a></li>
      <li><a href="${prefix}index.html#skills">Skills</a></li>
      <li><a class="btn pri sm" href="${prefix}index.html#contact">Contact ↗</a></li>
    </ul>
  </div></nav>`;
}

function footerHTML() {
  return `<footer>© ${new Date().getFullYear()} ${esc(PROFILE.koreanName)} · Built with plain HTML/CSS/JS</footer>`;
}

// 마우스를 올리면 썸네일 영상 재생
function bindHoverVideos(root = document) {
  $$("[data-hover]", root).forEach(el => {
    const v = $("video", el);
    if (!v) return;
    el.addEventListener("mouseenter", () => { v.play().catch(() => {}); const p = $(".play", el); if (p) p.style.opacity = 0; });
    el.addEventListener("mouseleave", () => { v.pause(); const p = $(".play", el); if (p) p.style.opacity = 1; });
  });
}
