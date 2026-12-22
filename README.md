# Explored Karnataka

An installable web app (PWA) that colours in every taluk, village and Bengaluru ward of Karnataka you visit.
It is plain HTML, CSS and JavaScript with static data files: no build step and no server code.

**Live site:** https://usaditya98.github.io/explored-karnataka/

**User guide (with screenshots):** https://usaditya98.github.io/explored-karnataka/docs/ . The source is [docs/USER-GUIDE.md](docs/USER-GUIDE.md); after editing it run `node docs/build.js` to rebuild the page. The build also copies the theme palettes out of `index.html`, so the guide wears whichever theme the app is using (read from the app's saved settings).

## Using the app

For a complete step-by-step guide to every feature, see the [user guide](docs/USER-GUIDE.md). The app also has **Tutorials** (Home, and Settings > Help): 31 short guided walkthroughs, each with its own illustration, one per feature, that ring the real buttons and work offline, plus a **?** button in every Explorer tool. In the app the guide opens inside the app itself, with no internet needed: a **User guide** row on Home (in both layouts) and a button in **Settings > Help**. The service worker saves it (list in `docs/files.json`, written by `node docs/build.js`). The list below is the short version.


- **Home.** The app opens on a Home screen: a progress ring (districts and taluks explored, with the percentage of Karnataka in the middle), your daily-puzzle streak, today's challenge, the nearest tourist place you have not been to (measured from your location, map spot or last visit), and tiles for passport stamps, badges, the weekly challenge and the map. Tap the app title any time to come back. **Settings > Start screen** switches the app to open on the map instead.
- **Free and Pro.** The map, visits, trip planner, safety tools and backup are free; the 3D map, travel book, posters and more unlock with a Pro code.
- **Travel book.** A printable A4 book of your trips: a cover, your map, and a chapter for each district with dates, notes and photos, for one year or all time.
- **My Karnataka poster.** A printable A4 poster of where you have been: visited areas coloured in, your own photos beside the map, in Modern, Treasure map or Anime looks.
- **Treasure map and Anime tourist print.** The printable route map has two more looks besides Modern: Treasure map (old parchment with a torn edge, sepia ink, waves, a compass rose, a dotted trail and a red X on the last stop) and Anime tourist (pastel illustrated map with trees, mountains, clouds, boats and balloon pins).
- **Anime theme and map style.** A free Anime theme (sakura pink, ink violet, an illustrated scene) and an Anime map style preset (ink outlines, a cel shadow under the land, screentone sky, cream land, drifting blossom petals). Choosing the theme turns the map style on while the map is still on Default.
- **Map.** It starts empty. Open **Layers** (the stack icon): the top shows five quick views (None, Districts, Taluks, Villages, Places, Progress) and two jump buttons (Whole state, Bengaluru). **More views** has the rest (Hoblis, Wards, District places, Taluk places, Fog, History eras, Terrain, River explorer, Rivers, Forests, Mountains). **Style** has presets (Default, Soft, Bold, Fine, Mono, Blueprint) and, under *Customise*, colours, line thickness (0.4x to 3x), soft edges, border strength and solid, dashed or dotted lines. **More options** keeps place themes, names only, jump to a district, saving a district offline, and ticking layers one by one. The choice is saved on the device.
- **Map puzzle.** **Rewards** tab, **Map puzzles** (also Home, Today's challenge). *Jigsaw*: drag the pieces to where they belong (Karnataka's 31 districts, a district's taluks, a taluk's hoblis, a hobli's villages, every village of a taluk, or every village of a whole district; for the last two you choose 20, 40 or 60 loose pieces and the smaller villages come already in place), at four difficulties: Easy (outlines shown), Medium (outer shape only), Hard (pieces start turned and flipped; use the Left / Right / Flip buttons, tap a piece to turn it, the mouse wheel, or the keyboard: Q / ← turn left, E / R / → turn right, F flip left-right, V flip top-bottom, hold Shift with a turn key or the wheel for small 15° turns, N / Tab next piece, P / Shift+Tab previous piece, H hint, ? shows the list, Esc closes) and Expert (no shape, only a frame, no names while dragging, and the biggest piece is placed first). Hold a piece and **twist with a second finger** to turn it to any angle (Shift with the wheel or a turn key gives 15° steps on a computer; a piece fits when it is within a few degrees of upright). **Zoom** with the + / − buttons, pinch, Ctrl + wheel or the + / − keys, drag empty space to move around, and the view slides when you carry a piece to the edge. The pieces fly out into the tray, sparks burst where a piece lands, the shared border lights up and says who it joined when two areas meet, a wave runs over the finished map and the stars pop in on the result card. Jigsaws are scored (difficulty multiplier, time, slip-ups and hints), and an unfinished puzzle is saved so you can continue it from Explore > Puzzle. *Name it*: ten rounds naming the highlighted area. *Find it*: ten rounds tapping a named area on the map. Two more rounds: *Where is it?* (ten famous places, tap where each is; within 10 km scores 100 and the points fall with distance) and *Rivers* (a river lights up, pick its name from four). A **weekly challenge** gives everyone the same ten places for the week; share the score to compare, since the app has no server and keeps no global leaderboard. There is also a **daily challenge** (the same jigsaw for everyone on a given date, with a day streak), a result card with stars, share and next level, vibration feedback, and seven puzzle badges. Best times and scores are saved on the device.
  **Names only** switches label one level each (District, Taluk, Hobli, Village, Ward) and nothing else adds names.
- **Install.** A *How to install* card sits at the top of Settings (steps for iPhone, Android and computers, the one for your device first; hidden once the app is installed). On iPhone the header also shows an **Install** button with the same steps; on Android and desktop Chrome it installs in one tap when the browser allows.
- **Themes.** **Settings > Theme** has nine: Forest (Western Ghats green with gold, the default), Karnataka (red and yellow), Water (blues), Hills (misty indigo with sunrise orange), Wildlife (tiger orange and bark brown), Heritage (sandstone with temple maroon), Coffee (Coorg brown with plantation green), Coast (sea teal and sunset pink) and Temple (deep purple with marigold). A theme recolours the header, buttons, tab bar, district borders, explored places, the game, badge celebrations, the badge medals and the share cards, and it is remembered on the device. Each has a small illustrated scene (Forest ridges and trees, Karnataka's Gol Gumbaz, Water with a coracle, Hills at sunrise, Wildlife elephants, Heritage pillars, Coffee terraces and a cup, Coast palms and a sailboat, Temple gopuram with a marigold garland), shown in the theme picker and behind the progress ring on Home. Each follows the device's light or dark setting.
- **Navigation.** The phone's Back button or swipe-back now steps back one screen at a time: it closes an open sheet, Explorer tools, Passport or puzzle first, then goes back through the tabs you visited, and only leaves the app from the first screen. A **Home** button sits first in the bottom bar. **Swipe left or right** to move between tabs (not on the map), screens slide in the direction you are going, a back arrow closes Explorer tools, Passport, the guide and Settings, and tapping the open tab scrolls it to the top. The Explorer tool tabs show all at once in two rows instead of scrolling sideways.
- **Layout.** **Settings > Layout** has Minimal (the default) and Full. Minimal gives a short Home (progress circle, Mark a visit, nearest place, Trips) with everything else under All features in four groups, and flat cards with thin lines instead of shadows and gradients, a plain header, underlined tabs in the Explorer tools, and no theme picture behind the progress ring. Full keeps the big tiles, gradients and the picture. Nothing is removed in either: every tool is on Home in both, and the Explorer tool tabs now run in the order Plan, Wallet, Pack, Print, Here, Trail, Offline, Compass, Hills, Type, Match, Speak. The choice syncs with your other settings.
- **Light or dark.** **Settings > Light or dark** has Auto (follows your phone), Light and Dark. Every theme has both a light and a dark version, and every screen, including the Explorer tools, follows the choice.
- **Profile.** Name, home town, picture colour or a photo, and your numbers, from the picture on Home or the first row in Settings. Stored locally and included in backups; the name shows on the poster share cards.
- **3D terrain.** The cube button on the map opens a WebGL relief of Karnataka cut out as a floating slab with a layered edge, cast shadows and peak pins, contour lines, a rise-up opening, tap-to-read height and phone-tilt look-around (no libraries, works offline) built from an elevation model with a point about every 900 m, with the rivers drawn on it and the big ones named.
- **Sun and moon.** The map is tinted for dawn, morning, daytime, golden hour and dusk and switches to dark colours at night, following the phone clock. The sun button on the map shows sunrise, sunset, golden hour, daylight length, a "be off the trail by" time and the moon phase, all computed on the phone (no data files, works offline), with a slider to preview the map at any hour. Switch off in Settings.
- **Settings search.** Settings are grouped into six sections with a search box that filters the rows as you type (words like fog, dark, backup, sun are understood).
- **Dialects.** Each region says whether a native speaker has checked it and has a button that sends the phrases to one for corrections.
- **Dialects (regions).** Eight regions, now including Kodagu (Kodava, Arebhashe), Malnad and Uttara Kannada (Havigannada), coastal Konkani and Byari, with sources named and Roman-only lines marked.
- **Home.** The long lists on Home are two-column icon tiles in four colour groups.
- **Next for you.** One nudge card on Home (claim rewards, keep a streak, next starter tutorial, this week's challenge), shown only when it adds something.
- **Main search.** A magnifier in the header opens one search across tools, hills, tourist places, districts, taluks, wards, villages, rivers, rewards and tutorials (also the / key). Results are grouped and open the right screen.
- **Hills.** All ~80 named hills and treks with elevation, search, sort (nearest, highest, A to Z), a details page with Show on map and Show in 3D, and a comparison with your own elevation.
- **Red dots.** New rewards stay marked (red dot on the Rewards tab, the Home level card and the Rewards row, a Tap to claim chip, a Claim all button) until you claim them. Unfinished tutorials and an unplayed daily challenge show a red dot where they are opened.
- **Points, levels and unlocks.** Visits, notes, photos, badges, dishes, puzzles and tutorials earn points. Twelve ranks (Newcomer to Legend), each with its own emblem, show on Home and each level gets a celebration. A Rewards screen opens on an animated Roadmap (progress ring, next reward, every level) and has tabs for 56 rewards: Themes, Cards, Frames, Stamps, Fog, profile-picture Rings, profile Titles, Confetti styles and map Weather moods (morning mist, golden haze, gentle rain, monsoon, and a seasonal Living weather), each with the level and points it needs. Points are worked out from your data, so backups keep them.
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
  - *Trail* (also the "Hiker's trail kit" tile on Home): a **turn-back time** worked out from sunset at your position (sunrise and sunset are calculated on the phone, good to a few minutes), the time you say the walk down takes and a 30-minute margin, with an in-app reminder; **trail recording** that saves a point about every 15 metres, with **Take me back** pointing an arrow back along your own path (it moves on as you reach each point, and skips ahead if you cut a corner), plus a keep-screen-on option and a red "Recording trail" chip while it runs; a **before-you-go checklist** that keeps your ticks; and offline **tips and tricks** (if you are lost, rescue signals, finding direction without a compass, saving battery, water and weather, animals). Recording and reminders need the app open, so lower the brightness rather than closing it, and set a phone alarm as well. **Saved trails:** every trail is kept in a list when you stop (or when you start a new one), up to the latest 20, so a new recording never replaces an old one. Open one to see its shape (north up), distance, time, average speed and start and end times; give it a name and a note; **Take me back along this** to retrace it; **Share GPX file** for a hiking or map app; or share a text summary. Trails stay on the phone and are included in the backup file. Only the points (about every 15 m) are saved, so distances can read slightly short on winding paths.
  - *Pack* (also a button in Trail): a packing list for six kinds of trip (monsoon trek, dry-season trek, beach weekend, temple tour, wildlife safari, hill-station stay). Each has a short Karnataka tip, a list in groups that you tick off, and a trip-length stepper (1 to 10 days) that changes the clothing counts. A progress bar shows how much is packed, you can add and remove your own items, share the list as text, or untick everything. Ticks and your own items are kept on the phone, separately for each trip type.
  - *Plan* (also the "Trip planner" tile at the top of Home): choose a start (your location or a town), the month you travel, how many hours you will drive in a day, how long you stay at each stop, and what the roads are like. Search for places to add (up to 20), or use **Unexplored, near the start** and **Along my route** (unexplored places within about 12 km of the legs of your route). **Order for the shortest route** reorders the stops, then the plan is split into days with distance and driving time for each leg. A stop is flagged *not ideal* when the travel month is outside the best months in the app's notes. Share the plan as text, or open the packing list. Road distance is estimated as 1.35 times the straight line and time from the speed you pick, so treat it as a guide, not a map route. The trip is kept on the phone.
  - *Offline* (also the "No signal or weak GPS" tile on Home): a checklist, with a tick per feature, of what works with no signal. The service worker saves every data file except the village tiles (about 9 MB) in the background after the first online visit and shows a message when it is done (the list is `CORE` in `sw.js`). **Save what is missing** downloads the districts your trip needs (use wifi), and **All of Karnataka > Save all villages** saves every village tile (about 41 MB) with progress, a Stop button and resume. Needs internet: sending a backup to Google Drive, Google Maps links, and the first download. It also has no-signal tips: GPS works without internet or a SIM, airplane mode with location on saves battery, and text messages often get through when data does not. Where GPS is weak, the **Here** tab shows the signal quality (good, fair or weak, with the accuracy in metres), a **Weak GPS?** card to pick the nearest town or village you can read on a sign (used as your position for up to 12 hours by Here, Compass, Trail and the trip planner, until you tap *Back to GPS*), and tips for getting a better fix.
  - *Print* (a button in Plan): a printable A4 route map of the trip. It draws the districts, rivers, highways with their numbers, railways and towns, a latitude and longitude grid, a scale bar, a north arrow and a small Karnataka inset, with your stops numbered and coloured by day and a table of distances, times and coordinates below. Choose *Zoom to route* or *Whole of Karnataka*, and *Full colour* or *Light ink*. **Print or save as PDF** opens the print window; **Save as picture** makes a PNG that works with no signal. Lines between stops are straight, showing the order, not the road.
  - *Wallet* (also the "Trip wallet" tile on Home): an **emergency card** (name, blood group, allergies, regular medicines, two contacts with call buttons) and a list of **documents and bookings** (booking, ticket, stay, permit, ID or insurance, other) with a title, date, phone number (tap to call), notes and a photo. Everything opens with no signal. The emergency card is added to the rescue text in Here (it can be switched off) and can be printed in a box on the route map (a chip in the Print tab). The wallet is kept on the phone and is included in the backup file (photos too), so keep that file private; photos of IDs are not locked inside the app, so use the phone's screen lock. A restore never overwrites an item you already have.
  - *Match*: **Share link** makes a short link holding only a tick list of your districts, taluks and places and an optional first name (no photos, no account, nothing uploaded). Opening a friend's link, or pasting it, shows how much your maps overlap, who has been where, and places each of you should visit next. Both phones need the same version of the places list.
  - *Speak*: a dialect atlas for Bengaluru and Old Mysuru, Dharwad and Belagavi, Kalaburagi and Bidar, and Mangaluru and Udupi, with three or four phrases each (How are you, Thank you, Where is the bus stand) in Kannada script, a Latin spelling, and a speaker button that reads them out (it needs a Kannada voice in your phone's text-to-speech settings). The phrases are from general knowledge and have not been checked by native speakers. Kodava, Havyaka and Konkani are not included yet.
- **Where am I.** The wide tile at the top of Home (and the *Here* tab of Explorer tools) says where you are in words: the nearest village (or the nearest town if village names are not saved yet), then taluk and district, with your GPS coordinates and accuracy. GPS needs no internet, and the last fix is saved so you still see where you were if the signal drops. **Save village names** downloads the village list once (about 3 MB) so it also names villages with no signal. Below it, a **rescue message** (place, coordinates, time, a map link, and phone battery where the phone reports it, plus an optional note) can be sent by **Text it** (opens your messaging app, optionally to a number you save on the phone), **Share** or **Copy**. Nothing is sent unless you press a button. **Call 112** dials the emergency number. It does not replace a guide, a paper map or telling someone your route.
- **Send backup to Google Drive (no setup, no key).** There is also an **Open Google Drive** link button next to it, and restoring takes a file picked from Drive. In **Settings > Backup & restore**, **Send backup to Google Drive** opens your phone's share list with the backup file (places, photos, trips, packing list and settings): choose Drive. To restore on another phone, tap **Restore from backup file** and pick the file from Drive; it merges with what is there. On a computer, or a browser that cannot share files, it downloads the file and you upload it at drive.google.com yourself. It does not need a Google client ID.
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
- **Settings** (your picture at the top left, then Settings, or the Settings row on Home; the back arrow returns):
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

**Every release:** the app is three files, `index.html` (the markup), `styles.css` and `app.js`. Write the notes for the new version at the top of `RELNOTES` in `app.js` (they show in Settings under What's new, and once after an update), raise the `ka-shell-vNNN` number in `sw.js`, then run `node tools/stamp.js`. It copies that number onto the `app.js?v=NNN` and `styles.css?v=NNN` links in `index.html` and onto the matching entries in `sw.js`, so a phone can never pair a new page with an old script, and the old pair keeps working offline until the new one is saved.

**Major updates (forced).** A normal release shows a dismissible "new version" bar. For a release that every phone must install before it can be used, raise `FORCE` at the top of `sw.js` and `APPF` in `index.html` by one, together, and optionally put a one-line note in `WHATSNEW`. Apps older than `FORCE` then show a full-screen "Update required" page with only an **Update now** button (it needs internet and keeps all saved data). Apps that already have the new `APPF` are not affected.

## Files

| File | What it is |
| --- | --- |
| `index.html` | the page: markup and the first-paint theme script |
| `styles.css`, `app.js` | all the styling, and all the logic (map, tools, rewards, 3D, search). Loaded with a version in the address, see Every release above |
| `tools/stamp.js` | copies the `sw.js` cache version onto the `app.js` and `styles.css` links |
| `docs/` | the user guide site: `USER-GUIDE.md` is the text, `build.js` turns it into `index.html` with `template.html` and `assets/`, `img/` holds the screenshots |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | offline support and install |
| `ka.json` | district, taluk and Bengaluru ward boundaries |
| `v/t*.json`, `vindex.json` | village boundaries by taluk, and the search index |
| `hobli.json`, `gindex.json` | hoblis and gram panchayats |
| `elevation.json` | Terrain heights on a 0.1 degree grid (about 11 km), from Open-Meteo, for elevation, contours and slope |
| `hillh.json` | The highest point found around each of the ~80 hills in the Hills tool, in metres, from Open-Meteo's elevation service (SRTM-based, about 90 m resolution) |
| `terrain.png` | The 3D view's elevation model: 589 x 876 samples about 900 m apart (red = high byte, green = low byte of the height in metres, top row north), built from AWS Terrain Tiles (Terrarium, zoom 8) |
| `riverdb.json` | River explorer: 30 major rivers with course, districts, taluks, tributaries, flow direction and notes. Computed from the river lines in `rivers.json`; source and end notes are hand-written |
| `riverfeat.json` | 45 dams, reservoirs and waterfalls on the explorer rivers, with positions (from OpenStreetMap) |
| `rivervil.json` | About 3,500 villages within 2 km of the explorer rivers, in order from the source (picked from the village points in `vindex.json`) |
| `food.json` | Taste of Karnataka: 74 signature dishes and drinks, 2 to 4 per district, with Kannada names and a one-line note. Compiled for this app from well-known regional specialities; some entries are regional staples more than exclusive to the district, so please report mistakes |
| `badgedata.json` | What the river, peak and history badges count: villages on river banks, villages near the five highest peaks, and the tourist places each era page lists |
| `eras.json` | 27 history periods: approximate district shading, capitals, sites, trade routes |
| `base.json`, `rivers.json`, `forests.json`, `protected.json`, `mountains.json`, `roads.json` | base map layers |
| `taluk_detail.json`, `ward_full.json` | detailed boundaries for the coordinates export (369 Greater Bengaluru wards) |
| `ward_migrate.json` | Old BBMP ward id (w1 to w243) to the new ward id (w1001 and up). Used once, to move visits, photos, collection items and old backups to the 369-ward map |

## Data sources and credits

- Boundaries: Government of India LGD / Bharat Maps (2023 data, districts renamed to 2025 names), shared openly by
  ramSeraph and DataMeet. Bengaluru wards: the 369 final wards of the Greater Bengaluru Authority (five city corporations,
  notified November 2025), from OpenCity under CC0 (CC0 1.0), via bharatlas. Visits saved against the older 243 BBMP wards move to the
  new ward that holds the old ward's centre (see `ward_migrate.json`). Population: 2011 census, where it matches the village.
- Roads: © OpenStreetMap contributors, available under the Open Database Licence (ODbL), simplified for this app.
- Towns, forests, protected areas and railways in the 3D view (`osm.json`): © OpenStreetMap contributors, available under the Open Database Licence (ODbL), queried in December 2026, filtered to the larger areas and simplified.
- Dams and waterfalls on the river explorer: OpenStreetMap contributors (ODbL), queried in December 2026 and filtered to named features near the rivers.
- Terrain heights: Open-Meteo elevation service (SRTM-based), sampled on a 0.1 degree grid, for the elevation tools. Peak heights are rounded published figures.
- 3D terrain: AWS Terrain Tiles (Terrarium), built from NASA SRTM and other open elevation sources, resampled to `terrain.png` at about 900 m.
- Tourist places came from a Karnataka places sheet and were located using OpenStreetMap; some pins are approximate (see review-places.csv). Descriptions, district profiles and best-season notes were compiled for this app; please report mistakes.

## Tamil Nadu and Kerala (v141)

The map now also covers Tamil Nadu and Kerala: 52 districts, 376 taluks and about 19,700 villages (LGD boundaries). You can search, tap and mark places there, and GPS tracking and track import colour them in automatically. Progress, passport, puzzles and badges still count Karnataka only.

- `south.json`: districts, taluks and the state outline
- `v/d<district LGD code>.json`: one village file per district

## 3D terrain for the three states (v142)

The 3D view now covers Karnataka, Tamil Nadu and Kerala, including the Nilgiris (Ooty), Anamalai, Palani (Kodaikanal) and Kerala's Western Ghats.

- `terrain.png` now spans 74–80.4°E and 8–18.5°N (0.008° cells, red = high byte, green = low byte of the height in metres)
- Heights west of 77.9°E outside Karnataka come from the Copernicus GLO-30 DEM (resampled to about 300 m and then to the grid). Contains modified Copernicus DEM data © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA.
- East of that in Tamil Nadu there is no detailed height data yet, so the plains there are smoothed and hills such as Yercaud and Kolli look flat
- `south.json` `m3` is the combined outline the 3D slab is cut to
- The data cache was renamed (ka-data-v3) so phones download the new files

## Hills in Tamil Nadu and Kerala (v143)

"Hills near me" now lists 20 Tamil Nadu and Kerala hills and hill stations (`south.json` `h`), such as Anamudi, Doddabetta, Mukurthi, Ooty, Coonoor, Kotagiri, Kodaikanal, Munnar, Valparai and Yercaud. Peaks are snapped to the summit in the Copernicus model and their heights added to `hillh.json`. Yercaud, Kolli Hills and Yelagiri have no height yet (no detailed data for eastern Tamil Nadu).

## All three states count the same (v144)

Tamil Nadu and Kerala districts and taluks now load into the same lists as Karnataka, so progress (km² explored), the home ring, passport stamps, puzzles, badges, fog, share cards and the travel book count all 83 districts and 610 taluks. New badges: All of Tamil Nadu, All of Kerala, Three states, All of the south. The whole-state jigsaw picks one of the three states; hobli puzzles stay in Karnataka. Food pages, hoblis, wards and the river, road and forest layers are still Karnataka-only.

## Map layers for Tamil Nadu and Kerala (v145)

Added Tamil Nadu and Kerala entries to the existing layer files (Karnataka entries are unchanged): 691 rivers (`rivers.json`, India-WRIS), 1,530 forests (`forests.json`, Survey of India), 53 national parks and sanctuaries (`protected.json`), 70 national highways, about 1,180 railway segments, 324 towns and a lake (`base.json`), the Western Ghats range extended south plus the Eastern Ghats, and 7 peaks (`mountains.json`). State highways (`roads.json`) and the OpenStreetMap layer (`osm.json`) are still Karnataka-only.

## Tamil and Malayalam names (v146)

Places in Tamil Nadu and Kerala have a local-script name in the `lk` field (`south.json` districts and taluks, and every village in `v/d*.json`), shown under the English name on the place page. District names and the main Nilgiris, Dindigul and Idukki taluks are set by hand; the rest come from IndicXlit (AI4Bharat) transliteration, so some village spellings may be off.

## All hills of Tamil Nadu and Kerala in collections (v147)

29 hills and treks and 27 hill stations in Tamil Nadu and Kerala are now in the Hills & treks and Hill stations collections (so they can be marked, appear in Explore and in Hills near me), plus 14 Ooty and Nilgiris sights (Ooty Lake, Botanical and Rose gardens, Pykara falls and lake, Avalanche and Emerald lakes, Kalhatty Falls, Sim's Park, Mudumalai, the Nilgiri Mountain Railway, Pine Forest, Doddabetta tea museum). Each place was checked against the Copernicus heights and placed in its LGD village; peaks whose summit could not be confirmed have no height.

## 3D hills, food and district pages (v148)

- The 3D view labels every hill from Hills near me (137), tallest first, and draws hill names before town and taluk names so they win the space.
- Taste of Karnataka is now Taste of the South: 36 Tamil Nadu and Kerala dishes in 26 districts (110 dishes in 57 districts in all).
- Every Tamil Nadu and Kerala district has a page with a short "known for" line and its places from the collections.
