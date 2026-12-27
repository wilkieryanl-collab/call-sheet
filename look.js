"use strict";
/* The look: real team logos and the light behind two teams. Loaded before app.js; needs teams.js. */
window.LOOK = (() => {
  const L = window.TEAMLIST || {}, esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const DIR = { nfl: "nfl", nba: "nba", mlb: "mlb", cfb: "ncaa", cbb: "ncaa", ncaa: "ncaa", wcbb: "ncaa", nhl: "nhl", wnba: "wnba", mls: "mls", nwsl: "nwsl", epl: "epl", laliga: "laliga", bund: "bund", seriea: "seriea", ligue1: "ligue1", ligamx: "ligamx" }, SOC = new Set(["mls", "nwsl", "epl", "laliga", "bund", "seriea", "ligue1", "ligamx"]), MINE = { braves: 15, falcons: 1, hawks: 1, fsu: 52, appstate: 2026, uga: 61, bama: 333, queens: 2511 };
  const byId = {}, byName = {};
  for (const k in L) { byId[k] = new Map(); for (const [id, ab, sh, loc, nick, c1, c2, kind, file] of L[k]) byId[k].set(String(id), { k, id: String(id), ab, sh, loc, nick, c1, c2, kind, file: file || (k === "ncaa" || SOC.has(k) ? id : ab.toLowerCase()) }); }
  const flat = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/\bst\b\.?(?!\s*(john|bon|jos|pet|fran|mary|thom))/g, "state").replace(/[^a-z0-9]+/g, " ").trim();
  const ALIAS = { "pitt": 221, "ole miss": 145, "uconn": 41, "umass": 113, "ulm": 2433, "nc state": 152, "central florida": 2116, "miami fl": 2390, "miami": 2390, "miami ohio": 193, "miami oh": 193, "southern cal": 30, "louisiana monroe": 2433, "grambling state": 2755 };
  const names = {}; for (const k in byId) { names[k] = []; for (const t of byId[k].values()) for (const n of k === "ncaa" ? [t.loc + " " + t.nick, t.loc, t.sh] : SOC.has(k) ? [t.loc, t.sh] : [t.nick, t.loc + " " + t.nick]) names[k].push([flat(n), t]); names[k].sort((a, b) => b[0].length - a[0].length); }
  /* The team a written name means, or null: the longest place name it starts with. */
  function find(lg, name) {
    const k = DIR[lg]; if (!byId[k]) return null; const key = k + "|" + name; if (key in byName) return byName[key];
    const st1 = k === "ncaa" && /\(([A-Z][A-Z])\)/.exec(name); if (st1 && !/OH|FL/.test(st1[1])) { const q = flat(name), z = names[k].find(x => q === x[0] || q.startsWith(x[0] + " ") && x[0].endsWith(" " + st1[1].toLowerCase())); return byName[key] = z ? z[1] : null; }
    const n = flat(String(name).replace(/^(No\.|#)\s*\d+\s*/, "").replace(/\((?!OH|FL|Ohio|Fla)[^)]*\)?.*$/i, "")); if (!n) return null;
    const al = k === "ncaa" && ALIAS[n], hit = al ? byId[k].get(String(al)) : (names[k].find(x => k === "ncaa" ? n === x[0] || (n.startsWith(x[0] + " ") && flat(x[1].nick).split(" ").pop() === n.split(" ").pop()) : n === x[0] || n.endsWith(" " + x[0])) || [])[1];
    return byName[key] = hit || null;
  }
  const mine = t => t.tour ? null : t.x ? (byId[DIR[t.lk]] || new Map()).get(t.eid) || null : (byId[DIR[t.lk]] || new Map()).get(String(MINE[t.id.replace(/-(fb|bb)$/, "")])) || null;
  const get = (lg, id) => (byId[DIR[lg]] || new Map()).get(String(id)) || null;

  /* Logos come from ESPN's picture server. One that doesn't load becomes a circle with the team's letters. */
  const bad = new Set(), dark = () => document.documentElement.dataset.theme !== "light";
  const letters = (code, s, cls) => '<span class="nologo ' + (cls || "") + '" style="width:' + s + "px;height:" + s + "px;font-size:" + Math.round(s * .32) + 'px" aria-hidden="true">' + esc(String(code || "").slice(0, 4)) + "</span>";
  function logo(x, s, o = {}) {
    if (!x) return letters(o.code, s, o.cls);
    const d = (o.dark || dark()) && x.kind === 1, big = s > 60 ? 500 : 120, u = x.src || "https://a.espncdn.com/combiner/i?img=/i/teamlogos/" + (SOC.has(x.k) ? "soccer" : x.k) + "/500" + (d ? "-dark" : "") + "/" + x.file + ".png&w=" + big + "&h=" + big + "&transparent=true";
    if (x.kind === 2 || bad.has(u)) return letters(x.ab || o.code, s, o.cls);
    return '<img class="tlogo ' + (o.cls || "") + '" src="' + esc(u) + '" width="' + s + '" height="' + s + '" alt="" decoding="sync" data-code="' + esc(x.ab || o.code) + '">';
  }
  document.addEventListener("error", e => { const i = e.target; if (!i || !i.matches || !i.matches("img.tlogo")) return; bad.add(i.getAttribute("src")); if (i.classList.contains("wmk")) i.remove(); else i.outerHTML = letters(i.dataset.code, i.width, i.className.replace("tlogo", "")); }, true);

  /* A team's light: its main color, never so bright that white text gets lost, fading into a darker one. */
  const hsl = hex => { hex = String(hex || "").replace("#", ""); if (!/^[0-9a-f]{6}$/i.test(hex)) return null; const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const H = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [H * 60, d / (1 - Math.abs(2 * l - 1)), l]; };
  const css = ([a, s, l]) => "hsl(" + a.toFixed(0) + " " + (s * 100).toFixed(0) + "% " + (l * 100).toFixed(0) + "%)";
  function light(c1, c2, not) {
    const a = hsl(c1), b = hsl(c2), ok = c => c && c[1] > .25 && c[2] > .08 && c[2] < .93;
    let c = ok(a) && a[2] >= .24 ? a : ok(b) && b[2] >= .2 ? b : ok(a) ? a : null;
    if (c && not && Math.abs(c[0] - not[0]) < 18 && Math.abs(c[1] - not[1]) < .35) { const o = c === a ? b : a; c = ok(o) ? o : [c[0], c[1] * .55, c[2] * .6]; }
    if (!c) c = [220, .14, .3];
    const yellow = c[0] > 32 && c[0] < 75, m = [c[0], Math.min(c[1], .88), Math.min(yellow ? .3 : .41, Math.max(.24, c[2]))], o = c === a ? b : a, dk = o && ok(o) && o[2] < .3 ? [o[0], o[1], Math.max(.13, o[2])] : [m[0], m[1] * .95, m[2] * .58];
    return { hsl: m, mid: css(m), edge: css(dk), bar: "linear-gradient(" + css([m[0], m[1], Math.min(.56, m[2] + .14)]) + "," + css([m[0], m[1], m[2] * .86]) + ")" };
  }
  /* A team color that reads as text on the page: at least 4.6 to 1 against the page and its cards, lightened or darkened until it does. */
  const lum = ([h, s, l]) => { const f = n => { const k = (n + h / 30) % 12, v = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(0) + .7152 * f(8) + .0722 * f(4); };
  function accent(t) { const c = lightOf(t).hsl.slice(), d = dark(), bgL = d ? .0137 : .87; if (c[1] < .2) return "var(--ink)"; for (let i = 0; i < 60; i++) { const x = lum(c), k = (Math.max(x, bgL) + .05) / (Math.min(x, bgL) + .05); if (k >= 4.7) break; c[2] += d ? .012 : -.012; } return css(c); }
  const TOUR = { pga: ["1D6FB8", "0B2A4A"], atp: ["0B6E99", "0B2A4A"], wta: ["8A4FBF", "2A1550"] };
  const lightOf = (t, not) => { const m = mine(t), c = TOUR[t.id] || (m ? [m.c1, m.c2] : [t.c, t.t]); return light(c[0], c[1], not); };
  const duo = (a, b) => "--m1:" + a.mid + ";--e1:" + a.edge + ";--m2:" + b.mid + ";--e2:" + b.edge;

  /* Dark is the app's look. Light, or following the phone, is a choice kept on this device. */
  const mq = matchMedia("(prefers-color-scheme: dark)"), pref = () => { try { return JSON.parse(localStorage.getItem("callsheet.theme")) || "dark"; } catch (_) { return "dark"; } };
  const apply = () => { const p = pref(); document.documentElement.dataset.theme = p === "auto" ? (mq.matches ? "dark" : "light") : p === "light" ? "light" : "dark"; const m = document.querySelector("meta[name=theme-color]"); if (m) m.content = dark() ? "#0b0c0f" : "#ffffff"; };
  apply(); mq.addEventListener("change", () => { apply(); if (window.redraw) redraw(); });
  const setTheme = p => { try { localStorage.setItem("callsheet.theme", JSON.stringify(p)); } catch (_) {} apply(); };
  return { find, mine, get, logo, light, lightOf, accent, duo, pref, setTheme, dark };
})();
