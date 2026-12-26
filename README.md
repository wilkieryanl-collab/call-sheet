# Bloodlines Sports

Live scores and quick catch-ups for the Braves, Falcons, Hawks, Florida State, App State, Georgia, the PGA Tour and pro tennis.

- `index.html`, `app.js`, `app.css`: the app. `web.js` loads the sheets, `live.js` lays ESPN's live feed over them, `setup.js` holds which teams and leagues someone picked and how much they want to see (on their own device only), `own.js` and `own.css` the welcome, tour, simple view, settings and every league and team page, `teams.js` and `teams2.js` the team lists, `sw.js` keeps a copy for when there's no signal.
- `data/`: one sheet per team and league, refreshed once a day (see `UPDATE.md`).
- `tools/`: checks to run before any change goes live.

Not affiliated with ESPN or any team or league.
