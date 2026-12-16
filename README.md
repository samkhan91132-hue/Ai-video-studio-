# AI Video Studio — zero-budget starter

A mobile-friendly static website hosted with GitHub Pages.

## What works on this website
- Responsive professional dark interface
- Text-to-video / image-to-video planning modes
- Image upload preview in the browser (max 5 MB)
- Built-in prompt enhancer (template-based, not an AI API)
- Demo concept preview
- Save and clear concepts using browser localStorage
- Link to a public Hugging Face community video lab for real generation

## Real video generation
The **Open free AI Video Lab** link opens [Hugging Face Fast Video Lab](https://huggingface.co/spaces/aloka307/fast-video-lab), a separate community Space. Its listing describes Wan2.1 Self-Forcing for text-to-video and Wan2.2 Fast Image Animator for image-to-video. Community availability can change.

Hugging Face documents a daily ZeroGPU allowance of 5 GPU-minutes for free accounts. Queues, model availability and actual generation time vary. Sign in on Hugging Face to use your eligible account quota. The linked Space processes prompts and images externally; review its privacy and terms before uploading anything sensitive.

## Important limitations
- This GitHub Pages site itself does not run an AI video model.
- The local concept preview is not a video and does not create an MP4.
- The external community Space is not owned or operated by this project.
- No Hugging Face access token or paid API key is stored in this repository.
- Saved concepts remain in the current browser/device.

## Project files
- `index.html` — page structure
- `styles.css` — responsive styling
- `app.js` — browser-side demo behavior

## Hosting
This project is a static website and can be hosted on GitHub Pages from the repository root. No build step is required.
