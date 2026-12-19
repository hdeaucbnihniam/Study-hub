NEXUS LEARNING — INSTANT PLAY TAB UPDATE

Upload index.html, explore.html, play.html and README.txt together into the same GitHub Pages folder, replacing the older versions.

Every game card that uses PLAY / playIoGame now opens a separate play.html page in a new browser tab. The new page is a minimal NEXUS Instant Play view with the game title, large game frame, BACK TO GAMES, OPEN GAME OUTSIDE, and CLOSE GAME. It does not show the game library, browser tabs, address bar, search, or unrelated site content.

Fortzone, Bloxd.io, Bloxity.io and BuildRoyale.io launch into the same dedicated NEXUS Instant Play page. The separate Explore browser page remains available and unchanged.

Some game publishers block iframe embedding or require their own sign-in/app. NEXUS cannot override those website security restrictions. OPEN GAME OUTSIDE is provided as a fallback. This update does not bypass school or network filtering.


LAUNCHER FIX: The Instant Play launcher now creates a direct temporary target=_blank link to play.html (with the game URL/title in the query string), instead of using window.open with noopener/noreferrer window features. This improves compatibility with Safari/mobile popup handling. If the browser or device blocks new tabs, allow pop-ups for your NEXUS site.


MOBILE MULTIPLAYER EXPANSION
Added a new Mobile-Friendly Multiplayer & Sandbox Games section with Miniblox, 2v2.io, Space Wars Battleground, Ultimate Evolution, Crazy City Multiplayer, and Racing: Online!. Mobile/browser compatibility is based on the linked game listings. Games may open on their host page if embedding is blocked.


MOBILE MULTIPLAYER CATALOG UPDATE
Added the following additional games after checking the existing card titles for duplicates: Blombo.io, Mechacraft.io, Car Sky Survival, Sandbox City, Zombie Hunters Online, GoBattle.io, Tribals.io, Vectaria.io, Cryzen.io. Repuls.io and Ducklings.io were already present and were not duplicated. Lurkers.io was left out because its own project information says mobile support is planned for later, not currently available. BayDay.io and Newbz.io were removed from this package and remain pending until explicit approval. Hazmob FPS Save was not added.
A final duplicate-title cleanup also removed repeated existing cards while keeping the first copy of each game.


NEXUS APP LOADER ARCHITECTURE
New files: apps.json, app-loader.js, service-worker.js.
- apps.json stores official app destinations separately from the page code.
- app-loader.js resolves catalog IDs and remains compatible with existing
  play.html?url=...&title=... links used by game cards.
- service-worker.js caches only first-party NEXUS shell files for ordinary
  offline/reliability behavior. It does not intercept or proxy third-party
  game traffic.
- Third-party games still load directly from their publishers. Publisher
  iframe restrictions and school/network policies still apply.

Upload these files together into the same GitHub Pages folder:
index.html, explore.html, play.html, apps.json, app-loader.js,
service-worker.js, and README.txt.


REMOTE APP LOADING & BROWSER RELIABILITY UPDATE
- The homepage's existing game cards continue to launch through play.html, which resolves the selected destination through the NEXUS app loader.
- apps.json remains the same-origin catalog of official publisher destinations; it can be updated independently of the page code. No third-party content is relayed through NEXUS.
- The Explore browser now includes per-tab back/forward history, reload, URL navigation, close-tab behavior, and an open-in-new-tab fallback. Tabs are separate browser views, not isolated browser processes.
- The Instant Play screen now gives a clearer delayed-load message and preserves the official-site fallback. A publisher can still prevent iframe embedding; NEXUS cannot override that restriction.
- The service-worker cache version was bumped so returning visitors can receive the updated first-party shell. Only NEXUS-owned files are cached.

DEPLOYMENT CHECKLIST
1. Upload all seven files in this ZIP to the same GitHub Pages directory, replacing the previous versions.
2. Keep index.html, explore.html, play.html, apps.json, app-loader.js, service-worker.js, and README.txt together.
3. Open the site once, then refresh Explore and Instant Play. If an embedded game is blank, test its official publisher link; this is an iframe/publisher limitation, not something the loader can force.
4. No pending games were added in this update. BayDay.io, Newbz.io, and Hazmob FPS Save remain pending until you explicitly approve them.


NEXUS BROWSER TAB ROUTING UPDATE
- Game launch buttons route to explore.html?url=... so each game opens inside a NEXUS Browser tab.
- The browser restores its saved tabs and opens the requested game as a new internal tab.
- Slow/non-responding embeds are labeled DEV MODE CANDIDATE and can be opened at the publisher's official URL using OPEN IN NEW TAB.
- No proxy or third-party traffic relay is included. Publisher iframe restrictions and network blocks remain enforced by the browser/network.


RELEASE 05 — DEV MODE + NEXUS BRAND UPDATE
- Added BayDay.io, Newbz.io, and Hazmob FPS Save to the Developer Mode testing channel, not the main game library.
- Dev Mode is now visible from the homepage utility row; open it to see the three pending games.
- Each testing card launches its official destination in a new tab of the NEXUS Browser.
- Added an original NEXUS monogram/portal-style brand mark to the homepage and browser header.
- No traffic proxy is included. NEXUS does not relay third-party requests or circumvent school/network filtering.
- The browser can still be blocked by publisher iframe rules; use OPEN IN NEW TAB when a publisher disallows embedding.

Upload all seven files together: index.html, explore.html, play.html, apps.json, app-loader.js, service-worker.js, and README.txt.


RELEASE 06 — CHERRI BRAND MARK + DEV MODE RESTORE
- The homepage and Explore browser use the Cherri SVG mark supplied by the user, with a local text fallback if the remote image cannot load.
- The three approved pending games remain in the homepage Developer Mode panel: BayDay.io, Newbz.io, and Hazmob FPS Save.
- All 88 existing game cards are preserved; the earlier catalog entries and the later additions remain in the library. No duplicate cards were added.
- External-only platform cards now also have an OPEN IN NEXUS BROWSER button. Existing game launch buttons continue to route through Explore.
- Explore now has MOVE TO DEV MODE. Use it on a site that fails in the embedded browser; it saves that URL to a same-origin Dev Mode queue on the homepage. The homepage can retest or remove queued entries.
- This is a browser-tab and compatibility-testing feature, not a network proxy. No third-party traffic relay or school/network-filter bypass is included. Publisher iframe restrictions and network policies remain in effect.

RELEASE 06 UPLOAD
Upload and replace all seven files together in the same GitHub Pages folder: index.html, explore.html, play.html, apps.json, app-loader.js, service-worker.js, and README.txt.
