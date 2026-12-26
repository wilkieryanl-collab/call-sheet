#!/usr/bin/env python3
"""Full season schedules with results, from ESPN's public feed, saved as `seasons` in each sheet.

  python3 tools/seasons.py             the twelve teams, plus tour winners from the last three weeks (run daily)
  python3 tools/seasons.py --tours 2026   rebuild one whole tour year (slow, only when a year ends)

Keeps the last finished season, the one being played and the next one. A season ESPN doesn't have yet
(such as next year's college football) keeps the games already saved in the sheet."""
import concurrent.futures as F, datetime as D, json, os, re, sys, urllib.request
from zoneinfo import ZoneInfo
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = "https://site.api.espn.com/apis/site/v2/sports/"; ET = ZoneInfo("America/New_York")
CF, CB = "football/college-football", "basketball/mens-college-basketball"
MAP = {"braves": ("baseball/mlb", 15), "falcons": ("football/nfl", 1), "hawks": ("basketball/nba", 1), "fsu-fb": (CF, 52), "fsu-bb": (CB, 52), "appstate-fb": (CF, 2026), "appstate-bb": (CB, 2026), "uga-fb": (CF, 61), "uga-bb": (CB, 61), "bama-fb": (CF, 333), "bama-bb": (CB, 333), "queens-bb": (CB, 2511)}
TOURS = {"pga": "golf/pga", "atp": "tennis/atp", "wta": "tennis/wta"}
# Tour-level women's events. ESPN mixes in the smaller 125-level ones without marking them.
WTA = r"brisbane|asb classic|hobart|adelaide|australian open|abu dhabi|transylvania|ostrava|qatar|dubai|atx|m.rida|bnp paribas open|miami open pres|charleston|colsanitas|linz|porsche|rouen|madrid open|bnl|lalla|strasbourg|roland|lib.ma|hsbc|berlin|nottingham|eastbourne|bad homburg|wimbledon|iasi|athens|hamburg|prague|citi dc|omnium|cincinnati|gnp seguros|us open|guadalajara|sp open|korea|singapore|china open|wuhan|ningbo|japan open|toray|guangzhou|hong kong|chennai|jiangxi|wta finals"
def get(p):
    for i in range(3):
        try: return json.load(urllib.request.urlopen(B + p, timeout=60))
        except Exception as e: err = e
    raise err
load = lambda n: json.load(open(f"{R}/data/{n}.json"))
def save(n, d): open(f"{R}/data/{n}.json", "w").write(json.dumps(d, indent=1) + ("\n" if open(f"{R}/data/{n}.json").read().endswith("\n") else ""))
clean = lambda o: {k: v for k, v in o.items() if v not in (None, "")}
def day(s, ok=True):
    t = D.datetime.fromisoformat(s.replace("Z", "+00:00")); return t.astimezone(ET) if ok else t
def note(c):
    n = ((c.get("notes") or [{}])[0].get("headline") or "").strip()
    n = re.sub(r"NCAA Men's Basketball Championship", "NCAA Tournament", n); n = re.sub(r"^T\. Rowe Price ", "", n); n = n.replace("College Football Playoff", "Playoff").replace("\u2014", "-")
    return n.replace(" - ", ", ")
def game(e, me, college):
    c = e["competitions"][0]; us = next(x for x in c["competitors"] if str(x["team"]["id"]) == str(me)); them = next(x for x in c["competitors"] if x is not us)
    st = c["status"]["type"]; tv = c.get("timeValid", True); t = day(e["date"], tv); v = c.get("venue") or {}; ad = v.get("address") or {}
    num = lambda x: x["score"].get("displayValue") if isinstance(x.get("score"), dict) else x.get("score")
    g = {"date": t.strftime("%Y-%m-%d"), "opponent": {"UL Monroe": "Louisiana-Monroe"}.get(them["team"]["location"], them["team"]["location"]) if college else them["team"]["displayName"], "homeAway": "neutral" if c.get("neutralSite") else us["homeAway"], "venue": v.get("fullName"), "city": ", ".join(x for x in (ad.get("city"), ad.get("state") or (ad.get("country") if ad.get("country") != "USA" else None)) if x), "note": note(c)}
    if (e.get("seasonType") or {}).get("type") == 3: g["post"] = True
    if st["completed"] and num(us) and num(them):
        a, b = float(num(us)), float(num(them)); g.update(result="W" if a > b else "L" if a < b else "T", score=f"{int(a)}-{int(b)}" + (f" ({x[1]})" if (x := re.search(r"/(\d*OT|\d+)$", st.get("shortDetail") or st.get("detail") or "")) else ""))
    elif re.search("POSTPONED|CANCEL", st["name"]): return None
    else:
        g["time"] = t.strftime("%-I:%M %p ET") if tv else None; g["tv"] = ", ".join(dict.fromkeys(b["media"]["shortName"] for b in c.get("broadcasts") or [] if b.get("media", {}).get("shortName")))
    return clean(g)
def team(n):
    lg, me = MAP[n]; y = D.datetime.now(ET).year; out = []
    for yr in (y - 1, y, y + 1):
        E, lab = [], None
        for ty in (2, 3):
            r = get(f"{lg}/teams/{me}/schedule?season={yr}&seasontype={ty}"); E += r.get("events") or []
            if r.get("events"): lab = lab or r["requestedSeason"]["displayName"]
        G = sorted({e["id"]: g for e in E if (g := game(e, me, "college" in lg))}.values(), key=lambda g: g["date"])
        if G: out.append({"label": lab, "games": G})
    today = D.datetime.now(ET).strftime("%Y-%m-%d"); d = load(n); old = d.get("seasons") or []
    for s in old: # a season ESPN doesn't have yet
        if s["label"] not in [x["label"] for x in out] and not any(g.get("result") for g in s["games"]): out.append(s)
    for s in out: # a game that never got a score wasn't played; ESPN leaves some behind
        s["games"] = [g for g in s["games"] if g.get("result") or not g.get("date") or g["date"] >= (D.date.fromisoformat(today) - D.timedelta(days=3)).isoformat()]
    out.sort(key=lambda s: s["label"]); done = [s for s in out if all(g.get("result") for g in s["games"])]
    out = [s for s in out if s not in done[:-1]]
    if len(out) < len([s for s in old if s in out or s["label"] in [x["label"] for x in out]]) or not out: raise RuntimeError("ESPN sent less than before")
    d["seasons"] = out; save(n, d)
    return n, [(s["label"], len(s["games"]), "-".join(str(sum(g.get("result") == k for g in s["games"])) for k in "WL"), sum(bool(g.get("post")) for g in s["games"])) for s in out]
def short(n):
    n = re.sub(r"\s+(presented|pres\.|powered|presentado|présenté) (by|por|par) .*", "", n, flags=re.I).strip()
    return {"Roland Garros": "French Open", "BNP Paribas Open": "BNP Paribas Open (Indian Wells)", "THE PLAYERS Championship": "The Players Championship", "THE CJ CUP Byron Nelson": "The CJ Cup Byron Nelson", "the Memorial Tournament": "The Memorial Tournament", "TOUR Championship": "Tour Championship", "Internazionali BNL d'Italia": "Italian Open", "Omnium Banque Nationale": "National Bank Open (Canada)", "ABN Amro Open": "Rotterdam Open", "US Open": "U.S. Open", "Nitto ATP Finals": "ATP Finals", "Abierto GNP Seguros": "Monterrey Open", "The HSBC Championships": "Queen's Club Championships", "HSBC Championships": "Queen's Club Championships"}.get(n, n)
def events(n, a, b):
    out, seen = [], set(); r = get(f"{TOURS[n]}/scoreboard?dates={a:%Y%m%d}-{b:%Y%m%d}&limit=200")
    for e in r.get("events") or []:
        nm = e["name"]
        if e["id"] in seen or "Q-School" in nm or "Next Gen" in nm or (n == "wta" and not re.search(WTA, nm, re.I)): continue
        seen.add(e["id"]); s, z = day(e["date"]), day(e.get("endDate") or e["date"]); o = {"date": s.strftime("%Y-%m-%d"), "endDate": z.strftime("%Y-%m-%d"), "name": short(nm), "city": (e.get("venue") or {}).get("displayName")}
        if n == "pga":
            c = e["competitions"][0]; L = sorted(c.get("competitors") or [], key=lambda x: x.get("order", 99)); st = e["status"]["type"]
            if "CANCEL" in st["name"]: o["note"] = "Canceled"
            elif st.get("completed") and L:
                w = next((x for x in L if x.get("winner")), L[0]); o["winner"] = (w.get("athlete") or w.get("team") or {}).get("displayName"); o["score"] = str(w.get("score")) if "Cup" not in nm else "-".join(str(x["score"]) for x in sorted(L, key=lambda x: x is not w)[:2])
        else:
            for g in e.get("groupings") or []:
                if g["grouping"]["slug"] != ("mens" if n == "atp" else "womens") + "-singles": continue
                for c in g["competitions"]:
                    w = [p for p in c["competitors"] if p.get("winner")]; l = [p for p in c["competitors"] if not p.get("winner")]
                    if (c.get("round") or {}).get("displayName") == "Final" and w and l and c["status"]["type"]["completed"]:
                        o.update(winner=w[0]["athlete"]["displayName"], over=l[0]["athlete"]["displayName"], endDate=day(c["date"]).strftime("%Y-%m-%d"), score=" ".join(f"{int(p['value'])}-{int(q['value'])}" for p, q in zip(w[0].get("linescores") or [], l[0].get("linescores") or [])))
            if not o.get("winner"): continue
            if e.get("major"): o["kind"] = "Major"
        out.append(clean(o))
    return out
words = lambda s: {w for w in re.findall(r"[a-z]{4,}", (s or "").lower())} - {"open", "tour", "championship", "championships", "tennis", "international", "classic", "presented", "cup"}
def tours(year=None):
    now = D.datetime.now(ET)
    for n in TOURS:
        try:
            d = load(n)
            if year:
                Q = [(D.date(year, m, 1), D.date(year, m + 1, 1) - D.timedelta(1) if m < 12 else D.date(year, 12, 31)) for m in range(1, 13)]
                G = {}
                for L in F.ThreadPoolExecutor(3).map(lambda q: events(n, *q), Q):
                    for x in L: G[(x["name"], x["date"])] = x
                S = [s for s in d.get("seasons") or [] if s["label"] != str(year)]; S.append({"label": str(year), "games": sorted(G.values(), key=lambda x: (x["endDate"], x["name"]))}); d["seasons"] = sorted(S, key=lambda s: s["label"])[-2:]; k = len(G)
            else:
                k = 0
                for x in events(n, (now - D.timedelta(21)).date(), now.date()):
                    for r in d.get("schedule") or []:
                        z = r.get("endDate") or r.get("date")
                        if x.get("winner") and z and abs((D.date.fromisoformat(z) - D.date.fromisoformat(x["endDate"])).days) <= 4 and (words(x["name"]) & words(r.get("name")) or words(x.get("city")) & words(r.get("city") or r.get("location"))): r.update({q: x[q] for q in ("winner", "score", "over") if x.get(q)}); k += 1
            save(n, d); print(n, k, "events")
        except Exception as e: print(f"{n}: kept as it was ({e})")
if __name__ == "__main__":
    if "--tours" in sys.argv: tours(int(sys.argv[-1]))
    else:
        def safe(n):
            try: return team(n)
            except Exception as e: return n, f"kept as it was ({e})"
        for r in F.ThreadPoolExecutor(4).map(safe, MAP): print(*r)
        tours()
