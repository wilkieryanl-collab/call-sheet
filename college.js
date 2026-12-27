"use strict";
/* The College section: bowls and the playoff, every college basketball day, the conference tournaments, March Madness and the polls.
   data/college.json is a saved copy made each morning by tools/college.js; scores that move come live from ESPN's public feed.
   The same reader runs in both places, so this file also loads in Node. */
(() => {
  const FB = "football/college-football", BB = "basketball/mens-college-basketball";
  const MINE = { 52: "fsu", 2026: "appstate", 61: "uga", 333: "bama", 2511: "queens" };
  const CONF = { 23: "SEC", 2: "ACC", 27: "Sun Belt", 46: "Atlantic Sun", 7: "Big Ten", 8: "Big 12", 4: "Big East", 3: "Atlantic 10", 1: "America East", 62: "American", 5: "Big Sky", 6: "Big South", 9: "Big West", 10: "CAA", 11: "Conference USA", 45: "Horizon", 12: "Ivy", 13: "MAAC", 14: "MAC", 16: "MEAC", 18: "Missouri Valley", 44: "Mountain West", 19: "Northeast", 20: "Ohio Valley", 21: "Pac-12", 22: "Patriot", 24: "SoCon", 25: "Southland", 49: "Summit", 26: "SWAC", 30: "UAC", 29: "West Coast" };
  const FIRST = [23, 2, 27, 46, 7, 8, 4].map(String);
  const str = v => v == null || typeof v === "object" ? "" : String(v), arr = v => Array.isArray(v) ? v.filter(x => x && typeof x === "object") : [];
  const etDay = d => { const o = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(d)).map(x => [x.type, x.value])); return o.year + "-" + o.month + "-" + o.day; };
  const etTime = d => new Date(d).toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }) + " ET";
  const shift = (day, n) => { const d = new Date(day + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const compact = d => d.replace(/-/g, "");

  /* One ESPN event, small enough to save by the hundred. a is the away team, b the home team. */
  function read(e) {
    const c = arr(e.competitions)[0]; if (!c) return null;
    const st = (c.status || e.status || {}).type || {}, side = h => {
      const x = arr(c.competitors).find(y => y.homeAway === h) || {}, t = x.team || {}, r = (x.curatedRank || {}).current, rec = arr(x.records).find(y => /total|overall/i.test(str(y.type) + str(y.name))), tbd = +t.id < 0 || !t.id;
      return { id: str(t.id), c: tbd ? "TBD" : str(t.abbreviation), n: tbd ? "To be decided" : str(t.location || t.shortDisplayName), k: str(t.color), s: st.state === "pre" ? "" : str(x.score), r: r && r < 99 ? r : undefined, w: x.winner ? 1 : undefined, g: str(t.conferenceId) || undefined, rec: rec ? str(rec.summary) : undefined };
    };
    const v = c.venue || {}, ad = v.address || {}, od = arr(c.odds)[0], day = c.timeValid === false ? str(e.date).slice(0, 10) : etDay(e.date), sit = c.situation || {};
    const g = { i: str(e.id), d: day, t: c.timeValid === false ? "" : str(e.date), s: /postponed|canceled/i.test(str(st.name)) ? "off" : st.state, st: str(st.shortDetail || st.detail), n: str((arr(c.notes)[0] || {}).headline).replace(/\u2014/g, "-"), tv: [...new Set(arr(c.broadcasts).flatMap(b => b.names || []))].join(", "), v: str(v.fullName), p: [ad.city, ad.state].filter(Boolean).join(", "), l: od && st.state === "pre" ? str(od.details) : "", lp: st.state === "in" && sit.lastPlay ? str(sit.lastPlay.text) : "", k: (c.type || {}).abbreviation === "TRNMNT" ? 1 : undefined, a: side("away"), b: side("home") };
    return JSON.parse(JSON.stringify(g, (_, x) => x === "" ? undefined : x));
  }
  const readAll = j => arr(j.events).map(read).filter(Boolean);
  const isNcaa = g => /^NCAA Men's Basketball Championship/.test(str(g.n));
  const isConf = g => !!(g.k && g.n && !isNcaa(g) && g.a.g && g.a.g === g.b.g && CONF[g.a.g] && /-(0[23])-/.test(g.d) && / - /.test(g.n));
  const polls = j => arr(j.rankings).filter(r => /playoff committee|AP Top 25|coaches/i.test(str(r.name))).map(r => ({ name: str(r.name).replace("Playoff Committee Rankings", "Playoff committee").replace("AFCA ", "").replace("Coaches Poll", "Coaches poll"), week: str((r.occurrence || {}).displayValue), rows: arr(r.ranks).map(x => ({ r: x.current, id: str((x.team || {}).id), c: str((x.team || {}).abbreviation), n: str((x.team || {}).location), k: str((x.team || {}).color), rec: str(x.recordSummary), was: x.previous || 0 })) })).filter(p => p.rows.length);
  const API = { FB, BB, CONF, read, readAll, isNcaa, isConf, polls, etDay, shift, compact };
  if (typeof window === "undefined") { module.exports = API; return; }

  /* ================= in the app ================= */
  const C = { cfb: null, cbb: null, day: "", conf: "", all: false, at: 0, busy: {}, bad: {} };
  const B = window.ESPN_BASE || "https://site.api.espn.com/apis/site/v2/sports/";
  const get = async p => { const c = new AbortController(), k = setTimeout(() => c.abort(), 15000); try { const r = await fetch(B + p, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(k); } };
  const today = () => etDay(Date.now()), over = g => g.s === "post", on = g => g.s === "in";
  const put = (L, N) => { const m = new Map(L.map(g => [g.i, g])); for (const g of N) m.set(g.i, g); return [...m.values()].sort((a, b) => (a.d + (a.t || "~")) < (b.d + (b.t || "~")) ? -1 : 1); };
  const cfp = g => /^College Football Playoff/.test(str(g.n));
  const round = g => /First Round/i.test(g.n) ? 0 : /Quarterfinal/i.test(g.n) ? 1 : /Semifinal/i.test(g.n) ? 2 : 3;
  const title = g => str(g.n).replace(/^College Football Playoff (First Round Game|Quarterfinal at the |Semifinal at the |National Championship.*)/, (m, x) => /First/.test(x) ? "" : /National/.test(x) ? "National championship" : "").replace(/^NCAA Men's Basketball Championship - /, "").replace(/ (Pres\.?|Presented) by .*$/i, "").replace(/ - /g, ", ");
  const ownId = (id, sp) => [MINE[id] && MINE[id] + "-" + sp, (sp === "fb" ? "cfb_" : "cbb_") + id].find(k => T[k]);
  const mineOf = (g, sp) => [g.a, g.b].map(x => ownId(x.id, sp)).find(Boolean);
  const chip = x => LOOK.logo(x.c === "TBD" ? null : LOOK.get("cbb", x.id), 28, { code: x.c === "TBD" ? "" : x.c, cls: "cch" });
  const dayName = d => { const n = days(d); return n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === -1 ? "Yesterday" : pd(d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); };

  function row(g, sp, o = {}) {
    const m = mineOf(g, sp), line = x => '<span class="cl' + (over(g) && !x.w ? " lost" : "") + '">' + chip(x) + '<span class="cn">' + (x.r ? '<i><span class="vh">' + (isNcaa(g) || cfp(g) ? "Seed " : "Number ") + "</span>" + x.r + "</i>" : "") + '<span class="cnn">' + esc(x.n) + "</span>" + (ownId(x.id, sp) ? '<em title="One of your teams">Yours</em>' : "") + "</span>" + (g.s === "in" || over(g) ? '<b class="cs">' + esc(x.s) + "</b>" : '<span class="crec">' + esc(x.rec) + "</span>") + "</span>";
    const st = str(g.st).replace(/^([\d:.]+) - (\w+)$/, "$2, $1"), bx = o.box && !on(g) && !over(g) && g.s !== "off";
    const when = bx ? "<b>" + esc([fd(g.d), g.t ? etTime(g.t).replace(/:00| ET/g, "") : "", str(g.tv).split(", ")[0]].filter(Boolean).join(", ")) + "</b>" : on(g) ? '<b class="on">' + esc(st) + "</b>" : over(g) ? "<b>" + esc(g.st) + "</b>" : g.s === "off" ? "<b>Called off</b>" : "<b>" + esc(g.t ? etTime(g.t).replace(" ET", "") : "Time TBA") + "</b>";
    const cap = o.cap === false ? "" : o.cap === "region" ? (/(\w+) Region/.exec(g.n) || [""])[0] : title(g), sub = bx ? [] : [o.date ? fd(g.d, 1) : "", over(g) ? "" : str(g.tv).split(", ")[0], on(g) || over(g) ? "" : g.l].filter(Boolean);
    const head = '<span class="cgm">' + (cap ? '<span class="cap">' + esc(cap) + "</span>" : "") + line(g.a) + line(g.b) + '</span><span class="cw">' + when + sub.map(x => "<span>" + esc(x) + "</span>").join("") + "</span>";
    const kvs = [["When", over(g) ? fd(g.d, 1) : joinDot([fd(g.d, 1), g.t ? etTime(g.t) : "Time not set"])], ["Where", [g.v, g.p].filter(Boolean).join(", ")], ["Watch", over(g) ? "" : g.tv], ["The line", g.l && !over(g) && !on(g) ? g.l + ". " + spreadW(g.l.startsWith(str(g.a.c)) ? g.a.n : g.l.startsWith(str(g.b.c)) ? g.b.n : "that team", g.l, sp === "fb" ? "football" : "basketball") : ""], ["Last play", g.lp]].filter(x => x[1]);
    return "<li>" + fold("cg:" + g.i, head, '<dl class="kv">' + kvs.map(x => "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>").join("") + '</dl><p class="fa">' + (m ? '<a class="btn sm" href="#' + m + '">Open ' + esc(T[m].full) + I.chev + "</a>" : "") + '' + (on(g) || over(g) ? '<a class="btn sm go" href="#game-' + (sp === "fb" ? "cfb" : "cbb") + "-" + esc(g.i) + '">Every player\'s stats' + I.chev + "</a>" : "") + "</p>", "cg") + "</li>";
  }
  const list = (L, sp, o) => L.length ? '<ul class="cgl' + (o && o.box ? " box" : "") + '">' + L.map(g => row(g, sp, o)).join("") + "</ul>" : "";
  const byDay = (L, sp, o) => [...new Set(L.map(g => g.d))].map(d => sec(dayName(d), list(L.filter(g => g.d === d), sp, o))).join("");

  function vPlayoff() {
    const L = C.cfb.games.filter(cfp), names = ["First round", "Quarterfinals", "Semifinals", "National championship"], say = ["The top four seeds had this round off.", "Win and you're two games from the title.", "The two winners play for it all.", "One game for the title."];
    const live = L.filter(on); let h = '<p class="cintro">Twelve teams, one loss and you\'re out. The small number is each team\'s seed.</p>' + (live.length ? sec("On now", list(live, "fb")) : "");
    for (const r of [1, 2, 3, 0].sort((a, b) => { const done = r => L.filter(g => round(g) === r).every(over); return done(a) - done(b) || (done(a) ? b - a : a - b); })) { const G = L.filter(g => round(g) === r && !on(g)); if (G.length) h += sec(names[r], '<p class="muted small csay">' + say[r] + "</p>" + list(G, "fb", { date: 1, box: 1 })); }
    return L.length ? h : '<p class="sec muted">The playoff field is picked in early December.</p>';
  }
  function vBowls() {
    const L = C.cfb.games.filter(g => !C.cfb.post || !cfp(g)), live = L.filter(on), up = L.filter(g => !on(g) && !over(g)), done = L.filter(over).reverse();
    return (C.cfb.post ? '<p class="cintro">Every bowl game outside the playoff. Tap one for where to watch.</p>' : "") + (live.length ? sec("On now", list(live, "fb")) : "") + byDay(up, "fb") + (done.length ? sec("Results", list(done, "fb", { date: 1 })) : "") || '<p class="sec muted">No games on the calendar right now.</p>';
  }
  function vPolls(k, sp) {
    const P = C[k].polls || []; if (!P.length) return '<p class="sec muted">The first poll of the season isn\'t out yet.</p>';
    const p = P[C.poll] || P[0];
    return '<div class="sec"><div class="chips one">' + P.map((x, i) => '<button data-act="cpoll" data-k="' + i + '" aria-pressed="' + (x === p) + '">' + esc(x.name) + "</button>").join("") + "</div></div>" + sec(joinDot([p.name, p.week]), '<ol class="cpl">' + p.rows.map(x => { const id = ownId(x.id, sp), mv = x.was ? x.was - x.r : 0, t = '<span class="n">' + x.r + "</span>" + chip(x) + '<span class="cn">' + esc(x.n) + (id ? "<em>Yours</em>" : "") + '</span><span class="crec">' + esc(x.rec) + '</span><span class="mv ' + (mv > 0 ? "good" : mv < 0 ? "bad" : "") + '">' + (mv ? (mv > 0 ? "Up " : "Down ") + Math.abs(mv) : x.was ? "" : "New") + "</span>"; return "<li>" + (T[id] ? '<a href="#' + id + '">' + t + "</a>" : "<div>" + t + "</div>") + "</li>"; }).join("") + "</ol>");
  }
  const dayOn = () => { if (C.day) return C.day; const t0 = today(), D = (C.cbb || {}).days || {}, t1 = shift(t0, 1); return D[t0] && !D[t0].length && D[t1] && D[t1].length ? t1 : t0; }; // skip a day with no games
  function vDay() {
    const t0 = today(), d = dayOn(), L = (C.cbb.days || {})[d], strip = '<div class="sec"><div class="chips one">' + [-1, 0, 1, 2, 3, 4, 5, 6].map(n => shift(t0, n)).map(x => '<button data-act="cday" data-k="' + x + '" aria-pressed="' + (x === d) + '">' + esc(Math.abs(days(x)) <= 1 ? dayName(x) : fd(x, 1)) + "</button>").join("") + "</div></div>";
    if (!L) return strip + '<p class="sec muted">' + (C.bad[d] ? "ESPN isn't answering right now. Try again in a minute." : "Getting the games…") + "</p>";
    const big = g => mineOf(g, "bb") || g.a.r || g.b.r, myC = g => ["23", "2", "27", "46"].includes(g.a.g) || ["23", "2", "27", "46"].includes(g.b.g), key = g => (mineOf(g, "bb") ? 0 : 4) + (on(g) ? 0 : over(g) ? 2 : 1);
    const top = L.filter(big).sort((a, b) => key(a) - key(b)), rest = L.filter(g => !big(g)), near = rest.filter(myC), far = rest.filter(g => !myC(g));
    return strip + (L.length ? "" : '<p class="sec muted">No Division I games this day.</p>') + sec("Your teams and the Top 25", list(top, "bb")) + sec("More from the SEC, ACC, Sun Belt and Atlantic Sun", list(near, "bb")) + (far.length ? sec("Everyone else", C.all || !(top.length + near.length) ? list(far, "bb") : '<button class="btn wide" data-act="call">Show ' + far.length + " more games</button>") : "");
  }
  function vConf() {
    const X = C.cbb.conf || { games: [] }, have = [...new Set(X.games.map(g => g.a.g))], order = [...FIRST.filter(k => have.includes(k)), ...have.filter(k => !FIRST.includes(k)).sort((a, b) => CONF[a] < CONF[b] ? -1 : 1)], k = have.includes(C.conf) ? C.conf : order[0]; if (!k) return '<p class="sec muted">Conference tournaments start in early March.</p>';
    const G = X.games.filter(g => g.a.g === k).reverse(), rd = g => str(g.n).split(" - ").pop(), fin = G.find(g => /^(Final|Championship)$/i.test(rd(g)) && over(g)), w = fin && (fin.a.w ? fin.a : fin.b), old = X.year !== +today().slice(0, 4) || today().slice(5) > "05-01", live = X.games.filter(on);
    return '<p class="cintro">' + (old ? "These are the " + X.year + " results. The " + (X.year + 1) + " tournaments start in early March and will fill in here, live. " : "") + "Win your conference's tournament and you're in the NCAA tournament, whatever your record.</p>" + (live.length ? sec("On now", list(live, "bb")) : "") + '<div class="sec"><div class="chips one">' + order.map(c => '<button data-act="cconf" data-k="' + c + '" aria-pressed="' + (c === k) + '">' + esc(CONF[c]) + "</button>").join("") + "</div></div>" + (w ? '<p class="cwin">' + chip(w) + "<span><b>" + esc(w.n) + "</b> won the " + X.year + " " + esc(CONF[k]) + " tournament</span></p>" : "") + [...new Set(G.map(rd))].map(r => sec(r, list(G.filter(g => rd(g) === r && !on(g)), "bb", { cap: false, date: 1 }))).join("");
  }
  function vNcaa() {
    const X = C.cbb.ncaa || { games: [] }, L = X.games; if (!L.length) return '<p class="sec muted">The 68-team field is announced in mid-March.</p>';
    const R = [["National championship", /National Championship/], ["Final Four", /Final Four/], ["Elite Eight", /Elite (8|Eight)/], ["Sweet 16", /Sweet (16|Sixteen)/], ["Second round", /2nd Round/], ["First round", /1st Round/], ["First Four", /First Four/]], old = X.year !== +today().slice(0, 4) || today().slice(5) > "05-01", regs = ["East", "West", "South", "Midwest"], reg = C.reg || "", live = L.filter(on);
    const fin = L.find(g => R[0][1].test(g.n) && over(g)), w = fin && (fin.a.w ? fin.a : fin.b), F = L.filter(g => !on(g) && (!reg || (reg === "mine" ? mineOf(g, "bb") : g.n.includes(reg + " Region"))));
    const seen = R.map(([nm, re]) => [nm, F.filter(g => re.test(g.n))]).filter(x => x[1].length), ups = L.filter(g => over(g) && (g.a.w ? g.a.r - g.b.r : g.b.r - g.a.r) >= 5).length;
    return '<p class="cintro">' + (old ? "This is how " + X.year + " played out. The " + (X.year + 1) + " field is announced in mid-March and will fill in here, live. " : "") + "68 teams, lose once and you're done. Seeds run from 1 (best) to 16 in each region." + (ups ? " Big upsets (a seed at least five spots worse winning): " + ups + "." : "") + "</p>" + (live.length ? sec("On now", list(live, "bb")) : "") + (w ? '<p class="cwin">' + chip(w) + "<span><b>" + esc(w.n) + "</b> won the " + X.year + " national title</span></p>" : "") + '<div class="sec"><div class="chips one">' + [["", "Whole bracket"], ["mine", "Your teams"], ...regs.map(r => [r, r])].map(([k, n]) => '<button data-act="creg" data-k="' + k + '" aria-pressed="' + (reg === k) + '">' + n + "</button>").join("") + "</div></div>" + (seen.map(([nm, G]) => sec(nm, list(G, "bb", { date: 1, cap: "region" }))).join("") || '<p class="sec muted">None of your teams are in this bracket.</p>');
  }
  const TAB = { fb: () => C.cfb && !C.cfb.post ? [["bowls", "This week"], ["top25", "Top 25"]] : [["playoff", "Playoff"], ["bowls", "Bowls"], ["top25", "Top 25"]], bb: () => [["games", "Games"], ["conf", "Conference tournaments"], ["ncaa", "March Madness"], ["top25", "Top 25"]] };
  const VIEW = { "fb-playoff": vPlayoff, "fb-bowls": vBowls, "fb-top25": () => vPolls("cfb", "fb"), "bb-games": vDay, "bb-conf": vConf, "bb-ncaa": vNcaa, "bb-top25": () => vPolls("cbb", "bb") };
  function where(h) { // which sport and tab a page address means
    const m = /^college(?:-(fb|bb))?(?:-(\w+))?$/.exec(h || ""), fbOn = C.cfb && C.cfb.games.some(g => days(g.d) >= -3), t0 = today().slice(5), sp = m && m[1] || (fbOn ? "fb" : "bb"), T1 = TAB[sp](), dflt = sp === "bb" && t0 > "03-14" && t0 < "04-10" ? "ncaa" : sp === "bb" && t0 >= "03-02" && t0 <= "03-14" ? "conf" : T1[0][0];
    return { sp, tab: m && T1.some(x => x[0] === m[2]) ? m[2] : dflt };
  }
  function view() {
    const { sp, tab } = where(location.hash.slice(1)), k = sp === "fb" ? "cfb" : "cbb";
    const head = '<header class="chd"><h1>College</h1><p>' + (sp === "fb" ? "Bowls, the playoff and the polls" : "Every day, the tournaments and the polls") + '</p></header><div class="seg">' + [["fb", "Football"], ["bb", "Basketball"]].map(([i, n]) => '<button data-act="cgo" data-k="college-' + i + '" aria-pressed="' + (i === sp) + '">' + n + "</button>").join("") + '</div><nav class="tabs ctabs" aria-label="' + (sp === "fb" ? "College football" : "College basketball") + '">' + TAB[sp]().map(([i, n]) => '<a href="#college-' + sp + "-" + i + '"' + (i === tab ? ' aria-current="page"' : "") + ">" + n + "</a>").join("") + "</nav>";
    if (!C[k]) return head + '<p class="sec muted">' + (C.failed ? "The college scores didn't load. Check your connection and try again." : "Getting the games…") + "</p>";
    return head.replace('<div class="seg">', () => OWN.bar() + '<div class="seg gseg">') + VIEW[sp + "-" + tab]();
  }
  /* A short look at the college games worth knowing about, for the Today page. */
  function todayL() {
    if (!C.cfb) return ""; const t0 = today(), F = C.cfb.games.filter(g => !/^off$/.test(g.s)), rank = g => (on(g) ? 0 : over(g) ? 20 : 10) + (cfp(g) ? 0 : g.a.r || g.b.r ? 1 : 2), M = [...((C.cbb || {}).ncaa || { games: [] }).games, ...((C.cbb || {}).conf || { games: [] }).games.filter(g => FIRST.includes(g.a.g))].filter(g => g.d === t0 || on(g)).sort((a, b) => rank(a) - rank(b));
    let L = F.filter(g => g.d === t0 || on(g)).sort((a, b) => rank(a) - rank(b)).slice(0, 5), nm = "College football today";
    if (!L.length) { L = F.filter(g => g.s === "pre" && g.d > t0).slice(0, 3); nm = "Next in college football"; }
    const btn = (h, t) => '<a class="more" href="#' + h + '">' + t + "</a>";
    return (L.length ? sec(nm, list(L, "fb", { date: nm[0] === "N" }), btn("college-fb", C.cfb.post ? "See them all" : "All games")) : "") + (M.length ? sec(isNcaa(M[0]) ? "March Madness today" : "Conference tournaments today", list(M.slice(0, 5), "bb"), btn("college-bb", "All games")) : "");
  }

  /* Loading: the saved copy first, then the feed. Basketball days are large, so only the one on screen is fetched. */
  const draw = () => { const v = route().v; if (S.loaded && (v === "college" || v === "today")) render(); };
  async function saved() { try { const r = await fetch("data/college.json", { cache: "no-cache" }); if (!r.ok) throw 0; const j = await r.json(); if (j.cfb) C.cfb = j.cfb; if (j.cbb) C.cbb = Object.assign(j.cbb, { days: Object.assign(j.cbb.days || {}, C.fresh) }); C.failed = false; } catch (_) { if (!C.cfb) C.failed = true; } draw(); }
  C.fresh = {};
  async function football(full) {
    if (!C.cfb) return; try { await football0(full); C.bad.cfb = 0; } catch (e) { C.bad.cfb = 1; throw e; }
  }
  async function football0(full) {
    const t0 = today(), L = C.cfb.games;
    if (full || L.some(g => g.s !== "post" && g.s !== "off" && g.d < shift(t0, -1))) { const j = await get(FB + "/scoreboard?groups=80&limit=200"), G = readAll(j); if (G.length) { C.cfb.games = put([], G); C.cfb.post = (j.season || {}).type === 3; } return; }
    const D = [...new Set([...L.filter(on).map(g => g.d), ...L.filter(g => g.s === "pre" && g.d <= t0).map(g => g.d)])]; for (const d of D) C.cfb.games = put(C.cfb.games, readAll(await get(FB + "/scoreboard?dates=" + compact(d) + "&groups=80&limit=100")));
  }
  async function basketball(d) {
    if (!C.cbb) return; const G = readAll(await get(BB + "/scoreboard?dates=" + compact(d) + "&groups=50&limit=400")); C.bad[d] = 0; (C.cbb.days ||= {})[d] = C.fresh[d] = put([], G);
    const y = +d.slice(0, 4); for (const [k, f] of [["conf", isConf], ["ncaa", isNcaa]]) { const N = G.filter(f); if (N.length) { const X = C.cbb[k] && C.cbb[k].year === y ? C.cbb[k] : { year: y, games: [] }; C.cbb[k] = { year: y, games: put(X.games, N) }; } }
  }
  const march = () => { const t = today().slice(5); return t >= "03-01" && t <= "04-08"; };
  let timer = null, lastFull = 0, runs = 0;
  async function tick(force) {
    clearTimeout(timer); if (document.visibilityState !== "visible") return; const my = ++runs, v = route().v, w = where(location.hash.slice(1)), before = JSON.stringify([C.cfb, C.cbb, C.bad]);
    const full = v === "college" && w.sp === "fb" && Date.now() - lastFull > 15 * 6e4, jobs = [];
    if (v === "today" || (v === "college" && w.sp === "fb")) jobs.push(football(full).then(() => { if (full) lastFull = Date.now(); }));
    const d = dayOn(); if (v === "college" && w.sp === "bb" && w.tab !== "top25" && (w.tab === "games" || march())) jobs.push(basketball(w.tab === "games" ? d : today()).catch(() => { C.bad[d] = 1; })); else if (v === "today" && march()) jobs.push(basketball(today()));
    await Promise.all(jobs.map(p => p.catch(() => {}))); if (my !== runs) return;
    if (before !== JSON.stringify([C.cfb, C.cbb, C.bad])) draw();
    const live = (C.cfb ? C.cfb.games.some(on) : false) || ((C.cbb && C.cbb.days || {})[d] || []).some(on); timer = setTimeout(tick, live ? 25000 : 9e4);
  }
  addEventListener("hashchange", () => { if (/^#college/.test(location.hash) || !location.hash || location.hash === "#today") tick(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") tick(); else clearTimeout(timer); });
  window.COLLEGE = Object.assign(API, { state: C, view, today: todayL, tick, act: {
    cgo(b) { location.hash = b.dataset.k; }, cday(b) { C.day = b.dataset.k; C.all = false; render(); tick(); }, cconf(b) { C.conf = b.dataset.k; render(); }, creg(b) { C.reg = b.dataset.k; render(); }, cpoll(b) { C.poll = +b.dataset.k; render(); }, call() { C.all = true; render(); }
  } });
  let day0 = Date.now(); addEventListener("load", () => saved().then(() => tick()));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && Date.now() - day0 > 15 * 6e4) { day0 = Date.now(); saved().then(() => tick()); } });
})();
