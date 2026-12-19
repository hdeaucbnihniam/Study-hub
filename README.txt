

EMULATOR + CHEAT CODES UPDATE
- Added emulator.html with EmulatorJS-based NES, SNES, Game Boy Advance, and Nintendo DS support.
- Load a ROM file from your device; ROM files are not bundled or uploaded. Use only ROMs you are legally entitled to use.
- Added a local cheat-code notebook grouped by ROM filename. Codes can be copied and entered through the emulator menu when the selected core supports cheats; the notebook does not automatically activate codes.
- Added an EMULATOR + CHEATS link to the NEXUS homepage utility row.
- Emulator runtime is loaded from the EmulatorJS CDN, so an internet connection is required.

Upload all eight files together into the same GitHub Pages folder: index.html, explore.html, play.html, emulator.html, apps.json, app-loader.js, service-worker.js, and README.txt.


NEXUS AI UPDATE
- Added ai.html with a general-purpose assistant plus NEXUS/game/emulator help, quick prompts, and saved chat history.
- Added worker.js as a secure backend template using the OpenAI Responses API. Deploy it separately and store OPENAI_API_KEY as a server-side secret.
- Added AI-SETUP.txt with setup steps. GitHub Pages alone cannot run the AI backend.

RETRO GAME LIBRARY
- rom-library.html adds a curated catalogue of free homebrew ROM releases.
- Download buttons go to each developer's official download page.
- Select PLAY IN NEXUS, then choose the ROM file you downloaded in emulator.html and press LOAD GAME.
- NEXUS does not host or redistribute the ROM files.


RELEASE 10 — UNDERTALE + 20 MORE GBA GAMES + N64
- Added official-store links for UNDERTALE and the Team Undertale Yellow Game Jolt download page to the main game library. These are PC games, not console ROMs.
- Added 20 GBA Jam 2021 homebrew titles to rom-library.html, each linking to its creator's project/download page. Download the ROM from the creator, then load it locally in emulator.html.
- Added Nintendo 64 (N64) as an EmulatorJS core option. Supported file extensions: .n64, .z64, .v64. Performance depends on the device/browser.
- Mario Kart 64 and other commercial Nintendo ROMs are not bundled or linked for unauthorized download. Load a ROM you are legally entitled to use.
- Bumped service worker cache to nexus-shell-v8.
