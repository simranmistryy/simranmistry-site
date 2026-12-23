# simranmistry.com

Personal site for Simran Mistry — Senior PM @ Spotnana + lifestyle/fashion creator.
Static site (blush/burgundy "liquid glass" design). No build step — plain HTML, served as-is.

## Pages
- `index.html` — Home
- `work.html` — Work (product/PM projects)
- `content.html` — Content / media kit
- `portfolio.html` — Portfolio (events, shoots, notes, playlists, maps, travel)
- `shop.html` — Shop ("The Archive")
- `travel/` — The Travel Log (index + one page per country)

Shared runtime + styles: `support.js`, `reveal.js`, `image-slot.js`, `styles.css`, `tokens/`.
Images live in `assets/` and `uploads/`.

## Updating content (articles, projects, posts)
Edit the relevant `*.html` file directly, or ask Claude to do it. A few times a month is expected.

## Auto-updating stats (social analytics)
The rolling social numbers on the media kit are **managed data**, not hand-typed:
- Current values live in `stats/stats.json`.
- Each number on the page is wrapped like `<span data-stat="ig_followers">3,352</span>`.
- `python3 stats/apply_stats.py` pushes `stats.json` values into every page (idempotent).

The weekly refresh: pull live IG/TikTok numbers → update `stats/stats.json` → run `apply_stats.py` → deploy.

Managed keys are `ig_followers`, `tt_followers`, and `er_ig` (average IG engagement rate by reach).
Follower counts appear in **two** places — the hero pills near the top of `content.html` and the
Platforms & Analytics section lower down — so both share the same `data-stat` key and
`apply_stats.py` keeps them in sync.

**Editorial numbers are NOT auto-managed** — the TikTok and Instagram best-post heroes, FYP %,
all-time highlight cards, and "Top posts" captions come from native app analytics and are edited
by hand in `content.html`.

## Travel log
One page per country (`travel/<country>.html`), one chapter per city. `travel/data.js` holds what you
write: per city, `photos` (mixed into the top carousel), `letter` (your letter to the city), `trips`
(when / days / season / stay / notes) and `map.url` (the shared Google Maps list).
The places live in `travel/guides/<city>.js`: categories of `{ name, area, note, addr, lat, lng }`,
plus `star: true` for the carousel and, optionally, `mine: true/false` to split "been" from "next time".
Photos go in `travel/photos/<country>/`. To add a country: add its block to `data.js`, add a guide
file, and copy `travel/germany.html` to `travel/<slug>.html` (change `data-country` and the guide
script lines). Map previews are view-only (Leaflet + Esri tiles); clicking opens the Google Maps list.

## Deploy
Hosted on Netlify, connected to this repo — every push auto-deploys. Custom domain: simranmistry.com.
