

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
