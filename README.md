# AI Video Studio 2.0 — free-first creator workspace

A mobile-friendly static website hosted with GitHub Pages.

## Version 2.0 features
- Responsive prompt studio for text-to-video and image-to-video planning
- Bobo & Kiki comedy prompt preset using the established panda and baby elephant designs
- Built-in prompt improvement template and copy-to-clipboard workflow
- Image reference preview in the browser
- External Google Flow launch link
- Import, preview, download and remove finished video files in a browser-local library
- Save and reuse prompt ideas in browser localStorage

## Important generation limitation
This is still a static front-end. It does not host or run a video-generation model and it is not connected to Google Flow's private generation interface or API. Google Flow opens as a separate external service. Generate and download the video there, then import the downloaded file into My Video Library on this site.

## Local storage and privacy
- Imported videos are stored in IndexedDB in the current browser/device, not uploaded to a server.
- Saved prompt ideas use localStorage in the current browser/device.
- Clearing browser site data, using private browsing, or changing devices may remove or hide locally stored items. Keep original videos in your device Gallery or another backup.
- Image previews are created locally in the browser. To use an image with an external generator, upload it separately to that service and review its privacy and terms first.
- The starter library accepts video files up to 500 MB, subject to available browser/device storage.

## Not included yet
- Direct AI generation inside this website
- Cloud accounts, synced galleries, server-side file storage or backend
- Guaranteed free credits or guaranteed availability from external generators
- Secure API integration (no API keys or secrets are stored in this repository)

## Project files
- `index.html` — page structure
- `styles.css` — responsive styling
- `app.js` — prompt tools and browser-local library

## Hosting
The project is a static website and can be hosted from the repository root using GitHub Pages. No build step is required.
