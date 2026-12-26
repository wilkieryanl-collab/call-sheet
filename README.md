# Bloodlines Sports

Live scores and quick catch-ups for the Braves, Falcons, Hawks, Florida State, App State, Georgia, the PGA Tour and pro tennis.

- `index.html`, `app.js`, `app.css`: the app. `web.js` loads the sheets, `live.js` lays ESPN's live feed over them, `sw.js` keeps a copy for when there's no signal.
- `data/`: one sheet per team and league, refreshed once a day (see `UPDATE.md`).
- `tools/`: checks to run before any change goes live.

Not affiliated with ESPN or any team or league.
