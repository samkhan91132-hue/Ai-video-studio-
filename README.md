# AI Video Studio 3.0 — free-first creator workspace

Mobile-friendly static website hosted with GitHub Pages.

## Version 3.0
- Prompt studio, Bobo & Kiki preset, image preview, Google Flow launch, saved ideas and local video library.
- Scene-by-scene storyboard builder with setting, action, camera, expressions and sound.
- Character continuity guide: Bobo is the black-and-white panda in a blue hoodie; Kiki is the pale-blue baby elephant with pink inner ears and pink cheeks.
- Dialogue planner with separate voice direction and lip-sync notes.
- YouTube Shorts title, description and hashtag draft helper. Templates are offline and are not live trend research.
- Local project manager to save, reopen and delete drafts.

## Important limitations
This is a static front-end. It does not run an AI model or connect to Google Flow's private generation interface. No guaranteed free credits or views. Generate videos externally and import downloaded files into the local library.
Projects and prompt ideas use browser localStorage; videos use IndexedDB. They stay on this browser/device and may be lost if site data is cleared or the device changes. Keep original video files and prompt backups elsewhere.
No accounts, cloud sync, backend, secure API integration or API keys are included. Never put private API keys in front-end code.

## Files
- `index.html`: page structure
- `styles.css`: responsive styling
- `app.js`: prompt tools, local library, storyboard, dialogue, metadata and projects
