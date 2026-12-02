EXPLORED KARNATAKA - installable web app
=========================================

Put this whole folder on any website that uses https:// and open it on your phone.
Live GPS, "Install" (add to home screen) and offline maps only work over https://.

EASIEST: Netlify Drop (free, about 2 minutes)
 1. Unzip this file on your computer.
 2. Open https://app.netlify.com/drop and sign in (free account).
 3. Drag the unzipped "explored-karnataka" folder onto the page.
 4. Netlify gives you a link like https://something.netlify.app - open it on your phone.
 5. In Chrome: menu > "Install app" / "Add to Home screen".

OTHER OPTIONS
 - GitHub Pages: create a repository, upload the folder contents, then
   Settings > Pages > Deploy from branch (main, / root).
 - Cloudflare Pages or Vercel: upload the folder as a static site.

TRY ON YOUR COMPUTER FIRST
 In this folder run:  python -m http.server 8000
 then open http://localhost:8000 (location works on localhost too).

USING IT
 - Locate button (crosshair, right side): shows where you are and lets you mark it.
 - GPS trip > Start live tracking: colours in villages as you travel. Keep the app open;
   the screen stays on while tracking.
 - Pick a district in the top drop-down, then "Save offline" before a trip.
 - Your visits are stored on the phone. Use Visited > Copy backup now and then.
