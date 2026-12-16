# Egyptian Arabic TTS Studio

Static web app (Arabic RTL) that turns text into Egyptian Arabic speech.

- Frontend: plain HTML/CSS/JS served by GitHub Pages from the repository root.
- Engine: Gemini 3.8 Flash TTS, called through a private Cloudflare Worker (`worker.js` in this repo) that keeps the API key in a Worker secret. The key is never sent to the browser.
- Voices: 93 Egyptian Arabic voices (Google Voice Library) + 30 prebuilt fallbacks, defined in `voices.js`.

## Deploy

- Frontend: GitHub Pages, branch `main`, root folder.
- Backend: Cloudflare Worker named `tts-api` with secret `GEMINI_API_KEY`.

## Files

- `index.html`, `styles.css`, `app.js` - the app
- `voices.js` - voice catalog
- `lame.min.js` - MP3 encoder (lamejs, LGPL) used in the browser
- `worker.js` - the Cloudflare Worker that talks to the Gemini TTS API
- `manifest.webmanifest`, `sw.js`, `icon.svg` - installable PWA shell
