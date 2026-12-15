import { fb } from "./firebase-config.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
// theme + drawer
const root = document.documentElement, saved = localStorage.getItem("gp-theme");
if (saved) root.dataset.theme = saved;
$("#theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("gp-theme", root.dataset.theme); };
const dr = $("#drawer"), tog = o => { dr.classList.toggle("open", o); dr.setAttribute("aria-hidden", !o); };
$("#menu").onclick = () => tog(true); $("#close").onclick = () => tog(false); $$("#drawer a").forEach(a => a.onclick = () => tog(false));
// clickable explaining cards
$$(".card button").forEach(b => b.onclick = () => b.parentElement.classList.toggle("open"));
// scroll reveal
const io = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));
// approved stories (spotlight + grid)
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const photo = s => s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}">` : "";
try {
  const f = await fb();
  if (f) {
    const snap = await f.getDocs(f.query(f.collection(f.db, "stories"), f.where("status", "==", "approved"), f.orderBy("createdAt", "desc"), f.limit(12)));
    const list = snap.docs.map(d => d.data());
    if (list.length) {
      $("#storyGrid").innerHTML = list.map(s => `<article class="glass slide rv in">${photo(s)}<q>${esc(s.text)}</q><span class="m"><b>${esc(s.name)}</b> · ${esc(s.job)}, ${esc(s.city)}</span></article>`).join("");
      let i = 0; const show = n => { i = n; const s = list[n]; $("#slide").innerHTML = `${photo(s)}<p class="m">Canada Workforce Spotlight</p><q>${esc(s.text)}</q><span class="m"><b>${esc(s.name)}</b> · ${esc(s.job)}, ${esc(s.city)}</span>`; $$("#dots i").forEach((d, k) => d.classList.toggle("on", k === n)); };
      $("#dots").innerHTML = list.map((_, k) => `<i data-k="${k}"></i>`).join(""); $$("#dots i").forEach(d => d.onclick = () => show(+d.dataset.k));
      show(0); if (list.length > 1) setInterval(() => show((i + 1) % list.length), 6000);
    }
  }
} catch (e) { console.warn("Stories unavailable:", e); }
