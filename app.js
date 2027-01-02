"use strict";
/* Bloodlines Sports. Facts live in the artifact's database (teams/<id>, players/<slug>); this file is the app. */

/* ================= teams ================= */
const svg = (p, w) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
const I = {
  baseball: svg('<circle cx="12" cy="12" r="9"/><path d="M6 5.300c2.700 3.800 2.700 9.600 0 13.400M18 5.300c-2.700 3.800-2.700 9.600 0 13.400"/>'),
  football: svg('<path d="M4 20C3 13 8 4 20 4c1 7-4 16-16 16z"/><path d="M9.500 14.500l5-5M10.500 11.500l2 2M12.500 9.500l2 2"/>'),
  basketball: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.600 5.600c3.300 3.300 3.300 9.500 0 12.800M18.400 5.600c-3.300 3.300-3.300 9.500 0 12.800"/>'),
  golf: svg('<path d="M9 20V3l9 4-9 4"/><path d="M4 20c2-2 13-2 16 0"/>'),
  college: svg('<path d="M3 9.500L12 5l9 4.500-9 4.500zM7 11.800V17c2.800 2.200 7.200 2.200 10 0v-5.200M21 9.500V15"/>', 1.7),
  today: svg('<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/>', 1.7), teams: svg('<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>'),
  games: svg('<rect x="2.500" y="6" width="19" height="12" rx="2.500"/><path d="M12 6v12M7 10v4M17 10v4"/>', 1.7), players: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', 1.7),
  ask: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h8"/>'),
  star: svg('<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>'), close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  sound: svg('<path d="M4 10v4h4l5 4V6L8 10zM17 9c1.500 2 1.500 4 0 6M19.500 6.500c3 3.500 3 7.500 0 11"/>'), stop: svg('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
  out: svg('<path d="M9 5h10v10M19 5L6 18"/>'), back: svg('<path d="M15 5l-7 7 7 7"/>'), chev: svg('<path d="M9 5l7 7-7 7"/>'),
  explore: svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>', 1.7), plus: svg('<path d="M12 5v14M5 12h14"/>'),
  pin: svg('<path d="M12 21c4.500-5 7-8.500 7-11.500a7 7 0 10-14 0C5 12.500 7.500 16 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>', 1.8), tv: svg('<rect x="3" y="6" width="18" height="12" rx="2.500"/><path d="M8 21h8"/>', 1.8), line: svg('<path d="M4 17l5-5 4 3 7-8M15 7h5v5"/>', 1.8),
  setup: svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>', 1.8), more: svg('<circle cx="5" cy="12" r="1.300"/><circle cx="12" cy="12" r="1.300"/><circle cx="19" cy="12" r="1.300"/>', 2.2), check: svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>', 2.4),
  play: svg('<path d="M7 4.500v15l12-7.500z"/>'), refresh: svg('<path d="M20 11a8 8 0 10-2 6M20 5v6h-6"/>')
};
const TEAMS = [
  { id: "fsu-fb", code: "FSU", lk: "cfb", nm: "FSU", full: "Florida State football", lg: "ACC", sport: "football", c: "#6B2737", f: "#F6EBCF", t: "#CEB888", grp: "Florida State", college: 1 },
  { id: "appstate-fb", code: "APP", lk: "cfb", nm: "App St", full: "App State football", lg: "Sun Belt", sport: "football", c: "#222222", f: "#FFD23B", t: "#FFCC00", grp: "App State", college: 1 },
  { id: "uga-fb", code: "UGA", lk: "cfb", nm: "Georgia", full: "Georgia football", lg: "SEC", sport: "football", c: "#A30B28", f: "#FFFFFF", t: "#111111", grp: "Georgia", college: 1 },
  { id: "bama-fb", code: "ALA", lk: "cfb", nm: "Alabama", full: "Alabama football", lg: "SEC", sport: "football", c: "#9E1B32", f: "#FFFFFF", t: "#8A9299", grp: "Alabama", college: 1 },
  { id: "fsu-bb", code: "FSU", lk: "cbb", nm: "FSU", full: "Florida State basketball", lg: "ACC", sport: "basketball", c: "#6B2737", f: "#F6EBCF", t: "#CEB888", grp: "Florida State", college: 1 },
  { id: "appstate-bb", code: "APP", lk: "cbb", nm: "App St", full: "App State basketball", lg: "Sun Belt", sport: "basketball", c: "#222222", f: "#FFD23B", t: "#FFCC00", grp: "App State", college: 1 },
  { id: "uga-bb", code: "UGA", lk: "cbb", nm: "Georgia", full: "Georgia basketball", lg: "SEC", sport: "basketball", c: "#A30B28", f: "#FFFFFF", t: "#111111", grp: "Georgia", college: 1 },
  { id: "bama-bb", code: "ALA", lk: "cbb", nm: "Alabama", full: "Alabama basketball", lg: "SEC", sport: "basketball", c: "#9E1B32", f: "#FFFFFF", t: "#8A9299", grp: "Alabama", college: 1 },
  { id: "queens-bb", code: "QUC", lk: "cbb", nm: "Queens", full: "Queens basketball", lg: "Atlantic Sun", sport: "basketball", c: "#192C66", f: "#F4E6BE", t: "#B9975B", grp: "Queens", college: 1 },
  { id: "braves", code: "ATL", lk: "mlb", nm: "Braves", full: "Atlanta Braves", lg: "MLB", sport: "baseball", c: "#13274F", f: "#FFFFFF", t: "#CE1141", grp: "Atlanta" },
  { id: "falcons", code: "ATL", lk: "nfl", nm: "Falcons", full: "Atlanta Falcons", lg: "NFL", sport: "football", c: "#1C1D20", f: "#FFFFFF", t: "#C4203B", grp: "Atlanta" },
  { id: "hawks", code: "ATL", lk: "nba", nm: "Hawks", full: "Atlanta Hawks", lg: "NBA", sport: "basketball", c: "#C8102E", f: "#FFFFFF", t: "#FDB927", grp: "Atlanta" },
  { id: "pga", code: "PGA", lk: "pga", nm: "PGA Tour", full: "PGA Tour", lg: "Golf", sport: "golf", c: "#0B2A4A", f: "#FFFFFF", t: "#C9A24B", grp: "Golf", tour: 1 },
  { id: "atp", code: "ATP", lk: "tennis", nm: "Men's tennis", full: "Men's tennis", lg: "ATP Tour", sport: "tennis", c: "#CFE23A", f: "#12210F", t: "#0B6E99", grp: "Tennis", tour: 1 },
  { id: "wta", code: "WTA", lk: "tennis", nm: "Women's tennis", full: "Women's tennis", lg: "WTA Tour", sport: "tennis", c: "#CFE23A", f: "#12210F", t: "#8A4FBF", grp: "Tennis", tour: 1 }
];
if (window.SETUP) SETUP.shape(TEAMS);
/* The words that differ between the golf and tennis pages. */
const TW = t => t.sport === "tennis" ? { on: "the " + (t.id === "atp" ? "men's (ATP)" : "women's (WTA)") + " pro tennis tour", one: "Player", many: "Players", team: "Team tennis", around: "Around tennis", purse: "Prize money", pay: "Prize money", grass: "#1F6B45" } : { on: "the PGA Tour", one: "Golfer", many: "Golfers", team: "Team golf", around: "Around golf", purse: "Prize money", pay: "Prize money", grass: "#1F6B45" };
const LEAGUES = [["nfl", "NFL"], ["nba", "NBA"], ["mlb", "MLB"], ["cfb", "College football"], ["cbb", "College basketball"], ["pga", "PGA Tour"], ["tennis", "Tennis"]];
const LN = Object.fromEntries(LEAGUES);
const SAYT = "Tailgate talk"; // the name of the talking-point sections, everywhere
const T = Object.fromEntries(TEAMS.map(t => [t.id, t]));
const CLUBS = TEAMS.filter(t => !t.tour);
const TIERS = ["Bottom tier", "Rebuilding", "Middle of the pack", "Bubble", "Playoff team", "Title contender"];
const TABS = { sched: "Schedule", game: "Next game", ranks: "Where they rank", players: "Players", money: "Staff & contracts", future: "Future" };
const XTABS = { sched: "Schedule", game: "Next game", ranks: "Standings", players: "Players" };
const tabsOf = t => t.tour ? PTABS : t.x ? XTABS : DIVE.tabs(t);
const PTABS = { sched: "Schedule", game: "Next event", ranks: "Rankings", players: "Golfers", money: "Prize money" };

/* Opponent abbreviations and colors, for matchup cards. */
const OPP = {
  football: "Cardinals:ARI:97233F,Ravens:BAL:241773,Bills:BUF:00338D,Panthers:CAR:0077B6,Bears:CHI:0B162A,Bengals:CIN:D9430F,Browns:CLE:311D00,Cowboys:DAL:003594,Broncos:DEN:D9430F,Lions:DET:0069A3,Packers:GB:203731,Texans:HOU:03202F,Colts:IND:002C5F,Jaguars:JAX:006778,Chiefs:KC:C8102E,Raiders:LV:1A1A1A,Chargers:LAC:0072B1,Rams:LAR:003594,Dolphins:MIA:00757D,Vikings:MIN:4F2683,Patriots:NE:002244,Saints:NO:9A8247,Giants:NYG:0B2265,Jets:NYJ:125740,Eagles:PHI:004C54,Steelers:PIT:2B2B2B,49ers:SF:AA0000,Seahawks:SEA:002244,Buccaneers:TB:B50909,Titans:TEN:0C2340,Commanders:WSH:5A1414",
  basketball: "Celtics:BOS:007A33,Nets:BKN:1A1A1A,Hornets:CHA:1D1160,Bulls:CHI:B80F38,Cavaliers:CLE:860038,Mavericks:DAL:00538C,Nuggets:DEN:0E2240,Pistons:DET:1D42BA,Warriors:GSW:1D428A,Rockets:HOU:B80F38,Pacers:IND:002D62,Clippers:LAC:1D428A,Lakers:LAL:552583,Grizzlies:MEM:3F5A91,Heat:MIA:98002E,Bucks:MIL:00471B,Timberwolves:MIN:0C2340,Pelicans:NOP:0C2340,Knicks:NYK:0061A8,Thunder:OKC:0069A6,Magic:ORL:0069A6,76ers:PHI:0061A8,Suns:PHX:1D1160,Trail Blazers:POR:C1282D,Kings:SAC:5A2D81,Spurs:SAS:1A1A1A,Raptors:TOR:B80F38,Jazz:UTA:002B5C,Wizards:WAS:002B5C",
  baseball: "Diamondbacks:ARI:A71930,Orioles:BAL:C93A0B,Red Sox:BOS:0C2340,Cubs:CHC:0E3386,White Sox:CWS:27251F,Reds:CIN:C6011F,Guardians:CLE:00385D,Rockies:COL:333366,Tigers:DET:0C2340,Astros:HOU:002D62,Royals:KC:004687,Angels:LAA:BA0021,Dodgers:LAD:005A9C,Marlins:MIA:007FA8,Brewers:MIL:12284B,Twins:MIN:002B5C,Mets:NYM:002D72,Yankees:NYY:0C2340,Athletics:ATH:003831,Phillies:PHI:D31145,Pirates:PIT:27251F,Padres:SD:2F241D,Mariners:SEA:0C2C56,Giants:SF:27251F,Cardinals:STL:B01C30,Rays:TB:092C5C,Rangers:TEX:003278,Blue Jays:TOR:134A8E,Nationals:WSH:AB0003",
  college: "Louisiana-Monroe:ULM:6F1A2E,Charlotte:CLT:005035,ULM:ULM:6F1A2E,Alabama:ALA:9E1B32,Arkansas State:ARST:B5082A,Arkansas:ARK:9D2235,Auburn:AUB:0C2340,Florida State:FSU:6B2737,Florida:UF:0021A5,Georgia Southern:GASO:011E41,Georgia State:GAST:0039A6,Georgia Tech:GT:003057,Georgia:UGA:A30B28,Kentucky:UK:0033A0,LSU:LSU:461D7C,Ole Miss:MISS:14213D,Mississippi State:MSST:660000,Missouri:MIZ:1F1F1F,Oklahoma:OU:841617,South Carolina:SC:73000A,Tennessee:TENN:C75E00,Texas A&M:TAMU:500000,Texas State:TXST:501214,Texas:TEX:A84C00,Vanderbilt:VAN:1F1F1F,Boston College:BC:98002E,California:CAL:003262,Clemson:CLEM:C74E00,Duke:DUKE:003087,Louisville:LOU:AD0000,Miami:MIA:005030,North Carolina:UNC:2F77AE,NC State:NCST:CC0000,Notre Dame:ND:0C2340,Pitt:PITT:003594,SMU:SMU:0033A0,Stanford:STAN:8C1515,Syracuse:SYR:B83C00,Virginia Tech:VT:630031,Virginia:UVA:232D4B,Wake Forest:WAKE:7B6129,Coastal Carolina:CCU:006F71,James Madison:JMU:450084,Louisiana Tech:LT:002F8B,Louisiana:UL:B5141A,Marshall:MRSH:007D34,Old Dominion:ODU:003057,South Alabama:USA:00205B,Southern Miss:USM:1F1F1F,Troy:TROY:8A2432,ULM:ULM:840029,BYU:BYU:002E5D,North Florida:UNF:00246B,Houston:HOU:B00D26,Cincinnati:CIN:1F1F1F,UCF:UCF:1F1F1F,Middle Tennessee:MTSU:0066CC,Grambling:GRAM:1F1F1F"
};
const OPPL = Object.fromEntries(Object.entries(OPP).map(([k, v]) => [k, v.split(",").map(x => x.split(":"))]));
function opp(name, t) {
  const n = txt(name).replace(/^(No\.|#)\s*\d+\s*/, ""), x = LOOK.find(t.lk, name), hit = t.college ? x ? OPPL.college.find(o => o[0] === x.loc) : /\([A-Z]{2}\)/.test(n) ? null : OPPL.college.find(o => o[0] === n.replace(/\s*\(.*$/, "")) : OPPL[t.sport] && OPPL[t.sport].find(x => n.includes(x[0]));
  const short = /\([A-Z]{2}\)/.test(n) ? n.replace(/\).*$/, ")") : n.replace(/\s*\(.*$/, "");
  return hit ? { code: hit[1], c: "#" + hit[2], nm: hit[0], x } : x ? { code: x.ab, c: "#" + x.c1, nm: t.college ? (x.loc.length < 25 ? x.loc : x.sh) : x.nick || (x.loc.length < 19 ? x.loc : x.sh), x } : { code: (short.split(/\s+/).length > 1 ? short.split(/\s+/).map(w => w[0]).join("") : short).slice(0, 4).toUpperCase() || "TBD", c: "#4A5450", nm: short || "TBD", x: null };
}

/* Plain definitions for the jargon fans throw around. Tapped inline. */
const GLOSS = {
  "NET": "The NCAA's own ranking of every men's basketball team, used by the committee that picks the tournament field. Lower is better.",
  "KenPom": "Ken Pomeroy's widely quoted college basketball ratings. They measure how many points per 100 possessions a team is better than average.",
  "SP+": "Bill Connelly's college football rating at ESPN. It judges how well a team plays snap to snap, not just its record.",
  "FPI": "ESPN's Football Power Index, a computer rating that predicts how a team will do from here on.",
  "CFP": "The College Football Playoff, which decides the national champion.",
  "AP": "The Associated Press poll, a weekly top 25 voted on by sportswriters.",
  "transfer portal": "The database college players enter when they want to switch schools. Coaches recruit out of it much like free agency.",
  "NIL": "Name, image and likeness. College athletes can be paid for endorsements and appearances, often through deals arranged by boosters.",
  "revenue sharing": "Since 2025, schools can pay athletes directly out of athletic department money, up to a yearly cap.",
  "buyout": "What a school or team owes a coach if it fires them before the contract ends, or what the coach owes if they leave.",
  "luxury tax": "A penalty teams pay when payroll passes a set line. The further over, and the more years in a row, the steeper it gets.",
  "dead money": "Salary-cap space used up by players who are no longer on the team.",
  "cap space": "Room left under the league's salary limit to sign players.",
  "cap hit": "How much of the team's salary cap one player uses up in a given season.",
  "net rating": "Points scored minus points allowed per 100 possessions. It is the quickest honest read on how good a basketball team is.",
  "defensive rating": "Points allowed per 100 possessions. Lower is better.",
  "offensive rating": "Points scored per 100 possessions. Higher is better.",
  "early signing period": "The December window when most high school football recruits sign with their college.",
  "turnover margin": "Takeaways minus giveaways. It swings close games more than almost any other stat.",
  "ERA": "Earned run average: how many runs a pitcher gives up per nine innings. Under 3.00 is excellent.",
  "OPS": "On-base plus slugging: a hitter's ability to get on base and hit for power in one number. Over .800 is very good.",
  "WAR": "Wins above replacement: roughly how many wins a player adds compared with a minor-league fill-in.",
  "farm system": "A baseball team's minor-league players, ranked by how much future talent it holds.",
  "lockout": "When owners shut down league business until a new labor deal is reached. Teams cannot sign players or make trades.",
  "injured reserve": "A list for longer-term injuries. The player must miss several games and frees up a roster spot.",
  "play-in": "A mini-tournament for the teams finishing 7th to 10th in each NBA conference, for the last playoff spots.",
  "FedExCup": "The PGA Tour's season-long points race. The top players reach the playoffs in August and a large bonus pool.",
  "signature event": "A PGA Tour event with a smaller field and a bigger purse, usually about $20 million.",
  "Grand Slam": "One of tennis's four biggest tournaments: the Australian Open, French Open, Wimbledon and U.S. Open.",
  "ATP Finals": "The men's season-ending event for the top eight players.",
  "WTA Finals": "The women's season-ending event for the top eight players.",
  "strokes gained": "How many shots a golfer picks up on the field in one part of the game, such as driving or putting.",
  "spread": "The margin bookmakers expect. A team at -7 must win by more than 7 for a bet on it to pay.",
  "moneyline": "A bet on who wins, with no margin. Minus means favorite, plus means underdog."
};

/* ================= state + helpers ================= */
const S = { d: {}, lgs: {}, lg: "nfl", nf: "all", nn: 10, ex: "news", nd: 7, open: new Set(), pl: {}, loaded: false, failed: false, db: null, sample: null, search: false, tts: null, speaking: false,
  busy: {}, job: null, chat: [], draft: "", trackDraft: "", asking: null, askTeam: "", games: "up", pf: "all", sayN: 0, quiz: null, dirty: false, story: 0, changes: null };
const $ = id => document.getElementById(id);
const txt = v => v == null || typeof v === "object" ? "" : String(v);
const esc = v => txt(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isO = v => v && typeof v === "object" && !Array.isArray(v);
const objs = v => Array.isArray(v) ? v.filter(isO) : [];
const bul = e => strs(e.watchFor).length ? strs(e.watchFor) : strs(e.watch); // "what to watch for", kept apart from where to watch
const strs = v => Array.isArray(v) ? v.map(x => isO(x) ? txt(x.text || x.label) : txt(x)).filter(Boolean) : [];
const num = v => v === "" || v == null || !isFinite(+v) ? null : +v;
const url = u => typeof u === "string" && /^https:\/\//.test(u) ? u : null;
const store = { get(k) { try { return JSON.parse(localStorage.getItem("callsheet." + k)); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem("callsheet." + k, JSON.stringify(v)); } catch (_) {} } };
const pd = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(txt(s)); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const iso = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const days = s => { const d = pd(s); return d ? Math.round((d - pd(iso())) / 864e5) : null; };
const fd = (s, wk) => { const d = pd(s); return d ? d.toLocaleDateString("en-US", wk ? { weekday: "short", month: "short", day: "numeric" } : { month: "short", day: "numeric" }) : ""; };
const rel = s => { const n = days(s); return n == null ? "" : n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : n > 0 ? "in " + n + " days" : -n + " days ago"; };
const Cap = s => s ? s[0].toUpperCase() + s.slice(1) : "";
const ord = n => { const v = n % 100; return n + (["th", "st", "nd", "rd"][(v - 20) % 10] || ["th", "st", "nd", "rd"][v] || "th"); };
const pc = p => p >= 60 ? "good" : p >= 40 ? "mid" : "bad";
const vs = g => ({ away: "at ", neutral: "vs. " }[g.homeAway] || "vs. ") + (txt(g.opponent) || "TBD");
const css = t => "--c:" + t.c + ";--f:" + t.f + ";--t:" + t.t;
const PGA = { src: "https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500-dark/pgatour.png&w=500&h=500&transparent=true", ab: "PGA" };
const logoOf = (t, s, o) => LOOK.logo(t.id === "pga" ? PGA : LOOK.mine(t), s, Object.assign({ code: t.code }, o));
const opLogo = (o, s, x) => LOOK.logo(o.x, s, Object.assign({ code: o.code }, x));
const badge = (t, cls) => logoOf(t, /md|lg/.test(cls || "") ? 40 : 30, { cls: "mb " + (cls || "") });
/* The one line to quote for a game: a named sportsbook first, else the published line and where it came from. */
function lineOf(o) {
  if (!isO(o)) return null; const cut = v => txt(v).replace(/\s*\(.*?\)/g, "").split(",")[0].trim();
  const b = objs(o.books).find(x => txt(x.spread) && txt(x.book)), c = isO(o.consensus) ? o.consensus : {};
  if (b) return { by: txt(b.book), via: txt(b.via), url: url(b.url), asOf: b.asOf || o.asOf, spread: cut(b.spread), moneyline: cut(b.moneyline), total: cut(b.total) };
  if (!txt(c.spread) && !txt(c.total) && !txt(c.moneyline)) return null;
  return { by: txt(o.source), via: "", url: url(o.sourceUrl), asOf: o.asOf, spread: cut(c.spread), moneyline: cut(c.moneyline), total: cut(c.total) };
}
const lineSrc = l => l.by ? l.by.replace(/ line( shown)?( on)?/i, m => /on/i.test(m) ? " via" : "") : "source not recorded";
const slug = s => txt(s).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const the = t => t.college || t.tour || t.sport === "soccer" ? t.full : "the " + t.nm; // "the Falcons", "Georgia football"
const are = t => t.college ? "is" : "are";
const edge = t => t.t === "#111111" ? t.c : t.t; // the team color that reads on light and dark
const href = (id, tab) => "#" + id + (tab ? "-" + tab : "");
const joinDot = a => a.map(txt).filter(Boolean).join(" · ");

/* Link each glossary term once per screen. */
let seen = new Set();
const gRe = new RegExp("(^|[^\\w+#])(" + Object.keys(GLOSS).sort((a, b) => b.length - a.length).map(k => k.replace(/[+]/g, "\\+")).join("|") + ")(?![\\w+])", "g");
/* Scores, ranks, money and percentages stand out in running text, so a paragraph can be skimmed. */
/* A few words the first time a term shows up on a page; the full meaning is one tap away. */
const SHORT = { NET: "the NCAA's own ranking", KenPom: "a computer ranking", "SP+": "a computer rating", FPI: "ESPN's computer rating", CFP: "the college playoff", AP: "the writers' poll", "transfer portal": "where players switch schools", NIL: "pay from endorsements", "luxury tax": "a penalty for a high payroll", "dead money": "pay for players already gone", "cap hit": "one player's share of the salary limit", "net rating": "points better or worse per 100 plays", ERA: "runs allowed per nine innings", OPS: "a hitter's overall number", WAR: "wins a player adds", "farm system": "minor-league players", "play-in": "a mini-tournament for the last spots", FedExCup: "the season points race", buyout: "the cost of ending a contract early", spread: "the expected winning margin", moneyline: "a bet on who wins" };
const KEYN = /(&#?\w+;)|(?<![\w.-])(\$\d[\d.,]*\d?(?:\s?(?:million|billion|[MK]\b))?|No\. \d+|\d{1,3}-\d{1,3}(?:-\d{1,2})?(?![\w-])|\d+(?:\.\d+)?(?:%| percent\b)|\d+(?:st|nd|rd|th)\b)/g;
const punch = h => h.split(/(<[^>]+>)/).map((x, i) => i % 2 ? x : x.replace(KEYN, (m, e, k) => e || "<strong class=\"nb\">" + k.replace(/ /g, "\u00a0") + "</strong>")).join("");
const rich = s => punch(gloss1(s)), gloss1 = s => esc(s).replace(gRe, (m, a, k) => { if (seen.has(k)) return m; seen.add(k); return a + '<button class="g" data-act="gloss" data-k="' + esc(k) + '">' + esc(k) + "</button>" + (SHORT[k] ? '<i class="gx"> (' + esc(SHORT[k]) + ")</i>" : ""); });

/* Kickoff as a real moment, from "7:00 PM ET". */
function start(g) {
  const m = /(\d{1,2})(?::(\d{2}))?\s*([AP])\.?M/i.exec(txt(g.time)), d = pd(g.date); if (!d) return null;
  if (!m) return null;
  const h = (+m[1] % 12) + (/p/i.test(m[3]) ? 12 : 0), u = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), h, +(m[2] || 0));
  const p = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour12: false, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(new Date(u));
  const o = Object.fromEntries(p.map(x => [x.type, +x.value]));
  return new Date(u + (u - Date.UTC(o.year, o.month - 1, o.day, o.hour % 24, o.minute)));
}
function phase(g) { // "up" | "live" | "over"
  if (g.state) return { pre: "up", in: "live", post: "over" }[g.state] || "up"; // set by the live score feed, where there is one
  const n = days(g.date); if (n == null) return "up"; if (n < 0) return "over"; if (n > 0) return "up";
  const s = start(g); if (!s) return "up"; const h = (Date.now() - s) / 36e5; return h < 0 ? "up" : h < 3.3 ? "live" : "over";
}
function until(g) {
  const s = start(g), n = days(g.date), ph = phase(g);
  if (ph === "live") return "On now"; if (ph === "over") return "Played " + rel(g.date);
  if (n === 0 && s) { const h = (s - Date.now()) / 36e5; return h < 1 ? "Starts within the hour" : "In " + Math.round(h) + (Math.round(h) === 1 ? " hour" : " hours"); }
  return Cap(rel(g.date));
}
/* The chance the odds imply, less the bookmaker's cut, and never on the other side of 50 from the spread beside it. */
function implied(g) { const l = lineOf(g && g.odds) || {}, m = /([+-]\d{3,})/.exec(txt(l.moneyline)); if (!m) return null; const v = +m[1], p = Math.round(100 * (v < 0 ? -v / (-v + 100) : 100 / (v + 100)) / 1.045), s = /([+-]\d+(?:\.\d+)?)\s*$/.exec(txt(l.spread)), n = s && Math.abs(+s[1]) < 100 ? +s[1] : 0; return n < 0 ? Math.max(p, 51) : n > 0 ? Math.min(p, 49) : p; }
/* What the numbers mean, in one short sentence each. */
const about = n => { n = Math.abs(n); return n % 1 ? (n < 1 ? "about a point" : "about " + Math.floor(n) + " or " + Math.ceil(n)) : "about " + n; };
function spreadW(who, v, sport) { // who: "Georgia"; v: "UGA -17.5"
  const m = /([+-]\d+(?:\.\d+)?)\s*$/.exec(txt(v)); if (/(PK|EVEN)\s*$/i.test(txt(v)) || (m && !+m[1])) return "An even game: neither side is expected to win.";
  if (!m) return ""; const n = +m[1], unit = sport === "baseball" ? "run" : sport === "hockey" || sport === "soccer" ? "goal" : "point", N = Math.abs(n);
  if (N >= 100 && sport === "soccer") return winW(who, m[1], sport); // three results, so even the favorite can be a plus
  if (N >= 100) return m[1] + " is a bet on who wins. " + (n < 0 ? "Minus means " + who + " is the favorite." : "Plus means " + who + " is the underdog.");
  if (unit !== "point") { // runs and goals: say exactly when the bet pays
    const tie = sport === "soccer", q = N % 1, up = Math.floor(N) + 1, lo = Math.floor(N);
    if (q === .25 || q === .75) return m[1] + " splits the bet between " + (n < 0 ? "-" : "+") + (N - .25) + " and " + (n < 0 ? "-" : "+") + (N + .25) + ". " + (n < 0 ? "Minus means " + who + " is the favorite." : "Plus means " + who + " is the underdog.");
    const back = q ? "" : (n < 0 ? " Winning" : " Losing") + " by exactly " + N + " returns the bet.";
    if (n < 0) return m[1] + " means the bet only pays if " + who + " wins" + (up > 1 ? " by " + up + " or more." : ".") + back;
    const most = q ? lo : N - 1; return m[1] + " means the bet still pays if " + who + " wins" + (most ? (tie ? ", ties" : "") + " or loses by " + (most > 1 ? most + " or less." : "1.") : tie ? " or ties." : ".") + back;
  }
  return m[1] + " means " + who + (n < 0 ? " is expected to win by " : " is expected to lose by ") + about(n) + (N > 1 ? " points" : N === 1 ? " point" : "") + ".";
}
const winW = (who, v, sport) => { const n = /\bEVEN\b/i.test(txt(v)) ? 100 : +(/([+-]\d{3,})/.exec(txt(v)) || [])[1]; if (!n) return ""; const pays = n < 0 ? "Bet $" + -n + " on " + who + " to win and you'd make $100." : "Bet $100 on " + who + " to win and you'd make $" + n + ".";
  return pays + (sport === "soccer" ? " A tie loses the bet." : n <= -125 ? " The bigger the minus, the bigger the favorite." : n < 125 ? " That's close to an even game." : " Plus this big means underdog."); };
const totW = (v, sport) => { const n = +(/(\d+(?:\.\d+)?)/.exec(txt(v)) || [])[1]; return n ? "Both teams together are expected to score " + about(n) + "." : ""; };
const who1 = t => t.college || t.sport === "soccer" ? t.nm === "App St" ? "App State" : t.nm : t.nm, isare = (t, s) => t.college || t.sport === "soccer" ? s : s.replace(/(?<!neither side) is (?=expected|the (?:favorite|underdog))/g, " are ").replace(/(?<!who )\b(win|lose|tie)s\b/g, "$1").replace(/(means|if|Minus means|Plus means|on) (?=[A-Z])/g, "$1 the ");
const lineW = (o, t) => isare(t, spreadW(who1(t), (lineOf(o) || {}).spread, t.sport));

/* ================= cleaning saved or generated data ================= */
/* Data comes from web research, so every shape is checked before it is drawn or saved. */
function clean(x) {
  if (!isO(x) || !T[x.id]) return null;
  const d = Object.assign({}, x), O = k => isO(d[k]) ? d[k] : null;
  for (const k of ["quickHits", "schedule", "teamStats", "players", "history", "news", "sources", "rivals", "dates", "majors", "rankings", "alumni", "log"]) d[k] = objs(d[k]);
  for (const k of ["sayThis", "leagueTalk"]) d[k] = strs(d[k]);
  for (const k of ["fit", "lastGame", "nextGame", "standings", "coach", "money", "pipeline", "lastEvent", "nextEvent"]) d[k] = O(k);
  d.pulse = num(d.pulse);
  d.people = O("people"); d.contracts = O("contracts"); d.proAlumni = O("proAlumni"); d.deep = O("deep");
  if (d.nextGame && !d.nextGame.opponent) d.nextGame = null;
  { const g = d.nextGame || d.nextEvent, m = g && d.schedule.find(x => x.date === (g.date || g.startDate)); // the preview and the schedule row share what each is missing
    if (m) { const f = ["time", "venue", "city", "tv", "watch", "purse", "winnerPay"], n = Object.assign({}, g), q = Object.assign({}, m); for (const k of f) { if (blank(n[k]) && !blank(m[k])) n[k] = m[k]; if (blank(q[k]) && !blank(g[k])) q[k] = g[k]; } if (d.nextGame) d.nextGame = n; else d.nextEvent = n; d.schedule = d.schedule.map(x => x === m ? q : x); } }
  if (d.standings && !objs(d.standings.rows).length) d.standings = null;
  return d;
}
/* The live score, when the web version's feed has one: our points first. */
const liveOf = g => g && g.state === "in" && isO(g.live) ? g.live : null;
const liveBox = (t, g) => { const v = liveOf(g); return v ? sec("On now", card('<div class="stack livebx"><div class="lvn">' + bigScore(v.us, v.them) + '<p><i class="dot"></i><b>' + esc(periodWords(t, v.detail)) + "</b></p></div>" + (periods(t, opp(g.opponent, t), Object.assign({ live: 1 }, v)) || '<p class="muted">' + esc(t.nm + " first, " + opp(g.opponent, t).nm + " second") + "</p>") + (v.last ? '<p class="lk1 lpl"><b>Last play</b>' + esc(v.last) + "</p>" : "") + perf(v.leaders) + BOX.link(t, g, "btn go wide") + '<p class="muted small">Live from ESPN' + (placeOf(g) ? ". At " + esc(placeOf(g)) : "") + (chans(g) ? ". Watch on " + esc(chans(g)) : "") + ".</p></div>")) : ""; };
/* A tournament under way: leaderboard or today's matches. */
const liveTour = t => { const v = (S.tl || {})[t.id]; return v && objs(v.rows).length ? sec(v.on ? "On now: " + v.name : v.name, card('<div class="livebx">' + (v.status ? '<p class="lw' + (v.on ? " good" : "") + '">' + (v.on ? '<i class="dot"></i>' : "") + esc(v.status) + "</p>" : "") + '<ul class="list lvt">' + objs(v.rows).map(x => "<li><span>" + (x.pos ? '<i class="muted">' + esc(x.pos) + "</i> " : "") + esc(x.name) + (x.sub ? '<br><span class="muted small">' + esc(x.sub) + "</span>" : "") + "</span><b>" + esc(x.score) + "</b></li>").join("") + '</ul><p class="muted small">Scores from ESPN.</p></div>')) : ""; };
/* What is actually next: skips a "next game" that has already been played. */
function nextOf(d) {
  const g = d.nextGame;
  if (g && phase(g) !== "over" && !(g.state === "off" && days(g.date) < 0)) return g;
  const s = d.schedule.filter(x => !x.result && x.date && days(x.date) >= 0 && !(g && x.date === g.date)).sort((a, b) => pd(a.date) - pd(b.date))[0];
  return s || null;
}
const missed = d => d.nextGame && phase(d.nextGame) === "over" && !(d.lastGame && d.lastGame.date >= d.nextGame.date) ? d.nextGame : null;
function stale(id) {
  const d = S.d[id]; if (!d) return true; const age = -(days(d.updatedAt) ?? -99);
  if (missed(d)) return true;
  if (d.nextEvent && days(d.nextEvent.endDate || d.nextEvent.startDate) < 0) return true;
  return age >= (d.phase === "offseason" ? 5 : 2);
}
const staleAll = () => [...TEAMS.filter(t => stale(t.id)).map(t => t.id), ...LEAGUES.filter(([k]) => !S.lgs[k] || -days(S.lgs[k].updatedAt) >= 3).map(([k]) => "lg:" + k)];
const nameOf = k => k.startsWith("lg:") ? LN[k.slice(3)] + " roundup" : T[k] ? T[k].full : k;
function cleanLg(x) { if (!isO(x) || !LN[x.id]) return null; const l = Object.assign({}, x, { summary: txt(x.summary), items: objs(x.items).filter(i => txt(i.title) && txt(i.text)) }); return l.summary && l.items.length ? l : null; }
/* Merge an update without letting blanks erase good facts. */
const CLEARABLE = new Set(["nextGame", "nextUp", "streak", "ranking", "nextEvent", "odds"]);
function blank(v) { return v == null || v === "" || (Array.isArray(v) && !v.length); }
const fill = (a, b) => Object.assign({}, a, Object.fromEntries(Object.entries(b).filter(([, z]) => !blank(z))));
/* Updates add to long lists; they never quietly shorten them. */
function mergeBy(old, now, key) { const m = new Map(objs(old).map(x => [key(x), x])); for (const x of objs(now)) m.set(key(x), m.has(key(x)) ? fill(m.get(key(x)), x) : x); return [...m.values()]; }
function merge(cur, got, keys) {
  const out = Object.assign({}, cur);
  for (const k of keys) {
    if (!(k in got)) continue; const v = got[k], o = cur[k];
    if (blank(v)) { if (CLEARABLE.has(k)) out[k] = null; continue; }
    if (!blank(o) && (Array.isArray(o) !== Array.isArray(v) || isO(o) !== isO(v))) continue;
    if (isO(v) && isO(o)) {
      const same = !(k === "nextGame" || k === "lastGame") || (o.date === v.date && txt(o.opponent) === txt(v.opponent));
      const same2 = !(k === "nextEvent" || k === "lastEvent") || o.name === v.name;
      out[k] = Object.assign({}, same && same2 ? o : {}, Object.fromEntries(Object.entries(v).filter(([, z]) => !blank(z) || !(same && same2))));
    } else if (k === "schedule") out[k] = mergeBy(o, v, x => txt(x.date) + (x.opponent ? "" : slug(x.name))).sort((a, b) => (pd(a.date) || 1e15) - (pd(b.date) || 1e15));
    else out[k] = v;
    const nm = x => slug(x.name), here = a => a.filter(x => !x.gone);
    if (k === "coach" && isO(v) && isO(o) && txt(v.name || o.name) === txt(o.name)) out.coach.staff = here(mergeBy(o.staff, v.staff, nm));
    if (k === "proAlumni" && isO(v) && isO(o)) out.proAlumni.rows = here(mergeBy(o.rows, v.rows, nm));
    if (k === "contracts" && isO(v) && isO(o)) out.contracts.rows = here(mergeBy(o.rows, v.rows, nm));
  }
  return out;
}

/* ================= shared pieces ================= */
const sec = (title, body, side) => body ? '<section class="sec"><header><h2>' + esc(title) + "</h2>" + (side || "") + "</header>" + body + "</section>" : "";
const card = (b, c) => '<div class="card ' + (c || "") + '">' + b + "</div>";
const kv = rows => { const r = rows.filter(x => txt(x[1])); return r.length ? '<dl class="kv">' + r.map(x => "<div><dt>" + rich(x[0]) + "</dt><dd>" + rich(x[1]) + "</dd></div>").join("") + "</dl>" : ""; };
const copyBtn = s => '<button class="copy" data-act="copy" data-s="' + esc(s) + '" aria-label="Copy this line">' + I.copy + "</button>";
const gapNote = (t, what) => '<div class="gap"><span>' + esc(what) + "</span>" + (canUp() ? '<button class="btn sm" data-act="deep" data-id="' + t.id + '"' + (S.busy[t.id] ? " disabled" : "") + ">" + (S.busy[t.id] ? "Working on it" : "Look it up") + "</button>" : "") + "</div>";
function newsItem(n, t) {
  const u = url(n.url);
  return "<li>" + fold("n:" + slug(txt(n.url) || txt(n.headline)).slice(-60), "<span>" + '<b class="nh">' + esc(n.headline) + '</b><span class="m">' + (t ? badge(t) + esc(t.full) + " · " : "") + esc(joinDot([n.source, Cap(rel(n.date))])) + "</span></span>",
    (n.summary || n.why ? "<p>" + rich(n.summary || n.why) + "</p>" : "") + (n.summary && n.why ? '<p class="why"><b>Why it matters:</b> ' + rich(n.why) + "</p>" : "") + (u ? '<a class="full" href="' + esc(u) + '" target="_blank" rel="noopener">Read the full story' + (n.source ? " at " + esc(n.source) : "") + I.out + "</a>" : ""), "nw") + "</li>";
}
const MARKS = {
  football: '<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="3">' + Array.from({ length: 11 }, (_, i) => '<path d="M' + (i * 80) + " 0V300" + Array.from({ length: 5 }, (_, j) => "M" + (i * 80 + 16 * j) + " 92v14M" + (i * 80 + 16 * j) + " 194v14").join("") + '"/>').join("") + "</svg>",
  basketball: '<svg viewBox="0 0 800 300" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="currentColor" stroke-width="3"><path d="M800 20H700a190 130 0 000 260h100M800 90H610v120h190M610 90a60 60 0 000 120"/><circle cx="770" cy="150" r="12"/><path d="M250 0v300"/><circle cx="250" cy="150" r="70"/></svg>',
  baseball: '<svg viewBox="0 0 800 300" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="currentColor" stroke-width="3"><path d="M620 300L460 140 620-20 780 140z"/><path d="M620 300L320 0M620 300L920 0"/><circle cx="620" cy="146" r="22"/><path d="M400 90a270 270 0 01440 0"/></svg>',
  golf: '<svg viewBox="0 0 800 300" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="currentColor" stroke-width="3"><path d="M380 230c60-90 160-60 220-110s170-60 210 10-40 150-140 150-330 40-290-50z"/><path d="M440 226c50-60 130-40 180-80s120-40 140 5-30 92-100 95-240 30-220-20z"/><path d="M650 200V80l46 18-46 18"/></svg>'
};

/* ================= navigation ================= */
const hasCol = !!window.COLLEGE && SETUP.college(), rich1 = TEAMS.some(t => !t.x);
const NAV = [["today", "Today"], ["games", "Games"], ...(hasCol ? [["college", "College"]] : []), ...(rich1 ? [["explore", "Explore"], ["players", "Players"]] : []), ["more", "More"], ["ask", "Ask"], ["setup", "Your setup"]];
function route() {
  let h = decodeURIComponent(location.hash.slice(1));
  for (const k in SETUP.RICH) { const id = SETUP.RICH[k]; if (!T[id] && (h === id || h.startsWith(id + "-"))) h = k + h.slice(id.length); } // a link to a team this person doesn't follow
  for (const t of TEAMS) { if (h === t.id) return { v: "team", id: t.id, tab: "" }; if (h.startsWith(t.id + "-")) { const tab = h.slice(t.id.length + 1); return { v: "team", id: t.id, tab: tabsOf(t)[tab] || (tab === "all" && !t.tour) ? tab : "" }; } }
  if (window.COLLEGE && /^college(-|$)/.test(h)) return { v: "college" };
  { const m = /^([a-z0-9]+_\w+?)(?:-(\w+))?$/.exec(h), id = m && (T[SETUP.RICH[m[1]]] ? SETUP.RICH[m[1]] : m[1]); // any other team, opened from its league
    if (m && (T[id] || (T[id] = SETUP.make(id)))) return { v: "team", id, tab: tabsOf(T[id])[m[2]] || (m[2] === "all" && T[id].x) ? m[2] : "" }; if (m) delete T[id]; }
  if (/^league-/.test(h) && SETUP.LG[h.slice(7)]) return { v: "league", id: h.slice(7) };
  { const m = /^game-([a-z0-9]+)-(\d+)$/.exec(h); if (m && SETUP.LG[m[1]] && SETUP.LG[m[1]].kind === "team") return { v: "game", id: m[1], eid: m[2] }; }
  if (h === "more") return { v: "more" };
  return { v: h === "teams" || NAV.some(n => n[0] === h) ? h : "today" };
}
function renderNav(r) {
  const sim = SETUP.simple(), low = sim ? [["today", "Today"], ["games", "Games"], ["more", "More"]] : NAV.filter(n => n[0] !== "setup" && n[0] !== (rich1 ? "more" : "ask") && (n[0] !== "ask" || !hasCol)), cur = r.v === "team" || r.v === "teams" || r.v === "league" || r.v === "game" ? "today" : sim && !low.some(n => n[0] === r.v) ? "more" : r.v, a = (n, c) => '<a class="' + c + '" href="#' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : "") + ">" + I[n[0]] + "<span>" + (S.web && n[0] === "ask" ? "Search" : n[1]) + "</span></a>";
  $("sideNav").innerHTML = NAV.map(n => a(n, "navlink")).join("");
  $("tabbar").innerHTML = low.map(n => a(n, "")).join(""); $("tabbar").dataset.n = low.length; $("topSet").innerHTML = I.setup;
  $("sideTeams").innerHTML = TEAMS.map(t => '<a class="tl" href="#' + t.id + '"' + (r.id === t.id ? ' aria-current="page"' : "") + ">" + badge(t) + "<span>" + esc(t.full.replace("Florida State", "FSU")) + '</span><span class="rec">' + esc((S.d[t.id] || {}).record) + "</span></a>").join("");
  $("topAsk").innerHTML = I.ask; document.body.dataset.v = r.v;
}

/* ================= Today ================= */
function upcoming() {
  const out = [];
  for (const t of TEAMS) { const d = S.d[t.id]; if (!d) continue;
    if (t.tour) { const e = d.nextEvent; if (e && days(e.endDate || e.startDate) >= 0) out.push({ t, date: e.startDate, ev: e }); continue; }
    const m = missed(d); if (m && days(m.date) >= -3) out.push({ t, date: m.date, g: m, over: 1 });
    const g = nextOf(d); if (g && g.date) out.push({ t, date: g.date, g }); }
  return out.sort((a, b) => pd(a.date) - pd(b.date));
}
function gameCard(x) {
  const { t, g, ev } = x;
  if (ev) return '<a class="mu" style="' + LOOK.duo(LOOK.lightOf(t), LOOK.lightOf(t)) + '" href="' + href(t.id, "game") + '"><span class="face"><span class="us">' + logoOf(t, 54, { dark: 1 }) + '</span><span class="them"><b class="ev">' + esc(ev.name) + '</b></span></span><span class="info"><span class="when">' + esc(fd(ev.startDate, 1)) + "<i>" + esc(Cap(rel(ev.startDate))) + '</i></span><span class="muted small">' + esc(joinDot([placeOf(ev), chans(ev)])) + "</span>" + (ev.stakes ? '<span class="small">' + esc(ev.stakes) + "</span>" : "") + "</span></a>";
  const o = opp(g.opponent, t), l = lineOf(g.odds), d = S.d[t.id], tag = x.over ? "div" : "a";
  const la = LOOK.lightOf(t), lo = LOOK.light(o.x ? o.x.c1 : o.c, o.x ? o.x.c2 : "", la.hsl), face = '<span class="face"><span class="us">' + logoOf(t, 54, { dark: 1 }) + "<b>" + esc(t.nm) + "</b><span>" + esc(d.record) + '</span></span><span class="at">' + (g.homeAway === "away" ? "at" : "vs") + '</span><span class="them">' + opLogo(o, 54, { dark: 1 }) + "<b>" + esc(o.nm) + "</b><span>" + esc(recShort(g.opponentRecord)) + "</span></span></span>";
  return "<" + tag + ' class="mu" style="' + LOOK.duo(la, lo) + '"' + (x.over ? "" : ' href="' + href(t.id, "game") + '"') + ' aria-label="' + esc(t.full + " " + vs(g)) + '">' + face + '<span class="info"><span class="when">' + esc(x.over ? "Final" : liveOf(g) ? g.live.us + "-" + g.live.them + ", " + periodWords(t, g.live.short) : whenL(g)) + "<i>" + esc(until(g)) + '</i></span><span class="muted small">' + esc(sportName(t)) + "</span>" + (x.over ? "" : '<span class="small">' + esc(joinDot([placeOf(g), chans(g)])) + "</span>")
    + (x.over ? '<span class="small">The score isn\'t in your sheet yet.</span>' + (canUp() ? '<button class="btn sm go" data-act="live" data-id="' + t.id + '"' + (S.busy[t.id] ? " disabled" : "") + ">" + (S.busy[t.id] ? "Getting it" : "Get the score") + "</button>" : "") : (g.stakes ? '<span class="small">' + esc(g.stakes) + "</span>" : "") + (l && l.spread ? '<span class="ln"><b>' + esc(l.spread) + "</b><span>" + esc(lineW(g.odds, t)) + "</span></span>" : "")) + "</span></" + tag + ">";
}
/* One row of the team board: form dots are the last five results, newest on the right. */
function boardRow(t) {
  const d = S.d[t.id]; if (!d) return "";
  const form = d.schedule.filter(x => /^[WLT]/.test(txt(x.result))).sort((a, b) => (pd(a.date) || 0) - (pd(b.date) || 0)).slice(-5), n = t.tour ? null : nextOf(d), e = t.tour ? d.nextEvent : null, m = t.tour ? null : missed(d), l = n && lineOf(n.odds), lg = d.lastGame;
  const o = n && opp(n.opponent, t), live = n && phase(n) === "live";
  const nx = n ? '<span class="op"><i>' + (n.homeAway === "away" ? "at" : "vs") + "</i> " + esc(o.code) + '</span><span class="wh' + (days(n.date) === 0 ? " now" : "") + '"><b>' + esc(fd(n.date, 1)) + "</b><span>" + (live ? '<em class="on">' + esc(liveOf(n) ? n.live.us + "-" + n.live.them + " " + n.live.short : "On now") + "</em>" : esc(txt(n.time) || "Time TBA")) + "</span></span>" : e ? '<span class="op">Event</span><span class="wh"><b>' + esc(fd(e.startDate, 1)) + "</b><span>" + esc(e.endDate ? "to " + fd(e.endDate, 1) : "") + "</span></span>" : '<span class="op off">Season over</span><span class="wh"></span>';
  const head = badge(t) + '<span class="tn"><span class="lo">' + esc(t.full) + '</span><span class="sh">' + esc(t.college ? (t.grp === "Florida State" ? "FSU" : t.grp) + " " + (t.what || t.sport) : t.nm) + "</span></span>" + nx + '<span class="rc">' + esc(d.record) + "</span>";
  const rows = t.tour ? [["Next event", e && joinDot([e.name, fd(e.startDate, 1)])], ["Where", e && placeOf(e)], ["How to watch", e && chans(e, 20)], ["Prize money", e && e.purse], ["Winner gets", e && e.winnerPay], ["What's at stake", e && e.stakes]] : [["Standing", d.standing], ["Right now", d.pulseWord && '<b class="' + pc(d.pulse) + '">' + esc(d.pulseWord) + "</b>" + (d.streak ? ". " + esc(streakText(d.streak)) : ""), 1], ["Last five", form.length && '<span class="form">' + form.map(x => '<i class="' + esc(txt(x.result)[0]) + '"></i>').join("") + '</span><span class="vh">' + form.map(x => ({ W: "win", L: "loss" }[txt(x.result)[0]] || "tie")).join(", ") + "</span>", 1], ["Last game", lg && lg.opponent && joinDot([(txt(lg.result) + " " + txt(lg.score)).trim(), vs(lg), fd(lg.date)])], ["Next game", n ? joinDot([vs(n), whenL(n)]) : d.nextUp], ["Where", n && placeOf(n)], ["How to watch", n && chans(n, 20)], ["What's at stake", n && n.stakes], ["The line", l && l.spread && l.spread + ". " + lineW(n.odds, t)]];
  return "<li>" + fold("t:" + t.id, head, "<p>" + esc(d.tldr) + '</p><dl class="kv">' + rows.filter(x => x[1]).map(x => "<div><dt>" + x[0] + "</dt><dd>" + (x[2] ? x[1] : esc(x[1])) + "</dd></div>").join("") + '</dl><p class="fa"><a class="btn sm" href="#' + t.id + '">Open ' + esc(t.college ? t.full : t.nm) + I.chev + "</a>" + (m && canUp() ? '<button class="btn sm go" data-act="live" data-id="' + t.id + '"' + (S.busy[t.id] ? " disabled" : "") + ">Get the latest score</button>" : "") + "</p>", "brd") + "</li>";
}
const board = ts => '<div class="bhd" aria-hidden="true"><span>Team</span><span>Next</span><span>When</span><span>Record</span></div><ul class="board">' + ts.map(boardRow).join("") + "</ul>";
/* The one thing that matters most right now: a game on now or later today, a game that just ended, else the next one up. */
function leadPick() {
  const L = [], add = (p, x) => L.push(Object.assign(x, { p }));
  for (const t of CLUBS) { const d = S.d[t.id]; if (!d) continue; const g = nextOf(d), m = missed(d), l = d.lastGame, n = g ? days(g.date) : null;
    if (g && phase(g) === "live") add(0, { t, g, live: 1 }); else if (g && n === 0 && g.state !== "off") add(1000 + (+(start(g) || 0) / 6e4 % 1440), { t, g });
    else if (g && g.date) add(5000 + n * 10 - (d.nextGame === g ? 1 : 0), { t, g });
    if (l && l.opponent && l.result && days(l.date) >= -1 && days(l.date) <= 0) add(days(l.date) === 0 ? 900 : 3000, { t, g: l, done: 1 }); if (m && days(m.date) >= -1) add(2000, { t, g: m, over: 1 }); }
  for (const t of TEAMS) { const e = t.tour && S.d[t.id] && S.d[t.id].nextEvent; if (e && days(e.endDate || e.startDate) >= 0) add(5000 + Math.max(0, days(e.startDate)) * 10 + 5, { t, ev: e }); }
  return L.sort((a, b) => a.p - b.p)[0];
}
const chan1 = g => txt((watchL(g).find(x => !/radio/i.test(x.kind)) || {}).name).replace(/\s*\(.*$/, "");
const longDay = s => { const d = pd(s); return d ? d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : ""; };
const dayLine = s => { const n = days(s); return (n === 1 ? "Tomorrow, " : n === -1 ? "Yesterday, " : "") + longDay(s); };
/* What the numbers in a record stand for, in the order this sport writes them. */
const recKey = (t, r) => { const n = (/^\d+-\d+(-\d+)?/.exec(txt(r)) || [""])[0].split("-").length; return t.tour || n < 2 ? "" : n === 2 ? "wins-losses" : t.sport === "hockey" ? "wins-losses-overtime losses" : t.sport === "soccer" ? "wins-ties-losses" : "wins-losses-ties"; };
const recShort = r => (/^\d+-\d+(-\d+)?/.exec(txt(r)) || [""])[0];
/* 7:30 PM ET, with the small letters small. */
const bigTime = s => { const m = /^(\d+:\d+)\s*(.*)$/.exec(txt(s)); return m ? '<span class="bnum">' + esc(m[1]) + "<small>" + esc(m[2]) + "</small></span>" : '<span class="bnum word">' + (txt(s) ? esc(s) : "Time not set yet") + "</span>"; };
const bigScore = (a, b, done) => '<span class="bnum' + (+a > 99 && +b > 99 ? " wide" : "") + '"><span' + (done && +a < +b ? ' class="lost"' : "") + ">" + esc(a) + '</span><i aria-hidden="true">-</i><span class="vh"> to </span><span' + (done && +b < +a ? ' class="lost"' : "") + ">" + esc(b) + "</span></span>";
/* Our points first, whatever way round the sheet wrote them. */
function points(g) { const m = /(\d+)\D+(\d+)/.exec(txt(g.score)); if (!m) return null; const a = Math.max(+m[1], +m[2]), b = Math.min(+m[1], +m[2]); return /^L/.test(txt(g.result)) ? [b, a] : [a, b]; }
const perN = t => t.sport === "baseball" ? 9 : t.sport === "hockey" ? 3 : t.lk === "cbb" || t.sport === "soccer" ? 2 : 4;
const extra = (t, g) => { const n = strs(g.ls).length, P = perN(t); return n <= P ? "" : t.sport === "baseball" ? " in " + n + " innings" : n - P > 1 ? " in " + (n - P) + " overtimes" : " in overtime"; };
/* Points by quarter, half or inning. */
function periods(t, o, v) {
  const A = strs(v && v.ls), B = strs(v && v.lt), P = perN(t), n = Math.max(P, A.length, B.length); if (!A.length && !B.length) return "";
  const name = i => i < P || t.sport === "baseball" ? i + 1 : n - P > 1 ? i - P + 1 + "OT" : "OT", ix = [...Array(n).keys()].slice(n > 10 ? n - 10 : 0);
  const at = v.live ? Math.max(A.length, B.length) - 1 : -1, ll = LOOK.lightOf(t), lo = LOOK.light(o.x ? o.x.c1 : o.c, o.x ? o.x.c2 : "", ll.hsl);
  return '<table class="qt' + (n > 6 ? " many" : "") + '"><thead><tr><th><span class="vh">Team</span></th>' + ix.map(i => "<th" + (i === at ? ' class="nowq"' : "") + ">" + name(i) + "</th>").join("") + "<th>" + (t.sport === "baseball" ? "R" : "Total") + "</th></tr></thead><tbody>" + [[t.nm, A, v.us, logoOf(t, 26), ll.mid, +v.us < +v.them], [o.nm, B, v.them, opLogo(o, 26), lo.mid, +v.them < +v.us]].map(r => '<tr style="--tm:' + r[4] + '"' + (r[5] ? ' class="beh"' : "") + '><td><span class="qn">' + r[3] + "<span>" + esc(r[0]) + "</span></span></td>" + ix.map(i => r[1][i] == null || r[1][i] === "" ? '<td class="muted">-</td>' : "<td" + (i === at ? ' class="nowq"' : "") + ">" + esc(r[1][i]) + "</td>").join("") + "<td><b>" + esc(r[2]) + "</b></td></tr>").join("") + "</tbody></table>" + (ix[0] ? '<p class="muted small">' + esc(ix[0] === 1 ? "Inning 1 is" : "Innings 1 to " + ix[0] + " are") + " left out to fit. The total counts them.</p>" : "");
}
/* The top of Today: two real logos in the light of their colors, and the score or the start time. */
function lead() {
  const x = leadPick(); if (!x) return '<header class="bigg plain"><p class="bdate">' + esc(longDay(iso())) + "</p>" + (TEAMS.some(t => t.x && !S.d[t.id]) ? '<p class="bword">' + (Object.keys(S.miss || {}).length ? "ESPN isn't answering right now" : "Loading your teams") + "</p>" : "") + "</header>"; const { t, g, ev } = x, d = S.d[t.id], la = LOOK.lightOf(t);
  if (ev) return '<article class="lead"><header class="bigg one" style="' + LOOK.duo(la, la) + '"><p class="bdate">' + esc(longDay(iso())) + '</p><a class="bev" href="' + href(t.id, "game") + '">' + logoOf(t, 92, { dark: 1 }) + "<b>" + esc(ev.name) + "</b><span>" + esc(joinDot([fd(ev.startDate, 1) + (ev.endDate ? " to " + fd(ev.endDate, 1) : ""), chans(ev, 2)])) + '</span></a></header><div class="lb"><h2 class="ls">' + esc(ev.stakes || d.tldr) + "</h2>" + (bul(ev)[0] ? '<p class="lk1"><b>Watch for</b>' + rich(bul(ev)[0]) + "</p>" : "") + '<a class="lgo cta" href="' + href(t.id, "game") + '">See the event' + I.chev + "</a></div></article>";
  const o = opp(g.opponent, t), lo = LOOK.light(o.x ? o.x.c1 : o.c, o.x ? o.x.c2 : "", la.hsl), l = lineOf(g.odds), k = strs(g.keysUs), v = liveOf(g), p = v ? [v.us, v.them] : x.done ? points(g) : null, or = recShort(g.opponentRecord);
  const who = (logo, nm, rec, to) => (to ? '<a class="bwho" href="' + to + '">' : '<div class="bwho">') + logo + "<b>" + esc(nm) + "</b><span>" + (esc(rec) || "&nbsp;") + (rec && recKey(t, rec) ? "<small>" + recKey(t, rec) + "</small>" : "") + "</span>" + (to ? "</a>" : "</div>");
  const mid = p ? bigScore(p[0], p[1], !v) : x.over ? '<span class="bnum word">Score on the way</span>' : bigTime(g.time);
  const sub = v ? '<i class="dot"></i><b>' + esc(periodWords(t, v.detail)) + "</b> <span>" + esc(chan1(g)) + "</span>" : x.done ? "<b>" + esc("Final" + extra(t, g)) + "</b>" : x.over ? "Played " + esc(rel(g.date)) : x.live ? "Should be under way. No live score right now." : g.state === "off" ? "Not being played" : esc(chan1(g)) || "Channel not announced yet";
  return '<article class="lead"><header class="bigg" style="' + LOOK.duo(la, lo) + '">' + logoOf(t, 330, { dark: 1, cls: "wmk wkl" }) + opLogo(o, 330, { dark: 1, cls: "wmk wkr" }) + '<p class="bdate">' + esc(dayLine(g.date)) + '</p><div class="bduo">' + who(logoOf(t, 122, { dark: 1 }), t.nm, d.record, "#" + t.id) + who(opLogo(o, 122, { dark: 1 }), o.nm, or) + '</div><a class="bmid" href="' + href(t.id, "game") + '">' + mid + "<p>" + sub + "</p></a></header>"
    + '<div class="lb">' + periods(t, o, v ? Object.assign({ live: 1 }, v) : (x.done ? { ls: g.ls, lt: g.lt, us: p && p[0], them: p && p[1] } : null)) + '<h2 class="ls">' + punch(esc(x.done ? g.summary || d.tldr : g.stakes || d.tldr)) + "</h2>" + (v && v.last ? '<p class="lk1 lpl"><b>Last play</b>' + esc(v.last) + "</p>" : "") + (!v && !x.done && !x.over && k[0] ? '<p class="lk1"><b>Watch for</b>' + rich(k[0]) + "</p>" : "") + (x.done && d.sayThis[0] ? '<p class="lk1"><b>' + SAYT + "</b>" + rich(d.sayThis[0]) + "</p>" : "")
    + '<dl class="lfx">' + [["Where", placeOf(g)], ["Watch", chans(g)], [v ? "Line before the game" : "The line", l && l.spread && !x.done && !x.over ? l.spread : "", v ? lineW(g.odds, t).replace(" means ", " meant ").replace(/ (is|are) expected/, (m, w) => (w === "is" ? " was" : " were") + " expected") : lineW(g.odds, t)]].filter(z => z[1]).map(z => "<div><dt>" + I[{ Where: "pin", Watch: "tv" }[z[0]] || "line"] + z[0] + "</dt><dd>" + esc(z[1]) + (z[2] ? "<small>" + esc(z[2]) + "</small>" : "") + "</dd></div>").join("") + "</dl>" + ((x.over || x.live) && canUp() ? '<button class="btn go" data-act="live" data-id="' + t.id + '"' + (S.busy[t.id] ? " disabled" : "") + ">" + (S.busy[t.id] ? "Getting it" : "Get the score") + "</button>" : "") + (v || x.done ? BOX.link(t, g, "btn wide bxl") : "") + '<a class="lgo cta" href="' + href(t.id, "game") + '">' + (x.done ? "Full recap" : v ? "Follow the game" : g.state === "off" ? "Game details" : "Full preview") + I.chev + "</a></div></article>";
}
/* The feed writes "7:12 - 3rd Quarter"; people say it the other way round. */
const periodWords = (t, s) => { const m = /^([\d:.]+)\s*-\s*(.+)$/.exec(txt(s)); return m ? (/^0:00$|^0\.0$/.test(m[1]) ? "End of " + m[2].toLowerCase() : m[2].replace(/ (Quarter|Half)$/, x => x.toLowerCase()) + ", " + m[1]) : txt(s); };
/* Every team, the soonest game first. One tap opens the team. */
const shortTime = s => txt(s).replace(/:00/, "").replace(/ ET$/, "");
function teamRows(skip) {
  const up = [], dead = [];
  for (const t of TEAMS) { const d = S.d[t.id]; if (!d || t.id === skip) continue; const g = t.tour ? null : nextOf(d), e = t.tour ? d.nextEvent : null, v = liveOf(g), m = t.tour ? null : missed(d), over = !g && m && days(m.date) >= -3 ? m : null, x = g || over;
    const tour = t.tour && S.tl && S.tl[t.id], on = v || (g && phase(g) === "live") || (tour && tour.on);
    if (!x && !e) { dead.push(t); continue; }
    const name = t.tour ? t.nm : t.college ? (t.grp === "Florida State" ? "FSU" : t.grp) + " " + (t.what || t.sport) : t.nm, line = x ? (x.homeAway === "away" ? "at\u00a0" : "vs\u00a0") + opp(x.opponent, t).nm : e.name;
    const right = v ? '<b class="tsc">' + esc(v.us + "-" + v.them) + '</b><span class="on">' + esc(v.short) + "</span>" : over ? "<b>" + esc(fd(over.date, 1)) + "</b><span>Score on the way</span>" : x ? "<b>" + esc(days(x.date) === 0 ? "Today" : fd(x.date, 1)) + "</b><span" + (on ? ' class="on">On now' : ">" + esc([shortTime(x.time) || "Time not set", chan1(x)].filter(Boolean).join(", "))) + "</span>" : on ? "<b>" + esc((tour.rows[0] || {}).score) + '</b><span class="on">On now</span>' : "<b>" + esc(fd(e.startDate, 1)) + "</b><span>" + esc(e.endDate ? "to " + fd(e.endDate, 1) : "") + "</span>";
    up.push([on ? 0 : +(x && start(x)) || +pd((x || e).date || e.startDate) || 9e15, '<li><a class="trw" href="#' + t.id + '">' + logoOf(t, 44) + '<span class="tl1"><b>' + esc(name) + "</b>" + right.replace(/<span/, '</span><span class="tl2"><span class="top2">' + esc(line) + "</span><span") + "</span>" + I.chev + "</a></li>"]); }
  up.sort((a, b) => a[0] - b[0]);
  return '<section class="sec trs"><h2 class="vh">Your teams</h2><ul>' + up.map(x => x[1]).join("") + "</ul>" + (dead.length ? '<div class="tov"><h3>Season over</h3><div>' + dead.map(t => '<a href="#' + t.id + '">' + logoOf(t, 34) + "<b>" + esc((t.grp === "Florida State" ? "FSU" : t.college ? t.grp : t.nm)) + "</b><small>" + esc((t.college ? Cap(t.sport) + ", " : "") + txt(S.d[t.id].record)) + "</small></a>").join("") + "</div></div>" : "") + '<a class="lgo" href="#teams">Every team at a glance' + I.chev + "</a></section>";
}
const storySig = d => joinDot([d.updatedAt, d.lastGame && d.lastGame.date, slug(d.tldr).slice(0, 30)]);
/* Anything that opens in place. The text is always in the page; S.open remembers what is open across redraws. */
function fold(k, head, body, cls) { const o = S.open.has(k); return '<div class="fold ' + (cls || "") + (o ? " open" : "") + '"><button class="fh" data-act="fold" data-k="' + esc(k) + '" aria-expanded="' + o + '">' + head + '<span class="pm">' + I.plus + '</span></button><div class="fb"' + (o ? "" : " inert") + "><div>" + body + "</div></div></div>"; }
/* When, where and how to watch. */
const sportName = t => t.tour ? t.full : t.x ? t.lg : t.college ? (t.sport === "football" ? "College football" : "Men's college basketball") : t.lg;
const whenL = g => !pd(g.date) ? "Date not set" : (days(g.date) === 0 ? "Today (" + fd(g.date, 1) + ")" : fd(g.date, 1)) + (g.opponent ? ", " + (txt(g.time) || "time TBA") : g.time ? ", " + g.time : "");
const placeOf = g => [g.venue || g.course, g.city || g.location].map(txt).filter((x, i, a) => x && !(i && a[0].includes(x))).join(", ");
const watchL = g => { const w = objs(g.watch).filter(x => txt(x.name)); return w.length || !txt(g.tv) ? w : [{ name: g.tv, kind: "TV" }]; };
const chans = (g, cap = 3) => { const w = watchL(g).filter(x => !/radio/i.test(x.kind)).map(x => txt(x.name)); return w.slice(0, cap).join(", ") + (w.length > cap ? " and " + (w.length - cap) + " more" : ""); };
function watchBox(g) {
  const w = watchL(g), by = {}; for (const x of w) (by[/radio/i.test(x.kind) ? "Radio" : /stream|app/i.test(x.kind) ? "Streaming" : "TV"] ||= []).push(x);
  return '<dl class="kv ww"><div><dt>Where</dt><dd>' + (esc(placeOf(g)) || "Not announced yet") + "</dd></div>" + ["TV", "Streaming", "Radio"].filter(k => by[k]).map(k => "<div><dt>" + k + "</dt><dd>" + by[k].map(x => "<span>" + esc(x.name) + (x.note ? '<i class="muted small">' + esc(x.note) + "</i>" : "") + "</span>").join("") + "</dd></div>").join("") + (w.length ? "" : "<div><dt>TV</dt><dd>Not announced yet</dd></div>") + "</dl>";
}
function rings() {
  const sn = store.get("stories") || {}, L = storyList();
  return '<section class="sec cm"><header><h2>Catch me up</h2><button class="more" data-act="story">Play all' + I.play + '</button></header><div class="rings" role="list">' + L.map((t, i) => '<button class="ring' + (sn[t.id] === storySig(S.d[t.id]) ? " seen" : "") + '" role="listitem" data-act="storyat" data-i="' + i + '" aria-label="Catch up on ' + esc(t.full) + '"><span class="rl">' + logoOf(t, 46) + "</span><span>" + esc(t.college ? (t.nm === "Georgia" ? "UGA" : t.nm === "Alabama" ? "Bama" : t.nm) + (t.sport === "football" ? " FB" : " BB") : t.tour ? (t.sport === "golf" ? "Golf" : t.nm.split(" ")[0] + " tennis").replace("Women's tennis", "W tennis").replace("Men's tennis", "M tennis") : t.nm) + "</span></button>").join("") + "</div></section>";
}
function vLeague() {
  const k = S.lg, l = S.lgs[k], b = S.busy["lg:" + k];
  const chips = '<div class="chips one">' + LEAGUES.map(([id, n]) => '<button data-act="lg" data-k="' + id + '" aria-pressed="' + (k === id) + '">' + n + "</button>").join("") + "</div>";
  return chips + leagueCard(k, l, b);
}
const oddsNote = s => /[+-]\d{3,}/.test(s) ? '<p class="muted small">Numbers like +900 are betting odds: a $100 bet would make $900. The bigger the plus, the less likely it is. A minus, like -200, means a favorite: you\'d bet $200 to make $100.</p>' : "";
function leagueCard(k, l, b) {
  const re = canUp() ? '<button class="more" data-act="lgup" data-k="' + k + '"' + (b ? " disabled" : "") + ">" + (b ? "Updating" : l ? "Update" : "Look it up") + "</button>" : "";
  if (!l) return '<div class="card" style="margin-top:12px"><p class="muted">Nothing saved for ' + esc(LN[k]) + " yet. " + re + "</p></div>";
  return '<div class="card lgc"><p class="lede">' + rich(l.summary) + '</p><div class="lgi">' + l.items.map(i => "<div><h3>" + esc(i.title) + "</h3><p>" + rich(i.text) + "</p></div>").join("") + '</div>' + oddsNote(l.summary + l.items.map(i => i.text).join(" ")) + '<p class="muted small">Written ' + esc(fd(l.updatedAt, 1)) + ". " + re + "</p></div>";
}
function newsAll(f) {
  const all = [], dt = x => +(pd(x.n.date) || 0);
  for (const t of TEAMS) if (S.d[t.id] && (f === "all" || t.grp === f)) S.d[t.id].news.forEach((n, i) => { if (n.headline) all.push({ t, n, i }); });
  return all.sort((a, b) => f === "all" ? a.i - b.i || dt(b) - dt(a) : dt(b) - dt(a)); // everyone's top story first, then the second ones
}
function vNews() {
  const G = [...new Set(TEAMS.map(t => t.grp))], f = S.nf, all = S.newsAll = newsAll(f);
  return '<div class="chips one">' + ["all", ...G].map(g => '<button data-act="nf" data-k="' + esc(g) + '" aria-pressed="' + (f === g) + '">' + (g === "all" ? "All" : esc(g)) + "</button>").join("") + '</div><ul id="news" class="nws">' + (all.slice(0, S.nn).map(x => newsItem(x.n, x.t)).join("") || '<li class="muted">No stories saved here yet.</li>') + "</ul>" + (all.length > S.nn ? '<button class="btn wide" data-act="nmore">Show more headlines</button>' : "");
}
const EX = [["news", "Headlines"], ["lg", "Around the leagues"], ["quiz", "Do you know your squads?"], ["dates", "Dates to know"]];
function vExplore() {
  const k = S.ex, kd = keyDates();
  return '<div class="ttl"><h1>Explore</h1></div><div class="seg">' + EX.map(([i, n]) => '<button data-act="ex" data-k="' + i + '" aria-pressed="' + (k === i) + '">' + (i === "quiz" ? "Quiz" : i === "lg" ? "Leagues" : i === "dates" ? "Dates" : n) + "</button>").join("") + "</div>" + sec(EX.find(x => x[0] === k)[1], k === "news" ? vNews() : k === "lg" ? vLeague() : k === "quiz" ? vQuiz() : kd.length ? '<ul class="list">' + kd.map(dateRow).join("") + "</ul>" : '<p class="muted">No dates saved yet.</p>');
}
function sayings() { const a = []; for (let i = 0; i < 4; i++) for (const t of TEAMS) { const s = S.d[t.id] && S.d[t.id].sayThis[i]; if (s) a.push({ t, s }); } return a; }
/* The teams this person wants first. Kept on their own device, so everyone in the family can pick their own. */
const firstIds = () => { const a = store.get("first"); return Array.isArray(a) ? TEAMS.filter(t => a.includes(t.id) && S.d[t.id]).map(t => t.id) : []; };
const wonL = (t, g) => t.full + (/^W/.test(txt(g.result)) ? " beat " : /^L/.test(txt(g.result)) ? " lost to " : " tied ") + txt(g.opponent) + " " + txt(g.score).replace(/-/g, "\u2011");
function firstL() {
  const F = firstIds(), pick = '<button class="more" data-act="pickfirst">Change</button>';
  if (!F.length && (SETUP.own() || TEAMS.length < 2)) return "";
  if (!F.length) return '<button class="pickbar" data-act="pickfirst">' + I.star + "<span><b>Whose news comes first?</b><br><span class=\"muted small\">Their news will always be first on this page.</span></span>" + I.chev + "</button>";
  const used = S.firstUsed = new Set(), n = F.length > 3 ? 2 : 3;
  return sec("Your teams first", F.map(id => { const t = T[id], d = S.d[id], g = nextOf(d), l = d.lastGame, v = liveOf(g), N = d.news.filter(x => txt(x.headline)).slice(0, n); N.forEach(x => used.add(txt(x.headline)));
    const now = v ? "On now: " + v.us + "-" + v.them + " against " + txt(g.opponent) + ", " + periodWords(t, v.detail) : l && l.opponent && l.result && days(l.date) >= -7 ? wonL(t, l) + ", " + rel(l.date) : "", nx = v ? "" : t.tour ? (d.nextEvent ? "Next: " + joinDot([d.nextEvent.name, fd(d.nextEvent.startDate, 1)]) : "") : g ? "Next: " + joinDot([vs(g), whenL(g)]) : txt(d.nextUp);
    return '<div class="ft" style="' + css(t) + '"><a class="fth" href="#' + id + '">' + badge(t) + "<b>" + esc(t.full) + '</b><span class="muted">' + esc(d.record) + "</span>" + I.chev + "</a>" + (now ? '<p class="ftn' + (v ? " on" : "") + '">' + esc(now) + "</p>" : "") + (nx ? '<p class="muted small">' + esc(nx) + "</p>" : "") + '<ul class="nws">' + (N.map(x => newsItem(x)).join("") || d.quickHits.slice(0, 2).map(q => '<li class="qh">' + rich(q.text) + "</li>").join("")) + "</ul></div>"; }).join(""), pick);
}
/* Every team's recent results, then what else is new. */
function sinceL() {
  const since = S.lastVisit, R = [], used = S.firstUsed || new Set();
  for (const t of TEAMS) { const d = S.d[t.id]; if (!d) continue; const lo = since ? Math.max(-7, Math.min(-2, days(since))) : -3;
    if (t.tour) { const e = d.lastEvent, w = e && (e.winner || (objs(e.leaderboard)[0] || {}).name), x = e && (e.endDate || e.startDate); if (w && x && days(x) >= lo && days(x) <= 0) R.push({ t, date: x, s: w + " won the " + txt(e.name).replace(/^the /i, "") + (e.score ? ", " + e.score : ""), r: "" }); }
    else { const got = new Set(); for (const g of [d.lastGame, ...d.schedule]) if (g && g.date && !got.has(g.date) && /^[WLT]/.test(txt(g.result)) && txt(g.score) && days(g.date) >= lo && days(g.date) <= 0) { got.add(g.date); R.push({ t, date: g.date, s: wonL(t, g), r: txt(g.result)[0] }); } } }
  R.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  const C = (S.changes || []).filter(c => !c.res).slice(0, 4), H = newsAll("all").filter(x => !used.has(txt(x.n.headline))).slice(0, 5);
  return sec(since ? "New since your last visit" : "What's new", (R.length ? '<h3 class="sub">Results</h3><ul class="resl">' + R.slice(0, 10).map(x => '<li><a href="' + href(x.t.id, "game") + '">' + badge(x.t) + '<span>' + esc(x.s) + '<br><span class="muted small">' + esc(Cap(rel(x.date))) + "</span></span>" + (x.r ? '<b class="wl ' + x.r + '">' + x.r + "</b>" : "<i></i>") + "</a></li>").join("") + "</ul>" : "")
    + (C.length ? '<h3 class="sub">Also new</h3><ul class="resl">' + C.map(c => '<li><a href="#' + c.id + '">' + badge(T[c.id]) + "<span>" + esc(c.s) + "</span>" + I.chev + "</a></li>").join("") + "</ul>" : "")
    + (H.length ? '<h3 class="sub">Headlines</h3><ul class="nws">' + H.map(x => newsItem(x.n, x.t)).join("") + "</ul>" : ""), '<button class="more" data-act="ex" data-k="news">All headlines</button>');
}
function drawPick() {
  const on = new Set(firstIds()); $("drawer").dataset.k = "";
  $("drawer").innerHTML = '<div class="bar1"><b>Your teams first</b><button class="btn go sm" data-act="closed">Done</button></div><p class="muted">Pick as many as you like. Their news will always be at the top of Today on this device.</p><ul class="pickl">' + TEAMS.filter(t => S.d[t.id]).map(t => '<li><label>' + badge(t) + "<span>" + esc(t.full) + '</span><input type="checkbox" data-act="first" data-id="' + t.id + '"' + (on.has(t.id) ? " checked" : "") + "></label></li>").join("") + "</ul>";
}
function vToday() {
  const old = staleAll(), sy = sayings(), q = sy[(S.sayN + Math.floor(Date.now() / 864e5)) % (sy.length || 1)], dates = TEAMS.map(t => S.d[t.id] && S.d[t.id].updatedAt).filter(Boolean).sort(), nd = keyDates()[0], sv = store.get("quiz") || {};
  S.firstUsed = null; const lp = leadPick();
  let h = lead().replace("</header>", () => "</header>" + OWN.bar()) + (canUp() ? '<p class="fa"><button class="btn sm" data-act="refresh"' + (S.job ? " disabled" : "") + ">" + I.refresh + (S.job ? "Updating" : old.length ? "Update " + old.length : "Update") + "</button></p>" : "");
  h += '<div class="tdg"><div>' + teamRows(lp && lp.t.id) + "</div><div>" + firstL() + rings() + sinceL() + "</div></div>";
  if (hasCol) h += COLLEGE.today(); h += OWN.leagues();
  h += q ? sec(SAYT, '<div class="quote"><p>' + esc(q.s) + '</p><div class="row">' + badge(q.t) + '<span class="who">' + esc(q.t.full) + '</span><button class="btn sm" data-act="copy" data-s="' + esc(q.s) + '" aria-label="Copy">' + I.copy + '</button><button class="btn sm" data-act="nextsay">Next' + I.chev + "</button></div></div>") : "";
  if (rich1) h += sec("Got a few more minutes?", '<ul class="list golist">' + [["lg", "Around the leagues", "NFL, NBA, MLB, college, golf and tennis"], ["quiz", "Do you know your squads?", sv.day === iso() && sv.i >= 5 ? "Done for today: " + sv.right + " of 5" : "Five quick questions" + ((sv.streak || 0) > 1 ? ", " + sv.streak + " days in a row" : "")], ["dates", "Dates to know", nd ? "Next: " + nd.label + (/^[^:]{3,40}: /.test(nd.label) ? "" : " (" + sportName(nd.t) + ")") + ", " + rel(nd.date) : ""]].map(x => '<li><button class="withbadge" data-act="ex" data-k="' + x[0] + '"><span><b>' + x[1] + '</b><br><span class="muted small">' + esc(x[2]) + "</span></span>" + I.chev + "</button></li>").join("") + "</ul>");
  h += sec("Any league", '<ul class="deep"><li><a href="#more"><span><b>Every league and team</b><span>Scores, standings and headlines for all of them</span></span>' + I.chev + "</a></li></ul>");
  return h + '<div class="setrow look"><b>View</b><div class="seg"><button data-act="view" data-k="simple" aria-pressed="false">Simple</button><button data-act="view" data-k="full" aria-pressed="true">Everything</button></div></div><div class="setrow look"><b>Look</b><div class="seg">' + [["dark", "Dark"], ["light", "Light"], ["auto", "Match my phone"]].map(([k, n]) => '<button data-act="theme" data-k="' + k + '" aria-pressed="' + (LOOK.pref() === k) + '">' + n + "</button>").join("") + '</div></div><div class="setrow"><span class="muted small">' + (dates.length ? "Last updated " + esc(rel(dates[dates.length - 1])) + ". " : "") + (S.web ? "Scores, times and lines are live from ESPN" + (S.liveAt ? ", last checked at " + new Date(S.liveAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : S.liveBad ? ", but it isn't answering right now" : "") + ". Everything else updates once a day." : S.guest ? "New scores and news appear here whenever the person who shared this app updates it." : S.sample && !S.search ? "Web search isn't available in this view, so updates are off. Open the app on claude.ai to update." : "") + "</span>" + (canUp() ? '<label for="auto"><input type="checkbox" id="auto" data-act="auto"' + (store.get("auto") ? " checked" : "") + '><span><b>Get the latest automatically</b><br><span class="muted small">When you open the app, Claude looks up scores and news for any team that hasn\'t been updated in 2 days (5 in the offseason). Uses your Claude usage.</span></span></label>' : "") + "</div>";
}
function keyDates() { const o = [], k = new Set(); for (const t of TEAMS) if (S.d[t.id]) for (const x of S.d[t.id].dates) if (x.label && days(x.date) >= 0) { const key = x.date + slug(x.label).split("-").slice(0, 2).join("-"); if (!k.has(key)) { k.add(key); o.push({ t, date: x.date, label: x.label }); } } return o.sort((a, b) => pd(a.date) - pd(b.date)); }
const dateRow = x => '<li class="withbadge">' + badge(x.t) + "<span><b>" + esc(x.label) + '</b><br><span class="muted small">' + esc((/^[^:]{3,40}: /.test(x.label) ? "" : sportName(x.t) + ", ") + fd(x.date, 1)) + '</span></span><span class="muted small">' + esc(Cap(rel(x.date))) + "</span></li>";

/* ================= quiz: five questions a day, built from the sheets ================= */
function rng(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
function makeQuiz(seed) {
  const r = rng(seed), sh = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const have = CLUBS.filter(t => S.d[t.id]), Q = [], add = (kind, t, q, a, wrong, why) => { const w = []; for (const x of sh([...new Set(wrong.map(txt))])) if (x && ![txt(a), ...w].some(y => y.includes(x) || x.includes(y))) w.push(x); wrong = w.slice(0, 3); if (txt(a) && wrong.length === 3) Q.push({ kind, id: t.id, q, a: txt(a), o: sh([a, ...wrong].map(txt)), why: txt(why) }); };
  for (const t of have) { const d = S.d[t.id], ng = nextOf(d);
    if (d.coach) add("coach", t, "Who is in charge of " + the(t) + " right now?", d.coach.name, have.filter(x => x !== t && S.d[x.id].coach && x.sport === t.sport).map(x => S.d[x.id].coach.name).concat(objs(d.coach.staff).map(s => s.name)), d.coach.note);
    if (ng) add("next", t, (t.college ? "Who does " : "Who do ") + the(t) + " play next?", ng.opponent, have.filter(x => x !== t && x.sport === t.sport && !!x.college === !!t.college).flatMap(x => S.d[x.id].schedule.map(s => s.opponent)).concat(d.schedule.map(s => s.opponent)).filter(x => txt(x) !== txt(ng.opponent)), ng.stakes);
    const m = /^(\d+)-(\d+)$/.exec(txt(d.record)); if (m) { const a = +m[1], b = +m[2]; add("record", t, "What is the record for " + the(t) + (d.phase === "offseason" ? " for the season" : "") + "?", d.record, [[a + 2, b - 2], [a - 2, b + 2], [b, a], [a + 3, b - 3], [a - 1, b + 1]].filter(z => z[0] >= 0 && z[1] >= 0).map(z => z.join("-")), d.tldr); }
    for (const p of d.players.slice(0, 5)) if (p.statline && d.players.length > 3 && !txt(p.statline).includes(txt(p.name).split(" ").pop())) add("stat", t, "Which " + (t.college ? t.full : t.nm.replace(/s$/, "")) + " player has this line: " + txt(p.statline) + "?", p.name, d.players.filter(x => x !== p).map(x => x.name), p.role);
    for (const s of d.teamStats) if (num(s.rank) && num(s.of) > 25) { const R = +s.rank; add("rank", t, (t.college ? "Where does " : "Where do ") + the(t) + " rank in " + txt(s.scope || "league").replace(/^(NFL|NBA|league)$/, "the $1") + " in " + txt(s.label).replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()) + "?", ord(R), [R + 9, R - 9, R + 18, R - 18, R + 5, R - 5].filter(z => z > 0 && z <= +s.of).map(ord), txt(s.label) + ": " + txt(s.value)); }
  }
  const out = [], kinds = {}, tm = {};
  for (const q of sh(Q)) { if ((kinds[q.kind] || 0) >= 2 || tm[q.id]) continue; kinds[q.kind] = (kinds[q.kind] || 0) + 1; tm[q.id] = 1; out.push(q); if (out.length === 5) break; }
  return out;
}
function vQuiz() {
  if (!S.quiz) { const day = iso(), sv = store.get("quiz") || {}; S.quiz = { day, qs: sv.day === day && sv.qs ? sv.qs : makeQuiz(day), i: sv.day === day ? sv.i || 0 : 0, right: sv.day === day ? sv.right || 0 : 0, pick: null }; }
  const z = S.quiz, sv = store.get("quiz") || {};
  if (!z.qs.length) return '<div class="quiz"><p>The daily quiz appears once your teams are loaded.</p></div>';
  if (z.i >= z.qs.length) { const n = z.right; return '<div class="quiz"><h3>' + n + " of " + z.qs.length + ". " + (n === z.qs.length ? "You could host the pregame show." : n >= 3 ? "You can hold your own at any tailgate." : "Flip through the catch-up and run it back.") + "</h3><p>" + ((sv.streak || 0) > 1 ? "That's " + sv.streak + " days in a row. " : "") + 'Five new ones tomorrow.</p><button class="btn go sm" data-act="quizmore" style="align-self:flex-start">Play another five</button></div>'; }
  const q = z.qs[z.i], done = z.pick != null;
  return '<div class="quiz"><p class="small">Question ' + (z.i + 1) + " of " + z.qs.length + "</p><h3>" + esc(q.q) + '</h3><div class="opts">' + q.o.map((o, i) => '<button data-act="pick" data-i="' + i + '"' + (done ? " disabled" : "") + ' class="' + (done && o === q.a ? "yes" : done && i === z.pick ? "no" : "") + '"><span>' + esc(o) + "</span>" + (done && o === q.a ? "<span>Right answer</span>" : done && i === z.pick ? "<span>Your pick</span>" : "") + "</button>").join("") + "</div>"
    + (done ? "<p>" + esc(q.why) + '</p><button class="btn go" data-act="quiznext">' + (z.i + 1 < z.qs.length ? "Next question" : "See my score") + "</button>" : "") + "</div>";
}

/* ================= Teams ================= */
function vTeams() { return '<div class="ttl"><h1>Teams</h1></div>' + OWN.bar() + '<section class="sec first">' + board(TEAMS) + "</section>"; }
function streakText(s) { const m = /^([WL])\s*(\d+)/.exec(txt(s)); return !m ? txt(s) : (m[1] === "W" ? "Won " : "Lost ") + (m[2] === "1" ? "last game" : m[2] + " straight"); }
/* Streak, ranking and form as three big facts. */
function tiles(t, d) {
  if (t.tour) return ""; const L = [], k = /^([WLT])\s*(\d+)/.exec(txt(d.streak)), r = /^(No\. \d+|\d+(?:st|nd|rd|th)(?: of \d+)?)\s*(.*)$/.exec(txt(d.ranking));
  if (k) L.push([({ W: "Won", L: "Lost", T: "Tied" })[k[1]] + (+k[2] > 1 ? " " + k[2] : ""), +k[2] === 1 ? "the last game" : "in a row"]); else if (txt(d.streak)) L.push([d.streak, "streak"]);
  const PL = { NET: "in the NCAA's ranking", KenPom: "in the KenPom computer ranking", "ESPN BPI": "in ESPN's computer ranking", "CFP seed, No. 1 AP": "playoff seed, and first in the writers' poll", AP: "in the writers' poll" };
  if (r) L.push([r[1], PL[r[2].replace(/\s*\(.*\)$/, "")] || r[2].replace(/^in /, "").replace(/\s*\(.*\)$/, "") || "ranking"]); if (d.pulseWord) L.push([d.pulseWord, "right now"]);
  return (L.length > (t.x ? 1 : 0) ? '<dl class="tiles">' + L.map(x => "<div><dt>" + esc(x[1]) + "</dt><dd>" + esc(x[0]) + "</dd></div>").join("") + "</dl>" : "") + (!r && d.ranking ? '<p class="facts">' + esc(d.ranking) + "</p>" : "");
}
/* Box-score shorthand, spelled out. */
const STATW = [[/(\d+)-?\s?yds? (?=[a-z])/gi, "$1-yard "], [/(\d+)-(?:of-)?(\d+) (?:FG|shooting)\b/g, "$1 of $2 shots"], [/(\d+)-(\d+) FT\b/g, "$1 of $2 free throws"], [/(\d+)-(\d+) 3PT?\b/g, "$1 of $2 threes"], [/\b(\d+)-(?:of-)?(\d+)(?=, \d+ (?:yds|yards))/g, "$1 of $2 passes"], [/\bpts?\b/gi, "points"], [/\breb\b/gi, "rebounds"], [/\bast\b/gi, "assists"], [/\bstl\b/gi, "steals"], [/\bblk\b/gi, "blocks"], [/\byds?\b/gi, "yards"], [/\b1 TDs?\b/g, "1 touchdown"], [/(\d) TDs?\b/g, "$1 touchdowns"], [/\bTDs\b/g, "touchdowns"], [/\bTD\b/g, "touchdown"], [/\b1 INTs?\b/g, "1 interception"], [/\bINTs?\b/g, "interceptions"], [/\bcar\b/gi, "carries"], [/\brec\b/gi, "catches"], [/^(\d+)\/(\d+)(?=, )/, "$1 of $2 passes"], [/\bIP\b/g, "innings"], [/\bRBIs?\b/g, "runs batted in"], [/\bHR\b/g, "home runs"], [/\bSB\b/g, "steals"], [/\bAVG\b/g, "batting average"], [/\bYPC\b/g, "yards a carry"], [/\bYPA\b/g, "yards a throw"], [/\brush(?= yards)/g, "rushing"], [/\brecv?(?= yards)/g, "receiving"], [/\bPPG\b/gi, "points a game"], [/\bRPG\b/gi, "rebounds a game"], [/\bAPG\b/gi, "assists a game"], [/\bSPG\b/gi, "steals a game"], [/\bBPG\b/gi, "blocks a game"], [/(\d) K\b/g, "$1 strikeouts"], [/(\d) BB\b/g, "$1 walks"], [/(\d) R\b/g, "$1 runs"], [/(\d) ER\b/g, "$1 earned runs"]];
const stat = s => STATW.reduce((a, [r, w]) => a.replace(r, w), txt(s)).replace(/\b1 (points|rebounds|assists|steals|blocks|catches|carries|yards|home runs|strikeouts|walks|runs|earned runs|goals|saves)\b/g, (m, w) => /^\D*1 /.test(m) ? "1 " + ({ catches: "catch", carries: "carry" }[w] || w.replace(/s$/, "")) : m);
/* A player's line with its first number big: 27 pts, then the rest. */
const clock = n => new Date(n).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const perf = L => { const P = objs(L).filter(p => txt(p.name)); return P.length ? '<ul class="perf">' + P.map(p => { const m = /^(\d+(?:\.\d+)?)\s+(of \d+|[a-z]+)\b[\s,;]*(.*)$/i.exec(stat(p.line)); if (m && m[3] === "each") m[3] = m[1] + " " + m[2] + " each"; return "<li>" + (m ? '<span class="pn"><b>' + esc(m[1]) + "</b><i>" + esc(m[2]) + "</i></span>" : '<span class="pn dash"></span>') + '<span class="pw"><b>' + esc(p.name) + "</b>" + (m ? (m[3] ? "<span>" + punch(esc(m[3])) + "</span>" : "") : "<span>" + punch(esc(stat(p.line))) + "</span>") + "</span></li>"; }).join("") + "</ul>" : ""; };
function hero(t, d) {
  const b = S.busy[t.id];
  const l = LOOK.lightOf(t);
  return '<header class="hero" style="' + LOOK.duo(l, l) + '">' + logoOf(t, 330, { dark: 1, cls: "wmk wt" }) + '<div class="hbar"><a href="#today" class="hb bk">' + I.back + "Today</a><span></span>" + (S.tts ? '<button class="hb" data-act="listen" data-id="' + t.id + '" aria-label="' + (S.speaking ? "Stop reading" : "Listen") + '">' + (S.speaking ? I.stop : I.sound) + "</button>" : "") + (canUp() ? '<button class="hb wide" data-act="live" data-id="' + t.id + '"' + (b ? " disabled" : "") + ">" + I.refresh + (b ? "Updating" : "Update") + "</button>" : "") + '<a href="#ask" class="hb sr" aria-label="Search">' + I.ask + '</a><a href="#setup" class="hb sr" aria-label="Your setup">' + I.setup + '</a></div><div class="row1">' + logoOf(t, 84, { dark: 1 }) + '<div><h1' + (t.full.length > 15 ? ' class="long"' : "") + ">" + esc(t.full) + "</h1><p>" + esc([d.record, t.tour ? d.seasonLabel : d.standing].map(txt).filter(Boolean).join(", ")) + '</p></div></div></header><div class="hsub"><p class="tld">' + punch(esc(d.tldr)) + "</p>" + tiles(t, d) + '<p class="facts">' + (TEAMS.includes(t) ? "" : '<button class="btn go sm" data-act="addteam" data-k="' + t.id + '">Follow this team</button> ') + '<a class="lgl" href="#' + OWN.lgOf(t) + '">' + esc(OWN.lgName(t)) + I.chev + '</a></p>' + OWN.bar() + '<p class="facts"' + (t.x ? " hidden" : "") + '>' + esc((d.fresh && d.late ? "Write-up refreshed at " + clock(d.fresh) : "Write-up from " + (days(d.updatedAt) > 0 ? "today" : rel(d.updatedAt)) + (d.fresh ? ", checked for news at " + clock(d.fresh) : "")) + ((m => m ? ". Ranking: " + m[1] : "")(/^(?:No\. )?\d.*\((.*)\)$/.exec(txt(d.ranking))))) + "</p></div>";
}
function vTeam(r) {
  const t = T[r.id], d = S.d[t.id];
  if (!d && t.x) { if (window.OWN.visit) OWN.visit(t.id); return hero(t, clean({ id: t.id, tldr: S.miss && S.miss[t.id] ? "ESPN has no page for this team right now. Try again later." : "Getting the latest from ESPN." })); }
  if (!d) return hero(t, clean({ id: t.id, tldr: "No sheet saved yet." })) + '<div style="margin-top:20px">' + gapNote(t, "Nothing is saved for " + t.full + " yet.") + "</div>";
  const tabs = tabsOf(t); if (r.tab === "all") r = Object.assign({}, r, { tab: "", all: 1 });
  const body = (t.tour ? { "": pgaHome, sched: tabSched, game: pgaEvents, ranks: pgaRanks, players: tabPlayers, money: pgaMoney } : { "": tabHome, sched: tabSched, game: tabGames, ranks: t.x ? OWN.stand : tabRanks, players: t.x ? OWN.roster : tabPlayers, money: tabMoney, future: tabFuture, ...(DIVE.body(t, r.tab) ? { [r.tab]: DIVE.body(t, r.tab) } : {}) })[r.tab](t, d);
  return hero(t, d) + '<nav class="tabs" aria-label="' + esc(t.full) + '" >' + [["", "Overview"], ...Object.entries(tabs)].map(([k, n]) => '<a href="' + href(t.id, k) + '"' + (k === r.tab ? ' aria-current="page"' : "") + ">" + (t.tour && k === "players" ? TW(t).many : n) + "</a>").join("") + '</nav><div style="' + css(t) + '">' + body + "</div>";
}
const hitsL = d => d.quickHits.length ? card('<ol class="hits">' + d.quickHits.map((q, i) => '<li><span class="n">' + (i + 1) + "</span><span>" + (q.tag ? '<b class="tag">' + esc(Cap(txt(q.tag).toLowerCase())) + "</b>" : "") + rich(q.text) + "</span></li>").join("") + "</ol>") : "";
const sayL = d => d.sayThis.length ? card('<ul class="say">' + d.sayThis.map(s => "<li><span>" + rich(s) + "</span>" + copyBtn(s) + "</li>").join("") + "</ul>" + (d.dontSay ? '<p class="dont" style="margin-top:10px"><b>Skip this take.</b> ' + rich(d.dontSay) + "</p>" : "")) : "";
const srcL = d => { const s = d.sources.filter(x => url(x.url)); return s.length ? '<details class="sec"><summary class="more" style="cursor:pointer">Where this came from</summary><div class="srcs">' + s.map(x => '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title || x.url) + "</a>").join("") + "</div></details>" : ""; };
const rivalL = d => d.rivals.length ? card('<ul class="list">' + d.rivals.map(x => '<li class="riv">' + LOOK.logo(LOOK.find((T[d.id] || {}).lk, x.name), 38, { code: "" }) + "<div><b>" + esc(x.name) + "</b>" + (x.record ? ' <span class="muted">' + esc(x.record) + "</span>" : "") + "<p>" + rich(x.line) + "</p></div></li>").join("") + "</ul>") : "";
const newsL = d => d.news.length ? card('<ul class="list news">' + d.news.map(n => newsItem(n)).join("") + "</ul>") : "";
function lastBox(d) {
  const g = d.lastGame, t = T[d.id]; if (!g) return ""; const o = opp(g.opponent, t), p = points(g), la = LOOK.lightOf(t), lo = LOOK.light(o.x ? o.x.c1 : o.c, o.x ? o.x.c2 : "", la.hsl), w = { W: "Won", L: "Lost", T: "Tied" }[txt(g.result)[0]];
  return '<div class="gcard" style="' + LOOK.duo(la, lo) + '"><span class="gs">' + logoOf(t, 52, { dark: 1 }) + "<span>" + esc(t.nm) + '</span></span><span class="gm"><small>' + esc([w, fd(g.date, 1)].filter(Boolean).join(" ")) + "</small>" + (p ? bigScore(p[0], p[1], 1) : '<span class="bnum word">' + esc(g.score) + "</span>") + "<small>" + ({ away: "Away", neutral: "Neutral site" }[g.homeAway] || "Home") + '</small></span><span class="gs">' + opLogo(o, 52, { dark: 1 }) + "<span>" + esc(o.nm) + '</span></span></div><div class="stack">' + (g.summary ? "<p>" + rich(g.summary) + "</p>" : "") + perf(g.performers) + BOX.link(t, g) + "</div>";
}
const nextMini = (t, d) => d.nextUp ? card('<p class="lede">' + rich(d.nextUp) + "</p>") : "";
const chance = (w, t) => '<div class="chance"><div class="t"><i style="width:' + w + '%"></i></div><span class="small">The odds give ' + esc(the(t)) + " about a " + w + "% chance</span></div>";
/* The next game in one line, big. */
function nextStrip(t, d) { const g = nextOf(d); if (!g || liveOf(g)) return ""; const w = implied(g), o = opp(g.opponent, t), la = LOOK.lightOf(t), lo = LOOK.light(o.x ? o.x.c1 : o.c, o.x ? o.x.c2 : "", la.hsl);
  return '<section class="sec"><header><h2>Next up</h2></header><a class="gcard" style="' + LOOK.duo(la, lo) + '" href="' + href(t.id, "game") + '" aria-label="' + esc(vs(g) + ", " + whenL(g)) + '"><span class="gs">' + logoOf(t, 52, { dark: 1 }) + "<span>" + esc(t.nm) + '</span></span><span class="gm"><small>' + esc((days(g.date) === 0 ? "Today, " : "") + fd(g.date, 1)) + "</small>" + bigTime(g.time) + "<small>" + esc(chan1(g) || "Channel not set") + '</small></span><span class="gs">' + opLogo(o, 52, { dark: 1 }) + "<span>" + esc((g.homeAway === "away" ? "at " : "") + o.nm) + "</span></span></a>" + (placeOf(g) || chans(g) ? '<p class="gsub">' + esc(joinDot([placeOf(g), chans(g)])) + "</p>" : "") + (w != null ? '<div class="nsc">' + chance(w, t) + "</div>" : "") + "</section>"; }
/* The last five results as bars: up for a win, down for a loss, as tall as the margin. */
function lastFive(t, d) {
  const G = d.schedule.filter(x => /^[WLT]/.test(txt(x.result)) && points(x)).sort((a, b) => (pd(a.date) || 0) - (pd(b.date) || 0)).slice(-5); if (G.length < 3) return ""; const M = G.map(g => { const p = points(g); return p[0] - p[1]; }), top = Math.max(...M.map(Math.abs), 1), H = m => Math.max(5, Math.round(Math.abs(m) / top * 44)), bar = LOOK.lightOf(t).bar;
  return '<section class="sec l5"><header><h2>Last five</h2><span class="muted">won or lost by</span></header><ul class="bars" style="grid-template-columns:repeat(' + G.length + ',1fr)">' + G.map((g, i) => { const m = M[i], h = H(m), o = opp(g.opponent, t); return '<li aria-label="' + esc((m > 0 ? "Beat " : m < 0 ? "Lost to " : "Tied ") + o.nm + " " + txt(g.score) + ", " + fd(g.date, 1)) + '"><b style="top:' + (m > 0 ? 66 - h - 21 : 45) + 'px"' + (m > 0 ? "" : ' class="muted"') + ">" + (m > 0 ? "+" : m < 0 ? "\u2212" : "") + Math.abs(m) + '</b><i style="height:' + h + "px;top:" + (m > 0 ? 66 - h : 67) + "px;background:" + (m > 0 ? bar : "var(--loss)") + '"></i>' + opLogo(o, 26) + "<small>" + esc(fd(g.date)) + "</small></li>"; }).join("") + "</ul></section>";
}
function tabHome(t, d) {
  return liveBox(t, nextOf(d)) + nextStrip(t, d) + lastFive(t, d) + '<div class="cols wide"><div>' + sec("Quick hits", hitsL(d)) + sec(SAYT, sayL(d)) + sec("Headlines", newsL(d)) + "</div><div>"
    + (nextOf(d) ? "" : sec("Next up", nextMini(t, d))) + sec("Last game", lastBox(d)) + schedBtn(t) + sec("If you run into a rival fan", rivalL(d)) + sec("For the record", d.history.length ? card(kv(d.history.map(x => [x.label, x.value]))) : "") + "</div></div>" + srcL(d);
}
function gameRow(s, k, lead, title, extra) { return "<li>" + fold(k, (lead || "") + '<span class="gt"><b>' + title + '</b><span class="muted small">' + esc(joinDot([s.result ? fd(s.date, 1) : whenL(s), placeOf(s)])) + "</span>" + (s.purse ? '<span class="small prz">' + "Prize money: " + esc(s.purse) + "</span>" : "") + "</span>" + (s.result ? '<span class="sc"><span class="res ' + esc(txt(s.result)[0]) + '">' + esc(s.result) + "</span>" + esc(s.score) + "</span>" : "<span></span>"), (s.result ? '<dl class="kv ww"><div><dt>Where</dt><dd>' + (esc(placeOf(s)) || "Not recorded") + "</dd></div></dl>" : watchBox(s)) + (extra || ""), "gr" + (lead ? "" : " nl")) + "</li>"; }
/* Whole seasons with results. The saved list comes from ESPN; live and newer facts from the sheet go on top. */
const schedBtn = t => '<p class="fullsch"><a class="btn wide" href="' + href(t.id, "sched") + '">Full schedule and results' + I.chev + "</a></p>";
const key2 = s => slug(s).split("-").filter(w => w.length > 2);
function seasonsOf(t, d) {
  const L = objs(d.seasons).map(s => ({ label: txt(s.label), note: txt(s.note), source: txt(s.source), games: objs(s.games).slice() })).filter(s => s.label && s.games.length);
  if (t.tour) { const y = d.schedule.length && txt(d.schedule[d.schedule.length - 1].date).slice(0, 4); if (y) { const k = L.findIndex(s => s.label === y); if (k >= 0) L.splice(k, 1); L.push({ label: y, note: "", source: "", games: d.schedule.slice() }); } return L.sort((a, b) => a.label < b.label ? -1 : 1); }
  if (!L.length && d.schedule.length) return [{ label: "This season", note: "", source: "", games: d.schedule.filter(s => s.opponent).sort((a, b) => (pd(a.date) || 1e15) - (pd(b.date) || 1e15)) }];
  const used = new Set();
  for (const s of L) s.games = s.games.map(g => { if (g.result || !g.date) return g; const x = [...d.schedule.filter(y => y.result), d.nextGame, ...d.schedule].find(x => x && x.date === g.date && x.opponent && !used.has(x) && key2(x.opponent).some(w => key2(g.opponent).includes(w))); if (!x) return g; used.add(x); return Object.assign({}, g, Object.fromEntries(["result", "score", "time", "tv", "watch", "venue", "city"].filter(k => !blank(x[k])).map(k => [k, x[k]]))); });
  return L;
}
const tally = (a, f) => { const G = a.filter(g => !g.cup && /^[WLT]/.test(txt(g.result)) && (!f || f(g))), n = k => G.filter(g => txt(g.result)[0] === k).length; return G.length ? n("W") + "-" + n("L") + (n("T") ? "-" + n("T") : "") : ""; };
const doneG = g => !!(g.result || g.winner || g.note === "Canceled");
function tabSched(t, d) {
  const L = seasonsOf(t, d); if (!L.length) return '<p class="muted">No schedule saved yet.</p>';
  const def = () => { let k = 0; L.forEach((s, i) => { const f = s.games.find(g => g.date); if (s.games.some(doneG) || (f && days(f.date) <= 21)) k = i; }); return L[k].label; };
  const lab = (S.seas ||= {})[t.id] && L.some(s => s.label === S.seas[t.id]) ? S.seas[t.id] : def(), s = L.find(x => x.label === lab), pro = !t.college, reg = s.games.filter(g => !(pro && g.post)), post = s.games.filter(g => pro && g.post);
  let h = '<div class="seg yrs" role="group" aria-label="Season">' + L.map(x => { const w = t.tour ? "" : tally(x.games.filter(g => !(pro && g.post))); return '<button data-act="seas" data-id="' + t.id + '" data-k="' + esc(x.label) + '" aria-pressed="' + (x.label === lab) + '">' + esc(x.label) + (w ? ' <span class="muted">' + w + "</span>" : "") + "</button>"; }).join("") + "</div>";
  if (!t.tour && tally(reg)) h += '<dl class="trio sums">' + [["Overall", tally(reg)], ["Home", tally(reg, g => g.homeAway === "home")], ["Away", tally(reg, g => g.homeAway === "away")], ["Neutral", tally(reg, g => g.homeAway === "neutral")], ["Playoffs", tally(post)]].filter(x => x[1]).map(x => "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>").join("") + "</dl>";
  const mk = g => pro && g.post ? "Playoffs" : g.date ? pd(g.date).toLocaleDateString("en-US", { month: "long" }) : "Date not set", M = []; s.games.forEach(g => { if (!M.includes(mk(g))) M.push(mk(g)); });
  let list = s.games, pick = "All"; const nx = t.tour ? s.games.find(g => !doneG(g) && days(g.endDate || g.date) >= 0) : s.games.find(g => !g.result && g.date && days(g.date) >= 0);
  if (!t.tour && s.games.length > 40) { // a long season opens on the current month
    const past = s.games.filter(doneG), at = nx && past.length ? mk(nx) : past.length ? mk(past[past.length - 1]) : M[0], kk = t.id + lab; pick = (S.mon ||= {})[kk] && ["All", ...M].includes(S.mon[kk]) ? S.mon[kk] : at;
    h += '<div class="chips one mons">' + ["All", ...M].map(m => '<button data-act="mon" data-k="' + esc(m) + '" data-s="' + esc(kk) + '" aria-pressed="' + (m === pick) + '">' + esc(m === "All" ? "Full season" : m) + "</button>").join("") + "</div>"; if (pick !== "All") list = s.games.filter(g => mk(g) === pick); }
  const row = t.tour ? g => tourRow(t, g, g === nx) : g => gameRow(g, "s:" + t.id + txt(g.date) + slug(g.opponent) + txt(g.score), opLogo(opp(g.opponent, t), 30), esc(vs(g)) + (g === nx ? ' <span class="tagk nxt">Next</span>' : "") + (g.note ? ' <span class="tagk">' + esc(g.note) + "</span>" : ""), g.result || g.state === "in" ? (b => b && '<p class="fa">' + b + "</p>")(BOX.link(t, g, "btn sm")) : "");
  const ul = a => '<ul class="nws">' + a.map(row).join("") + "</ul>";
  if (pick === "All" && s.games.length > 20) h += M.map(m => { const a = s.games.filter(g => mk(g) === m), w = t.tour ? "" : tally(a); return '<h3 class="subh mh">' + esc(m) + (w ? ' <span class="muted">' + w + "</span>" : "") + "</h3>" + ul(a); }).join("");
  else h += (pick !== "All" && tally(list) ? '<h3 class="subh mh">' + esc(pick) + ' <span class="muted">' + tally(list) + "</span></h3>" : "") + ul(list);
  if (s.note) h += '<p class="muted small sn">' + esc(s.note) + (s.source ? " Source: " + esc(s.source) + "." : "") + "</p>";
  if (t.id === "wta" && s.games.some(g => g.winner)) h += '<p class="muted small sn">These are the main WTA Tour events. The smaller 125-level ones aren\'t listed.</p>';
  return '<section class="sec schd"><header><h2>Schedule and results</h2></header>' + h + "</section>";
}
function tourRow(t, g, next) {
  if (!doneG(g)) return gameRow(Object.assign({}, g, { time: g.time || (g.endDate ? "through " + fd(g.endDate, 1) : "") }), "e:" + txt(g.date) + slug(g.name), "", esc(g.name) + (next ? ' <span class="tagk nxt">Next</span>' : "") + (/major|signature|playoff|1000|finals|team/i.test(g.kind) ? ' <span class="tagk">' + esc(g.kind) + "</span>" : ""), kv([["Winner gets", g.winnerPay], ["Surface", g.surface], ["Defending champion", g.defending]]));
  return '<li class="tr"><span class="gt"><b>' + esc(g.name) + (g.kind === "Major" ? ' <span class="tagk">Major</span>' : "") + '</b><span class="muted small">' + esc(joinDot([fd(g.date) + (g.endDate && g.endDate !== g.date ? " to " + fd(g.endDate) : ""), placeOf(g)])) + "</span>" + (g.over ? '<span class="small">Beat ' + esc(g.over) + ", " + esc(txt(g.score).replace(/-/g, "\u2011")) + "</span>" : "") + '</span><span class="won"><b>' + esc(g.winner || g.note) + "</b>" + (g.score && !g.over ? "<span>" + esc(g.score) + "</span>" : "") + "</span></li>";
}
function tabGames(t, d) {
  const g = nextOf(d), m = missed(d); let a = liveBox(t, g);
  if (m) a += '<div class="sec gap"><span>' + esc(t.full + " played " + vs(m).replace(/^vs\. /, "") + " " + rel(m.date) + ". The score isn't here yet.") + "</span>" + (canUp() ? '<button class="btn sm go" data-act="live" data-id="' + t.id + '">Get the score</button>' : "") + "</div>";
  let L = "", R = "";
  if (g) { const o = g.odds, w = implied(g), bk = o ? objs(o.books) : [];
    L += sec("Next game", card('<div class="vsbox"><h3 class="vshead">' + esc(vs(g)) + '</h3><p class="muted">' + esc(joinDot([whenL(g), days(g.date) === 0 || days(g.date) > 1 ? until(g) : ""])) + "</p>" + (g.stakes ? '<p class="lede">' + rich(g.stakes) + "</p>" : "") + (g.brief ? "<p>" + rich(g.brief) + "</p>" : "") + "</div>"));
    L += sec("Where to watch", watchBox(g));
    const ku = strs(g.keysUs), kt = strs(g.keysThem);
    if (ku.length || kt.length) L += sec("Keys to the game", '<div class="cols">' + (ku.length ? card("<h3>" + esc(t.full) + '</h3><ol class="keys">' + ku.map(k => "<li><span>" + rich(k) + "</span></li>").join("") + "</ol>") : "") + (kt.length ? card("<h3>" + esc(g.opponent) + '</h3><ol class="keys">' + kt.map(k => "<li><span>" + rich(k) + "</span></li>").join("") + "</ol>") : "") + "</div>");
    const l = lineOf(o), seenOn = l && (l.via ? "Seen on " + l.via : "") + (l.asOf ? (l.via ? ", " : "As of ") + fd(l.asOf) : "");
    R += sec("The line", l ? card('<div class="stack"><div class="lsrc"><b>' + esc(l.by ? lineSrc(l) : "Source not recorded") + "</b><span>" + (l.url ? '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(seenOn || "Open source") + "</a>" : esc(seenOn)) + '</span></div><dl class="bets">' + [["Winning margin (the spread)", l.spread, lineW(o, t)], ["Who wins (the moneyline)", l.moneyline, isare(t, winW(who1(t), l.moneyline, t.sport))], [t.sport === "baseball" ? "Total runs" : t.sport === "hockey" || t.sport === "soccer" ? "Total goals" : "Total points", l.total, totW(l.total)]].filter(x => x[1]).map(x => "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd><p>" + esc(x[2]) + "</p></div>").join("") + "</dl>" + (w != null ? chance(w, t) : "")
      + (bk.length > 1 ? '<div class="scroll"><table><thead><tr><th>Sportsbook</th><th class="n">Spread</th><th class="n">To win</th><th class="n">Total</th></tr></thead><tbody>' + bk.map(b => "<tr><td>" + (url(b.url) ? '<a class="lk" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.book) + "</a>" : esc(b.book)) + (b.via ? '<br><span class="muted small">via ' + esc(b.via) + "</span>" : "") + "</td>" + ["spread", "moneyline", "total"].map(k => '<td class="n">' + (esc(txt(b[k]).replace(/\s*\(.*?\)/g, "")) || '<span class="muted">not found</span>') + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>" : "") + '<p class="muted small">' + (o.live ? "The DraftKings line comes from ESPN when you open the app. Any others are from the last daily update." : "Claude finds these by searching the web. This is not a live feed, so check the sportsbook for the current number.") + '</p></div>') : card('<p class="muted">No sportsbook line found yet. They usually go up a day or two before the game.</p>'));
  } else if (d.nextUp) L += sec("Next up", card('<p class="lede">' + rich(d.nextUp) + "</p>"));
  R += sec("Last game", lastBox(d)); L += schedBtn(t);
  return a + '<div class="cols wide"><div>' + L + "</div><div>" + R + "</div></div>";
}
function statRow(s) {
  const r = num(s.rank), of = num(s.of), p = r && of > 1 ? Math.min(1, Math.max(0, (r - 1) / (of - 1))) : null, k = p == null ? "" : p < .34 ? "good" : p < .67 ? "mid" : "bad";
  const rk = joinDot([r ? ord(r) + (of ? " of " + of : "") + " in " + txt(s.scope || "league").replace(/^(NFL|NBA|league)$/, "the $1") : "", num(s.confRank) ? ord(+s.confRank) + " in the " + txt(s.confScope).replace(/^the /i, "") : ""]);
  return '<div class="st"><span>' + rich(s.label) + '</span><span class="v">' + esc(s.value) + "</span>" + (p != null ? '<div class="trk" style="--k:var(--' + k + ')"><i style="left:' + ((1 - p) * 100).toFixed(1) + '%"></i></div>' : "") + (rk ? '<span class="rk">' + esc(rk) + "</span>" : "") + "</div>";
}
function standL(st, t) { return st ? card('<div class="scroll" style="' + css(t) + '"><table><thead><tr><th>' + esc(st.group) + "</th>" + strs(st.columns).map(c => '<th class="n">' + esc(c) + "</th>").join("") + "</tr></thead><tbody>" + objs(st.rows).map(r => "<tr" + (r.us ? ' class="us"' : "") + "><td>" + esc(r.team) + "</td>" + strs(st.columns).map((c, i) => '<td class="n">' + esc((Array.isArray(r.values) ? r.values : [])[i]) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>") : ""; }
function tabRanks(t, d) {
  const f = d.fit || {}, ts = d.teamStats.filter(s => txt(s.value)), pr = s => num(s.rank) && num(s.of) > 1 ? (s.rank - 1) / (s.of - 1) : null;
  const up = ts.filter(s => pr(s) != null && pr(s) < .34), dn = ts.filter(s => pr(s) != null && pr(s) >= .67), md = ts.filter(s => !up.includes(s) && !dn.includes(s));
  const grp = (n, a) => a.length ? sec(n, card(a.map(statRow).join(""))) : "";
  return '<section class="sec"><div class="card stack"><ol class="ladder" aria-label="Where this team sits"' + (TIERS.includes(d.tier) ? "" : " hidden") + '>' + TIERS.map(x => "<li" + (x === d.tier ? ' class="on"' : "") + ">" + x + "</li>").join("") + "</ol>" + (f.summary ? '<p class="lede">' + rich(f.summary) + "</p>" : "") + kv([["Power ranking", f.powerRank], ["Title odds", f.titleOdds], ["Playoff odds", f.playoffOdds], ["Strengths", strs(f.strengths).join("; ")], ["Weaknesses", strs(f.weaknesses).join("; ")]]) + '</div></section><div class="cols wide"><div>'
    + grp("What they do well", up) + grp("What hurts them", dn) + grp(up.length || dn.length ? "Everything else" : "Team stats", md) + (ts.length < 4 ? '<div class="sec">' + gapNote(t, "Not many team stats here yet.") + "</div>" : "") + "</div><div>" + sec("Standings", standL(d.standings, t)) + sec("Around the " + (t.college ? t.lg : t.lg === "MLB" ? "majors" : "league"), !t.college && S.lgs[t.lk] ? leagueCard(t.lk, S.lgs[t.lk], S.busy["lg:" + t.lk]) : d.leagueTalk.length ? card('<ul class="say">' + d.leagueTalk.map(s => "<li><span>" + rich(s) + "</span>" + copyBtn(s) + "</li>").join("") + "</ul>") : "") + "</div></div>";
}

/* players */
/* Backgrounds and contracts. Names differ slightly between sources, so match without accents, nicknames and suffixes. */
const nkey = s => txt(s).replace(/"[^"]*"/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, "").replace(/[^a-z]/g, "");
const inMap = (m, name) => { if (!isO(m)) return null; if (isO(m[name])) return m[name]; const k = nkey(name), f = Object.keys(m).find(x => nkey(x) === k); return f && isO(m[f]) ? m[f] : null; };
const ppl = t => (t && S.d[t.id] && S.d[t.id].people) || {};
const bioOf = (t, name) => inMap(ppl(t).players, name) || {};
const coachOf = (t, name) => inMap(ppl(t).coaches, name) || {};
function dealOf(t, name) { // [label, value] pairs: years, contract, per year; or what a college player's deal is known to be
  if (!t || t.tour) return []; const c = contractOf(t, name) || {}, D = bioOf(t, name).deal, d = isO(D) ? D : {};
  if (t.college) return [["Year in school", c.through], ["NIL value", c.salary ? txt(c.salary).replace(/ NIL valuation/i, "") : "Not public"]].filter(x => txt(x[1]));
  if (!d.years && !d.total && !d.perYear && !d.kind && !c.contract && !c.salary) return [];
  return [["Years", d.years || d.kind || "Not found"], ["Contract", d.total || (d.years ? "" : c.contract) || (d.kind && d.kind !== d.years ? d.kind : "") || "Not found"], ["Per year", d.perYear || (c.salary ? txt(c.salary) : "Not set yet")]];
}
const dealL = a => a.length ? '<span class="deal">' + a.map(x => "<span><i>" + esc(x[0]) + "</i><b>" + esc(x[1]) + "</b></span>").join("") + "</span>" : "";
function pkey(t, p) { return t.id + "|" + txt(p.name); }
function plCard(t, p) {
  const best = objs(p.ranks).find(r => /all-time|league|national/i.test(r.scope)) || objs(p.ranks)[0];
  return '<button class="pl" style="--c:' + (t ? edge(t) : "var(--flag)") + '" data-act="player" data-k="' + esc(t ? pkey(t, p) : "|" + p.name) + '"><span class="hd"><span class="nm">' + esc(p.name) + '</span><span class="muted small">' + esc(p.pos) + "</span></span>" + (p.statline ? '<span class="stat">' + esc(stat(p.statline)) + "</span>" : "") + (p.role ? '<span class="muted small">' + esc(p.role) + "</span>" : "") + dealL(t ? dealOf(t, p.name) : []) + (p.earned ? '<span class="small prz">' + esc(p.earned) + " won in 2026</span>" : "") + (best ? '<span class="rkb">' + esc(best.text) + "</span>" : "") + "</button>";
}
/* College teams: former players now in the pros. */
function proAlumL(t, d) {
  const c = d.proAlumni, R = c ? objs(c.rows).filter(x => txt(x.name)) : []; if (!t.college || !R.length) return "";
  const k = "pa:" + t.id, all = S.open.has(k), act = R.filter(x => !/retired/i.test(txt(x.status))), big = ["NFL", "NBA", "NBA G League"], n = f => act.filter(f).length;
  const L = [...big.map(g => [n(x => txt(x.league) === g), " in the " + g]), [n(x => txt(x.league) && !big.includes(txt(x.league))), " in other leagues"]].filter(x => x[0]).map(x => x[0] + x[1]);
  return sec("Pros who played here", '<p class="muted small">' + esc(joinDot([...L, c.asOf ? "checked " + fd(c.asOf) : ""]) + (c.note ? ". " + c.note : "")) + "</p>" + '<ul class="nws ct">' + (all ? R : R.slice(0, ROWS)).map(x => payRow(x.name, joinDot([x.pos, x.team, /^(NFL|NBA)$/.test(txt(x.league)) ? "" : x.league, x.status]), x.salary, [x.contract, x.note, x.years && "here " + x.years], x.source, 1)).join("") + "</ul>" + (R.length > ROWS ? '<button class="btn wide" data-act="ctall" data-k="' + k + '">' + (all ? "Show fewer" : "Show all " + R.length + " players") + "</button>" : ""));
}
/* Pros who played for one of the fan's schools, kept apart from pros with only an Atlanta link. */
function prosL(t, d) {
  const li = a => card('<ul class="nws ct">' + a.map(x => '<li class="py"><span><b>' + esc(x.name) + '</b> <span class="muted">' + esc(x.school) + '</span><br><span class="small">' + rich(x.note) + "</span></span>" + (x.earned ? '<span class="pv">' + esc(x.earned) + '<br><i class="muted small">in 2026</i></span>' : "<span></span>") + "</li>").join("") + "</ul>");
  const c = d.alumni.filter(a => a.kind !== "atlanta"), l = d.alumni.filter(a => a.kind === "atlanta");
  return (c.length ? sec("Pros who played at your schools", li(c)) : "") + (l.length ? sec("Pros with Atlanta connections", li(l)) : "");
}
function rosterL(t, d) {
  const know = new Set(d.players.map(p => nkey(p.name))), R = t.tour || !d.contracts ? [] : objs(d.contracts.rows).filter(x => txt(x.name) && !know.has(nkey(x.name))), k = "ro:" + t.id, all = S.open.has(k); if (!R.length) return "";
  return sec("More players", '<ul class="nws ros">' + (all ? R : R.slice(0, ROWS)).map(x => '<li><button data-act="player" data-k="' + esc(pkey(t, x)) + '"><span class="hd"><b>' + esc(x.name) + '</b> <span class="muted">' + esc(x.pos) + "</span>" + I.chev + "</span>" + dealL(dealOf(t, x.name)) + "</button></li>").join("") + "</ul>" + (R.length > ROWS ? '<button class="btn wide" data-act="ctall" data-k="' + k + '">' + (all ? "Show fewer" : "Show all " + R.length) + "</button>" : "") + (d.contracts.note ? '<p class="muted small" style="margin-top:12px">' + esc(d.contracts.note) + "</p>" : ""));
}
function tabPlayers(t, d) { return sec(t.tour ? TW(t).many + " to know" : "Players to know", d.players.length ? '<div class="pls">' + d.players.map(p => plCard(t, p)).join("") + "</div>" : gapNote(t, "No players saved yet.")) + rosterL(t, d) + (t.tour ? prosL(t, d) : proAlumL(t, d)) + (d.players.length && d.players.length < 4 ? '<div class="sec">' + gapNote(t, "Only a few players here so far.") + "</div>" : "") + '' + '<p class="sec muted">Looking for someone else? <a class="more" href="#players">Track any player</a></p>'; }
function vPlayers() {
  const tr = Object.values(S.pl).filter(p => p && p.name), f = S.pf;
  let h = '<div class="ttl"><h1>Players</h1></div>';
  if (S.search) h += '<form class="field2" data-form="track" ><input id="trackInput" autocomplete="off" aria-label="Player to track" placeholder="Any player, any team" value="' + esc(S.trackDraft) + '"><button class="btn go"' + (S.job ? " disabled" : "") + '>Track player</button></form><p class="muted small" style="margin-top:8px">Claude looks up their season and where it ranks on the team, in the league and all-time.</p>';
  if (tr.length) h += sec("Tracking", '<div class="pls">' + tr.map(p => plCard(T[p.team], p)).join("") + "</div>");
  h += '<section class="sec"><div class="chips one">' + [["all", "Everyone"], ...TEAMS.filter(t => S.d[t.id] && S.d[t.id].players.length).map(t => [t.id, t.full])].map(([k, n]) => '<button data-act="pf" data-k="' + k + '" aria-pressed="' + (f === k) + '">' + esc(n) + "</button>").join("") + "</div></section>";
  for (const t of TEAMS) if (S.d[t.id] && S.d[t.id].players.length && (f === "all" || f === t.id)) h += sec(t.full, '<div class="pls">' + S.d[t.id].players.slice(0, f === "all" ? 3 : 20).map(p => plCard(t, p)).join("") + "</div>", f === "all" && S.d[t.id].players.length > 3 ? '<button class="more" data-act="pf" data-k="' + t.id + '">All ' + S.d[t.id].players.length + "</button>" : "");
  return h;
}
function findPlayer(k) { const [id, ...n] = k.split("|"), name = n.join("|"), base = S.d[id] && (S.d[id].players.find(p => nkey(p.name) === nkey(name)) || (row => row && { name: row.name, pos: row.pos })(S.d[id].contracts && objs(S.d[id].contracts.rows).find(p => nkey(p.name) === nkey(name)))), tr = S.pl[slug(name)]; return { t: T[id] || (tr && T[tr.team]), p: Object.assign({}, base, tr ? Object.fromEntries(Object.entries(tr).filter(([, v]) => !blank(v))) : null), tr, name }; }
function playerPay(t, p, name) {
  const c = contractOf(t, name), b = c ? kv([["This season", c.salary || (t.college ? "Not public" : "Not found")], ["Contract", c.contract], [t.college ? "Class" : "Signed through", c.through], ["Notes", c.note], ["Source", c.source]]) : p.earned || p.careerEarned ? kv([["Prize money in 2026", p.earned], ["Career prize money", p.careerEarned]]) : "";
  return p.money || b ? sec(t && t.tour ? "Prize money" : t && t.college ? "NIL and status" : "Pay and contract", (p.money && !p.earned ? "<p>" + rich(p.money) + "</p>" : "") + b) : "";
}
const stopsL = a => '<ol class="stops">' + a.map(x => '<li><span class="yr">' + esc(x.years) + "</span><span><b>" + esc(x.team) + "</b>" + (x.role ? "<br>" + esc(x.role) : "") + (x.record ? ' <span class="rcd">' + esc(x.record) + "</span>" : "") + (x.note ? '<br><span class="muted small">' + esc(x.note) + "</span>" : "") + "</span></li>").join("") + "</ol>";
const srcOf = x => isO(x.source) && url(x.source.url) ? '<p class="small" style="margin-top:10px"><a class="more" href="' + esc(x.source.url) + '" target="_blank" rel="noopener">Source: ' + esc(x.source.title || "read more") + "</a></p>" : "";
function backL(t, name) { // where they came from
  const b = bioOf(t, name), pre = objs(b.before).filter(x => txt(x.team)), pro = t && !t.college; if (!b.hometown && !b.blurb && !pre.length) return "";
  return sec(pro ? (t.tour ? "Before turning pro" : pre.some(x => !/high school|academy/i.test(x.team)) && t.sport !== "baseball" ? "College days" : "Before the pros") : "Background", (b.blurb ? '<p style="margin-bottom:12px">' + rich(b.blurb) + "</p>" : "") + kv([["Hometown", b.hometown], [pro ? "Played at" : "Before this", pre.map(x => txt(x.team) + (x.years ? " (" + x.years + ")" : "") + (x.note ? ", " + x.note : "")).join("; ")], [t && t.tour ? "Turned pro" : "Joined the pros", pro ? b.entered : ""], ["Size", b.size], ["Age", b.age]]) + srcOf(b));
}
/* A coach's or executive's page. */
function drawCoach(k) {
  const [id, ...n] = k.slice(2).split("|"), name = n.join("|"), t = T[id], d = S.d[id], c = (d && d.coach) || {}, head = nkey(c.name) === nkey(name), row = head ? c : objs(c.staff).find(x => nkey(x.name) === nkey(name)) || {}, p = coachOf(t, name), pay = isO(p.pay) ? p.pay : {}; seen = new Set();
  const rec = kv([["With " + (t.college ? t.full : the(t)), p.recordHere || (head && c.recordHere ? c.recordHere + (c.since ? " since " + c.since : "") : "")], ["All-time, pro", p.careerPro], ["All-time, college", p.careerCollege], ["Postseason", p.postseason]]), stops = objs(p.stops).filter(x => txt(x.team)), pl = objs(p.played).filter(x => txt(x.team)), hi = strs(p.highlights);
  const sal = row.salary || pay.salary, why = pay.note || (sal ? "" : row.note);
  $("drawer").dataset.k = k;
  $("drawer").innerHTML = '<div class="bar1"><span style="display:flex;gap:10px;align-items:center;font-weight:600">' + badge(t) + esc(t.full) + '</span><button class="star" data-act="closed" aria-label="Close">' + I.close + "</button></div><h2>" + esc(name) + '</h2><p class="muted" style="margin-top:6px">' + esc(head ? (t.sport === "baseball" ? "Manager" : "Head coach") + (c.since ? " since " + c.since : "") : row.role) + "</p>"
    + (row.note && row.note !== why ? '<p class="lede" style="margin-top:14px">' + rich(row.note) + "</p>" : "")
    + (rec ? sec("Head coaching record", rec) : "") + (head && (c.hotSeat) ? sec("Job security", "<p>" + rich(c.hotSeat) + "</p>") : "")
    + sec("Pay and contract", kv([["Salary", sal || "Not public"], ["Where that ranks", row.salaryRank], ["Contract", pay.contract || row.contract], ["Signed through", row.contractThrough || pay.through], ["Buyout", row.buyout || pay.buyout], ["Good to know", why], ["Source", row.salarySource || pay.source || (sal ? row.source : "")]]))
    + (hi.length ? sec("Highlights", '<ul class="say pln">' + hi.map(x => "<li><span>" + rich(x) + "</span></li>").join("") + "</ul>") : "")
    + (stops.length ? sec("Coaching career", stopsL(stops)) : "") + (pl.length ? sec("As a player", stopsL(pl.map(x => ({ years: x.years, team: x.team, role: x.level === "Pro" ? "Pro" : x.level, note: x.note })))) : "") + (p.hometown ? sec("From", "<p>" + esc(p.hometown) + "</p>") : "") + srcOf(p);
}
function drawPlayer(k) {
  const { t, p, tr, name } = findPlayer(k), order = { team: 0, conference: 1, league: 2, national: 2, "all-time": 3 }; seen = new Set();
  const rk = objs(p.ranks).slice().sort((a, b) => (order[a.scope] ?? 2) - (order[b.scope] ?? 2)), nm = { team: "On the team", conference: "In the " + (t && t.college ? t.lg : "conference"), league: t && t.college ? "Nationally" : "In the league", national: "Nationally", "all-time": "All-time" }, b = S.busy["p:" + slug(name)];
  $("drawer").dataset.k = k;
  $("drawer").innerHTML = '<div class="bar1"><span style="display:flex;gap:10px;align-items:center;font-weight:600">' + (t ? badge(t) + esc(t.full) : "") + '</span><span style="display:flex;gap:8px"><button class="star" data-act="star" data-k="' + esc(k) + '" aria-pressed="' + !!tr + '" aria-label="' + (tr ? "Stop tracking " : "Track ") + esc(name) + '">' + I.star + '</button><button class="star" data-act="closed" aria-label="Close">' + I.close + '</button></span></div><h2>' + esc(name) + '</h2><p class="muted" style="margin-top:6px">' + esc(joinDot([p.pos, p.role])) + "</p>" + (t && !t.tour ? dealL(dealOf(t, name)) : "")
    + (p.summary ? '<p class="lede" style="margin-top:14px">' + rich(p.summary) + "</p>" : "") + (p.statline && !objs(p.stats).length ? sec("This season", "<p><b>" + esc(stat(p.statline)) + "</b></p>") : "")
    + (objs(p.stats).length ? sec("This season", '<div class="scroll"><table><tbody>' + objs(p.stats).map(s => "<tr><td>" + rich(s.label) + '</td><td class="n"><b>' + esc(s.value) + '</b></td><td class="n muted">' + esc(s.rank) + "</td></tr>").join("") + "</tbody></table></div>") : "")
    + (rk.length ? sec("Where that ranks", rk.map(r => '<div class="scope"><b>' + esc(nm[r.scope] || Cap(txt(r.scope))) + "</b><span>" + rich(r.text) + "</span></div>").join("")) : "")
    + playerPay(t, p, name) + backL(t, name) + (strs(p.sayThis).length ? sec(SAYT, '<ul class="say">' + strs(p.sayThis).map(s => "<li><span>" + rich(s) + "</span>" + copyBtn(s) + "</li>").join("") + "</ul>") : "")
    + (S.search ? '<p class="sec"><button class="btn go" data-act="dossier" data-k="' + esc(k) + '"' + (b ? " disabled" : "") + ">" + (b ? "Looking it up" : tr && tr.updatedAt ? "Refresh these numbers" : "Dig deeper on " + esc(name.split(" ").pop())) + "</button></p>" : "") + (tr && tr.updatedAt ? '<p class="muted small" style="margin-top:10px">Looked up ' + esc(rel(tr.updatedAt)) + "</p>" : "")
    + (objs(p.sources).length ? '<div class="srcs">' + objs(p.sources).filter(x => url(x.url)).map(x => '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title || x.url) + "</a>").join("") + "</div>" : "");
}

/* money + future */
const payRow = (name, tag, pay, bits, src, quiet) => '<li class="py"><span><b>' + esc(name) + '</b> <span class="muted">' + esc(tag) + "</span>" + (bits.some(x => txt(x)) ? '<br><span class="small">' + esc(joinDot(bits)) + "</span>" : "") + (src ? '<br><span class="muted small">' + esc(src) + "</span>" : "") + '</span><span class="pv">' + (pay ? esc(pay) : quiet ? "" : '<span class="muted">Not found</span>') + "</span></li>";
const ROWS = 12;
function contractsL(t, d) {
  const c = d.contracts, R = c ? objs(c.rows).filter(x => txt(x.name)) : []; if (!R.length) return gapNote(t, "No player contracts saved yet.");
  const all = S.open.has("ct:" + t.id), pub = R.filter(x => txt(x.salary)).length;
  return '<p class="muted small">' + esc(joinDot([R.length + " players", pub < R.length ? pub + " with published pay" : "", c.asOf ? "as of " + fd(c.asOf) : ""])) + "</p>" + (c.note ? '<p class="small" style="margin-top:6px">' + esc(c.note) + "</p>" : "") + '<ul class="nws ct">' + (all ? R : R.slice(0, ROWS)).map(x => openRow("player", pkey(t, x), payRow(x.name, x.pos, x.salary, [x.contract, x.through && (t.college ? x.through : "through " + txt(x.through).replace(/^through /i, "")), x.note], x.source))).join("") + "</ul>" + (R.length > ROWS ? '<button class="btn wide" data-act="ctall" data-k="ct:' + t.id + '">' + (all ? "Show fewer" : "Show all " + R.length + " players") + "</button>" : "");
}
const contractOf = (t, name) => t && S.d[t.id] && S.d[t.id].contracts && objs(S.d[t.id].contracts.rows).find(x => nkey(x.name) === nkey(name));
const openRow = (act, k, li) => li.replace('<li class="py">', '<li><button class="py opn" data-act="' + act + '" data-k="' + esc(k) + '">').replace(/<\/li>$/, I.chev + "</button></li>");
function coachRow(t, s) { const p = coachOf(t, s.name).pay || {}, sal = s.salary || p.salary; return openRow("coach", "c:" + t.id + "|" + s.name, payRow(s.name, s.role, sal || "", [s.contract || p.contract, s.note], sal ? s.source || p.source : "Pay not public", 1)); }
function tabMoney(t, d) {
  const c = d.coach, m = d.money; let L = "", R = "";
  if (c) L += sec(t.sport === "baseball" ? "Manager" : "Head coach", card('<div class="stack"><h3 class="vshead" style="font-size:40px">' + esc(c.name) + "</h3>" + (c.note ? "<p>" + rich(c.note) + "</p>" : "") + kv([["Pay", c.salary || (coachOf(t, c.name).pay || {}).salary || "Not public"], ["Where that ranks", c.salaryRank], ["Contract", c.contract], ["Signed through", c.contractThrough], ["Buyout", c.buyout], ["Record here", c.recordHere && c.recordHere + (c.since ? " since " + c.since : "")], ["Job security", c.hotSeat], ["Source", c.salarySource]]) + '<p><button class="btn go" data-act="coach" data-k="' + esc("c:" + t.id + "|" + c.name) + '">Full coaching profile' + I.chev + "</button></p></div>")) + (DIVE.of(t) && DIVE.staff(t, d) || (objs(c.staff).length ? sec("Coaching staff", '<ul class="nws ct">' + objs(c.staff).map(s => coachRow(t, s)).join("") + "</ul>") : ""));
  if (m) { R += sec(t.college ? "NIL and the budget" : "Payroll", card('<div class="stack">' + (m.headline ? '<p class="lede">' + rich(m.headline) + "</p>" : "") + kv(objs(m.items).map(i => [i.label, i.value])) + "</div>")); if (objs(m.topEarners).length) R += sec(t.college ? "Top NIL valuations" : "Biggest paychecks", card('<ul class="list">' + objs(m.topEarners).map(e => "<li><b>" + esc(e.name) + "</b>" + (e.pos ? ' <span class="muted">' + esc(e.pos) + "</span>" : "") + "<br>" + rich(e.value) + (e.note ? '<br><span class="muted small">' + esc(e.note) + "</span>" : "") + "</li>").join("") + "</ul>")); else if (t.college && !(d.contracts && objs(d.contracts.rows).some(x => txt(x.salary)))) R += '<div class="sec">' + gapNote(t, "No player NIL valuations have been published that we could find.") + "</div>"; }
  if (!t.tour) L += sec(t.college ? "Player NIL and status" : "Player contracts", contractsL(t, d));
  return '<div class="cols"><div>' + L + "</div><div>" + R + "</div></div>";
}
function tabFuture(t, d) {
  const p = d.pipeline; if (!p) return '<div class="sec">' + gapNote(t, "Nothing on the future yet.") + "</div>";
  const c = isO(p.classRank) ? p.classRank : null, o = isO(p.portal) ? p.portal : null, ppl = (a, f) => '<ul class="list">' + a.map(x => "<li><b>" + esc(x.name) + "</b>" + (x.pos ? ' <span class="muted">' + esc(x.pos) + "</span>" : "") + f(x) + "</li>").join("") + "</ul>";
  let L = "", R = ""; const dp = objs(p.draftProspects);
  L += sec(t.college ? (t.sport === "football" ? "NFL" : "NBA") + " draft watch" : t.sport === "baseball" ? "Top prospects" : "Young core and picks", dp.length || p.draftCapital ? card((dp.length ? ppl(dp, x => (x.projection ? "<br>" + rich(x.projection) : "") + (x.note ? '<br><span class="muted small">' + esc(x.note) + "</span>" : "")) : "") + (p.draftCapital ? '<p class="' + (dp.length ? "dont" : "") + '" style="background:var(--soft)">' + rich(p.draftCapital) + "</p>" : "")) : t.college ? card('<p class="muted">No one here is on a published mock draft that we could find.</p>') : "");
  if (c) R += sec(c.label || "Newest class", card('<p class="lede">' + rich(c.rank) + "</p>" + (objs(c.names).length ? '<div style="margin-top:12px">' + ppl(objs(c.names), x => x.detail ? "<br>" + rich(x.detail) : "") + "</div>" : "") + (DIVE.of(t) ? '<p class="dpm"><a class="btn sm" href="' + href(t.id, "class") + '">Every signee, one by one' + I.chev + "</a></p>" : "")));
  if (o) { const row = (n, a, k) => strs(a).length ? '<div><h3 class="' + k + '">' + n + "</h3><ul>" + strs(a).map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" : ""; R += sec("Transfer portal", card('<div class="stack">' + (o.summary ? "<p>" + esc(o.summary) + "</p>" : "") + row("Coming in", o.in, "good") + row("Leaving", o.out, "bad") + "</div>")); }
  return (p.headline ? '<p class="lede sec">' + rich(p.headline) + "</p>" : "") + '<div class="cols"><div>' + L + sec("Dates to know", d.dates.filter(x => days(x.date) >= 0).length ? card('<ul class="list">' + d.dates.filter(x => days(x.date) >= 0).map(x => dateRow({ t, date: x.date, label: x.label })).join("") + "</ul>") : "") + "</div><div>" + R + "</div></div>";
}

/* PGA Tour */
function pgaHome(t, d) { const e = d.nextEvent; return liveTour(t) + '<div class="cols wide"><div>' + sec("Quick hits", hitsL(d)) + sec(SAYT, sayL(d)) + sec("Headlines", newsL(d)) + "</div><div>" + sec("Next event", e ? card('<a class="stack" href="' + href(t.id, "game") + '"><span class="vshead" style="font-size:34px">' + esc(e.name) + '</span><span class="muted">' + esc(joinDot([fd(e.startDate) + (e.endDate ? " to " + fd(e.endDate) : ""), e.course, e.location, e.tv])) + "</span>" + (e.purse || e.winnerPay ? '<span class="prz">' + esc([e.purse && "Prize money: " + e.purse, e.winnerPay && "Winner gets: " + e.winnerPay].filter(Boolean).join(". ")) + "</span>" : "") + (e.stakes ? "<span>" + esc(e.stakes) + "</span>" : "") + '<span class="more">Favorites and what to watch</span></a>') : "") + prosL(t, d) + sec("For the record", d.history.length ? card(kv(d.history.map(x => [x.label, x.value]))) : "") + "</div></div>" + srcL(d); }
function pgaEvents(t, d) {
  const e = d.nextEvent, l = d.lastEvent; let L = "", R = "";
  if (e) L += sec("Next event", card('<div class="vsbox"><h3 class="vshead">' + esc(e.name) + '</h3><p class="muted">' + esc(joinDot([fd(e.startDate) + (e.endDate ? " to " + fd(e.endDate) : ""), placeOf(e)])) + "</p>" + (e.brief ? "<p>" + rich(e.brief) + "</p>" : "") + kv([[TW(t).purse, e.purse], ["Winner gets", e.winnerPay], ["Surface", e.surface], ["Defending champion", e.defending]]) + (bul(e).length ? '<div><h3>What to watch</h3><ol class="keys">' + bul(e).map(k => "<li><span>" + rich(k) + "</span></li>").join("") + "</ol></div>" : "") + "</div>")) + sec("Where to watch", watchBox(e)) + (objs(e.favorites).length ? sec("Favorites", card('<div class="scroll"><table><thead><tr><th>' + TW(t).one + '</th><th class="n">Odds to win</th><th class="n">Sportsbook</th></tr></thead><tbody>' + objs(e.favorites).map(f => "<tr><td>" + esc(f.name) + '</td><td class="n"><b>' + esc(f.odds) + '</b></td><td class="n muted">' + esc(f.book) + "</td></tr>").join("") + "</tbody></table></div>")) : "");
  if (l) R += sec("Last event", card('<div class="stack"><h3 class="vshead" style="font-size:32px">' + esc(l.winner) + (l.score ? " " + esc(l.score) : "") + "</h3><p><b>" + esc(l.name) + '</b> <span class="muted">' + esc(joinDot([l.dates, l.course])) + "</span></p>" + (l.summary ? "<p>" + rich(l.summary) + "</p>" : "") + kv([[TW(t).purse, l.purse], ["Winner earned", l.winnerPay]]) + (objs(l.leaderboard).length ? '<div class="scroll"><table><tbody>' + objs(l.leaderboard).map(x => '<tr><td class="muted">' + esc(x.pos) + "</td><td>" + esc(x.name) + '</td><td class="n"><b>' + esc(x.score) + "</b></td></tr>").join("") + "</tbody></table></div>" : "") + "</div>"));
  L += schedBtn(t);
  if (d.majors.length) R += sec("The big ones", card('<ul class="list">' + d.majors.map(m => "<li><b>" + esc(m.name) + '</b> <span class="muted">' + esc(fd(m.date)) + "</span><br>" + esc(placeOf(m)) + (m.purse || m.winnerPay ? '<br><span class="small prz">' + esc([m.purse && "Prize money: " + m.purse, m.winnerPay && "Winner gets: " + m.winnerPay].filter(Boolean).join(". ")) + "</span>" : "") + (chans(m) ? '<br><span class="small">Watch: ' + esc(chans(m)) + "</span>" : "") + (m.defending ? '<br><span class="muted small">Defending: ' + esc(m.defending) + "</span>" : "") + "</li>").join("") + "</ul>"));
  if (d.teamGolf) R += sec(TW(t).team, card("<p>" + rich(d.teamGolf) + "</p>"));
  return '<div class="cols wide"><div>' + L + "</div><div>" + R + "</div></div>";
}
function pgaRanks(t, d) { return '<div class="cols">' + d.rankings.map(k => sec(k.title, card('<div class="scroll"><table><tbody>' + objs(k.rows).map(r => '<tr><td class="muted">' + esc(r.rank) + "</td><td><b>" + esc(r.name) + '</b></td><td class="n">' + esc(r.value) + "</td></tr>").join("") + "</tbody></table></div>"), k.asOf ? '<span class="muted small">' + esc(pd(k.asOf) ? fd(k.asOf) : k.asOf) + "</span>" : "")).join("") + "</div>" + sec(TW(t).around, S.lgs[t.lk] ? leagueCard(t.lk, S.lgs[t.lk], S.busy["lg:" + t.lk]) : d.leagueTalk.length ? card('<ul class="say">' + d.leagueTalk.map(s => "<li><span>" + rich(s) + "</span>" + copyBtn(s) + "</li>").join("") + "</ul>") : ""); }
function pgaMoney(t, d) { return tabMoney(t, Object.assign({}, d, { coach: null })).replace("Payroll", TW(t).pay).replace("Biggest paychecks", "Top earners"); }

/* ================= Games ================= */
function vGames() {
  const up = [], past = [];
  for (const t of TEAMS) { const d = S.d[t.id]; if (!d) continue;
    if (t.tour) { const l = [...d.schedule]; if (d.nextEvent && !l.some(x => x.date === d.nextEvent.startDate)) l.push(Object.assign({}, d.nextEvent, { date: d.nextEvent.startDate })); for (const s of l) if (days(s.date) >= -3 && !(t.id === "wta" && s.name === "United Cup" && S.d.atp)) up.push({ t, date: s.date, title: t.sport === "tennis" && s.name !== "United Cup" ? s.name + (t.id === "atp" ? " (men)" : " (women)") : s.name, s: Object.assign({}, s, { time: s.time || (s.endDate ? "through " + fd(s.endDate, 1) : "") }) }); continue; }
    const all = [...d.schedule]; for (const g of [d.lastGame, d.nextGame]) if (g && g.date && !all.some(x => x.date === g.date)) all.push(g);
    for (const s of all) { if (!s.date || !s.opponent) continue; const full = d.nextGame && d.nextGame.date === s.date ? d.nextGame : s, n = days(s.date);
      if (s.result) past.push({ t, date: s.date, title: t.full + " " + vs(s), s }); else if (n >= 0 && phase(full) !== "over") up.push({ t, date: s.date, title: t.full + " " + vs(s), s: full }); } }
  up.sort((a, b) => pd(a.date) - pd(b.date)); past.sort((a, b) => pd(b.date) - pd(a.date));
  const row = x => gameRow(x.s, "c:" + x.t.id + x.date + slug(x.title), badge(x.t), esc(x.title), '<p class="fa">' + (x.s.result || x.s.state === "in" ? BOX.link(x.t, x.s, "btn sm") : "") + '<a class="btn sm" href="' + href(x.t.id, "game") + '">' + (x.t.tour ? "All events" : "Preview and keys") + I.chev + "</a></p>");
  const byDay = a => { const g = new Map(); for (const x of a) g.set(x.date, [...(g.get(x.date) || []), x]); const all = [...g]; return all.slice(0, S.nd).map(([k, v]) => { const n = days(k); return sec(n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === -1 ? "Yesterday" : pd(k).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }), card('<ul class="list">' + v.map(row).join("") + "</ul>")); }).join("") + (all.length > S.nd ? '<button class="btn wide" data-act="dmore">Show more days</button>' : ""); };
  const kd = keyDates();
  return '<div class="ttl"><h1>Games</h1></div>' + OWN.bar() + '<div class="seg gseg">' + [["up", "Coming up"], ["past", "Results"], ["dates", "Key dates"]].map(([k, n]) => '<button data-act="gseg" data-k="' + k + '" aria-pressed="' + (S.games === k) + '">' + n + "</button>").join("") + "</div>" + (S.games === "up" ? (upcoming().length ? sec("Up next", '<div class="scroller" tabindex="0" aria-label="Upcoming games">' + upcoming().map(gameCard).join("") + "</div>") : "") + byDay(up) || '<p class="sec muted">No games on the calendar.</p>' : S.games === "past" ? byDay(past) : kd.length ? '<div class="sec">' + card('<ul class="list">' + kd.map(dateRow).join("") + "</ul>") + "</div>" : '<p class="sec muted">No dates saved yet.</p>');
}

/* ================= Ask: search the sheets instantly, or put it to Claude ================= */
function lookup(q) {
  const w = q.toLowerCase().split(/\s+/).filter(x => x.length > 2); if (!w.length) return []; const out = [];
  const hit = (s, t, tab, title, body, k) => { const l = (s + " " + t.full).toLowerCase(); if (w.every(x => l.includes(x))) out.push({ t, tab, title, body, k }); };
  for (const t of TEAMS) { const d = S.d[t.id]; if (!d) continue;
    d.players.forEach(p => hit([p.name, p.pos, p.role].join(" "), t, "players", p.name, stat(p.statline) || p.role, pkey(t, p)));
    for (const [k, n] of Object.entries(t.tour ? { schedule: "Schedule and results" } : { schedule: "Schedule and results", game: "Next game" })) hit(n + " games scores", t, k, t.full + ": " + n.toLowerCase());
    if (d.coach) hit(d.coach.name + " coach manager salary", t, "money", d.coach.name, d.coach.note);
    if (d.coach) objs(d.coach.staff).forEach(c => hit([c.name, c.role || c.title, "coach staff"].join(" "), t, "money", c.name, c.role || c.title));
    d.quickHits.forEach(x => hit(x.text + " " + x.tag, t, "", x.text)); d.sayThis.forEach(x => hit(x, t, "", x)); d.news.forEach(n => hit(n.headline + " " + n.why, t, "", n.headline, n.why));
    d.teamStats.forEach(s => hit(s.label + " stats", t, "ranks", s.label + ": " + txt(s.value), num(s.rank) ? ord(+s.rank) + " in " + txt(s.scope) : ""));
    if (d.pipeline) objs(d.pipeline.draftProspects).forEach(p => hit(p.name + " draft prospect", t, "future", p.name, p.projection)); }
  return out.slice(0, 7);
}
const lookupHtml = () => { const r = S.draft.trim().length > 2 ? lookup(S.draft) : []; const fnd = S.draft.trim().length > 1 ? OWN.found(S.draft) : "", F1 = fnd ? sec("Teams and leagues", '<ul class="tlist">' + fnd + "</ul>") : ""; return F1 + (r.length ? sec(S.web ? "Found on your teams" : "Already in your sheets", card('<ul class="list">' + r.map(x => '<li><a class="withbadge" ' + (x.k ? 'href="#ask" data-act="player" data-k="' + esc(x.k) + '"' : 'href="' + href(x.t.id, x.tab) + '"') + ">" + badge(x.t) + "<span><b>" + esc(x.title) + "</b>" + (x.body ? '<br><span class="muted small">' + esc(x.body) + "</span>" : "") + "</span></a></li>").join("") + "</ul>")) : S.draft.trim().length > 2 && !fnd ? '<p class="sec muted">Nothing found for "' + esc(S.draft.trim()) + '". Try just a team or a last name.</p>' : ""); };
function prompts() {
  const o = [], live = upcoming().find(x => x.g && !x.over); if (live) o.push("Get me ready to watch " + the(live.t) + " " + vs(live.g) + ". What should I look for?");
  const rv = TEAMS.map(t => [t, S.d[t.id] && S.d[t.id].rivals[0]]).filter(x => x[1]); if (rv.length) { const x = rv[new Date().getDate() % rv.length]; o.push("I'm seeing a " + txt(x[1].name) + " fan tonight. Give me three things to say as a " + (x[0].college ? x[0].full : x[0].nm) + " fan."); }
  o.push("Which of my teams has the brightest next five years?", "Explain the transfer portal like I just started watching.", "Who should I be watching on the PGA Tour this year, and why?", "Settle it: is Kirby Smart the best coach in college football?"); return o.slice(0, 6);
}
function vAsk() {
  return '<div class="ttl"><h1>' + (S.web ? "Search" : "Ask") + '</h1></div><form class="field2" data-form="ask" ><input id="askInput" autocomplete="off" aria-label="' + (S.web ? "Search" : "Search your sheets or ask Claude") + '" placeholder="' + (S.web ? "A player, a team, a stat" : "A player, a stat, a question") + '" value="' + esc(S.draft) + '">' + (S.sample ? (S.asking ? '<button type="button" class="btn" data-act="stopask">Stop</button>' : '<button class="btn go">Ask Claude</button>') : "") + '</form><div id="look">' + lookupHtml() + '</div><div id="chat">' + chatHtml() + "</div>" + (S.chat.length ? '<p class="sec"><button class="btn line sm" data-act="clearchat">Start over</button></p>' : S.sample ? sec("Try one", '<div class="chips">' + prompts().map(p => '<button data-act="preset" data-s="' + esc(p) + '">' + esc(p) + "</button>").join("") + "</div>") : "");
}
const chatHtml = () => S.chat.map((c, i) => '<div class="turn"><p class="q">' + esc(c.q) + '</p><p class="a" id="a' + i + '">' + (c.a ? esc(c.a) : '<span class="muted">' + (c.err ? "" : S.search ? "Reading your sheets and searching the web" : "Reading your sheets") + "</span>") + "</p>" + (c.err ? '<p class="bad">' + esc(c.err) + "</p>" : "") + (objs(c.src).length ? '<div class="srcs">' + objs(c.src).slice(0, 6).filter(s => url(s.url)).map(s => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title || s.url) + "</a>").join("") + "</div>" : "") + "</div>").reverse().join("");
const plain = s => txt(s).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/^#{1,4}\s+/gm, "").replace(/^\s*[-*]\s+/gm, "• ");
const oops = e => ({ rate_limited: e && e.reason === "usage_limit" ? "You've hit your Claude usage limit. Try again after it resets." : "Claude is busy right now. Try again in a minute.", not_granted: "Claude wasn't given permission to run here. Reload the page to be asked again.", session_expired: "You've been signed out. Sign in again and retry.", refused: "Claude declined that one. Try wording it differently.", upstream_error: "The connection dropped. Try again." }[e && e.code] || (e && !e.code && e.message) || "That didn't work. Try again.");
async function ask(q) {
  q = q.trim(); if (!q || !S.sample || S.asking) return;
  const c = { q, a: "" }, ql = (q + " " + (S.chat.at(-1) || { q: "" }).q).toLowerCase(), ctl = new AbortController();
  S.chat.push(c); S.asking = ctl; S.draft = ""; if (route().v !== "ask") location.hash = "ask"; render();
  const rel1 = TEAMS.filter(t => S.d[t.id] && ([t.nm, t.full, t.grp].some(n => n !== "Atlanta" && ql.includes(n.toLowerCase())) || S.d[t.id].players.some(p => { const l = txt(p.name).toLowerCase().split(" ").pop(); return l.length > 3 && ql.includes(l); }) || (S.d[t.id].coach && ql.includes(txt(S.d[t.id].coach.name).toLowerCase().split(" ").pop()))));
  const slim = d => { const x = Object.assign({}, d); delete x.sources; delete x.log; return x; };
  const intro = "Today is " + iso() + ". You are the fan's sharp, friendly sports friend inside their app. Lead with the answer. Plain English, under 160 words, no markdown, no em dashes. Explain any jargon. " + (S.search ? "Search the web whenever current facts matter. " : "") + "If something can't be confirmed, say so.\nTheir teams:\n" + TEAMS.filter(t => S.d[t.id]).map(t => t.full + " " + txt(S.d[t.id].record) + ": " + txt(S.d[t.id].tldr)).join("\n") + (rel1.length ? "\n\nSaved sheets (JSON data, may be a few days old):\n" + JSON.stringify(rel1.slice(0, 3).map(t => slim(S.d[t.id]))).slice(0, 170000) : "");
  const turns = [{ role: "user", content: intro }]; for (const p of S.chat.slice(-6, -1)) if (p.a) turns.push({ role: "user", content: p.q }, { role: "assistant", content: p.a }); turns.push({ role: "user", content: q });
  try { const r = await S.sample(turns, Object.assign({ cache: false, signal: ctl.signal, onText: ({ text }) => { c.a = plain(text); const el = $("a" + S.chat.indexOf(c)); if (el) el.textContent = c.a; } }, S.search ? { webSearch: true } : {})); c.a = plain(r.text); c.src = r.sources; if (r.truncated) c.err = "That answer was cut short. Ask for less at a time."; }
  catch (e) { if (e && e.code === "cancelled") c.err = c.a ? "Stopped." : "Stopped before an answer."; else { if (e && e.code === "refused") c.a = ""; c.err = oops(e); } if (!c.a) c.a = " "; }
  S.asking = null; if (route().v === "ask") render(true);
}

/* ================= stories ================= */
const storyList = () => TEAMS.filter(t => S.d[t.id]);
function drawStory() {
  const L = storyList(), i = S.story, end = i >= L.length, t = end ? TEAMS[0] : L[i], d = S.d[t.id], el = $("story"), prog = '<div class="prog" aria-hidden="true">' + L.map((_, k) => '<i class="' + (k <= i ? "on" : "") + '"></i>').join("") + "</div>";
  const cl = '<button data-act="closes" aria-label="Close">' + I.close + "</button>";
  if (end) { el.innerHTML = '<div class="card1" tabindex="-1" autofocus style="--c:#14161b;--f:#fff;--m1:#2b3444;--e1:#161b25">' + prog + '<div class="ctl"><span></span>' + cl + '</div><div class="body" style="justify-content:center"><p class="rec" style="font-size:44px">You\'re caught up.</p><p class="big">Now prove it. Five quick questions, all from what you just read.</p></div><div class="nav"><button class="btn go opent" data-act="squiz">Take the quiz</button><button class="btn" data-act="sprev">Back</button><button class="btn" data-act="closes">Done</button></div></div>'; return; }
  { const sn = store.get("stories") || {}; sn[t.id] = storySig(d); store.set("stories", sn); }
  const g = nextOf(d), ev = d.nextEvent, nx = t.tour ? (ev ? "Next: " + ev.name + ", " + fd(ev.startDate) : "") : g ? "Next: " + vs(g) + ", " + (days(g.date) < 2 ? rel(g.date) : fd(g.date)) + (g.time ? " at " + g.time : "") : txt(d.nextUp);
  el.innerHTML = '<div class="card1" tabindex="-1" autofocus style="--c:#14161b;--f:#fff;' + LOOK.duo(LOOK.lightOf(t), LOOK.lightOf(t)) + '">' + logoOf(t, 330, { dark: 1, cls: "wmk ws" }) + prog + '<div class="ctl"><span>' + logoOf(t, 38, { dark: 1 }) + esc(t.full) + "</span>" + (S.tts ? '<button data-act="slisten" aria-label="' + (S.speaking ? "Stop reading" : "Read these aloud") + '">' + (S.speaking ? I.stop : I.sound) + "</button>" : "") + cl + '</div><div class="body">' + (d.record ? '<p class="rec">' + esc(d.record) + "</p>" : "") + '<p class="big">' + esc(d.tldr) + "</p><ul>" + d.quickHits.slice(0, 2).map(q => "<li>" + esc(q.text) + "</li>").join("") + (nx ? "<li><b>" + esc(nx) + "</b></li>" : "") + "</ul>" + (d.sayThis[0] ? '<p class="sayit"><b>' + SAYT + ".</b> " + esc(d.sayThis[0]) + "</p>" : "") + '</div><div class="nav"><button class="btn go opent" data-act="sopen" data-id="' + t.id + '">Open Team Page' + I.chev + '</button><button class="btn" data-act="sprev"' + (i ? "" : " disabled") + '>Back</button><button class="btn" data-act="snext">' + (i + 1 < L.length ? "Next: " + esc(L[i + 1].college ? L[i + 1].nm + " " + L[i + 1].sport : L[i + 1].nm) : "Finish") + "</button></div></div>";
  fitStory();
}
/* Shrinks a long story one step at a time until all of it fits, so nothing is cut off. */
function fitStory() { const c = $("story").querySelector(".card1"), b = c && c.querySelector(".body"); if (!b || !b.clientHeight) return; for (let k = 0; k < 7; k++) { c.dataset.fit = k; if (b.scrollHeight <= b.clientHeight + 1) break; } b.scrollTop = 0; }
function openD(el) { if (!el.open) { el.showModal(); document.documentElement.style.overflow = "hidden"; } if (el.id === "story") { fitStory(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStory); } }
function step(n) { const L = storyList().length; if (S.speaking && S.tts) S.tts.stop(); S.story = Math.max(0, Math.min(L, S.story + n)); const kb = document.activeElement && document.activeElement.matches(".story .nav button:focus-visible"); drawStory(); const b = $("story").querySelector(kb ? "[data-act=snext],[data-act=closes]" : ".card1"); if (b) b.focus({ preventScroll: true }); }

/* ================= listening ================= */
const spoken = id => { const d = S.d[id], t = T[id]; return [t.full + ". " + (d.record ? "Record, " + d.record.replace(/-/g, " and ") + ". " : "") + txt(d.tldr), ...d.quickHits.slice(0, 3).map(q => q.text), ...(d.sayThis[0] ? ["Tailgate talk. " + d.sayThis[0]] : [])]; };
async function speak(ids, story) {
  if (!S.tts) return; if (S.speaking) { S.tts.stop(); return; }
  const L = ids.flatMap(id => spoken(id).map((x, i) => ({ text: txt(x).slice(0, 1900), id: i ? undefined : id })).filter(x => x.text).map(x => { if (!x.id) delete x.id; return x; }));
  try { await S.tts.speak(L, { language: "en" }); } catch (e) { if (e && e.code === "not_granted") { S.tts = null; render(); } else if (e && /rate_limited|busy/.test(e.code)) toast("Audio isn't available right now. Try again shortly."); }
}

/* ================= refreshing from the web ================= */
const LIVE = ["seasonLabel", "phase", "record", "recordDetail", "standing", "streak", "ranking", "pulse", "pulseWord", "tier", "tldr", "quickHits", "sayThis", "dontSay", "lastGame", "nextGame", "nextUp", "schedule", "news"];
const DEEP = [["fit", "standings", "teamStats", "leagueTalk", "rivals", "dates"], ["players", "money", "pipeline", "history"], ["coach", "contracts"], ["proAlumni"]];
const PLIVE = ["seasonLabel", "phase", "tldr", "quickHits", "sayThis", "dontSay", "leagueTalk", "lastEvent", "nextEvent", "schedule", "news"];
const PDEEP = [["rankings", "majors", "players", "alumni"], ["money", "teamGolf", "history", "dates"]];
const RULES = "Rules: use only facts you found by searching or that are already in the sheet. Never guess a score, line, salary, ranking, name or link; use null if you can't confirm it. Betting lines only from sportsbooks you found, with odds.asOf set to today. Dates are YYYY-MM-DD. Strings are short, complete, plain sentences for a busy casual fan, with no markdown, em dashes or notes about your research. ";
function promptFor(t, keys, cur) {
  const o = {}; for (const k of keys) o[k] = cur[k] ?? null;
  return "Today is " + iso() + ". You keep a fan's briefing on " + (t.tour ? TW(t).on : t.full + " (" + t.lg + (t.college && t.sport === "basketball" ? " men's" : "") + ")") + " current. Search the web for the latest, then reply with ONLY one JSON object, no prose or code fence. Include just the keys from this list that need to change, each written out in full in the same shape as the current sheet except where noted below: " + keys.join(", ") + ".\n" + RULES + (t.tour ? "" : "homeAway is home, away or neutral. pulse is 0 to 100 for how the team is doing; pulseWord is Surging, Rising, Steady, Shaky, Sliding or Crisis; tier is one of: " + TIERS.join(", ") + ". ") + "In schedule, return only rows that are new or changed; the rest are kept. Every upcoming game or event, nextGame and nextEvent included (nextEvent.watchFor holds the 3 talking points), needs time, venue or course, city, tv and watch, a list of every legal way to tune in as {name, kind: TV, Streaming or Radio, note}. Every event needs purse and winnerPay (say which year). In coach.staff and contracts.rows, return only people who are new or whose role, salary or contract changed, and mark anyone who left with gone: true; the rest are kept. proAlumni.rows is former players of this school now in the pros, handled the same way, marking gone only those out of the pros. Label dates with the sport and league. " + "quickHits is 5 or 6 {tag, text}. news is the 5 newest relevant stories, each with headline, source, date, https url of the article itself, summary (3 or 4 sentences in your own words with the key facts, so the fan need not open the article) and why (max 16 words). In odds, each books entry is a named sportsbook with via (the site where you saw it), url and asOf, and odds.source says in words where the consensus numbers came from.\nCurrent sheet, which may be out of date:\n" + JSON.stringify(o);
}
function parse(s) { const a = s.indexOf("{"), b = s.lastIndexOf("}"); if (a < 0 || b <= a) throw new Error("Claude's reply wasn't usable. Try again."); try { return JSON.parse(s.slice(a, b + 1)); } catch (_) { throw new Error("Claude's reply came back garbled. Try again."); } }
async function call(prompt, sig) { const r = await S.sample(prompt, { webSearch: true, cache: false, signal: sig }); if (r.truncated) throw new Error("Claude's reply was cut short. Try again."); const j = parse(r.text); if (!isO(j)) throw new Error("Claude's reply wasn't usable. Try again."); return { j, src: objs(r.sources) }; }
/* People invited to view can't change the shared sheets, so updates are hidden and their tracked players stay on their device. */
const canUp = () => S.search && !S.guest;
const mine = () => { const o = store.get("mine"); return isO(o) ? Object.fromEntries(Object.entries(o).filter(([, p]) => isO(p) && txt(p.name))) : {}; };
async function savePl(k, p) { if (S.guest) { const o = mine(); if (p) o[k] = p; else delete o[k]; store.set("mine", o); } else if (p) await save("players/" + k, p); else if (S.db) await S.db.doc("players/" + k).delete(); }
async function save(path, v) { if (S.db) await S.db.doc(path).set(JSON.parse(JSON.stringify(v))); }
async function updateTeam(id, deep, sig) {
  const t = T[id], before = S.d[id]; let cur = before || clean({ id });
  const passes = [t.tour ? PLIVE : LIVE, ...(deep ? (t.tour ? PDEEP : DEEP.filter(k => t.college || k[0] !== "proAlumni")) : [])]; let src = [];
  for (let i = 0; i < passes.length; i++) { note(id, passes.length > 1 ? "part " + (i + 1) + " of " + passes.length : ""); const { j, src: s } = await call(promptFor(t, passes[i], cur), sig); cur = clean(merge(cur, j, passes[i])) || cur; src = src.concat(s); }
  if (!cur.tldr) throw new Error("Nothing usable came back. Try again.");
  cur.updatedAt = iso(); if (src.length) cur.sources = src.slice(0, 10).map(s => ({ title: txt(s.title), url: txt(s.url) }));
  if (cur.pulse != null) cur.log = [...cur.log.filter(x => x.d !== cur.updatedAt), { d: cur.updatedAt, p: cur.pulse, r: txt(cur.record) }].slice(-60);
  await save("teams/" + id, cur); // only shown once it is safely stored
  S.d[id] = cur; return diff(id, before, cur);
}
async function updateLeague(k, sig) {
  const { j, src } = await call("Today is " + iso() + ". Write a short roundup of " + (k === "cbb" ? "men's college basketball" : k === "tennis" ? "men's and women's pro tennis" : LN[k]) + " for a busy casual fan. Search the web for the latest, then reply with ONLY one JSON object: {\"summary\":\"2 or 3 sentences, max 55 words, on the state of the league right now\",\"items\":[{\"title\":\"3 to 5 words\",\"text\":\"2 or 3 short sentences with names and numbers, max 50 words\"}]}. Give 5 or 6 items covering who is best, who is surprising or collapsing, the award race, the biggest news, and what comes next." + (k === "cfb" || k === "cbb" ? " Include one item each titled ACC, SEC and Sun Belt." : "") + " " + RULES, sig);
  const l = cleanLg(Object.assign({}, j, { id: k, name: LN[k], updatedAt: iso(), sources: src.slice(0, 8).map(s => ({ title: txt(s.title), url: txt(s.url) })) })); if (!l) throw new Error("Nothing usable came back. Try again.");
  await save("leagues/" + k, l); S.lgs[k] = l;
}
function diff(id, a, b) { const o = [], t = T[id]; if (!a) return o; if (b.lastGame && (!a.lastGame || a.lastGame.date !== b.lastGame.date)) o.push({ id, s: t.full + (/^W/.test(b.lastGame.result) ? " beat " : /^L/.test(b.lastGame.result) ? " lost to " : " played ") + txt(b.lastGame.opponent) + " " + txt(b.lastGame.score) + ". " + (b.record ? "They're " + b.record + "." : ""), res: 1 }); const h = new Set(a.quickHits.map(q => q.text)); const n = b.quickHits.find(q => q.text && !h.has(q.text) && !(o.length && /result/i.test(q.tag))); if (n) o.push({ id, s: txt(n.text) }); return o; }
function note(id, s) { if (S.job) { S.job.now[id] = s; drawJob(); } }
function drawJob() { const j = S.job, el = $("job"); el.hidden = !j; if (!j) return; const n = Object.entries(j.now).map(([k, v]) => nameOf(k) + (v ? " (" + v + ")" : "")).join(", "); el.innerHTML = "<div>" + esc(j.title) + (j.total > 1 ? ", " + j.done + " of " + j.total + " done" : "") + "<small>" + esc(n || "Finishing") + '</small></div><button class="btn sm" data-act="stopjob">Stop</button><div class="pb"><i style="width:' + Math.max(6, 100 * j.done / j.total) + '%"></i></div>'; }
async function refresh(ids, deep) {
  if (!canUp()) return; if (S.job) { toast("One refresh at a time. This one is still running."); return; } if (!ids.length) return;
  const ctl = new AbortController(), q = [...ids], bad = [], ch = []; let halt = null; S.job = { title: deep ? "Rebuilding from the web" : "Checking the latest", total: ids.length, done: 0, now: {}, ctl };
  const work = async () => { while (q.length && !halt && !ctl.signal.aborted) { const id = q.shift(); S.busy[id] = 1; note(id, ""); render();
    try { if (id.startsWith("lg:")) await updateLeague(id.slice(3), ctl.signal); else ch.push(...await updateTeam(id, deep || !S.d[id], ctl.signal)); } catch (e) { if (e && e.code === "cancelled") break; bad.push(nameOf(id)); halt = e && /rate_limited|not_granted|session_expired|sampling_disabled/.test(e.code) ? oops(e) : null; if (ids.length === 1) halt = oops(e); }
    finally { delete S.busy[id]; if (S.job) { delete S.job.now[id]; S.job.done++; drawJob(); } render(); } } };
  try { await Promise.all([work(), work()]); } finally { S.job = null; drawJob(); if (ch.length) S.changes = [...ch, ...(S.changes || [])]; render(); }
  const ok = ids.length - bad.length - q.length; toast(ctl.signal.aborted ? "Stopped. Anything already finished was saved." : halt ? halt : bad.length ? ok + " updated. Couldn't get " + bad.join(", ") + "; what you had is untouched." : ids.length === 1 ? nameOf(ids[0]) + " is up to date." : "All " + ok + " are up to date.", 7000);
}
async function dossier(name, team) {
  if (!S.search) return; if (S.job) { toast("One lookup at a time. This one is still running."); return; }
  const k = slug(name), ctl = new AbortController(); if (!k) return; S.job = { title: "Looking up " + name, total: 1, done: 0, now: { "Searching the web": "" }, ctl }; S.busy["p:" + k] = 1; drawJob(); render(); redrawDrawer();
  const base = team && S.d[team] && S.d[team].players.find(p => p.name === name);
  try {
    const { j, src } = await call("Today is " + iso() + ". Search the web for the athlete \"" + name + "\"" + (team ? ", " + T[team].full : "") + ", then reply with ONLY one JSON object: {\"name\":\"correct full name\",\"team\":\"one of " + TEAMS.map(t => t.id).join(", ") + " or null\",\"teamName\":\"...\",\"pos\":\"...\",\"role\":\"max 12 words\",\"summary\":\"2 or 3 sentences on their season and why people talk about them\",\"statline\":\"this season's main numbers\",\"stats\":[{\"label\":\"...\",\"value\":\"...\",\"rank\":\"4th in SEC or null\"}],\"ranks\":[{\"scope\":\"team|conference|league|all-time\",\"text\":\"...\"}],\"money\":\"contract or NIL valuation with source, or null\",\"sayThis\":[\"two smart lines to say about them\"]}. Give 4 to 8 stats, and cover as many of the four scopes as you can confirm. If no such athlete exists, reply {\"name\":null}.\n" + RULES + (base ? "\nWhat the fan already has: " + JSON.stringify(base) : ""), ctl.signal);
    if (!txt(j.name)) throw new Error("Couldn't find a player called " + name + ". Check the spelling.");
    const p = { name: base ? base.name : txt(j.name), team: T[j.team] ? j.team : team || null, pos: txt(j.pos), role: txt(j.role) || txt(j.teamName), summary: txt(j.summary), statline: txt(j.statline), stats: objs(j.stats), ranks: objs(j.ranks), money: txt(j.money), sayThis: strs(j.sayThis), sources: src.slice(0, 6).map(s => ({ title: txt(s.title), url: txt(s.url) })), updatedAt: iso() };
    await savePl(slug(p.name), p); S.pl[slug(p.name)] = p; S.trackDraft = "";
    S.job = null; drawJob(); delete S.busy["p:" + k]; render(true); const kk = (p.team || "") + "|" + p.name; if (!$("drawer").open || $("drawer").dataset.k.endsWith("|" + name)) { drawPlayer(kk); openD($("drawer")); }
  } catch (e) { toast(e && e.code === "cancelled" ? "Stopped." : oops(e), 6000); } finally { S.job = null; drawJob(); delete S.busy["p:" + k]; render(); redrawDrawer(); }
}
const redrawDrawer = () => { const d = $("drawer"); if (d.open && d.dataset.k) (d.dataset.k.startsWith("c:") ? drawCoach : drawPlayer)(d.dataset.k); };

/* ================= drawing ================= */
let toastT; function toast(s, ms) { const el = $("toast"); el.textContent = s; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), ms || 2600); }
function render(force) {
  const r = route(), a = document.activeElement;
  if (!force && a && a.matches && a.matches("#view input:not([type=checkbox])") && a.value) { S.dirty = true; renderNav(r); return; } // never pull a field from under someone typing
  S.dirty = false; seen = new Set(); renderNav(r); const v = $("view"), sc = [...v.querySelectorAll(".tabs,.scroller,.rings,.chips.one,.bxs")].map(e => e.scrollLeft), was = a && v.contains(a) ? a.id : "";
  const none = TEAMS.some(t => !t.x) && !Object.keys(S.d).length && r.v !== "setup" && r.v !== "league" && r.v !== "game" && r.v !== "more";
  v.innerHTML = none && r.v !== "ask" ? '<p class="loading">' + (S.failed ? "Your saved teams didn't load. Check your connection and reopen the page." : S.loaded ? "No teams saved yet." : "Loading your teams…") + "</p>" + (!S.loaded && !S.failed ? '<div class="skel" aria-hidden="true"><i></i><i></i><i></i></div>' : "") + (S.loaded && canUp() ? '<button class="btn go" data-act="refresh">Build my teams</button>' : "") : r.v === "team" ? (SETUP.simple() && !r.tab && !T[r.id].tour ? OWN.team(r) : vTeam(r)) : { today: SETUP.simple() ? OWN.today : vToday, teams: vTeams, explore: vExplore, games: vGames, players: vPlayers, ask: vAsk, college: () => COLLEGE.view(), league: () => OWN.league(r.id), game: () => BOX.view(r), more: () => OWN.more(), setup: () => OWN.setup() }[r.v]();
  [...v.querySelectorAll(".tabs,.scroller,.rings,.chips.one,.bxs")].forEach((e, i) => { if (sc[i]) e.scrollLeft = sc[i]; });
  v.querySelectorAll(SIDE).forEach(sideways);
  const cur = v.querySelector(".tabs [aria-current]"); if (cur) { const p = cur.parentNode; if (cur.offsetLeft + cur.offsetWidth > p.scrollLeft + p.clientWidth || cur.offsetLeft < p.scrollLeft) p.scrollLeft = cur.offsetLeft - 40; }
  v.querySelectorAll(SIDE).forEach(arrows);
  { const lt = r.v === "team" ? T[r.id] : r.v === "today" ? (leadPick() || {}).t : null, c = lt ? LOOK.accent(lt) : r.v === "college" ? "var(--gold)" : LOOK.dark() ? "#ff5a66" : "#c8102e"; document.body.style.setProperty("--ac", c); document.body.style.setProperty("--cta", lt ? LOOK.lightOf(lt).mid : "#c8102e"); }
  if (was && $(was)) $(was).focus({ preventScroll: true });
}
/* Sideways rows: swipe on touch; with a mouse, drag the row or use the arrow buttons, which show only while there is more that way. */
const SIDE = ".tabs,.scroller,.rings,.chips.one,.seg";
function sideways(e) {
  const w = document.createElement("div"), left = e.scrollLeft; w.className = "hs" + (e.matches(".tabs") ? " stick" : "") + (e.matches(".seg") ? " fit" : ""); e.before(w); w.append(e); e.scrollLeft = left;
  for (const [k, n] of [["l", "Scroll left"], ["r", "Scroll right"]]) { const b = document.createElement("button"); b.className = "hsb " + k; b.type = "button"; b.tabIndex = -1; b.setAttribute("aria-label", n); b.innerHTML = I.chev; b.hidden = true; b.onclick = () => e.scrollBy({ left: (k === "l" ? -.75 : .75) * e.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); w.append(b); }
  e.addEventListener("scroll", () => arrows(e), { passive: true });
}
function arrows(e) { const w = e.parentNode; if (!w || !w.matches(".hs")) return; w.querySelector(".l").hidden = e.scrollLeft < 4; w.querySelector(".r").hidden = e.scrollLeft > e.scrollWidth - e.clientWidth - 4; }
addEventListener("resize", () => document.querySelectorAll(".hs>:first-child").forEach(arrows));
document.fonts && document.fonts.ready.then(() => document.querySelectorAll(".hs>:first-child").forEach(arrows));
let drag = null, dragged = false;
document.addEventListener("pointerdown", e => { dragged = false; const el = e.pointerType === "mouse" && e.button === 0 && e.target.closest(SIDE); drag = el ? { el, x: e.clientX, s: el.scrollLeft } : null; });
document.addEventListener("pointermove", e => { if (!drag) return; if (!e.buttons) { endDrag(); return; } const dx = e.clientX - drag.x; if (!dragged && Math.abs(dx) < 7) return; dragged = true; drag.el.classList.add("dragging"); drag.el.scrollLeft = drag.s - dx; });
function endDrag() { if (drag) drag.el.classList.remove("dragging"); drag = null; }
document.addEventListener("pointerup", endDrag); document.addEventListener("pointercancel", endDrag);
document.addEventListener("click", e => { if (dragged) { dragged = false; e.preventDefault(); e.stopPropagation(); } }, true); // letting go of a drag must not open what is under it
document.addEventListener("dragstart", e => { if (e.target.closest && e.target.closest(SIDE)) e.preventDefault(); });
let lastR = null, hereK = location.hash, tapped = 0; const spots = {};
addEventListener("scroll", () => { if (location.hash === hereK) spots[hereK] = scrollY; }, { passive: true });
document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a,button"); tapped = a && a.matches(".bk") ? 0 : Date.now(); }, true);
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
addEventListener("hashchange", () => { const r = route(), same = lastR && r.v === "team" && lastR.v === "team" && r.id === lastR.id, back = Date.now() - tapped > 900; for (const d of ["story", "drawer"]) if ($(d).open) $(d).close();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, go = () => { render(true);
  if (same) { const tb = document.querySelector(".hs.stick"); if (tb && scrollY > tb.offsetTop) scrollTo(0, document.querySelector(".hero").offsetTop + document.querySelector(".hero").offsetHeight); } else scrollTo(0, back ? spots[location.hash] || 0 : 0); lastR = r; hereK = location.hash; }; if (document.startViewTransition && !calm && !same) { const v = document.startViewTransition(go); for (const k of ["ready", "finished"]) if (v[k]) v[k].catch(() => {}); } else go(); });
addEventListener("claude:export", e => { if ($("news") && S.newsAll) e.detail.setRows("#news", S.newsAll.map(({ t, n }) => ({ Team: t.full, Headline: txt(n.headline), Summary: txt(n.summary || n.why), Source: txt(n.source), Date: txt(n.date), Link: txt(n.url) }))); });

window.redraw = () => render();
/* ================= events ================= */
const ACT = {
  ...OWN.act, ...BOX.act, ...DIVE.act,
  theme(b) { LOOK.setTheme(b.dataset.k); render(true); },
  ...(window.COLLEGE ? COLLEGE.act : {}),
  skip(b, e) { e.preventDefault(); $("view").focus(); }, story() { S.story = 0; drawStory(); openD($("story")); }, storyat(b) { S.story = +b.dataset.i; drawStory(); openD($("story")); }, snext() { step(1); if (S.story > storyList().length) $("story").close(); }, sprev() { step(-1); }, closes() { $("story").close(); }, closed() { $("drawer").close(); },
  lg(b) { S.lg = b.dataset.k; render(); }, lgup(b) { refresh(["lg:" + b.dataset.k]); }, nf(b) { S.nf = b.dataset.k; S.nn = 10; render(); }, nmore() { S.nn += 10; render(); }, ex(b) { S.ex = b.dataset.k; if (route().v === "explore") render(); else location.hash = "explore"; },
  pickfirst() { drawPick(); openD($("drawer")); $("drawer").scrollTop = 0; }, first(b) { const a = new Set(firstIds()); a[b.checked ? "add" : "delete"](b.dataset.id); store.set("first", [...a]); render(); },
  dmore() { S.nd += 14; render(); }, seas(b) { S.seas[b.dataset.id] = b.dataset.k; render(); }, mon(b) { S.mon[b.dataset.s] = b.dataset.k; render(); },
  ctall(b) { const k = b.dataset.k; if (S.open.has(k)) S.open.delete(k); else S.open.add(k); render(); },
  fold(b) { const k = b.dataset.k, f = b.parentNode, o = !f.classList.contains("open"); S.open[o ? "add" : "delete"](k); f.classList.toggle("open", o); b.setAttribute("aria-expanded", o); f.querySelector(".fb").inert = !o; },
  sopen(b) { $("story").close(); location.hash = b.dataset.id; }, squiz() { $("story").close(); S.ex = "quiz"; if (route().v === "explore") render(); else location.hash = "explore"; },
  slisten() { speak(storyList().slice(S.story).map(t => t.id), true); }, listen(b) { speak([b.dataset.id]); },
  refresh() { const o = staleAll(); refresh(o.length ? o : TEAMS.map(t => t.id)); }, live(b) { refresh([b.dataset.id]); }, deep(b) { refresh([b.dataset.id], true); }, stopjob() { if (S.job) S.job.ctl.abort(); },
  auto(b) { store.set("auto", b.checked); if (b.checked) toast("On. Claude will look for new scores and news when you open the app."); },
  async copy(b) { try { await navigator.clipboard.writeText(b.dataset.s); toast("Copied"); } catch (_) { toast("Couldn't copy. Press and hold the text instead."); } },
  nextsay() { S.sayN++; render(); }, gseg(b) { S.nd = 7; S.games = b.dataset.k; render(); }, pf(b) { S.pf = b.dataset.k; render(); },
  gloss(b, e) { e.preventDefault(); const k = b.dataset.k; $("drawer").dataset.k = ""; $("drawer").innerHTML = '<div class="bar1"><span class="muted">What it means</span><button class="star" data-act="closed" aria-label="Close">' + I.close + "</button></div><h2>" + esc(k) + '</h2><p class="lede" style="margin-top:12px">' + esc(GLOSS[k]) + "</p>"; openD($("drawer")); },
  player(b, e) { e.preventDefault(); drawPlayer(b.dataset.k); openD($("drawer")); $("drawer").scrollTop = 0; },
  coach(b, e) { e.preventDefault(); drawCoach(b.dataset.k); openD($("drawer")); $("drawer").scrollTop = 0; },
  async star(b) { const { p, tr, name, t } = findPlayer(b.dataset.k), k = slug(name); try { if (tr) { await savePl(k, null); delete S.pl[k]; toast("Stopped tracking " + name); } else { const x = { name, team: t ? t.id : null }; await savePl(k, x); S.pl[k] = x; toast("Tracking " + name); } } catch (_) { toast("Couldn't save that. Try again."); } if (Object.keys(p).length > 1 && (T[b.dataset.k.split("|")[0]] || S.pl[k])) redrawDrawer(); else $("drawer").close(); render(); },
  dossier(b) { const { t, name } = findPlayer(b.dataset.k); dossier(name, t && t.id); },
  pick(b) { const z = S.quiz, q = z.qs[z.i]; z.pick = +b.dataset.i; if (q.o[z.pick] === q.a) z.right++; render(); }, quiznext() { const z = S.quiz; z.i++; z.pick = null; const sv = store.get("quiz") || {}, n = { day: z.day, qs: z.qs, i: z.i, right: z.right, streak: sv.streak || 0, last: sv.last }; if (z.i >= z.qs.length && sv.last !== iso()) { const y = new Date(); y.setDate(y.getDate() - 1); n.streak = sv.last === iso(y) ? (sv.streak || 0) + 1 : 1; n.last = iso(); } store.set("quiz", n); render(); },
  quizmore() { S.quiz = { day: iso(), qs: makeQuiz(iso() + Math.random()), i: 0, right: 0, pick: null }; render(); },
  preset(b) { ask(b.dataset.s); }, stopask() { if (S.asking) S.asking.abort(); }, clearchat() { S.chat = []; render(); }
};
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-act]"); if (b && ACT[b.dataset.act]) { ACT[b.dataset.act](b, e); return; } if (e.target === $("drawer")) $("drawer").close(); if (e.target === $("story")) $("story").close(); const a = e.target.closest && e.target.closest("dialog a[href^='#']"); if (a) a.closest("dialog").close(); });
document.addEventListener("submit", e => { e.preventDefault(); const f = e.target.dataset.form; if (f === "ask") { const v = $("askInput").value; $("askInput").blur(); ask(v); } if (f === "track") { const v = $("trackInput").value.trim(); if (v) { $("trackInput").blur(); dossier(v); } } });
document.addEventListener("input", e => { if (e.target.id === "askInput") { S.draft = e.target.value; seen = new Set(); $("look").innerHTML = lookupHtml(); } if (e.target.id === "trackInput") S.trackDraft = e.target.value; snap(); });
document.addEventListener("focusout", () => setTimeout(() => { if (S.dirty && !(document.activeElement && document.activeElement.matches("#view input"))) render(); }, 150));
for (const d of ["story", "drawer"]) $(d).addEventListener("close", () => { document.documentElement.style.overflow = ""; if (d === "story") { if (S.speaking && S.tts) S.tts.stop(); render(); } });
$("story").addEventListener("keydown", e => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowDown") { const b = $("story").querySelector(".body"); if (b.scrollHeight - b.clientHeight < 4) $("story").close(); } });
/* Swipe left for the next team, right for the last one, down to close. The card follows the finger (or the mouse). */
{
  const st = $("story"), calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches; let g = null, moving = false;
  const card1 = () => st.querySelector(".card1"), put = (x, y) => { const c = card1(); if (c) { c.style.transition = "none"; c.style.transform = y ? "translateY(" + y + "px) scale(" + Math.max(.86, 1 - y / 2600) + ")" : x ? "translateX(" + x + "px) rotate(" + x / 60 + "deg)" : ""; c.style.opacity = y ? Math.max(.35, 1 - y / 620) : 1; } };
  const glide = (x, y, then) => { const c = card1(); if (!c || calm()) { then && then(); return; } moving = true; c.style.transition = "transform .17s ease-out,opacity .17s"; c.style.transform = "translate(" + x + "px," + y + "px)"; if (x || y) c.style.opacity = ".2"; else c.style.opacity = 1; setTimeout(() => { moving = false; then && then(); }, 170); };
  const arrive = dir => { const c = card1(); if (!c || calm()) return; c.style.transition = "none"; c.style.transform = "translateX(" + dir * 90 + "px)"; c.style.opacity = ".3"; c.offsetWidth; glide(0, 0); };
  const down = (x, y, el) => { const b = st.querySelector(".body"); g = moving ? null : { x, y, t: Date.now(), ax: "", top: !b || !b.contains(el) || b.scrollTop <= 4 || b.scrollHeight - b.clientHeight < 90 }; };
  const move = (x, y) => { if (!g) return false; const dx = x - g.x, dy = y - g.y; if (!g.ax) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return false; g.ax = Math.abs(dx) > Math.abs(dy) ? "x" : dy > 0 && g.top ? "y" : "no"; } if (g.ax === "no") return false; if (g.ax === "x") put(S.story === 0 && dx > 0 ? dx / 4 : dx, 0); else put(0, Math.max(0, dy)); return true; };
  const up = (x, y) => { if (!g) return; const dx = x - g.x, dy = y - g.y, ax = g.ax, fast = Date.now() - g.t < 260; g = null; if (ax === "y") { if (dy > 110 || (fast && dy > 45)) glide(0, 500, () => st.close()); else glide(0, 0); } else if (ax === "x") { const n = dx < 0 ? 1 : -1, go = Math.abs(dx) > 70 || (fast && Math.abs(dx) > 35); if (!go || (n < 0 && S.story === 0)) glide(0, 0); else glide(-n * 380, 0, () => { if (n > 0 && S.story >= storyList().length) { st.close(); return; } step(n); arrive(n); }); } return ax === "x" || ax === "y"; };
  st.addEventListener("touchstart", e => { if (e.touches.length === 1) down(e.touches[0].clientX, e.touches[0].clientY, e.target); else g = null; }, { passive: true });
  st.addEventListener("touchmove", e => { if (move(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
  st.addEventListener("touchend", e => { const p = e.changedTouches[0]; if (up(p.clientX, p.clientY) && e.cancelable) e.preventDefault(); }); st.addEventListener("touchcancel", () => { if (g) { g = null; glide(0, 0); } });
  let held = false; st.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) { held = true; down(e.clientX, e.clientY, e.target); } });
  addEventListener("pointermove", e => { if (held && e.pointerType === "mouse" && move(e.clientX, e.clientY)) getSelection().removeAllRanges(); });
  addEventListener("pointerup", e => { if (held && e.pointerType === "mouse") { held = false; if (up(e.clientX, e.clientY)) dragged = true; } });
}
document.addEventListener("keydown", e => { if (e.key === "/" && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) { e.preventDefault(); location.hash = "ask"; setTimeout(() => $("askInput") && $("askInput").focus(), 60); } });

/* ================= what changed since the last visit ================= */
function sinceLast() {
  if (S.changes) return; const old = store.get("seen"), now = { _at: iso() }, out = []; if (old) S.lastVisit = typeof old._at === "string" ? old._at : iso();
  for (const t of TEAMS) { const d = S.d[t.id]; if (!d) continue; now[t.id] = { g: d.lastGame && d.lastGame.date, r: d.record, h: d.quickHits.map(q => slug(q.text)) }; const o = old && old[t.id]; if (o) out.push(...diff(t.id, { lastGame: { date: o.g }, quickHits: d.quickHits.filter(q => o.h.includes(slug(q.text))) }, d)); }
  S.changes = out; const put = () => store.set("seen", now); setTimeout(put, 15000); addEventListener("pagehide", put);
}

/* ================= start ================= */
const hot = window.claude && window.claude.hot, snap = () => { try { hot && hot.snapshot && hot.snapshot(() => ({ draft: S.draft, trackDraft: S.trackDraft, chat: S.chat.map(c => ({ q: c.q, a: c.a, src: c.src, err: c.err })), games: S.games, pf: S.pf })); } catch (_) {} };
function boot(prev) {
  if (isO(prev)) { for (const k of ["draft", "trackDraft", "games", "pf"]) if (typeof prev[k] === "string") S[k] = prev[k]; if (Array.isArray(prev.chat)) S.chat = objs(prev.chat); }
  lastR = route(); render(); snap();
  const use = n => { try { return window.claude && window.claude.use ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null); } catch (_) { return Promise.resolve(null); } };
  const slow = setTimeout(() => { if (!S.loaded) { S.failed = true; render(); } }, 15000);
  let autoDone = false; const auto = () => { if (autoDone || !S.loaded || !S.who || !canUp() || !store.get("auto")) return; autoDone = true; const o = staleAll(); if (o.length) refresh(o); };
  use("sample").then(async s => { if (!s) return; let l = null; try { l = await s.limits(); } catch (_) {} S.sample = s; S.search = !!(l && l.webSearch); render(); auto(); });
  use("user").then(async u => { let ok = true; if (u) try { ok = await u.canEdit() || await u.can("data.write") === true; } catch (_) {} S.who = true; if (!ok) { S.guest = true; S.pl = mine(); } render(); redrawDrawer(); auto(); });
  use("tts").then(t => { if (!t) return; S.tts = t; try { t.onState(({ state }) => { S.speaking = state === "speaking"; if ($("story").open) drawStory(); else render(); }); t.onLine(({ id }) => { if (id && $("story").open && storyList()[S.story] && storyList()[S.story].id !== id) { const i = storyList().findIndex(x => x.id === id); if (i >= 0) { S.story = i; drawStory(); } } }); } catch (_) {} render(); });
  use("db").then(db => { if (!db) { clearTimeout(slow); S.failed = true; render(); return; } S.db = db;
    db.collection("teams").onSnapshot(q => { clearTimeout(slow); for (const x of q.docs) { const d = clean(x.data()); if (d && !S.busy[d.id]) S.d[d.id] = d; } if (!q.docs.length && q.metadata && q.metadata.fromCache) return; S.loaded = true; S.failed = false; sinceLast(); render(); auto(); }, () => { clearTimeout(slow); if (!S.loaded) { S.failed = true; render(); } });
    db.collection("leagues").onSnapshot(q => { for (const x of q.docs) { const l = cleanLg(x.data()); if (l && !S.busy["lg:" + l.id]) S.lgs[l.id] = l; } render(); }, () => {});
    db.collection("players").onSnapshot(q => { if (S.guest) return; S.pl = {}; for (const x of q.docs) { const p = x.data(); if (isO(p) && txt(p.name)) S.pl[slug(p.name)] = p; } render(); redrawDrawer(); }, () => {}); });
}
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);

addEventListener("resize", () => { if ($("story") && $("story").open) fitStory(); });
