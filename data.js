// EDIT THIS FILE. Put your REAL tracks, photos and verified jobs here.
// photo: path to your image, e.g. "assets/nursing.jpg" (upload it to the assets folder). Leave "" until you have one.
export const TRACKS = [
  { id:"health", icon:"🩺", name:"Healthcare & Care", photo:"", g:"linear-gradient(135deg,#0e9f86,#1b4fd8)", blurb:"Personal support workers, care aides, nurses and health assistants.", req:"Relevant certificate or licence, clean police record, English test (CLB 4–7 depending on role)." },
  { id:"trades", icon:"🔧", name:"Skilled Trades", photo:"", g:"linear-gradient(135deg,#ff8a4c,#c0262d)", blurb:"Electricians, welders, carpenters, mechanics and construction crews.", req:"Trade test or apprenticeship proof, years of experience, references on letterhead." },
  { id:"hosp", icon:"🍽️", name:"Hospitality & Culinary", photo:"", g:"linear-gradient(135deg,#f6c453,#c0262d)", blurb:"Cooks, chefs, hotel staff and food service supervisors.", req:"Work history, certificates (food safety helps), English or French." },
  { id:"logi", icon:"🚛", name:"Transport & Logistics", photo:"", g:"linear-gradient(135deg,#7c5cff,#1b4fd8)", blurb:"Warehouse, delivery, forklift and long-haul roles.", req:"Valid licences, experience letters, safety training records." },
  { id:"agri", icon:"🌾", name:"Agriculture & Food", photo:"", g:"linear-gradient(135deg,#4ade80,#0e9f86)", blurb:"Farm workers, greenhouse and food-processing roles.", req:"Hands-on experience, physical fitness, references." },
  { id:"tech", icon:"💻", name:"IT & Engineering", photo:"", g:"linear-gradient(135deg,#22d3b0,#7c5cff)", blurb:"Developers, technicians, engineers and clean-energy roles.", req:"Degree or portfolio, English test, work references." }
];
// sample:true shows a "Sample listing" tag. Delete the sample jobs and add real ones. Set verified:true only after you have confirmed the employer yourself, and add verifyUrl.
export const JOBS = [
  { title:"Personal Support Worker", track:"health", employer:"Example Care Home", city:"Calgary", prov:"Alberta", wage:"CAD 22–26/hr", sample:true },
  { title:"Industrial Electrician", track:"trades", employer:"Example Contractors", city:"Edmonton", prov:"Alberta", wage:"CAD 36–44/hr", sample:true },
  { title:"Line Cook", track:"hosp", employer:"Example Resort", city:"Banff", prov:"Alberta", wage:"CAD 20–25/hr", sample:true },
  { title:"Warehouse Associate", track:"logi", employer:"Example Logistics", city:"Winnipeg", prov:"Manitoba", wage:"CAD 20–24/hr", sample:true },
  { title:"Greenhouse Worker", track:"agri", employer:"Example Farms", city:"Leamington", prov:"Ontario", wage:"CAD 18–22/hr", sample:true },
  { title:"Software Support Technician", track:"tech", employer:"Example Tech", city:"Halifax", prov:"Nova Scotia", wage:"CAD 28–36/hr", sample:true }
];
export const WHATSAPP = "254700000000"; // your number, no + sign
