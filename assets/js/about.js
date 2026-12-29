// 소개 · 이력 페이지: 01 About → 02 Career & Contact
$("#footer").outerHTML = footerHTML();
const P = PROFILE;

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

/* ---------- 02 Career & Contact ---------- */
if (!(P.career || []).some(g => g.items && g.items.length)) {   // 이력이 비어 있으면 연락처 섹션으로
  $("#careerList").hidden = true;
  $("#career .secHead small").textContent = "연락처";
  $("#career .secHead h2").textContent = "Contact";
}
$("#careerList").innerHTML = (P.career || []).filter(g => g.items && g.items.length).map(g => `
  <div class="tl"><h4>${esc(g.group)}</h4><ol>${g.items.map(it =>
    `<li><div class="p">${esc(it.period)}</div><strong>${esc(it.title)}</strong><span>${esc(it.desc || "")}</span></li>`).join("")}</ol></div>`).join("");
$("#contactList").innerHTML = [
  P.email && info("mail", "Email", P.email, "mailto:" + P.email),
  P.github && info("github", "GitHub", P.github.replace(/^https?:\/\//, ""), P.github),
  P.blog && info("pen", "Blog", P.blog.replace(/^https?:\/\//, ""), P.blog),
  P.resume && info("file", "이력서", "PDF 열기", P.resume)
].filter(Boolean).join("");
