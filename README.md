# Explored Karnataka

An installable web app (PWA) that colours in every taluk, village and Bengaluru ward of Karnataka you visit.
It is plain HTML, CSS and JavaScript with static data files: no build step and no server code.

**Live site:** https://usaditya98.github.io/explored-karnataka/

## Using the app

- **Map.** It starts empty. Open **Layers** (the stack icon): the top shows five quick views (None, Districts, Taluks, Villages, Places, Progress) and two jump buttons (Whole state, Bengaluru). **More views** has the rest (Hoblis, Wards, District places, Taluk places, Fog, History eras, Terrain, River explorer, Rivers, Forests, Mountains). **Style** has presets (Default, Soft, Bold, Fine, Mono, Blueprint) and, under *Customise*, colours, line thickness (0.4x to 3x), soft edges, border strength and solid, dashed or dotted lines. **More options** keeps place themes, names only, jump to a district, saving a district offline, and ticking layers one by one. The choice is saved on the device.
- **Map puzzle.** The **Game** tab (middle of the bottom bar). *Jigsaw*: drag the pieces to where they belong (Karnataka's 31 districts, a district's taluks, a taluk's hoblis, a hobli's villages, every village of a taluk, or every village of a whole district; for the last two you choose 20, 40 or 60 loose pieces and the smaller villages come already in place), at four difficulties: Easy (outlines shown), Medium (outer shape only), Hard (pieces start turned and flipped; use the Left / Right / Flip buttons, tap a piece to turn it, the mouse wheel, or the keyboard: Q / ← turn left, E / R / → turn right, F flip left-right, V flip top-bottom, hold Shift with a turn key or the wheel for small 15° turns, N / Tab next piece, P / Shift+Tab previous piece, H hint, ? shows the list, Esc closes) and Expert (no shape, only a frame, no names while dragging, and the biggest piece is placed first). Hold a piece and **twist with a second finger** to turn it to any angle (Shift with the wheel or a turn key gives 15° steps on a computer; a piece fits when it is within a few degrees of upright). **Zoom** with the + / − buttons, pinch, Ctrl + wheel or the + / − keys, drag empty space to move around, and the view slides when you carry a piece to the edge. The pieces fly out into the tray, sparks burst where a piece lands, the shared border lights up and says who it joined when two areas meet, a wave runs over the finished map and the stars pop in on the result card. Jigsaws are scored (difficulty multiplier, time, slip-ups and hints), and an unfinished puzzle is saved so you can continue it from Explore > Puzzle. *Name it*: ten rounds naming the highlighted area. *Find it*: ten rounds tapping a named area on the map. There is also a **daily challenge** (the same jigsaw for everyone on a given date, with a day streak), a result card with stars, share and next level, vibration feedback, and six puzzle badges. Best times and scores are saved on the device.
  **Names only** switches label one level each (District, Taluk, Hobli, Village, Ward) and nothing else adds names.
- **Install.** A *How to install* card sits at the top of Settings (steps for iPhone, Android and computers, the one for your device first; hidden once the app is installed). On iPhone the header also shows an **Install** button with the same steps; on Android and desktop Chrome it installs in one tap when the browser allows.
- **Themes.** **Settings > Theme** has six: Forest (Western Ghats green with gold, the default), Karnataka (red and yellow), Water (blues), Hills (misty indigo with sunrise orange), Wildlife (tiger orange and bark brown) and Heritage (sandstone with temple maroon). A theme recolours the header, buttons, tab bar, district borders, explored places, the game, badge celebrations and the share cards, and it is remembered on the device. Each follows the device's light or dark setting.
- **Badges.** Each new badge gets a full-screen celebration (medal, rays, sparkles and confetti); several earned at once are shown one after another.
- **Feel.** Pages fade in, sheets slide up (pull one down by its handle to close it), the map glides when you zoom to a place or use the + / − buttons, the bottom bar has a sliding highlight, and buttons give a small press. Everything switches off when the device asks for reduced motion.
- **Mark a place.** Double-tap a village or ward on the map (a single tap opens its details), or tap a place and
  choose *Mark as visited*, use the pin button ("I was here") to tap the map, or
  use the arrow button for a GPS trip (live tracking, importing a GPS track, or a simulated trip).
- **Explore** has four tabs:
  - *For you* ranks about 550 tourist places by season, distance and how much new ground they add.
  - *Near me* lists unvisited places, untouched taluks and villages within 25 to 200 km, and shows them on the map.
  - *Collections* groups places into 16 illustrated themes (temples, waterfalls, forts, beaches, hill stations and more) or by district. Each district has a card, a profile sheet (history, food, heritage, nature, best time to visit) and taluk pages with their own pictures.
  - Tap **Select** in a collection to pick several places and mark them all visited at once (with a date you choose), add them to *My list*, or add them to another collection.
  - Make your own collections with **＋ New collection**: name it, pick an icon, then search for places, taluks, wards or villages to add. You can rename, remove places, show the collection on the map, or delete it.
  - *My list* is your bucket list: tap ★ on any place to add it.
- **Visited** lists your places by date and by district. Its *Journal* tab keeps a visit date, notes and up to 8 photos
  for each place. **Badges** has achievements.
- **Share my map** makes a progress card in post (4:5) or story (9:16) size to share or save.
- **Settings** (sliders icon in the header):
  - *Require a photo to mark a place visited* (off by default)
  - Show or hide GPS trips on the map, fog darkness, pin size
  - **My trips**: show, replay or delete each recorded trip
  - Notifications: trip alerts while tracking, and a once-a-day season tip
  - **Backup & restore**: download a backup file (visits, journal, photos, trips, your list, your own collections), restore from a file or pasted text,
    and an automatic backup (or just a reminder) after every 10, 25 or 50 new places
  - Clear all data (with undo until you reload)

Your visits are stored only in your browser (localStorage and IndexedDB). Nothing is sent to a server, so
**download a backup now and then**; clearing browser data or switching phones starts you from zero.

## Run it on your computer

Any static file server works. With Node installed, from this folder:

```
npx http-server . -p 8000 -c-1
```

then open http://localhost:8000. Opening `index.html` straight from disk does not work because the browser
blocks the data files. GPS, install and offline mode need `https://` or `localhost`.

## Publish updates

The site is served by GitHub Pages from the `main` branch. To publish a change:

```
git add -A
git commit -m "Describe the change"
git push
```

Pages rebuilds in about a minute. The service worker (`sw.js`) shows saved data straight away and refreshes it in
the background; when a data file has changed, the app tells the user to reload. To force every phone to drop its
saved copy, change the cache names at the top of `sw.js` (`ka-shell-v3`, `ka-data-v2`).

## Files

| File | What it is |
| --- | --- |
| `index.html` | the whole app (UI, map, logic) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | offline support and install |
| `ka.json` | district, taluk and Bengaluru ward boundaries |
| `v/t*.json`, `vindex.json` | village boundaries by taluk, and the search index |
| `hobli.json`, `gindex.json` | hoblis and gram panchayats |
| `elevation.json` | Terrain heights on a 0.1 degree grid (about 11 km), from Open-Meteo, for elevation, contours and slope |
| `riverdb.json` | River explorer: 30 major rivers with course, districts, taluks, tributaries, flow direction and notes. Computed from the river lines in `rivers.json`; source and end notes are hand-written |
| `riverfeat.json` | 45 dams, reservoirs and waterfalls on the explorer rivers, with positions (from OpenStreetMap) |
| `rivervil.json` | About 3,500 villages within 2 km of the explorer rivers, in order from the source (picked from the village points in `vindex.json`) |
| `badgedata.json` | What the river, peak and history badges count: villages on river banks, villages near the five highest peaks, and the tourist places each era page lists |
| `eras.json` | 27 history periods: approximate district shading, capitals, sites, trade routes |
| `base.json`, `rivers.json`, `forests.json`, `protected.json`, `mountains.json`, `roads.json` | base map layers |
| `taluk_detail.json`, `ward_full.json` | detailed boundaries for the coordinates export |

## Data sources and credits

- Boundaries: Government of India LGD / Bharat Maps (2023 data, districts renamed to 2025 names), shared openly by
  ramSeraph and DataMeet. Bengaluru wards: BBMP 2022 map with 243 wards (the 369-ward map of November 2025 is not
  included yet). Population: 2011 census, where it matches the village.
- Roads: © OpenStreetMap contributors, available under the Open Database Licence (ODbL), simplified for this app.
- Dams and waterfalls on the river explorer: OpenStreetMap contributors (ODbL), queried in December 2026 and filtered to named features near the rivers.
- Terrain heights: Open-Meteo elevation service (SRTM-based), sampled on a 0.1 degree grid. Peak heights are rounded published figures.
- Tourist places came from a Karnataka places sheet and were located using OpenStreetMap; some pins are approximate (see review-places.csv). Descriptions, district profiles and best-season notes were compiled for this app; please report mistakes.
