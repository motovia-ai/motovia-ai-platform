# Backend foundation (not deployed)

This folder contains an intentionally disabled Cloudflare Pages Function scaffold.
The current public preview is hosted with GitHub Pages, which does not execute
Cloudflare Pages Functions. Therefore the render API is not available in the
current preview.

## Current no-cost demo behavior
- The browser validates and previews a selected media file locally.
- The demo simulates queued → processing → complete states.
- No media is uploaded, no job is persisted, and no video is generated.
- The simulated result has output set to null.

## Planned server architecture
1. Authenticated upload flow with file size/type validation.
2. Private object storage and short-lived upload/download URLs.
3. Durable job records and queue (queued, processing, succeeded, failed).
4. Server-side provider adapter. fal.ai credentials must live only in
   server environment secrets; never in frontend code or Git.
5. Per-user credit ledger, rate limits, provider cost controls, and audit logs.
6. Output retention/deletion controls and model-license review.

## fal.ai status
fal.ai is the intended first provider candidate, but this repository does not
call fal.ai and contains no API key. Integration must remain disabled until
the owner intentionally funds and authorizes real generation.

## Activation checklist
Do not enable real rendering until storage, durable queue, authentication,
quotas, credit accounting, privacy terms, model licensing, and cost ceilings
have been implemented and tested.
