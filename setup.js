"use strict";
/* What this person follows, and how much they want to see. Kept only on their own device. Loaded before app.js. */
window.SETUP = (() => {
  const g = (n, p, s, kind, grp, x) => Object.assign({ n, p, s, kind, grp }, x);
  /* kind: "team" leagues have teams to pick; "event" ones are races, tournaments and fight cards. */
  const LG = {
    nfl: g("NFL", "football/nfl", "football", "team", "Pro leagues"), nba: g("NBA", "basketball/nba", "basketball", "team", "Pro leagues"), mlb: g("MLB", "baseball/mlb", "baseball", "team", "Pro leagues"), nhl: g("NHL", "hockey/nhl", "hockey", "team", "Pro leagues"), wnba: g("WNBA", "basketball/wnba", "basketball", "team", "Pro leagues"),
    cfb: g("College football", "football/college-football", "football", "team", "College", { col: 1, q: "?groups=80&limit=200" }), cbb: g("Men's college basketball", "basketball/mens-college-basketball", "basketball", "team", "College", { col: 1, q: "?groups=50&limit=300" }), wcbb: g("Women's college basketball", "basketball/womens-college-basketball", "basketball", "team", "College", { col: 1, q: "?groups=50&limit=300" }),
    mls: g("MLS", "soccer/usa.1", "soccer", "team", "Soccer"), nwsl: g("NWSL (women)", "soccer/usa.nwsl", "soccer", "team", "Soccer"), epl: g("Premier League", "soccer/eng.1", "soccer", "team", "Soccer"), laliga: g("La Liga (Spain)", "soccer/esp.1", "soccer", "team", "Soccer"), bund: g("Bundesliga (Germany)", "soccer/ger.1", "soccer", "team", "Soccer"), seriea: g("Serie A (Italy)", "soccer/ita.1", "soccer", "team", "Soccer"), ligue1: g("Ligue 1 (France)", "soccer/fra.1", "soccer", "team", "Soccer"), ligamx: g("Liga MX (Mexico)", "soccer/mex.1", "soccer", "team", "Soccer"),
    pga: g("PGA Tour (men's golf)", "golf/pga", "golf", "tour", "Golf, tennis and more"), lpga: g("LPGA Tour (women's golf)", "golf/lpga", "golf", "event", "Golf, tennis and more"), atp: g("Men's tennis", "tennis/atp", "tennis", "tour", "Golf, tennis and more"), wta: g("Women's tennis", "tennis/wta", "tennis", "tour", "Golf, tennis and more"), f1: g("Formula 1 racing", "racing/f1", "racing", "event", "Golf, tennis and more"), nascar: g("NASCAR", "racing/nascar-premier", "racing", "event", "Golf, tennis and more"), ufc: g("UFC", "mma/ufc", "mma", "event", "Golf, tennis and more")
  };
  /* Teams that come with the full daily write-up. */
  const RICH = { nfl_1: "falcons", nba_1: "hawks", mlb_15: "braves", cfb_52: "fsu-fb", cfb_2026: "appstate-fb", cfb_61: "uga-fb", cfb_333: "bama-fb", cbb_52: "fsu-bb", cbb_2026: "appstate-bb", cbb_61: "uga-bb", cbb_333: "bama-bb", cbb_2511: "queens-bb" }, TOURS = ["pga", "atp", "wta"];
  const BL = Object.keys(RICH), KEY = "callsheet.setup"; let cur = null, unsaved = false; try { cur = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
  /* A phone that won't save: the picks last as long as this tab does. */
  const TAG = "callsheet:", told = /^callsheet!:/.test(String(window.name)); if (told) window.name = window.name.replace("!", ""); if (!cur && String(window.name).startsWith(TAG)) { try { cur = JSON.parse(window.name.slice(TAG.length)); unsaved = true; } catch (_) {} }
  /* Someone who used the app before there was a setup keeps the full view they know. */
  let old = false; if (!cur) try { old = !localStorage.getItem("callsheet.new") && Object.keys(localStorage).some(k => /^callsheet\./.test(k)); if (!old) localStorage.setItem("callsheet.new", "1"); } catch (_) {}
  const arr = a => Array.isArray(a) ? a.filter(x => typeof x === "string") : [];
  const norm = x => ({ v: 1, kind: x && x.kind === "own" ? "own" : "bloodlines", teams: arr(x && x.teams), leagues: arr(x && x.leagues).filter(k => LG[k]), view: x && x.view === "full" ? "full" : "simple" });
  const fresh = !(cur && cur.v === 1); cur = fresh ? Object.assign(norm(null), { view: "full" }) : norm(cur);
  const save = x => { cur = norm(Object.assign({}, cur, x)); const j = JSON.stringify(cur), put = () => localStorage.setItem(KEY, j);
    try { put(); unsaved = false; if (String(window.name).startsWith(TAG)) window.name = ""; } catch (_) { try { for (const k of Object.keys(localStorage)) if (/^callsheet\.own\./.test(k)) localStorage.removeItem(k); put(); unsaved = false; } catch (_) { window.name = TAG + j; unsaved = true; } } return cur; };

  const listOf = lg => { const L = window.TEAMLIST || {}, R = L[lg] || (LG[lg] && LG[lg].col ? L.ncaa : null) || []; if (!LG[lg] || !LG[lg].col) return R; const ok = new Set((window.PLAYS || {})[lg]); return R.filter(r => ok.has(String(r[0]))); };
  /* One team in the app's own shape. College rows carry no mascot in their short name, soccer rows no nickname at all. */
  function make(id) {
    const m = /^([a-z0-9]+)_(\w+)$/.exec(id), L = m && LG[m[1]], r = L && L.kind === "team" && listOf(m[1]).find(r => String(r[0]) === m[2]); if (!r) return null;
    const [eid, code, short, loc, nick, c1, c2] = r, soc = L.s === "soccer", col = L.col, nm = col ? loc : soc ? short : nick, what = m[1] === "wcbb" ? "women's basketball" : L.s;
    return { id, x: 1, eid: String(eid), code, lk: m[1], nm, full: col ? loc + " " + what : soc ? loc : loc + " " + nick, lg: L.n, sport: L.s, what: col ? what : "", c: "#" + c1, f: "#FFFFFF", t: "#" + c2, grp: col ? loc : nm, ...(col ? { college: 1 } : {}) };
  }
  /* Called once by app.js with the built-in teams: leaves only the ones this person follows. */
  function shape(TEAMS) {
    if (cur.kind !== "own") { for (const id of cur.teams) { const t = RICH[id] ? null : make(id); if (t && !TEAMS.some(x => x.id === id)) TEAMS.push(t); } return; } const by = Object.fromEntries(TEAMS.map(t => [t.id, t])), L = [];
    for (const id of cur.teams) { const t = by[RICH[id] || id] || make(id); if (t && !L.includes(t)) L.push(t); }
    for (const k of TOURS) if (cur.leagues.includes(k)) L.push(by[k]);
    TEAMS.splice(0, TEAMS.length, ...L);
  }
  const has = id => cur.kind !== "own" || TOURS.includes(id) ? cur.kind !== "own" || cur.leagues.includes(id) : cur.teams.some(x => (RICH[x] || x) === id);
  return { LG, RICH, TOURS, get: () => cur, save, fresh, old, told, tell: () => { if (unsaved) window.name = window.name.replace(/^callsheet:/, "callsheet!:"); }, unsaved: () => unsaved, listOf, make, shape, has,
    simple: () => cur.view === "simple", own: () => cur.kind === "own",
    leagues: () => cur.leagues.filter(k => !TOURS.includes(k)),
    /* Everything ticked right now, the Bloodlines teams included, and the other way round: all of those plus extras is still the Bloodlines setup. */
    picks: () => cur.kind === "own" ? { teams: cur.teams.slice(), leagues: cur.leagues.slice() } : { teams: BL.concat(cur.teams), leagues: TOURS.concat(cur.leagues) },
    pack: (teams, leagues) => BL.every(x => teams.includes(x)) && TOURS.every(x => leagues.includes(x)) ? { kind: "bloodlines", teams: teams.filter(x => !BL.includes(x)), leagues: leagues.filter(x => !TOURS.includes(x)) } : { kind: "own", teams, leagues },
    college: () => cur.kind !== "own" || cur.leagues.some(k => k === "cfb" || k === "cbb") || cur.teams.some(x => /^(cfb|cbb)_/.test(x) || /-(fb|bb)$/.test(x)) };
})();
