import { fb } from "./firebase-config.js";
import { TRACKS, JOBS, WHATSAPP } from "./data.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const root = document.documentElement, sv = localStorage.getItem("gp-theme"); if (sv) root.dataset.theme = sv;
$("#theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("gp-theme", root.dataset.theme); };
const dr = $("#drawer"), tog = o => { dr.classList.toggle("open", o); dr.setAttribute("aria-hidden", !o); };
$("#menu").onclick = () => tog(true); $("#close").onclick = () => tog(false); $$("#drawer a").forEach(a => a.onclick = () => tog(false));
const io = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: .1 });
const reveal = () => $$(".rv:not(.in)").forEach(el => io.observe(el));
const bind = () => $$(".card>button").forEach(b => b.onclick = () => b.parentElement.classList.toggle("open"));
bind();
// rotating hero word
const words = ["Nurses & Carers", "Electricians", "Chefs & Cooks", "Drivers", "Engineers"]; let w = 0;
setInterval(() => { const e = $("#rot"); e.classList.add("out"); setTimeout(() => { e.textContent = words[++w % words.length]; e.classList.remove("out"); }, 350); }, 2600);
// subtle tilt on hero card
const st = $(".stage"); st?.addEventListener("pointermove", e => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; $("#spot").style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; });
st?.addEventListener("pointerleave", () => $("#spot").style.transform = "");
// tracks + modal
const ph = t => `<div class="ph" style="--g:${t.photo ? `url('${esc(t.photo)}')` : t.g}"></div>`;
$("#trackGrid").innerHTML = TRACKS.map(t => `<article class="glass track rv" data-id="${t.id}" tabindex="0" role="button" aria-label="Open ${esc(t.name)} track">${ph(t)}<div class="t"><span>${t.icon}</span><h3>${esc(t.name)}</h3><small>${JOBS.filter(j => j.track === t.id).length} listing(s) · Tap to explore</small></div></article>`).join("");
const dlg = $("#dlg"), wa = (m) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
const open = id => { const t = TRACKS.find(x => x.id === id), js = JOBS.filter(j => j.track === id);
  $("#dlgBody").innerHTML = `<div class="glass">${ph(t)}<div class="in"><h3>${t.icon} ${esc(t.name)}</h3><p class="sub" style="margin:8px 0">${esc(t.blurb)}</p><p><b>Usually required:</b> <span style="color:var(--mu)">${esc(t.req)}</span></p><p style="margin:14px 0 6px"><b>Jobs in this track</b></p>${js.map(j => `<p style="color:var(--mu)">• ${esc(j.title)}, ${esc(j.city)}</p>`).join("") || '<p style="color:var(--mu)">No listings right now.</p>'}<div class="row" style="margin-top:16px"><a class="btn p" href="portal.html">Create account</a><button class="btn" id="dc">Close</button></div></div></div>`;
  $("#dc").onclick = () => dlg.close(); dlg.showModal(); };
$$(".track").forEach(c => { c.onclick = () => open(c.dataset.id); c.onkeydown = e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(c.dataset.id)); });
dlg.onclick = e => e.target === dlg && dlg.close();
// jobs board (Canada only)
let tf = "all"; const provs = [...new Set(JOBS.map(j => j.prov))];
$("#prov").innerHTML = '<option value="all">All provinces</option>' + provs.map(p => `<option>${esc(p)}</option>`).join("");
$("#chips").innerHTML = [{ id: "all", name: "All" }, ...TRACKS].map(t => `<button class="btn ${t.id === "all" ? "on" : ""}" data-t="${t.id}">${t.icon || ""} ${esc(t.name)}</button>`).join("");
const draw = () => { const q = $("#q").value.toLowerCase(), p = $("#prov").value;
  const l = JOBS.filter(j => (tf === "all" || j.track === tf) && (p === "all" || j.prov === p) && (j.title + j.city + j.employer).toLowerCase().includes(q));
  $("#jobGrid").innerHTML = l.map(j => `<article class="glass job rv in"><span class="tag ${j.verified ? "v" : ""}">${j.verified ? "Employer verified" : j.sample ? "Sample listing" : "Unverified, check first"}</span><h3>${esc(j.title)}</h3><p class="m">${esc(j.employer)} · ${esc(j.city)}, ${esc(j.prov)} 🇨🇦</p><p><b>${esc(j.wage)}</b></p><div class="row">${j.verifyUrl ? `<a class="btn" href="${esc(j.verifyUrl)}" target="_blank" rel="noopener">Verify</a>` : ""}<a class="btn p" href="${wa("Hello, I am interested in: " + j.title + " (" + j.city + ")")}">Ask about this job</a></div></article>`).join("") || '<div class="glass note">No Canadian jobs match. Try another filter.</div>'; };
$("#chips").onclick = e => { const b = e.target.closest("button"); if (!b) return; tf = b.dataset.t; $$("#chips button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
$("#q").oninput = draw; $("#prov").onchange = draw; draw(); reveal();
// approved stories
const photo = s => s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}">` : "";
try { const f = await fb(); if (f) {
  const snap = await f.getDocs(f.query(f.collection(f.db, "stories"), f.where("status", "==", "approved"), f.orderBy("createdAt", "desc"), f.limit(12))), list = snap.docs.map(d => d.data());
  if (list.length) {
    $("#storyGrid").innerHTML = list.map(s => `<article class="glass slide rv in">${photo(s)}<q>${esc(s.text)}</q><span class="m"><b>${esc(s.name)}</b> · ${esc(s.job)}, ${esc(s.city)}</span></article>`).join("");
    let i = 0; const show = n => { i = n; const s = list[n]; $("#slide").innerHTML = `${photo(s)}<p class="m">Canada Workforce Spotlight</p><q>${esc(s.text)}</q><span class="m"><b>${esc(s.name)}</b> · ${esc(s.job)}, ${esc(s.city)}</span>`; $$("#dots i").forEach((d, k) => d.classList.toggle("on", k === n)); };
    $("#dots").innerHTML = list.map((_, k) => `<i data-k="${k}"></i>`).join(""); $$("#dots i").forEach(d => d.onclick = () => show(+d.dataset.k)); show(0); if (list.length > 1) setInterval(() => show((i + 1) % list.length), 6000);
  } } } catch (e) { console.warn(e); }
