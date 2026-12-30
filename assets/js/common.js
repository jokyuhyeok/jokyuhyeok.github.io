// 색 테마: data.js 의 PROFILE.theme (주소 뒤에 ?theme=slate 를 붙이면 미리보기 가능)
document.documentElement.dataset.theme = new URLSearchParams(location.search).get("theme") || PROFILE.theme || "navy";

// 공통 도우미 함수
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const isVideo = src => /\.(mp4|webm|mov)(\?|$)/i.test(src || "");

/* 영상/이미지/자리표시 중 하나를 그립니다.
   opts.autoplay: 자동재생 / opts.hover: 마우스를 올리면 재생 / opts.label: 자리표시 글자 */
// 유튜브 주소면 영상 ID를 돌려줍니다 (youtu.be/ID, youtube.com/watch?v=ID)
const ytId = src => ((src || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/) || [])[1];
const ytThumb = src => ytId(src) ? `https://i.ytimg.com/vi/${ytId(src)}/hqdefault.jpg` : "";

function mediaHTML(src, scene = "a", opts = {}) {
  const yt = ytId(src);
  if (yt && opts.embed) {
    const q = (opts.autoplay ? "autoplay=1&mute=1&" : "")
      + (opts.background ? `controls=0&disablekb=1&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(location.origin)}&` : "");
    return `<div class="media"><iframe src="https://www.youtube.com/embed/${yt}?${q}rel=0&playsinline=1" title="플레이 영상" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  }
  if (yt) src = ytThumb(src);                       // 카드에서는 유튜브 썸네일 이미지
  if (src && isVideo(src)) {
    const auto = opts.autoplay ? "autoplay" : "";
    const ctl = opts.controls ? "controls" : "";
    return `<div class="media"><video src="${esc(src)}" muted loop playsinline preload="metadata" ${opts.poster ? `poster="${esc(opts.poster)}"` : ""} ${auto} ${ctl}></video></div>`;
  }
  if (src) return `<div class="media"><img src="${esc(src)}" alt="" loading="lazy"></div>`;
  return `<div class="ph ph-${esc(scene || "a")}">${esc(opts.label || "")}</div>`;
}

/* 선 아이콘 (SVG path) */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  game: '<rect x="2.5" y="7" width="19" height="11" rx="4"/><path d="M7.5 11v3M6 12.5h3"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/>',
  card: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2.2"/><path d="M5.8 16c.6-1.8 1.8-2.6 3.2-2.6s2.6.8 3.2 2.6M14.5 9h3.5M14.5 12.5h3.5"/>',
  box: '<path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.3 9.2 4.8 2.8-4.8 2.8z"/>',
  mute: '<path d="M11 5.5 6.5 9H3v6h3.5l4.5 3.5z"/><path d="m15.5 9.5 5 5m0-5-5 5"/>',
  sound: '<path d="M11 5.5 6.5 9H3v6h3.5l4.5 3.5z"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.8 6.5a8 8 0 0 1 0 11"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'
};
// GitHub 로고 (면으로 채운 모양이라 선 아이콘과 따로 둠)
const GITHUB_MARK = '<svg class="ghMark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>';
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

// 페이지 맨 아래: 이름과 연락처. contact 가 false 면 이름만 (소개 페이지는 바로 위에 연락처가 있음)
function footerHTML(contact = true) {
  const { koreanName: n, role, email, github } = PROFILE;
  return `<footer>${contact ? `<div class="fName"><strong>${esc(n)}</strong>${esc(role)}</div>
    <div class="fLinks">${email ? `<a href="mailto:${esc(email)}">${icon("mail")}${esc(email)}</a>` : ""}${github ? `<a href="${esc(github)}" target="_blank" rel="noopener">${GITHUB_MARK}${esc(github.replace(/^https?:\/\//, ""))}</a>` : ""}</div>` : ""}
    <small>© ${new Date().getFullYear()} ${esc(n)}</small></footer>`;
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
