/* The deep dive: a signee-by-signee class, the whole roster, every coach and every pro.
   A team gets these pages only when its sheet has a `deep` section. Every other team is drawn as before. */
window.DIVE = (() => {
  const of = t => { const d = t && S.d[t.id]; return d && isO(d.deep) ? d.deep : null; }, sel = (k, v) => (S.dp || {})[k] || v;
  const tabs = t => of(t) ? { sched: TABS.sched, game: TABS.game, ranks: TABS.ranks, players: "Roster", class: "Recruiting", money: "Coaches & pay", pros: "In the pros", future: TABS.future } : TABS;
  const P = s => txt(s) ? "<p>" + rich(s) + "</p>" : "", small = s => txt(s) ? '<p class="muted small dpn">' + esc(s) + "</p>" : "", ul = a => strs(a).length ? '<ul class="dpl">' + strs(a).map(x => "<li>" + rich(x) + "</li>").join("") + "</ul>" : "";
  const block = (h, b) => b ? '<div class="dpb"><h4>' + esc(h) + "</h4>" + b + "</div>" : "", tag = (s, k) => txt(s) ? '<span class="tagk ' + (k || "") + '">' + esc(s) + "</span>" : "";
  const tiles = a => Array.isArray(a) && a.length ? '<dl class="tiles dpt">' + a.map(x => "<div><dt>" + esc(x[1]) + "</dt><dd>" + esc(x[0]) + "</dd></div>").join("") + "</dl>" : "";
  const chips = (k, all, cur) => '<div class="chips one dpc">' + all.map(x => '<button data-act="dp" data-s="' + esc(k) + '" data-k="' + esc(x[0]) + '" aria-pressed="' + (cur === x[0]) + '">' + esc(x[1]) + (x[2] != null ? ' <span class="muted">' + x[2] + "</span>" : "") + "</button>").join("") + "</div>";
  const star = n => '<span class="dps" role="img" aria-label="' + n + ' stars"><b>' + "★".repeat(n) + "</b>" + "★".repeat(5 - n) + "</span>", srcs = a => objs(a).filter(x => url(x.url)).length ? '<div class="srcs sec">' + objs(a).filter(x => url(x.url)).map(x => '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title) + "</a>").join("") + "</div>" : "";
  const row = (k, head, body) => "<li>" + fold(k, head, '<div class="dpx">' + body + "</div>", "dpr") + "</li>", list = L => '<ul class="nws dpu">' + L.join("") + "</ul>";

  /* ---------- the signing class ---------- */
  const OFF = /Quarter|Running|Wide|Tight|Offensive/, DEFN = /Defensive|Edge|Line(backer)/;
  function signee(t, x) {
    return row("dc:" + t.id + slug(x.name), '<span class="dph"><span class="dp1"><b class="nh">' + esc(x.name) + '</b><span class="muted">' + esc(x.pos) + "</span>" + star(num(x.stars) || 0) + '</span><span class="muted small">' + esc(joinDot([x.hometown, x.school])) + '</span><span class="small">' + esc(x.top) + "</span>" + (x.flip || /right away/.test(x.when) ? '<span class="dpg">' + (x.flip ? tag("Flipped from " + x.flip) : "") + (/right away/.test(x.when) ? tag("Could play right away", "nxt") : "") + "</span>" : "") + "</span>",
      '<p class="lede">' + rich(x.story) + "</p>" + '<div class="dp2"><div>' + block("How he fits at " + t.nm, P(x.gap)) + block("His first year", "<p><b>" + esc(x.when) + ".</b> " + rich(x.year1) + "</p>") + block("How he got here", P(x.commit)) + "</div><div>" + block("In high school".replace("high school", /College/.test(x.school) ? "junior college" : "high school"), ul(x.hs)) + block("Honors", ul(x.honors)) + block("Where he ranks", ul(x.ranks)) + "</div></div>"
      + kv([["Hometown", x.hometown || "Not confirmed"], [/College/.test(x.school) ? "Came from" : "High school", x.school], ["Size", x.size], ["Chosen over", x.over], ["Once committed to", [x.early, x.flip].filter(Boolean).join(", then ")]]) + srcOf(x));
  }
  function tabClass(t, d) {
    const c = of(t).class; if (!isO(c)) return gapNote(t, "No signing class saved yet."); const R = objs(c.rows), f = sel("class", "all"), F = { all: () => 1, off: x => OFF.test(x.group), def: x => !OFF.test(x.group), flip: x => x.flip, now: x => /right away/.test(x.when), push: x => /push/.test(x.when) }, n = k => R.filter(F[k]).length, L = R.filter(F[f] || F.all), g = [...new Set(L.map(x => x.group))], by = sel("classby", "rank");
    const ORD = ["Quarterback", "Running back", "Wide receiver", "Tight end", "Offensive line", "Defensive line", "Edge rusher", "Linebacker", "Defensive back"]; g.sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b));
    return '<p class="lede sec">' + rich(c.headline) + "</p>" + tiles(c.facts) + small(c.note) + small(c.how)
      + '<div class="cols">' + "<div>" + sec("What went right", card(ul(c.strengths))) + "</div><div>" + sec("Where it's thin", card(ul(c.holes))) + "</div></div>"
      + sec("All " + R.length + " signees", '<p class="muted small">Tap a name for his story, stats, rankings and how he fits.</p>' + chips("class", [["all", "Everyone", n("all")], ["off", "Offense", n("off")], ["def", "Defense", n("def")], ["flip", "Flipped", n("flip")], ["now", "Could play right away", n("now")], ["push", "Could push for time", n("push")]], f)
        + '<div class="seg dpseg" role="group" aria-label="Sort">' + [["rank", "By ranking"], ["pos", "By position"]].map(x => '<button data-act="dp" data-s="classby" data-k="' + x[0] + '" aria-pressed="' + (by === x[0]) + '">' + x[1] + "</button>").join("") + "</div>"
        + (by === "pos" ? g.map(k => '<h3 class="subh">' + esc(k) + "</h3>" + list(L.filter(x => x.group === k).map(x => signee(t, x)))).join("") : list(L.map(x => signee(t, x)))))
      + '<div class="cols"><div>' + sec("The ones who got away", card('<ul class="list">' + objs(c.misses).map(x => "<li><b>" + esc(x.name) + '</b> <span class="muted">' + esc(x.pos) + "</span><br>" + rich(x.text) + "</li>").join("") + "</ul>")) + "</div><div>" + sec("What's next", card(P(c.next))) + "</div></div>"
      + '<div class="sec">' + small(c.disclaimer) + small(c.asOf && "Checked " + fd(c.asOf) + ".") + "</div>" + srcs(c.sources);
  }

  /* ---------- the whole roster ---------- */
  const OC = { out: "bad", portal: "bad", draft: "mid", maybe: "mid", sen: "mid", back: "good" };
  function man(t, w, x) {
    const c = contractOf(t, x.name), v = '<span class="dpo ' + (OC[x.out] || "") + '"><i></i>' + esc(w[x.out]) + "</span>", more = x.role || x.stats || x.next;
    const head = '<span class="dph"><span class="dp1"><b class="nh">' + esc(x.name) + '</b><span class="muted small">' + esc(joinDot([x.job, x.cls])) + "</span></span>" + (x.stats ? '<span class="small">' + esc(x.stats) + "</span>" : "") + v + "</span>";
    return more ? row("dr:" + t.id + slug(x.name), head, P(x.role) + (x.next ? block("Next year", P(x.next)) : "") + kv([["From", x.home], ["Size", x.size], ["Number", x.no], ["Seasons left after this", x.left], ["NIL value", c && c.salary && c.salary.replace(/ NIL valuation/, "")], ["Money source", c && c.salary && c.source]])) : '<li class="dpq"><span><b>' + esc(x.name) + '</b> <span class="muted small">' + esc(joinDot([x.pos, x.cls, x.home])) + "</span></span></li>";
  }
  function roster(t, d) {
    const r = of(t).roster; if (!isO(r)) return ""; const G = objs(r.groups), f = sel("ros", "all"), w = isO(r.words) ? r.words : {}, all = G.flatMap(g => objs(g.rows)), cnt = k => all.filter(x => k.includes(x.out)).length, key = x => f === "all" || f === x.name;
    return sec("The whole roster", '<p class="muted small">' + all.length + " players. Tap a name for his role and what's next for him.</p>"
      + chips("ros", [["all", "Everyone"], ...G.map(g => [g.name, g.name])], f)
      + '<dl class="tiles dpt"><div><dt>out of college seasons or transferring</dt><dd>' + cnt(["out", "portal"]) + "</dd></div><div><dt>have an NFL decision to make</dt><dd>" + cnt(["draft"]) + "</dd></div><div><dt>more seniors who may leave</dt><dd>" + cnt(["maybe", "sen"]) + "</dd></div><div><dt>can return in 2027</dt><dd>" + cnt(["back"]) + "</dd></div></dl>" + small(r.elig)
      + G.filter(key).map(g => { const R = objs(g.rows), m = R.filter(x => x.role || x.stats), q = R.filter(x => !(x.role || x.stats)), k = "dq:" + t.id + slug(g.name), o = S.open.has(k); return '<h3 class="subh dpsh">' + esc(g.name) + "</h3>" + P(g.text) + list(m.map(x => man(t, w, x))) + (q.length ? (o ? '<ul class="nws dpu">' + q.map(x => man(t, w, x)).join("") + "</ul>" : "") + '<button class="btn sm dpm" data-act="ctall" data-k="' + k + '">' + (o ? "Hide" : "Show") + " " + q.length + " more who have not recorded a stat</button>" : ""); }).join("") + small(r.note));
  }
  const players = (t, d) => sec("Players to know", '<div class="pls">' + d.players.map(p => plCard(t, p)).join("") + "</div>") + roster(t, d) + '<p class="sec"><a class="more" href="' + href(t.id, "pros") + '">Former players now in the pros' + I.chev + "</a></p>";

  /* ---------- coaches ---------- */
  function staff(t, d) {
    const s = of(t).staff; if (!isO(s)) return ""; const c = d.coach || {}, pay = n => objs(c.staff).find(x => nkey(x.name) === nkey(n)) || (nkey(c.name) === nkey(n) ? c : {});
    return (objs(s.change).length ? sec("What changes next year", card('<ul class="list">' + objs(s.change).map(x => "<li><b>" + esc(x.title) + "</b><br>" + rich(x.text) + "</li>").join("") + "</ul>")) : "")
      + sec("Coaching staff", '<p class="muted small">Tap a coach for his results, recruiting and what comes next.</p>' + list(objs(s.rows).map(x => { const p = pay(x.name); return row("ds:" + t.id + slug(x.name), '<span class="dph"><span class="dp1"><b class="nh">' + esc(x.name) + "</b>" + (x.tag ? tag(x.tag, "nxt") : "") + '</span><span class="muted small">' + esc(p.role || p.title) + '</span><span class="small"><b>' + esc(p.salary || "Pay not public") + "</b>" + (p.salary && p.source ? ' <span class="muted">' + esc(p.source) + "</span>" : "") + "</span></span>",
        block("This season", P(x.unit)) + block("Path here", P(x.path)) + block("Recruiting", P(x.recruit)) + block("What's next", P(x.next)) + kv([["Contract", p.contract], ["Good to know", p.note]]) + '<p><button class="btn sm" data-act="coach" data-k="' + esc("c:" + t.id + "|" + x.name) + '">Full career and pay' + I.chev + "</button></p>"); })) + small(s.note));
  }

  /* ---------- the pros ---------- */
  const MK = { Star: "good", Strong: "good", Solid: "good", "Up and down": "mid", Learning: "mid", Hurt: "bad", Suspended: "bad" };
  function tabPros(t, d) {
    const p = of(t).pros; if (!isO(p)) return gapNote(t, "No pros saved yet."); const G = objs(p.groups), pa = d.proAlumni ? objs(d.proAlumni.rows) : [], n = G.reduce((a, g) => a + objs(g.rows).length, 0), f = sel("pros", "all");
    const sal = x => pa.find(y => nkey(y.name) === nkey(x.name)) || {};
    return '<p class="lede sec">' + rich(p.headline || n + " former Bulldogs are with NFL teams.") + "</p>" + tiles(p.top) + chips("pros", [["all", "Everyone", n], ...G.map(g => [g.name, g.name, objs(g.rows).length])], f)
      + G.filter(g => f === "all" || f === g.name).map(g => sec(g.name, '<p class="muted small">' + esc(g.text) + '</p><ul class="nws dpu">' + objs(g.rows).map(x => { const y = sal(x); return '<li class="dpp"><span class="dph"><span class="dp1"><b class="nh">' + esc(x.name) + '</b><span class="muted">' + esc(joinDot([x.pos, x.team])) + "</span></span>" + (x.stats ? '<span class="dpv">' + esc(x.stats) + "</span>" : "") + (x.how ? '<span class="dpw">' + rich(x.how) + "</span>" : "") + (y.salary ? '<span class="muted small">' + esc(y.salary + (y.source ? " (" + y.source + ")" : "")) + "</span>" : "") + "</span>" + (x.mark && g.name !== "Practice squads" ? '<span class="dpo ' + (MK[x.mark] || "") + '"><i></i>' + esc(x.mark) + "</span>" : "") + "</li>"; }).join("") + "</ul>")).join("")
      + small(joinDot([p.note, p.asOf && "Stats through " + fd(p.asOf)]));
  }
  const body = (t, tab) => !of(t) ? null : ({ players, class: tabClass, pros: tabPros })[tab] || null;
  return { of, tabs, body, staff, act: { dp(b) { (S.dp ||= {})[b.dataset.s] = b.dataset.k; render(); } } };
})();
