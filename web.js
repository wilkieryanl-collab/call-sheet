/* The web version's data: the daily sheets are files in data/. Nothing here can be changed by visitors;
   players they track stay on their own device. */
{
  const IDS = { teams: ["braves", "falcons", "hawks", "fsu-fb", "fsu-bb", "appstate-fb", "appstate-bb", "uga-fb", "uga-bb", "bama-fb", "bama-bb", "queens-bb", "pga", "atp", "wta"], leagues: ["league-nfl", "league-nba", "league-mlb", "league-cfb", "league-cbb", "league-pga", "league-tennis"], players: [] }; if (window.SETUP) IDS.teams = IDS.teams.filter(SETUP.has);
  const subs = [];
  const load = async (c, f, bad) => {
    const docs = (await Promise.all(IDS[c].map(id => fetch("data/" + id + ".json", { cache: "no-cache" }).then(r => r.ok ? r.json() : null).then(v => v && { id, data: () => v }).catch(() => null)))).filter(Boolean);
    if (!docs.length && IDS[c].length) { if (bad) bad(new Error("offline")); return; }
    f({ metadata: { fromCache: false }, docs });
  };
  const db = { collection: c => ({ onSnapshot(f, bad) { subs.push([c, f]); load(c, f, bad); return () => {}; } }), doc: () => ({ set: async () => {}, delete: async () => {} }) };
  window.claude = { use: async n => n === "db" ? db : n === "user" ? { canEdit: async () => false, can: async () => false } : null };
  window.reloadSheets = () => Promise.all(subs.map(([c, f]) => load(c, f)));
}
