# black-iron-quantum-ai

## How to start

- **Folder:** open `D:\black-iron-quantum-ai`, then run `claude` in a terminal there.
- **What it is:** a static site (no build step) deployed on Vercel. Pages: `index.html` (home), `claude-partner-network/index.html`, `ferroquant/index.html`. `vercel.json` rewrites `/ferroquant`.
- **Run locally:** open `index.html` in a browser, or serve the folder (e.g. `npx serve .` or `python -m http.server`).
- **Live site:** https://black-iron-quantum-ai.vercel.app (Vercel team `black-iron-quantum-ai`, login `blackiron`).
- **Inputs/outputs:** HTML pages are edited in place; images live in `media/`. Deploy by pushing to `master` on GitHub (`zulfiqaralimir/black-iron-quantum-ai`).
- **History:** the original copy was on an external drive that crashed; this clone (2026-11-08) is the working copy. The older folders `D:\black-iron-quantum` and `D:\blackiron-quantum-ai` are separate/earlier versions.
- **Home page structure:** `index.html` is a single-page app (`showPage(id)`): home, about, ecosystem (Incubation & Ecosystem), team (Engineering), research, economics (Economic Think Tank), services, contact. Menu: About > About Us / Teams / Incubation & Ecosystem. Client and team logos live in `media/clients`, `media/team`, `media/ecosystem`. Client, team and ecosystem pages have PNG-download buttons (canvas-drawn, company name bottom right). All CSS is in `<head>` to avoid a flash of old styling.
- **M&A hero video:** the M&A page (`#ma` in `index.html`) has a lazy-loaded, muted, looping `<video>` that falls back to the poster `media/logo/ma-meeting.jpg`. To add the animation, drop `handshake.webm` and `handshake.mp4` (square, ~1024px, under ~3 MB) into `media/ma/`; no code change needed. Not yet generated.
- **M&A brochure:** `media/ma/Black-Iron-Quantum-AI-MA-Brochure.pdf` is a draft one-pager made from the page copy; replace it with the real brochure (same file name) when ready.
- **Pending:** Asad-type photos for Dr. Ahsan Abbass (initials shown); higher-resolution Well Serve logo; confirm descriptions for Super Nova, Dr. Asad Zaman and NIC Islamabad. Check whether the Vercel project is still linked (`.vercel` is gitignored, so run `vercel link` if needed).
