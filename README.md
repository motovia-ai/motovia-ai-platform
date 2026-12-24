# MOTOVIA AI Platform

A responsive front-end prototype for an AI-powered cinematic vehicle visual creation product, starting with motorcycles.

## Current prototype
- Premium responsive landing page with mobile navigation
- Explore section with selectable cinematic scene concepts
- Local image/video preview in the browser
- Visual style and aspect-ratio selectors
- No-cost demo workflow simulation: queued → processing → complete
- FAQ and clearly labeled planned pricing concepts

## Important limitations
This is **not yet an AI video generation application**. Selected media is previewed locally in the browser and is not uploaded to a server. The demo workflow is simulated; it does not generate or return a video. There is no active AI API, authentication, payment processing, credit ledger, durable job queue, or production storage. Pricing is illustrative and not available for purchase.

## Backend foundation
See [functions/README.md](functions/README.md) and [docs/RENDER_ARCHITECTURE.md](docs/RENDER_ARCHITECTURE.md) for the disabled backend scaffold and design-only secure render architecture. The current preview is GitHub Pages, which does not execute Cloudflare Pages Functions.

fal.ai is the intended first provider candidate, but no API calls are made and no API key is stored in this repository. Real generation will require funded provider credits and a secure server-side integration.

## Run locally
Open index.html in a modern browser, or serve this folder with any static web server. Because the demo uses JavaScript modules, use a local web server rather than opening the file directly if your browser blocks modules.

## Next development milestones
1. Validate the no-cost demo flow on mobile and desktop.
2. Design secure upload and private storage.
3. Add authentication, durable job queue, status persistence, and quotas.
4. Add a server-only provider adapter with spending limits and error handling.
5. Add credit accounting, payments, privacy policy, terms, and model-license review before commercial launch.

Never put API keys or secrets in frontend JavaScript or a public repository.
