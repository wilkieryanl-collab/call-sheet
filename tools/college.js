#!/usr/bin/env node
/* Saves data/college.json: every bowl and playoff game, the polls, yesterday to tomorrow in college basketball, and the latest
   conference tournaments and NCAA tournament. Run daily: node tools/college.js
   A finished March is kept from the saved file. --march fetches it again (about a minute). */
const { execFile } = require("child_process"), fs = require("fs"), path = require("path"), C = require("../college.js");
const F = path.join(__dirname, "../data/college.json"), B = "https://site.api.espn.com/apis/site/v2/sports/";
const get = p => new Promise((ok, no) => execFile("curl", ["-sf", "--compressed", "--retry", "3", "--max-time", "60", B + p], { maxBuffer: 1 << 28 }, (e, o) => { try { if (e) throw e; ok(JSON.parse(o)); } catch (x) { no(new Error("ESPN didn't answer for " + p + ": " + x.message)); } }));
const pool = async (L, n, f) => { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < L.length) { const k = i++; out[k] = await f(L[k]); } })); return out; };
const day = d => get(C.BB + "/scoreboard?dates=" + C.compact(d) + "&groups=50&limit=400").then(C.readAll);
const span = (a, b) => { const o = []; for (let d = a; d <= b; d = C.shift(d, 1)) o.push(d); return o; };
(async () => {
  const now = C.etDay(Date.now()), Y = +now.slice(0, 4), old = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F)) : {}, o2 = old.cbb || {}, all = process.argv.includes("--march");
  const [fb, fr, br, ds] = await Promise.all([get(C.FB + "/scoreboard?groups=80&limit=200"), get(C.FB + "/rankings"), get(C.BB + "/rankings"), pool([-1, 0, 1].map(n => C.shift(now, n)), 3, async d => [d, await day(d)])]);
  const games = C.readAll(fb).sort((a, b) => (a.d + (a.t || "~")) < (b.d + (b.t || "~")) ? -1 : 1), keep = (n, o) => n.length ? n : o || [];
  const yr = now.slice(5) >= "03-01" ? Y : Y - 1, need = all || !o2.conf || !o2.ncaa || o2.conf.year !== yr || o2.ncaa.year !== yr || (now.slice(5) >= "03-01" && now.slice(5) <= "04-12");
  let conf = o2.conf, ncaa = o2.ncaa;
  if (need) { const G = (await pool(span(yr + "-02-27", yr + "-04-10").filter(d => d <= C.shift(now, 14)), 6, day)).flat(), a = G.filter(C.isConf), b = G.filter(C.isNcaa); if (a.length) conf = { year: yr, games: a }; if (b.length) ncaa = { year: yr, games: b }; }
  for (const x of [conf, ncaa]) if (x && x.year < Y || now.slice(5) > "04-20") for (const g of x ? x.games : []) for (const s of [g.a, g.b]) delete s.rec;
  const out = { updatedAt: now, cfb: { post: (fb.season || {}).type === 3, games: keep(games, (old.cfb || {}).games), polls: keep(C.polls(fr), (old.cfb || {}).polls) }, cbb: { polls: keep(C.polls(br), o2.polls), days: Object.fromEntries(ds), conf, ncaa } };
  fs.writeFileSync(F, JSON.stringify(out) + "\n");
  console.log("football " + out.cfb.games.length + ", polls " + out.cfb.polls.length + "+" + out.cbb.polls.length + ", basketball " + ds.map(x => x[0] + ": " + x[1].length).join(", ") + ", conference tournaments " + (conf ? conf.year + ": " + conf.games.length : "none") + ", NCAA " + (ncaa ? ncaa.year + ": " + ncaa.games.length : "none"));
})().catch(e => { console.error(e.message + "\ndata/college.json was left as it was."); process.exit(1); });
