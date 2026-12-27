// Opens every page of the app at phone and desktop size and fails on any error, blank page or sideways overflow.
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const R = path.join(__dirname, ".."), TY = { ".css": "text/css", ".js": "text/javascript", ".html": "text/html", ".json": "application/json", ".png": "image/png" };
const s = http.createServer((q, r) => { const f = path.join(R, path.normalize(decodeURIComponent(q.url.split(/[?#]/)[0])).replace(/\/$/, "/index.html")); if (!f.startsWith(R) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TY[path.extname(f)] || "text/plain" }); r.end(fs.readFileSync(f)); }).listen(0, async () => {
  const b = await chromium.launch(), bad = []; let n = 0;
  await Promise.all([390, 1280].map(async w => {
    const c = await b.newContext({ viewport: { width: w, height: 844 }, serviceWorkers: "block" }), p = await c.newPage(); await c.addInitScript(v => localStorage.setItem("callsheet.setup", JSON.stringify(v)), process.env.OWN ? { v: 1, kind: "own", teams: ["nfl_3", "mlb_15", "nhl_7", "epl_359", "cfb_61", "wcbb_41"], leagues: ["nba", "f1", "pga"], view: process.env.VIEW || "full" } : { v: 1, kind: "bloodlines", teams: [], leagues: [], view: process.env.VIEW || "full" }); let at = "start"; p.on("pageerror", e => bad.push(w + " " + at + ": " + e.message));
    await p.route("https://site.api.espn.com/**", r => r.abort()); await p.goto("http://localhost:" + s.address().port + "/"); await p.waitForFunction(() => Object.keys(S.d).length >= TEAMS.filter(t => !t.x).length && COLLEGE.state.cfb, null, { timeout: 15000 }).catch(() => bad.push("not every sheet loaded"));
    for (const h of await p.evaluate(() => ["today", "games", "explore", "players", "ask", "more", "setup", "game-nba-1", ...Object.keys(SETUP.LG).map(k => "league-" + k), "college", ...["fb-playoff", "fb-bowls", "fb-top25", "bb-games", "bb-conf", "bb-ncaa", "bb-top25"].map(k => "college-" + k), ...TEAMS.flatMap(t => [t.id, ...Object.keys(tabsOf(t)).map(k => t.id + "-" + k)])])) {
      at = h; n++; await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(60);
      const x = await p.evaluate(() => ({ t: document.getElementById("view").innerText, o: document.documentElement.scrollWidth - innerWidth }));
      if (x.t.length < 60 && !/ESPN/.test(x.t) && h !== "ask" && h !== "players") bad.push(w + " " + h + ": nearly empty"); if (/undefined|\[object|NaN/.test(x.t)) bad.push(w + " " + h + ": stray text"); if (x.o > 1) bad.push(w + " " + h + ": " + x.o + "px too wide");
    }
  }));
  await b.close(); s.close(); console.log(bad.length ? bad.join("\n") : n + " pages look right."); process.exit(bad.length ? 1 : 0);
});
