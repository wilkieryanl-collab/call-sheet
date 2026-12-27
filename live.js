/* Live scores, start times, TV, records and the DraftKings line, straight from ESPN's public score feed.
   The feed is unofficial: if it changes or stops answering, the app keeps showing the daily sheets. */
{
  const B = window.ESPN_BASE || "https://site.api.espn.com/apis/site/v2/sports/";
  const F = "football/college-football", H = "basketball/mens-college-basketball";
  const MAP = { braves: ["baseball/mlb", 15], falcons: ["football/nfl", 1], hawks: ["basketball/nba", 1], "fsu-fb": [F, 52], "fsu-bb": [H, 52], "appstate-fb": [F, 2026], "appstate-bb": [H, 2026], "uga-fb": [F, 61], "uga-bb": [H, 61], "bama-fb": [F, 333], "bama-bb": [H, 333], "queens-bb": [H, 2511] };
  for (const t of TEAMS) if (t.x) MAP[t.id] = [SETUP.LG[t.lk].p, t.eid];
  for (const k of Object.keys(MAP)) if (!T[k]) delete MAP[k];
  const TOURS = { pga: "golf/pga", atp: "tennis/atp", wta: "tennis/wta" }; for (const k of Object.keys(TOURS)) if (!T[k]) delete TOURS[k];
  const ev = {}, results = {}, offs = {}; // the feed's current game per team, and finals the daily sheet doesn't have yet
  let hit = 0, miss0 = 0; // answers and failures since the last check
  const get = async p => { const c = new AbortController(), k = setTimeout(() => c.abort(), 12000); try { const r = await fetch(B + p, { signal: c.signal }); if (!r.ok) throw new Error(r.status); const j = await r.json(); hit++; return j; } catch (e) { miss0++; throw e; } finally { clearTimeout(k); } };
  const etDay = d => { const o = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(d)).map(x => [x.type, x.value])); return o.year + "-" + o.month + "-" + o.day; };
  const etTime = d => new Date(d).toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }) + " ET";
  const pts = x => isO(x.score) ? txt(x.score.displayValue) : txt(x.score);
  const recOf = x => { const a = objs(x.records || x.record), o = a.find(y => /total|overall/i.test(y.type + y.name)) || a[0]; return o ? txt(o.summary || o.displayValue) : ""; };

  /* One ESPN event, in the app's own shape. */
  function read(id, e) {
    const c = objs(e.competitions)[0], my = String(MAP[id][1]); if (!c) return null;
    const us = objs(c.competitors).find(x => String(isO(x.team) ? x.team.id : x.id) === my), them = objs(c.competitors).find(x => x !== us); if (!us || !them) return null;
    const st = (c.status || e.status || {}).type || {}, offw = (/postponed|cancell?ed|suspended|delayed_?to/i.exec(st.name) || [""])[0].replace(/cancell?ed/i, "Called off"), state = offw ? "off" : st.state, day = c.timeValid === false ? txt(e.date).slice(0, 10) : etDay(e.date);
    const mk = b => txt(isO(b.market) ? b.market.type : b.market).toLowerCase(), far = b => /^(home|away)$/.test(mk(b)) && mk(b) !== us.homeAway, nmOf = b => (Array.isArray(b.names) ? b.names : isO(b.media) ? [b.media.shortName] : []).map(txt), theirs = objs(c.broadcasts).filter(far).flatMap(nmOf), tv = [...new Set(objs(c.broadcasts).slice().sort((a, b) => far(a) - far(b)).flatMap(b => Array.isArray(b.names) ? b.names : isO(b.media) ? [b.media.shortName] : []).map(txt).filter(Boolean))], v = isO(c.venue) ? c.venue : {}, ad = isO(v.address) ? v.address : {};
    const g = { cup: (c.type || {}).slug === "commissioners-cup", eid: txt(e.id), offw: offw && Cap(offw.toLowerCase()), warm: ((e.seasonType || {}).type || (e.season || {}).type) === 1, state, date: day, time: c.timeValid === false ? null : etTime(e.date), opponent: txt(them.team.displayName), homeAway: c.neutralSite ? "neutral" : us.homeAway, opponentRecord: recOf(them), theirs, venue: txt(v.fullName), city: joinPlace(ad), tv, us: pts(us), them: pts(them), rec: recOf(us), detail: txt(st.shortDetail || st.detail), long: txt(st.detail || st.shortDetail), abbr: txt(us.team.abbreviation), opAbbr: txt(them.team.abbreviation) };
    const lsOf = x => objs(x.linescores).map(p => txt(p.displayValue) || txt(p.value)); g.ls = lsOf(us); g.lt = lsOf(them);
    const o = objs(c.odds)[0], side = us.homeAway === "home" ? "home" : "away";
    if (o) { const p = k => { const z = isO(o[k]) && isO(o[k][side]) ? o[k][side].close || o[k][side].open : null; return z || {}; }, n = num(o.spread), line = txt(p("pointSpread").line) || (n == null ? "" : (x => (x > 0 ? "+" : "") + x)(side === "home" ? n : -n));
      g.odds = { book: txt((o.provider || {}).name) || "DraftKings", via: "ESPN", asOf: iso(), spread: line ? g.abbr + " " + (/^(0|EVEN|PK|\+0|-0)$/i.test(line) ? "PK" : line) : "", moneyline: txt(p("moneyline").odds), total: txt(o.overUnder), url: url((objs(e.links)[0] || {}).href) }; }
    const s = isO(c.situation) ? c.situation : {}; g.last = isO(s.lastPlay) ? txt(s.lastPlay.text).replace(/^\([\d:]+\)\s*/, "").replace(/\(?\b(Shotgun|No Huddle(, Shotgun)?)\b\)?[-, ]*/gi, "") : "";
    g.leaders = objs(c.leaders).concat(objs(us.leaders)).filter(l => !/PerGame|rating/i.test(txt(l.name))).slice(0, 3).map(l => { const w = objs(l.leaders)[0]; return w && isO(w.athlete) ? { name: txt(w.athlete.displayName), line: txt(w.displayValue) + (/[a-z]/i.test(txt(w.displayValue)) ? "" : " " + txt(l.displayName).toLowerCase()) } : null; }).filter(Boolean);
    const hl = objs(c.headlines)[0]; g.recap = hl ? txt(hl.description).replace(/^[\s\u2014\u2013-]+/, "") : "";
    return g;
  }
  const joinPlace = a => [a.city, a.state || (a.country === "USA" ? "" : a.country)].map(txt).filter(Boolean).join(", ");
  const near = (a, b) => { const x = pd(a), y = pd(b); return x && y && Math.abs(x - y) <= 2 * 864e5; };
  const word = s => slug(s).split("-").filter(w => w.length > 2);
  const sameTeam = (a, b) => { const A = word(a), Bb = word(b); return A.some(w => Bb.includes(w) && !/^(state|university|new|san|los|city|north|south|west|east)$/.test(w)); };
  const kindOf = n => /\+|peacock|prime|netflix|league pass|\.tv|max$|app$|stream/i.test(n) ? "Streaming" : "TV";
  const strip = n => slug(n).replace(/-/g, "");
  const tune = (g, old) => { const w = objs(old).slice(), out = g.tv.filter(n => !w.some(x => strip(x.name).includes(strip(n)) || strip(n).includes(strip(x.name)))).map(n => ({ name: n, kind: kindOf(n) })); const f = out.filter(x => objs([g]).some(y => y.theirs.includes(x.name))); return out.filter(x => !f.includes(x)).concat(w, f); };

  /* Lay the feed over the daily sheet. The sheet keeps the previews, keys and stories; the feed wins on facts that move. */
  /* Newer results and headlines than the morning write-up knew about go on top of it. */
  const std = {}, tot = r => { const m = /^(\d+)-(\d+)(?:-(\d+))?$/.exec(txt(r)); return m ? +m[1] + +m[2] + (+m[3] || 0) : -1; };
  function recNow(id, x, d) {
    const m = /^(\d+)-(\d+)(?:-(\d+))?$/.exec(txt(d.record)), N = Object.values(results[id] || {}).filter(g => !g.cup && !g.warm && isFinite(parseInt(g.us)) && !(d.lastGame && d.lastGame.date >= g.date)), v = std[id] || {}; if (!m || !N.length) return x;
    const c = [+m[1], +m[2], +m[3] || 0]; for (const g of N) c[+g.us > +g.them ? 0 : +g.us < +g.them ? 1 : 2]++; const own = c[0] + "-" + c[1] + (c[2] ? "-" + c[2] : ""), ok = r => tot(r) >= tot(own), r1 = ok(v.rec) ? v.rec : ok(x.record) ? x.record : own;
    /* The head coach's records move with the team's. */
    const z = /^(\d+)-(\d+)(?:-(\d+))?$/.exec(r1) || [], dw = z[1] - m[1], dl = z[2] - m[2], up = s => txt(s).replace(/^(\d+)-(\d+)/, (_, a, b) => (+a + dw) + "-" + (+b + dl)), c0 = x.coach, o = { record: r1, standing: ok(v.rec) ? v.st : "" };
    if (c0 && c0.name && dw >= 0 && dl >= 0) {
      o.coach = Object.assign({}, c0, { recordHere: up(c0.recordHere) }); const C = (x.people || {}).coaches || {}, k = Object.keys(C).find(n => nkey(n) === nkey(c0.name)), p = k && C[k];
      if (p) { const car = T[id].college ? "careerCollege" : "careerPro", here = /^\d+-\d+/.exec(txt(p.recordHere)); o.people = Object.assign({}, x.people, { coaches: Object.assign({}, C, { [k]: Object.assign({}, p, { recordHere: up(p.recordHere), [car]: up(p[car]), stops: Array.isArray(p.stops) ? p.stops.map(q => here && q && txt(q.record) === here[0] ? Object.assign({}, q, { record: up(q.record) }) : q) : p.stops }) }) }); }
    }
    return Object.assign({}, x, o);
  }
  const lay = (id, d) => { let x = lay0(id, d); if (!x || !T[id]) return x; if (x.late) x = OWN.newer(T[id], T[id].x ? x : recNow(id, x, d)); if (!T[id].x && wire[id] && wire[id].a) x = Object.assign({}, x, { news: OWN.freshNews(T[id], x, wire[id].a) }); return BOX.write(T[id], x); };
  function lay0(id, d) {
    if (!d) return d;
    d = Object.assign({}, OWN.dated(d));
    const T0 = results[id] || {}, g = ev[id];
    if (g && g.state === "post") T0[g.eid] = g; results[id] = T0;
    for (const f of Object.values(T0).sort((a, b) => a.date < b.date ? -1 : 1)) {
      const a = +f.us, b = +f.them; if (!isFinite(a) || !isFinite(b)) continue;
      const res = a > b ? "W" : a < b ? "L" : "T", score = a + "-" + b, row = d.schedule.find(x => x.date === f.date && sameTeam(x.opponent, f.opponent)), known = row && row.result, was = d.lastGame;
      const facts = { date: f.date, opponent: row ? row.opponent : f.opponent, homeAway: row && row.homeAway || f.homeAway, venue: f.venue, city: f.city, result: res, score, eid: f.eid };
      d.schedule = row ? d.schedule.map(x => x === row ? Object.assign({}, x, facts) : x) : d.schedule.concat(facts);
      if (!was || !was.date || was.date < f.date || (was.date === f.date && !was.score)) {
        d.lastGame = Object.assign({}, facts, { opponentRecord: f.opponentRecord, summary: f.recap || ({ W: "They won", L: "They lost", T: "They tied" })[res] + " " + score + ".", performers: f.leaders, ls: f.ls, lt: f.lt });
        if (!known) { d.late = true; const m = /^([WLT])\s*(\d+)/.exec(txt(d.streak)); d.streak = res + (m && m[1] === res ? +m[2] + 1 : 1); }
      }
      if (d.nextGame && near(d.nextGame.date, f.date) && sameTeam(d.nextGame.opponent, f.opponent)) d.nextGame = Object.assign({}, d.nextGame, { state: "post", date: f.date });
    }
    /* A game that was called off says so, and is never shown as being played. */
    const no = Object.assign({}, offs[id]); if (g && g.state === "off") no[g.date] = { w: g.offw, o: g.opponent };
    const mark = x => { const f = x && !x.result && no[x.date]; return f && sameTeam(x.opponent, f.o) ? Object.assign({}, x, { state: "off", time: f.w, watch: [], tv: null, odds: null, keysUs: [], stakes: "" }) : x; };
    if (Object.keys(no).length) { d.nextGame = mark(d.nextGame); d.schedule = d.schedule.map(mark); }
    if (!g || (g.warm && g.state === "pre" && days(g.date) > 14 && d.nextGame)) return d;
    if (!g.warm && /^\d+-\d+/.test(g.rec) && !(d.phase === "offseason" && g.state === "pre")) d.record = g.rec;
    if (g.state === "pre" || g.state === "in") {
      const mine = d.nextGame && near(d.nextGame.date, g.date) && sameTeam(d.nextGame.opponent, g.opponent) ? d.nextGame : null, row = d.schedule.find(x => near(x.date, g.date) && sameTeam(x.opponent, g.opponent)), base = Object.assign({}, row, mine);
      if (g.state === "pre" && !mine && d.nextGame && phase(d.nextGame) !== "over" && d.nextGame.date < g.date) return d; // the sheet knows of an earlier one, such as an exhibition
      const n = Object.assign({}, base, { state: g.state, date: g.date, time: g.time || base.time || null, opponent: base.opponent || g.opponent, homeAway: g.homeAway === "neutral" ? "neutral" : base.homeAway || g.homeAway, opponentRecord: /^\d+-\d+/.test(g.opponentRecord) ? g.opponentRecord : base.opponentRecord, venue: base.venue || g.venue, city: base.city || g.city, watch: tune(g, base.watch), tv: base.tv || g.tv[0] || null, result: null, score: null });
      if (g.warm) { n.stakes = "An exhibition. It doesn't count in the standings."; n.opponentRecord = ""; }
      if (g.odds && (g.odds.spread || g.odds.total)) { const o = isO(base.odds) ? base.odds : {}; n.odds = Object.assign({}, o, { live: true, asOf: iso(), books: [g.odds, ...objs(o.books).filter(b => !/draftkings/i.test(txt(b.book)))] }); }
      if (g.state === "in") n.live = { eid: g.eid, us: g.us, them: g.them, detail: g.long, short: g.detail, last: g.last, leaders: g.leaders, ls: g.ls, lt: g.lt };
      n.eid = g.eid; d.nextGame = n;
      if (row) d.schedule = d.schedule.map(x => x === row ? Object.assign({}, x, { date: n.date, time: n.time, watch: n.watch, state: g.state, eid: g.eid }) : x);
    }
    return d;
  }
  const raw = {}; // the untouched daily sheets, so a relay of the feed never stacks on an earlier one
  S.miss ||= {}; const wire = {}; let soonT = 0; const redraw = () => { clearTimeout(soonT); soonT = setTimeout(() => render(), 400); };
  const show = id => { if (raw[id]) S.d[id] = lay(id, raw[id]); };
  const clean0 = clean; clean = x => { const d = clean0(x); if (d && MAP[d.id]) { raw[d.id] = d; return lay(d.id, d); } return d; };

  /* A team's season. The feed's shorter "team" page can't be used: it doesn't allow other websites to read it, so a browser refuses the answer. */
  const kept = {}, season = id => { const k = kept[id]; if (k && Date.now() - k.at < 9e4) return k.p; const u = MAP[id][0] + "/teams/" + MAP[id][1] + "/schedule", mo = new Date().getMonth(), warm = (/mlb/.test(u) && (mo > 9 || mo < 3)) || (/nfl/.test(u) && mo === 7), p = warm ? Promise.all([get(u), get(u + "?seasontype=1").catch(() => ({}))]).then(([a, b]) => Object.assign({}, a, { events: objs(b.events).filter(e => !objs(a.events).some(x => x.id === e.id)).concat(objs(a.events)) })) : /soccer/.test(u) ? Promise.all([get(u), get(u + "?fixture=true").catch(() => ({}))]).then(([a, b]) => Object.assign({}, a, { events: objs(a.events).concat(objs(b.events).filter(e => !objs(a.events).some(x => x.id === e.id))) })) : get(u); kept[id] = { at: Date.now(), p }; p.catch(() => { delete kept[id]; }); return p; };
  /* A picked team has no written sheet, so one is made from the feed: season, record, standings and headlines. */
  const side = {}, V2 = window.ESPN_V2 || "https://site.api.espn.com/apis/v2/sports/";
  const fetchV2 = async p => { const r = await fetch(V2 + p); if (!r.ok) throw new Error(r.status); return r.json(); };
  async function build(id, j) {
    const t = T[id], p = MAP[id][0]; let E = objs(j.events);
    if (num((j.season || {}).type) === 3) { const b = await get(p + "/teams/" + t.eid + "/schedule?seasontype=2").catch(() => null); if (b) E = objs(b.events).concat(E); }
    if (E.length) raw[id] = clean0(OWN.sheet(t, j, E.map(e => read(id, e)).filter(Boolean).sort((a, b) => a.date < b.date ? -1 : 1), side[id] || {})); else raw[id] = clean0(OWN.sheet(t, j, [], side[id] || {}));
    if (!side[id] || Date.now() - side[id].at > 18e5) { const s = side[id] = Object.assign({}, side[id], { at: Date.now() }), grp = isO((j.team || {}).groups) ? j.team.groups.id : "";
      Promise.all([get(p + "/news?team=" + t.eid + "&limit=20").then(n => { s.news = objs(n.articles); }).catch(() => {}), fetchV2(p + "/standings" + (t.college ? "?group=" + grp : /nfl|mlb/.test(p) ? "?level=3" : "")).then(x => { s.stand = x; }).catch(() => {})]).then(() => { raw[id] = clean0(Object.assign({}, raw[id], OWN.sides(t, s))); show(id); OWN.keep(id, raw[id]); render(); }); }
    OWN.keep(id, raw[id]);
  }
  /* Someone opened a team they don't follow: fetch it now, and keep it fresh only while it's on screen. */
  const looking = id => TEAMS.includes(T[id]) || route().id === id;
  OWN.visit = id => { if (MAP[id] || !T[id] || !T[id].x) return; MAP[id] = [SETUP.LG[T[id].lk].p, T[id].eid]; one(id).then(() => gaps(id)).catch(() => { delete MAP[id]; S.miss = Object.assign({}, S.miss, { [id]: 1 }); }).then(() => { show(id); render(); }); };
  for (const t of TEAMS) if (t.x) { const k = OWN.kept(t.id), d = k && clean0(k); if (d) { raw[t.id] = d; S.d[t.id] = d; } }

  async function one(id) { // which game is next or on, then that game's full line
    if (ev[id] && ev[id].state === "in") { const g = await game(id, ev[id].eid); if (g) ev[id] = g; if (ev[id].state === "in") return; if (ev[id].state === "post") (results[id] ||= {})[ev[id].eid] = ev[id]; }
    const j = await season(id); if (T[id].x) { await build(id, j); show(id); } const L = objs(j.events).map(e => read(id, e)).filter(Boolean).sort((a, b) => a.date < b.date ? -1 : 1); BOX.learn(id, L); std[id] = { rec: txt((j.team || {}).recordSummary), st: txt((j.team || {}).standingSummary) };
    const g0 = L.find(g => g.state === "in") || L.find(g => g.state !== "post" && days(g.date) >= 0); if (!g0) { ev[id] = null; return; }
    const full = near(g0.date, iso()) || days(g0.date) < 8 ? await game(id, g0.eid).catch(() => null) : null;
    ev[id] = full || g0; if (!ev[id].rec && isO(j.team)) ev[id].rec = txt(j.team.recordSummary);
  }
  const game = async (id, eid) => read(id, await get(MAP[id][0] + "/scoreboard/" + eid));
  /* A game that ended since the last daily update is looked up in the schedule, then read in full. */
  async function gaps(id) {
    const d = raw[id], cur = ev[id]; if (!d || (cur && cur.state === "in")) return;
    const due = x => { if (!x || !x.date || x.result || days(x.date) > 0 || days(x.date) < -10) return false; const s = start(x); return !(s && s > Date.now()) && !(cur && cur.date === x.date) && !Object.values(results[id] || {}).some(r => r.date === x.date) && !(d.lastGame && d.lastGame.date >= x.date); };
    if (![d.nextGame, ...d.schedule].some(due)) return;
    const L = objs((await season(id)).events).map(e => read(id, e)).filter(g => { if (g && g.state === "off") { (offs[id] ||= {})[g.date] = { w: g.offw, o: g.opponent }; return false; } return true; }).filter(g => g && days(g.date) <= 0 && days(g.date) >= -10 && !(results[id] || {})[g.eid] && !(d.lastGame && d.lastGame.date >= g.date));
    for (const g of L) {
      const f = g.state === "pre" && days(g.date) < -1 ? null : await game(id, g.eid).catch(() => null) || g; if (!f) continue;
      if (f.state === "in") ev[id] = f; else if (f.state === "post") (results[id] ||= {})[g.eid] = f;
    }
  }

  /* Tournaments: only fetched while one is on, or just finished. */
  const inWeek = e => e && e.startDate && days(e.startDate) <= 0 && days(e.endDate || e.startDate) >= -1;
  async function tour(id) {
    const d = S.d[id]; S.tl ||= {}; const e = d && [d.nextEvent, ...d.schedule.map(s => ({ name: s.name, startDate: s.date || s.startDate, endDate: s.endDate }))].find(inWeek); if (!e) { delete S.tl[id]; return; }
    const evs = objs((await get(TOURS[id] + "/scoreboard" + (id === "pga" ? "" : "?dates=" + iso().replace(/-/g, "")))).events), skip = /^(open|championships?|tennis|international|the|cup|tour|classic|masters)$/;
    const x = evs.find(v => word(v.name).some(w => !skip.test(w) && word(e.name).includes(w))) || evs.find(v => slug(v.name).replace(/-/g, "") === slug(e.name).replace(/-/g, "")) || (id === "pga" ? evs[0] : null); if (!x) { delete S.tl[id]; return; }
    if (id === "pga") { const c = objs(x.competitions)[0] || {}, st = ((c.status || x.status || {}).type) || {}, L = objs(c.competitors).sort((a, b) => a.order - b.order), nm = a => isO(a.athlete) ? txt(a.athlete.displayName) : isO(a.team) ? txt(a.team.displayName) : "";
      S.tl[id] = { name: txt(e.name), on: st.state === "in", status: txt(st.detail || st.description), rows: st.state === "pre" ? [] : L.slice(0, 10).map(a => { const same = L.filter(b => txt(b.score) === txt(a.score)); return { pos: (same.length > 1 ? "T" : "") + (L.findIndex(b => txt(b.score) === txt(a.score)) + 1), name: nm(a), score: txt(a.score) }; }) }; return; }
    const M = objs(x.groupings).filter(g => (id === "wta" ? /women/ : /^men/).test(txt((g.grouping || {}).slug)) && /singles/.test(g.grouping.slug)).flatMap(g => objs(g.competitions)).filter(c => etDay(c.date) === iso()), rank = { in: 0, post: 1, pre: 2 }, stOf = c => ((c.status || {}).type || {});
    const sets = c => { const [a, b] = objs(c.competitors); return objs(a && a.linescores).map((s, i) => txt(s.value) + "-" + txt((objs(b.linescores)[i] || {}).value)).join(" "); }, nm = c => isO(c && c.athlete) ? txt(c.athlete.displayName) : "TBD", seed = c => Math.min(...objs(c.competitors).map(p => num((p.curatedRank || {}).current) || 99));
    const L = M.sort((a, b) => (rank[stOf(a).state] - rank[stOf(b).state]) || seed(a) - seed(b)).slice(0, 10);
    S.tl[id] = { name: txt(e.name), on: M.some(c => stOf(c).state === "in"), status: L.length ? "Today's singles matches" : "", rows: L.map(c => { const P = objs(c.competitors), w = P.find(p => p.winner), o = w ? [w, P.find(p => p !== w)] : P; return { name: nm(o[0]) + (w ? " beat " : " vs. ") + nm(o[1]), sub: joinDot([txt((c.round || {}).displayName), stOf(c).state === "in" ? "On now, " + txt(stOf(c).detail) : stOf(c).state === "pre" ? etTime(c.date) : ""]), score: sets(Object.assign({}, c, { competitors: o })) }; }) };
  }

  /* The write-ups: a few teams at a time, each from its last game's page and its next one's. */
  async function story(ids, all) { const Q = ids.slice(), run = async () => { let id; while ((id = Q.shift())) { if (await BOX.learnUp(T[id], raw[id] && lay(id, raw[id]), raw[id], all).catch(() => {})) { show(id); redraw(); } } }; await Promise.all([run(), run(), run(), run()]); }
  let busy = false, timer = null, lastFull = 0;
  const soon = id => { const g = ev[id]; if (!g) return false; if (g.state === "in") return true; const n = raw[id] && lay(id, raw[id]).nextGame, s = n && start(n); return g.state === "pre" && s && s - Date.now() < 10 * 6e4 && Date.now() - s < 6 * 36e5; };
  const tourOn = () => Object.values(S.tl || {}).some(x => x.on);
  async function tick(full) {
    if (busy || !S.loaded) { clearTimeout(timer); timer = setTimeout(() => tick(full), 300); return; } busy = true; full = full || Date.now() - lastFull > 10 * 6e4 || TEAMS.some(t => t.x && !S.d[t.id]);
    const ids = Object.keys(MAP).filter(looking), before = JSON.stringify([ev, results, offs, S.tl, S.liveBad, S.miss]); hit = miss0 = 0; const run = p => p.catch(() => {});
    try {
      if (full) { OWN.pull(get, fetchV2); for (const id of ids) if (!T[id].x && !(wire[id] && Date.now() - wire[id].at < 18e5)) { wire[id] = { at: Date.now(), a: (wire[id] || {}).a }; get(MAP[id][0] + "/news?team=" + MAP[id][1] + "&limit=20").then(n => { wire[id].a = objs(n.articles); show(id); redraw(); }).catch(() => { wire[id].at = 0; }); } }
      await Promise.all(full ? ids.map(id => one(id).then(() => gaps(id)).then(() => { delete S.miss[id]; (S.okAt ||= {})[id] = Date.now(); }, () => { S.miss[id] = 1; }).then(() => { if (T[id].x && !S.d[id]) redraw(); })) : ids.filter(soon).map(id => run(game(id, ev[id].eid).then(g => { if (g) { ev[id] = g; delete S.miss[id]; (S.okAt ||= {})[id] = Date.now(); } }, () => { S.miss[id] = 1; }))));
      if (full || tourOn()) await Promise.all(Object.keys(TOURS).map(id => run(tour(id))));
      if (hit) { S.liveAt = Date.now(); S.liveBad = false; } else if (miss0) { S.liveBad = true; S.liveAt = 0; }
      if (full && hit) story(ids);
      if (full && hit) lastFull = Date.now(); S.triedLive = true;
      if (before !== JSON.stringify([ev, results, offs, S.tl, S.liveBad, S.miss])) { ids.forEach(show); render(); }
    } catch (_) { S.liveBad = true; } finally { busy = false; again(); }
  }
  /* 15 seconds during a game, a minute otherwise; nothing while the app is in the background. */
  function again(ms) { clearTimeout(timer); if (document.visibilityState !== "visible") return; timer = setTimeout(() => tick(), ms || (Object.keys(MAP).some(soon) ? 15000 : TEAMS.some(t => t.x && !S.d[t.id]) ? 12000 : 6e4)); }
  let lastSheets = Date.now();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "visible") { clearTimeout(timer); return; } if (Date.now() - lastSheets > 15 * 6e4) { lastSheets = Date.now(); reloadSheets(); } tick(Date.now() - lastFull > 6e4); });
  /* The Refresh button: everything again, now, with nothing remembered from a moment ago. */
  S.renew = async () => {
    if (S.renewing) return; S.renewing = true; render(true);
    for (const k in kept) delete kept[k]; for (const k in wire) wire[k].at = 0; for (const k in side) side[k].at = 0; OWN.forget(); BOX.forget();
    try { const r = route(), t0 = Date.now(); lastSheets = t0; await Promise.all([reloadSheets().catch(() => {}), window.COLLEGE && COLLEGE.tick ? Promise.resolve(COLLEGE.tick()).catch(() => {}) : 0, r.v === "league" ? OWN.loadNow(r.id) : r.v === "game" ? BOX.load(r.id, r.eid, true) : 0]); while (busy) await new Promise(z => setTimeout(z, 150)); await tick(true);
      await Promise.all(Object.keys(MAP).filter(id => T[id].x && looking(id)).map(id => season(id).then(j => build(id, j)).then(() => show(id)).catch(() => {}))); // a team in the middle of a game too
      await Promise.race([story(Object.keys(MAP).filter(looking), true), new Promise(z => setTimeout(z, 12000))]);
      await new Promise(z => setTimeout(z, Math.max(0, 700 - (Date.now() - t0)))); }
    finally { S.renewing = false; render(true); toast(OWN.said()); }
  };
  S.web = true; S.liveTick = tick; tick(true);
}
OWN.start();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
