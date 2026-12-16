# AI Video Studio — zero-budget starter

A mobile-friendly static web prototype. It can be hosted as a static site on Cloudflare Pages.

## What works
- Responsive professional dark interface
- Text-to-video / image-to-video mode switching
- Image upload preview (browser only, max 5 MB)
- Built-in prompt enhancer (template-based, not an AI API)
- Demo concept preview
- Save and clear concepts using browser localStorage

## What does NOT work yet
- No real AI video model is connected
- No MP4/video generation or export
- No user accounts or cloud-synced gallery
- Saved concepts remain in the current browser/device

The demo preview is deliberately labelled as a concept preview. Do not advertise it as actual AI video generation until a model backend is integrated.

## Run on Android
1. Download and extract `ai-video-studio.zip`.
2. Open `index.html` in a browser to test the static app. If your file manager does not open local websites correctly, use the Cloudflare Pages deployment steps below.
3. You can edit the files with a code editor such as Acode or another HTML editor.

## Publish free with GitHub + Cloudflare Pages
1. Create a GitHub account at https://github.com/.
2. Create a new public repository named `ai-video-studio`.
3. Upload `index.html`, `styles.css`, `app.js`, and `README.md` from this folder to the repository root.
4. Create/sign in to a Cloudflare account at https://dash.cloudflare.com/.
5. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
6. Select your `ai-video-studio` repository.
7. For a plain static site, set the build command to blank and the build output directory to `/` (or `.` if the dashboard requires a directory value).
8. Deploy. Cloudflare will provide a `pages.dev` address after a successful deployment.
9. Open that address on your Android phone and test both tabs, prompt enhancement, preview, save and clear.

## Next development milestone: real inference
Choose a video model and an inference host only after checking current free-tier availability, usage limits, licensing, and whether public use is allowed. Keep model credentials on a server-side worker; never put secret API keys in `app.js` or other browser files.
