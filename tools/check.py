#!/usr/bin/env python3
"""Checks every daily sheet before it goes live. Exits 1 if anything is wrong."""
import json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEAMS = "braves falcons hawks fsu-fb fsu-bb appstate-fb appstate-bb uga-fb uga-bb bama-fb bama-bb queens-bb pga atp wta".split()
LEAGUES = "nfl nba mlb cfb cbb pga tennis".split()
bad = []
def walk(v, path=""):
    if isinstance(v, dict):
        for k, x in v.items(): yield from walk(x, f"{path}.{k}")
    elif isinstance(v, list):
        for i, x in enumerate(v): yield from walk(x, f"{path}[{i}]")
    else: yield path, v
def old(name):
    r = subprocess.run(["git", "-C", R, "show", f"HEAD:data/{name}.json"], capture_output=True, text=True)
    try: return json.loads(r.stdout)
    except ValueError: return None
def load(name):
    try: return json.load(open(f"{R}/data/{name}.json"))
    except (OSError, ValueError) as e: bad.append(f"{name}: can't be read ({e})")
for n in TEAMS + ["league-" + k for k in LEAGUES]:
    d = load(n)
    if d is None: continue
    if n.startswith("league-"):
        if d.get("id") != n[7:]: bad.append(f"{n}: wrong id")
        if not d.get("summary") or len(d.get("items") or []) < 3: bad.append(f"{n}: summary or items missing")
    else:
        if d.get("id") != n: bad.append(f"{n}: wrong id")
        for k in ["tldr", "updatedAt"]:
            if not d.get(k): bad.append(f"{n}: {k} missing")
        for k in ["quickHits", "sayThis", "schedule", "players", "news"]:
            if not isinstance(d.get(k), list): bad.append(f"{n}: {k} is not a list")
        if len(d.get("quickHits") or []) < 3: bad.append(f"{n}: fewer than 3 quick hits")
    for p, v in walk(d):
        if isinstance(v, str):
            if "\u2014" in v: bad.append(f"{n}{p}: em dash")
            if re.search(r"(\.date|Date|updatedAt|asOf)$", p) and v and not re.match(r"^\d{4}-\d{2}-\d{2}$", v): bad.append(f"{n}{p}: bad date {v!r}")
            if re.search(r"(url|Url)$", p) and v and not v.startswith("https://"): bad.append(f"{n}{p}: link is not https")
    o = old(n)
    if o:
        for k, v in o.items():
            w = d.get(k)
            if isinstance(v, list) and len(v) >= 6 and k not in ("news", "sources", "quickHits", "dates") and len(w or []) < len(v) * .7: bad.append(f"{n}: {k} shrank from {len(v)} to {len(w or [])}")
            if v and k in ("coach", "contracts", "proAlumni", "players", "money", "teamStats", "standings", "people") and not w: bad.append(f"{n}: {k} was lost")
for n in TEAMS:
    d, o = load(n), old(n); p = (d or {}).get("people") or {}; q = (o or {}).get("people") or {}
    for k in ("players", "coaches"):
        if len(p.get(k) or {}) < .85 * len(q.get(k) or {}): bad.append(f"{n}: people.{k} shrank from {len(q[k])} to {len(p.get(k) or {})}")
    have = {re.sub("[^a-z]", "", x.lower()) for x in (p.get("coaches") or {})}
    c = (d or {}).get("coach") or {}
    if c.get("name") and re.sub("[^a-z]", "", c["name"].lower()) not in have: bad.append(f"{n}: the head coach {c['name']} has no profile in people.coaches")
for n in TEAMS:
    d, o = load(n) or {}, old(n) or {}; S = {s["label"]: s["games"] for s in d.get("seasons") or []}
    if o.get("seasons") and not S: bad.append(f"{n}: the season schedules were lost")
    for s in o.get("seasons") or []:
        if s["label"] in S and len(S[s["label"]]) < .9 * len(s["games"]): bad.append(f"{n}: the {s['label']} schedule shrank from {len(s['games'])} to {len(S[s['label']])}")
col = load("college") or {}
if len((col.get("cfb") or {}).get("games") or []) < 5: bad.append("college: the football games are missing")
for k in ("conf", "ncaa"):
    if len((((col.get("cbb") or {}).get(k)) or {}).get("games") or []) < 5: bad.append(f"college: the {k} tournament games are missing")
print("\n".join(bad) if bad else "All sheets look right.")
sys.exit(bool(bad))
