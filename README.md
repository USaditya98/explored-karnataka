# Explored Karnataka

An installable web app (PWA) that colours in every taluk, village and Bengaluru ward of Karnataka you visit.
It is plain HTML, CSS and JavaScript with static data files: no build step and no server code.

**Live site:** https://usaditya98.github.io/explored-karnataka/

## Using the app

- **Home.** The app opens on a Home screen: a progress ring (districts and taluks explored, with the percentage of Karnataka in the middle), your daily-puzzle streak, today's challenge, the nearest tourist place you have not been to (measured from your location, map spot or last visit), and tiles for passport stamps, badges, the weekly challenge and the map. Tap the app title any time to come back. **Settings > Start screen** switches the app to open on the map instead.
- **Map.** It starts empty. Open **Layers** (the stack icon): the top shows five quick views (None, Districts, Taluks, Villages, Places, Progress) and two jump buttons (Whole state, Bengaluru). **More views** has the rest (Hoblis, Wards, District places, Taluk places, Fog, History eras, Terrain, River explorer, Rivers, Forests, Mountains). **Style** has presets (Default, Soft, Bold, Fine, Mono, Blueprint) and, under *Customise*, colours, line thickness (0.4x to 3x), soft edges, border strength and solid, dashed or dotted lines. **More options** keeps place themes, names only, jump to a district, saving a district offline, and ticking layers one by one. The choice is saved on the device.
- **Map puzzle.** The **Game** tab (middle of the bottom bar). *Jigsaw*: drag the pieces to where they belong (Karnataka's 31 districts, a district's taluks, a taluk's hoblis, a hobli's villages, every village of a taluk, or every village of a whole district; for the last two you choose 20, 40 or 60 loose pieces and the smaller villages come already in place), at four difficulties: Easy (outlines shown), Medium (outer shape only), Hard (pieces start turned and flipped; use the Left / Right / Flip buttons, tap a piece to turn it, the mouse wheel, or the keyboard: Q / ← turn left, E / R / → turn right, F flip left-right, V flip top-bottom, hold Shift with a turn key or the wheel for small 15° turns, N / Tab next piece, P / Shift+Tab previous piece, H hint, ? shows the list, Esc closes) and Expert (no shape, only a frame, no names while dragging, and the biggest piece is placed first). Hold a piece and **twist with a second finger** to turn it to any angle (Shift with the wheel or a turn key gives 15° steps on a computer; a piece fits when it is within a few degrees of upright). **Zoom** with the + / − buttons, pinch, Ctrl + wheel or the + / − keys, drag empty space to move around, and the view slides when you carry a piece to the edge. The pieces fly out into the tray, sparks burst where a piece lands, the shared border lights up and says who it joined when two areas meet, a wave runs over the finished map and the stars pop in on the result card. Jigsaws are scored (difficulty multiplier, time, slip-ups and hints), and an unfinished puzzle is saved so you can continue it from Explore > Puzzle. *Name it*: ten rounds naming the highlighted area. *Find it*: ten rounds tapping a named area on the map. Two more rounds: *Where is it?* (ten famous places, tap where each is; within 10 km scores 100 and the points fall with distance) and *Rivers* (a river lights up, pick its name from four). A **weekly challenge** gives everyone the same ten places for the week; share the score to compare, since the app has no server and keeps no global leaderboard. There is also a **daily challenge** (the same jigsaw for everyone on a given date, with a day streak), a result card with stars, share and next level, vibration feedback, and seven puzzle badges. Best times and scores are saved on the device.
  **Names only** switches label one level each (District, Taluk, Hobli, Village, Ward) and nothing else adds names.
- **Install.** A *How to install* card sits at the top of Settings (steps for iPhone, Android and computers, the one for your device first; hidden once the app is installed). On iPhone the header also shows an **Install** button with the same steps; on Android and desktop Chrome it installs in one tap when the browser allows.
- **Themes.** **Settings > Theme** has nine: Forest (Western Ghats green with gold, the default), Karnataka (red and yellow), Water (blues), Hills (misty indigo with sunrise orange), Wildlife (tiger orange and bark brown), Heritage (sandstone with temple maroon), Coffee (Coorg brown with plantation green), Coast (sea teal and sunset pink) and Temple (deep purple with marigold). A theme recolours the header, buttons, tab bar, district borders, explored places, the game, badge celebrations, the badge medals and the share cards, and it is remembered on the device. Each has a small illustrated scene (Forest ridges and trees, Karnataka's Gol Gumbaz, Water with a coracle, Hills at sunrise, Wildlife elephants, Heritage pillars, Coffee terraces and a cup, Coast palms and a sailboat, Temple gopuram with a marigold garland), shown in the theme picker and behind the progress ring on Home. Each follows the device's light or dark setting.
- **Light or dark.** **Settings > Light or dark** has Auto (follows your phone), Light and Dark. Every theme has both a light and a dark version, and every screen, including the Explorer tools, follows the choice.
- **Badges.** Each new badge gets a full-screen celebration (medal, rays, sparkles and confetti); several earned at once are shown one after another.
- **Feel.** Pages fade in, sheets slide up (pull one down by its handle to close it), the map glides when you zoom to a place or use the + / − buttons, the bottom bar has a sliding highlight, and buttons give a small press. Everything switches off when the device asks for reduced motion.
- **Mark a place.** Double-tap a village or ward on the map (a single tap opens its details), or tap a place and
  choose *Mark as visited*, use the pin button ("I was here") to tap the map, or
  use the arrow button for a GPS trip (live tracking, importing a GPS track, or a simulated trip).
- **Passport.** **Visited > My passport** is a book you flip through (swipe, tap the page edges, or use the arrows): a cover, then six pages with one slot per district. The first time you visit a district it gets an ink stamp with its shape, the date of your first visit and how many places you have there, and a polaroid of your earliest photo there if you took one. Unvisited districts show a dashed outline. The **Taluks** switch shows one page per district with a slot for each of its taluks (a jump menu takes you to a district). A new district or taluk also drops a stamp on screen when you mark it. **Share page** saves or shares the page as an image. Stamps use the colours of your theme.
- **Fog of war.** Open **Layers > Fog** (or the Fog tile on Home). Karnataka sits under dark, cloudy fog tinted with your theme. Every place you visit lifts it in a soft circle (taluks and wards lift their whole shape plus a halo), the new circle grows open when you mark a place, and a counter shows how much of the fog you have cleared; toasts mark 1, 2, 5, 10, 25, 50 and 75 percent. **Settings > Fog clears** changes the circle size and **Fog darkness** changes how thick it is. The percentage is an estimate that adds up the circles, so overlapping areas count twice.
- **Taste of Karnataka.** Open it from the Home tile. Every district has its signature sweets, snacks, dishes and drinks (74 in all, from Mysore pak and Dharwad pedha to Pandi curry and Udupi masala dosa). Tick each one when you have tried it; finishing a district earns a *Taste stamp*. The passport has a **Food** page set with one slot per district and a stamp for every dish you have tried, and stamped districts in the Districts pages show a small *TASTE 2/3* tag. Six food badges (First bite, Foodie, Gourmand, Full plate, Sweet tooth, Thirst quencher). Your ticks are included in the backup file.
- **Explorer tools.** Tiles on Home open one screen with tabs: Type, Compass, Hills, Match, Speak, Here, Trail, Pack, Plan, Offline and Print.
  - *Type*: the app reads which kinds of place you have explored (beaches, waterfalls, forts, temples, wildlife, lakes, cities) and gives you a type: Coast Hugger, Ghat Wanderer, Heritage Hunter, Plains Pilgrim, Wild Tracker, Water Chaser or City Slicker. A Wrapped-style card shows your totals, your top kinds, the place farthest from Bengaluru and your most visited district, in your theme colours, and can be shared as an image. It needs at least 3 places.
  - *Compass*: a big arrow points at the nearest unexplored place using your phone's compass and GPS, with the distance, and turns to the theme accent colour when you face it. Hold the phone flat. It only points: to have places marked as you walk, use live tracking on the map. On a computer (no compass) it points relative to north from your last visit.
  - *Hills*: lists the known hills, peaks, treks and hill stations within 120 km (about 80 are in the app), with distance and direction, each with an arrow that turns as you turn the phone. The hill you are facing is highlighted and named. It has no heights and cannot tell whether a hill is hidden behind another, so it gives direction, not an identification of a view. It uses the same compass and GPS as the Compass tab and works with no signal.
  - *Trail* (also the "Hiker's trail kit" tile on Home): a **turn-back time** worked out from sunset at your position (sunrise and sunset are calculated on the phone, good to a few minutes), the time you say the walk down takes and a 30-minute margin, with an in-app reminder; **trail recording** that saves a point about every 15 metres, with **Take me back** pointing an arrow back along your own path (it moves on as you reach each point, and skips ahead if you cut a corner), plus a keep-screen-on option and a red "Recording trail" chip while it runs; a **before-you-go checklist** that keeps your ticks; and offline **tips and tricks** (if you are lost, rescue signals, finding direction without a compass, saving battery, water and weather, animals). Recording and reminders need the app open, so lower the brightness rather than closing it, and set a phone alarm as well.
  - *Pack* (also a button in Trail): a packing list for six kinds of trip (monsoon trek, dry-season trek, beach weekend, temple tour, wildlife safari, hill-station stay). Each has a short Karnataka tip, a list in groups that you tick off, and a trip-length stepper (1 to 10 days) that changes the clothing counts. A progress bar shows how much is packed, you can add and remove your own items, share the list as text, or untick everything. Ticks and your own items are kept on the phone, separately for each trip type.
  - *Plan* (also the "Trip planner" tile at the top of Home): choose a start (your location or a town), the month you travel, how many hours you will drive in a day, how long you stay at each stop, and what the roads are like. Search for places to add (up to 20), or use **Unexplored, near the start** and **Along my route** (unexplored places within about 12 km of the legs of your route). **Order for the shortest route** reorders the stops, then the plan is split into days with distance and driving time for each leg. A stop is flagged *not ideal* when the travel month is outside the best months in the app's notes. Share the plan as text, or open the packing list. Road distance is estimated as 1.35 times the straight line and time from the speed you pick, so treat it as a guide, not a map route. The trip is kept on the phone.
  - *Offline* (also the "No signal or weak GPS" tile on Home): a checklist of what is saved on the phone for no-signal use: the app and map, village names, and each district in your trip plan or around your last position. **Save what is missing** downloads the rest (use wifi). It also has no-signal tips: GPS works without internet or a SIM, airplane mode with location on saves battery, and text messages often get through when data does not. Where GPS is weak, the **Here** tab shows the signal quality (good, fair or weak, with the accuracy in metres), a **Weak GPS?** card to pick the nearest town or village you can read on a sign (used as your position for up to 12 hours by Here, Compass, Trail and the trip planner, until you tap *Back to GPS*), and tips for getting a better fix.
  - *Print* (a button in Plan): a printable A4 route map of the trip. It draws the districts, rivers, highways with their numbers, railways and towns, a latitude and longitude grid, a scale bar, a north arrow and a small Karnataka inset, with your stops numbered and coloured by day and a table of distances, times and coordinates below. Choose *Zoom to route* or *Whole of Karnataka*, and *Full colour* or *Light ink*. **Print or save as PDF** opens the print window; **Save as picture** makes a PNG that works with no signal. Lines between stops are straight, showing the order, not the road.
  - *Match*: **Share link** makes a short link holding only a tick list of your districts, taluks and places and an optional first name (no photos, no account, nothing uploaded). Opening a friend's link, or pasting it, shows how much your maps overlap, who has been where, and places each of you should visit next. Both phones need the same version of the places list.
  - *Speak*: a dialect atlas for Bengaluru and Old Mysuru, Dharwad and Belagavi, Kalaburagi and Bidar, and Mangaluru and Udupi, with three or four phrases each (How are you, Thank you, Where is the bus stand) in Kannada script, a Latin spelling, and a speaker button that reads them out (it needs a Kannada voice in your phone's text-to-speech settings). The phrases are from general knowledge and have not been checked by native speakers. Kodava, Havyaka and Konkani are not included yet.
- **Where am I.** The wide tile at the top of Home (and the *Here* tab of Explorer tools) says where you are in words: the nearest village (or the nearest town if village names are not saved yet), then taluk and district, with your GPS coordinates and accuracy. GPS needs no internet, and the last fix is saved so you still see where you were if the signal drops. **Save village names** downloads the village list once (about 3 MB) so it also names villages with no signal. Below it, a **rescue message** (place, coordinates, time, a map link, and phone battery where the phone reports it, plus an optional note) can be sent by **Text it** (opens your messaging app, optionally to a number you save on the phone), **Share** or **Copy**. Nothing is sent unless you press a button. **Call 112** dials the emergency number. It does not replace a guide, a paper map or telling someone your route.
- **Send backup to Google Drive (no setup).** In **Settings > Backup & restore**, **Send backup to Google Drive** opens your phone's share list with the backup file (places, photos, trips, packing list and settings): choose Drive. To restore on another phone, tap **Restore from backup file** and pick the file from Drive; it merges with what is there. On a computer, or a browser that cannot share files, it downloads the file and you upload it at drive.google.com yourself. It does not need a Google client ID.
- **Cloud sync.** **Settings > Cloud sync** copies your visits, photos, trips, packing list, checklist and settings to a hidden app folder in your own Google Drive (only this app can open it; nothing goes to any other server, and Google's sign-in script is loaded only when you tap the button). Tap **Sync now** on each phone: places and photos from either phone are merged and nothing is overwritten (deleting a place on one phone does not delete it on the other); the trip, checklist and settings use the latest synced copy unless you changed them on this phone since the last sync. Google asks you to confirm about once an hour. **One-time setup:** in Google Cloud Console create a project, turn on the Google Drive API, set up the OAuth consent screen (External, add yourself as a test user), create an OAuth client ID of type Web application with the app's address (for example https://usaditya98.github.io) as an authorised JavaScript origin, then paste the client ID in Settings > Cloud sync > How this works. To give everyone the same setup, put the client ID in the GCID constant in index.html. Backup files are now version 5 and also carry these settings; older files still restore.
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
- **Settings** (sliders icon in the header; tap it again to go back):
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
| `food.json` | Taste of Karnataka: 74 signature dishes and drinks, 2 to 4 per district, with Kannada names and a one-line note. Compiled for this app from well-known regional specialities; some entries are regional staples more than exclusive to the district, so please report mistakes |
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
