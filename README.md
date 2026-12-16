# AI Video Studio 5.0 — free-first creator workspace

Mobile-friendly static website hosted with GitHub Pages.

## Version 5.0 additions
- Structured Veo Prompt Generator with shot type, lighting, motion, audio and extra creative direction.
- Generate a complete prompt using the current idea and scene-by-scene storyboard.
- Export all scenes into a clearly separated text prompt pack, and download individual scene prompts.
- Project library supports saving, reopening, renaming and deleting local project drafts. Veo settings are included in saved projects.

## Version 4.0 tools retained
- Production dashboard with a six-stage checklist and local progress tracking.
- Temporary Bobo and Kiki reference-image previews (not uploaded or permanently stored).
- Export a text prompt pack containing the current main prompt, storyboard, dialogue and character continuity guide.
- Quick launch link to Google Flow.

## Earlier tools retained
- Prompt studio, image preview, Google Flow launch, saved ideas and local video library.
- Scene-by-scene storyboard builder with setting, action, camera, expressions and sound.
- Character continuity guide: Bobo is the black-and-white panda in a blue hoodie; Kiki is the pale-blue baby elephant with pink inner ears and pink cheeks.
- Dialogue planner with separate voice direction and lip-sync notes.
- YouTube Shorts title, description and hashtag draft helper. Templates are offline and are not live trend research.

## Important limitations
This is a free static front-end. It does not run an AI model or connect to Google Flow/Veo's private generation interface. Video generation happens in the external provider. No guaranteed free credits or views.

Projects, prompt ideas, Veo settings and dashboard checklist use browser localStorage; videos use IndexedDB. They stay on this browser/device and may be lost if site data is cleared or the device changes. Keep original video files and prompt backups elsewhere. Reference-image previews are temporary browser previews; upload those images separately to the external generator.

No accounts, cloud sync, backend, secure API integration or API keys are included. Never put private API keys in front-end code.

## Files
- `index.html`: page structure
- `styles.css`: responsive styling
- `app.js`: prompt tools, local video library, storyboard, dialogue, metadata, project library, production dashboard and Veo prompt generation
