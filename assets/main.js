{
const S = window.SITE || {};
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = id => document.getElementById(id);
const initials = n => String(n || "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "?";
const safeUrl = u => /^(https?:|mailto:|assets\/|\.\/|\/)/i.test(u || "") ? u : "";
const ext = (u, label) => `<a href="${esc(u)}" target="_blank" rel="noopener">${label}</a>`;

/* Header */
document.title = S.name || document.title;
$("name").textContent = S.name || "";
$("sub").textContent = S.subtitle || "";
/* bio comes from your own data.js, so its links are kept; anything else is escaped */
const linkOnly = t => esc(t).replace(/&lt;a href=&quot;(https?:[^&"]+)&quot;&gt;(.*?)&lt;\/a&gt;/g, (_, u, x) => `<a href="${u}" target="_blank" rel="noopener">${x}</a>`);
$("bio").innerHTML = (S.bio || []).map(p => `<p>${linkOnly(p)}</p>`).join("");
const R = S.research || {};
$("resIntro").textContent = R.intro || "";
$("resList").innerHTML = (R.items || []).map(r => `<li><b>${esc(r.lead)}</b> ${esc(r.text)}</li>`).join("");
if (!R.intro && !(R.items || []).length) $("research").hidden = true;
const links = [];
if (S.email) links.push(`<a href="mailto:${esc(S.email)}">Email</a>`);
if (safeUrl(S.cv)) links.push(ext(S.cv, "CV"));
(S.links || []).forEach(l => links.push(safeUrl(l.url) ? ext(l.url, esc(l.label)) : `<span class="soon" title="Link coming soon">${esc(l.label)}</span>`));
$("links").innerHTML = links.join("");
$("photo").innerHTML = S.photo ? `<img src="${esc(safeUrl(S.photo))}" alt="Photo of ${esc(S.name)}">` : esc(initials(S.name));

/* News: a scrolling list */
$("newsList").innerHTML = (S.news || []).map(n =>
  `<li><span class="d">[${esc(n.date)}]</span> ${esc(n.text)}${n.isNew ? '<span class="new">new</span>' : ""}</li>`).join("");

/* When a paper has no image, its teaser is the same tactile animation as the name underline */
const teaser = (img, seed, poster) => {
  const u = safeUrl(img), po = safeUrl(poster);
  if (!u) return `<svg class="gelanim" data-seed="${seed}" aria-hidden="true"></svg>`;
  return /\.(mp4|webm)$/i.test(u) ? `<video src="${esc(u)}"${po ? ` poster="${esc(po)}"` : ""} autoplay muted loop playsinline preload="metadata"></video>` : `<img src="${esc(u)}" alt="" loading="lazy">`;
};

/* Publications */
const me = S.name || "";
const boldMe = a => esc(a).replace(esc(me), `<b>${esc(me)}</b>`);
const ORDER = [["project", "website"], ["arxiv", "arXiv"], ["pdf", "paper"], ["video", "video"], ["code", "code"]];  // pdf shows only when set; the other four always show
const bibs = [];
const pubs = (S.publications || []).slice().sort((a, b) => (b.year || 0) - (a.year || 0) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
$("pubs").innerHTML = pubs.map((p, i) => {
  const L = p.links || {};
  const ls = ORDER.filter(([k]) => k !== "pdf" || safeUrl(L[k])).map(([k, n]) => safeUrl(L[k]) ? ext(L[k], n) : `<span class="soon" title="Link coming soon">${n}</span>`);
  if (p.bibtex) { bibs[i] = p.bibtex; ls.push(`<button type="button" data-bib="${i}">bibtex</button>`); }
  const pres = (p.presented || []).map(w => `<li>${safeUrl(w.url) ? ext(w.url, esc(w.text)) : esc(w.text)}${w.badge ? `<span class="tag">${esc(w.badge)}</span>` : ""}</li>`).join("");
  return `<article class="row"><div class="teaser">${teaser(p.image, i + 1, p.poster)}</div><div>
    ${safeUrl(L.project) ? `<a class="ptitle" href="${esc(L.project)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : `<span class="ptitle">${esc(p.title)}</span>`}
    <p class="au">${boldMe(p.authors)}</p>
    <p><span class="ve">${esc(p.venue)}</span>, ${esc(p.year)}</p>
    ${pres ? `<ul class="pres">${pres}</ul>` : ""}
    ${ls.length ? `<p class="lk">${ls.join("")}</p>` : ""}
    ${p.summary ? `<p class="sm">${esc(p.summary)}</p>` : ""}</div></article>`;
}).join("");
const links2 = (S.links || []).find(l => /scholar/i.test(l.label) && safeUrl(l.url));
$("morePubs").innerHTML = links2 ? `Full list on ${ext(links2.url, "Google Scholar")}.` : "";

/* BibTeX dialog */
const dlg = $("bib");
$("pubs").addEventListener("click", e => {
  const b = e.target.closest("[data-bib]"); if (!b) return;
  $("bibText").textContent = bibs[b.dataset.bib] || "";
  $("bibCopy").textContent = "Copy";
  dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
});
$("bibCopy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("bibText").textContent); $("bibCopy").textContent = "Copied"; }
  catch (err) { $("bibCopy").textContent = "Select the text to copy"; }
});
$("bibClose").addEventListener("click", () => dlg.close ? dlg.close() : dlg.removeAttribute("open"));

/* Students: hidden until showStudents is true in data.js */
if (!S.showStudents) {
  $("students")?.remove();
  document.querySelector('nav.top a[href="#students"]')?.remove();
} else {
const card = s => `<div class="st"><div class="ph">${s.photo ? `<img src="${esc(safeUrl(s.photo))}" alt="">` : esc(initials(s.name))}</div><div>
  <p>${safeUrl(s.url) ? ext(s.url, esc(s.name)) : esc(s.name)}</p>
  <p class="pg">${esc(s.program)}${s.since ? `, since ${esc(s.since)}` : ""}</p><p class="pg">${esc(s.project)}</p></div></div>`;
const st = S.students || [];
$("stuNow").innerHTML = st.filter(s => s.status !== "alumni").map(card).join("");
const alum = st.filter(s => s.status === "alumni");
$("stuAlum").innerHTML = alum.length ? `<h3 style="font-weight:400;margin:24px 0 10px">Former students</h3><div class="stu">${alum.map(card).join("")}</div>` : "";

}

/* Awards, service, footer */
$("awardList").innerHTML = (S.awards || []).map(a => `<li><b>${esc(a.year)}</b>: ${esc(a.text)}</li>`).join("");
$("serviceList").innerHTML = (S.service || []).map(a => `<li>${esc(a.text)}</li>`).join("");
$("copy").textContent = `© ${new Date().getFullYear()} ${S.name || ""}`;

/* Tactile imprint: an object presses into the gel, slides (shear), and lifts off, on a loop.
   Drives the name underline (#gel) and every placeholder teaser (svg.gelanim). */
const NS = "http://www.w3.org/2000/svg";
const still = matchMedia("(prefers-reduced-motion: reduce)");
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
let gid = 0;
const makeGel = (svg, rowsAcross, phase) => {
  const g = { svg, pts: [], patch: null, W: 0, H: 0, step: 10, phase, id: "pd" + (gid++) };
  g.build = () => {
    const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
    g.W = W; g.H = H; g.step = Math.max(6, Math.round(H / rowsAcross));
    svg.innerHTML = `<defs><radialGradient id="${g.id}" cx="45%" cy="42%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".65" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#1c1a14" stop-opacity=".18"/></radialGradient></defs>`;
    g.patch = document.createElementNS(NS, "ellipse"); g.patch.setAttribute("fill", `url(#${g.id})`); svg.appendChild(g.patch);
    const gl = document.createElementNS(NS, "g"), gd = document.createElementNS(NS, "g");
    gl.setAttribute("stroke", "#1772d0"); gl.setAttribute("stroke-width", g.step > 12 ? "1.2" : ".9"); gd.setAttribute("fill", "#1c1a14");
    svg.append(gl, gd); g.pts = [];
    for (let y = g.step / 2; y < H; y += g.step) for (let x = g.step / 2; x < W + g.step; x += g.step) {
      const l = document.createElementNS(NS, "line"), c = document.createElementNS(NS, "circle");
      l.setAttribute("x1", x.toFixed(1)); l.setAttribute("y1", y.toFixed(1));
      gl.appendChild(l); gd.appendChild(c); g.pts.push({ x, y, l, c });
    }
  };
  g.frame = ms => {
    if (!g.pts.length) return;
    const { W, H, step } = g, P = 7, u = (((ms / 1000 + g.phase) % P) + P) % P / P;
    const x0 = W < 520 ? .4 : .5, x1 = W < 520 ? .75 : .8;
    let d, s, v;
    if (u < .18) { d = ease(u / .18); s = 0; v = 0; }                                                   // press in
    else if (u < .62) { d = 1; s = ease((u - .18) / .44); v = Math.sin(Math.PI * (u - .18) / .44); }   // slide
    else if (u < .8) { d = 1 - ease((u - .62) / .18); s = 1; v = 0; }                                   // lift off
    else { d = 0; s = 1 - ease((u - .8) / .2); v = 0; }                                                 // rest
    const cx = W * (x0 + (x1 - x0) * s), cy = H * .52, R = Math.max(H * .38, step * 2.6, 24);
    g.patch.setAttribute("cx", cx); g.patch.setAttribute("cy", cy);
    g.patch.setAttribute("rx", R * 1.25 * (.6 + .4 * d)); g.patch.setAttribute("ry", R * .9 * (.6 + .4 * d));
    g.patch.setAttribute("opacity", d.toFixed(3));
    for (const p of g.pts) {
      const dx = p.x - cx, dy = p.y - cy, r = Math.hypot(dx / 1.25, dy / .9), q = r / R;
      const f = Math.exp(-(q ** 2) * 1.6) * d, push = f * step * .75, shear = Math.exp(-(q ** 2) * 2) * d * step * (.15 + .45 * v);
      const nx = p.x + (r ? dx / r : 0) * push + shear, ny = p.y + (r ? dy / r : 0) * push * .8;
      p.c.setAttribute("cx", nx.toFixed(1)); p.c.setAttribute("cy", ny.toFixed(1));
      p.c.setAttribute("r", (step * .15 + f * step * .1).toFixed(2)); p.c.setAttribute("fill-opacity", (.5 + f * .4).toFixed(2));
      const on = push + shear > 2;
      p.l.setAttribute("x2", (on ? nx : p.x).toFixed(1)); p.l.setAttribute("y2", (on ? ny : p.y).toFixed(1));
      p.l.setAttribute("stroke-opacity", on ? ".55" : "0");
    }
  };
  return g;
};
const gels = [];
const nameGel = $("gel");
if (nameGel) gels.push(makeGel(nameGel, 3.3, 0));
document.querySelectorAll("svg.gelanim").forEach((s, i) => gels.push(makeGel(s, 11, 1.7 + i * 2.3)));

let paused = false, raf = 0, t0 = null, tOff = 2800;
const loop = t => {
  if (t0 === null) t0 = t - tOff / (still.matches ? .5 : 1);
  tOff = (t - t0) * (still.matches ? .5 : 1);   // reduced-motion setting: same loop at half speed
  gels.forEach(g => g.frame(tOff));
  raf = !paused && !document.hidden ? requestAnimationFrame(loop) : 0;
};
const start = () => { if (!raf && !paused && !document.hidden) { t0 = null; raf = requestAnimationFrame(loop); } };
const gelObs = new ResizeObserver(es => { es.forEach(e => { const g = gels.find(x => x.svg === e.target); if (g) { g.build(); g.frame(tOff); } }); start(); });
gels.forEach(g => gelObs.observe(g.svg));
document.addEventListener("visibilitychange", start);
const btn = $("gelBtn");
btn?.addEventListener("click", () => {
  paused = !paused;
  btn.setAttribute("aria-pressed", paused);
  if (paused) { cancelAnimationFrame(raf); raf = 0; } else start();
});
}
