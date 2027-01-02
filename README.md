# Bloodlines Sports

Live scores and quick catch-ups for the Braves, Falcons, Hawks, Florida State, App State, Georgia, the PGA Tour and pro tennis.

- `index.html`, `app.js`, `app.css`: the app. `web.js` loads the sheets, `live.js` lays ESPN's live feed over them, `setup.js` holds which teams and leagues someone picked and how much they want to see (on their own device only), `own.js` and `own.css` the welcome, tour, simple view, settings and every league and team page, `dive.js` the deep pages (Roster, Recruiting, Coaches & pay, In the pros) for any team whose sheet has a `deep` section, `teams.js` and `teams2.js` the team lists, `sw.js` keeps a copy for when there's no signal.
- `data/`: one sheet per team and league, refreshed once a day (see `UPDATE.md`).
- `tools/`: checks to run before any change goes live.

Not affiliated with ESPN or any team or league.

`box.js` is the box score page for any game (`#game-<league>-<ESPN event id>`), live every 15 seconds. It also freshens the daily write-ups from the last game's and next game's pages: by itself after a new result, and for every team when someone taps Refresh.
