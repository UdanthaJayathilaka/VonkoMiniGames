# Instructions

Rules for building this project. Read this file before every change.
Update it whenever the owner gives a new instruction.

## Rules

1. **Keep things tidy.** Files and folders must be in a neat, clear order.
2. **Do not put everything in one file.** Split the code into separate files (HTML, CSS, JavaScript) and folders when needed.
3. **Use simple English.** All text on the website must be in simple English.
4. **Work well on every device.** Every page must look good and work well on PC, mobile, iOS and Android.

## Update log

| # | Date | Change |
|---|------|--------|
| 1 | 2026-12-02 | Added rules 1, 2 and 3 |
| 2 | 2026-12-02 | Added rule 4 (all devices) |
| 3 | 2026-12-02 | New intro page: `index.html` plays the logo animation by itself (no start button, no sound button), then opens `home.html`. Files: `css/intro.css`, `js/sound.js`, `js/effects.js`, `js/intro.js` |
| 4 | 2026-12-02 | Intro keeps its sound (starts on first tap if the browser blocks it). Refreshing the home page shows the intro again (`js/home.js`) |
| 5 | 2026-12-02 | One page only: logo animation plays, the logo flies up into the header, then game cards pop in. Removed `home.html`, `js/home.js`, `css/style.css`. New file: `css/page.css`. Refresh always plays the intro again |
| 6 | 2026-12-02 | Added `?v=` to CSS and JS links so phones do not use old cached files. `home.html` now only sends people to `index.html` |
| 7 | 2026-12-02 | `home.html` now sends people to `index.html?v=3` so an old cached intro can not loop |
| 8 | 2026-12-02 | Intro starts with a "Tap to play" button so the sound always works (browsers need one tap first) |
| 9 | 2026-12-02 | Added 2 games for TikTok Live: Lucky Wheel (`games/wheel.html`) and What's Missing? (`games/missing.html`). Shared files: `css/game.css`, `js/icons.js` (SVG icons, no emojis). Home button uses `index.html?skip=1` to skip the intro |
