# MOTOVIA AI Render Architecture

Status: **design only**. This document defines the intended server-side flow. Nothing here is deployed or connected to an AI provider.

## Goals

- Keep vehicle media private and avoid exposing provider credentials.
- Make render jobs observable and recoverable.
- Enforce file limits, user quotas, and a hard spending ceiling before provider calls.
- Keep the current browser demo usable without billing or external API credits.

## Proposed request flow

1. **Client validation** — validate allowed MIME types and maximum file size for usability. Server validation remains authoritative.
2. **Upload intent** — authenticated client requests a short-lived upload authorization. The server checks account status, file type, size, quota, and available credits.
3. **Private upload** — client uploads directly to private object storage using a short-lived signed URL. Objects are not public by default.
4. **Create render job** — server records a job with an opaque ID, owner ID, object key, selected scene, aspect ratio, provider/model configuration, timestamps, and status.
5. **Queue** — a durable queue dispatches eligible jobs. Duplicate submissions use an idempotency key.
6. **Cost gate** — immediately before provider submission, server checks the user's quota, reserved credits, model price estimate, and global daily/monthly spend ceiling. If any check fails, the job is rejected without calling the provider.
7. **Provider adapter** — a server-only adapter submits the job. Credentials are stored as deployment secrets, never in the browser, repository, logs, or client responses.
8. **Status updates** — provider webhook (signature-verified) or controlled polling updates the job state.
9. **Output** — generated output is copied or referenced in private storage. The client receives an authorized, short-lived download URL only after ownership checks.
10. **Cleanup** — scheduled retention policy deletes source media and outputs according to the published retention period and user deletion requests.

## Job state model

Allowed states:

- `queued`: accepted and waiting for a worker.
- `processing`: a worker/provider is handling the request.
- `succeeded`: output is available and validated.
- `failed`: processing ended with a safe, user-readable error code.
- `cancelled`: cancelled before provider submission, where supported.

Transitions should be controlled by the server. A client must never be allowed to mark its own job as succeeded or provide an arbitrary output URL.

## Proposed API contract (future)

| Endpoint | Purpose |
| --- | --- |
| `POST /api/uploads` | Validate request and return a short-lived private upload URL plus opaque media ID. |
| `POST /api/render-jobs` | Create an idempotent job from an owned media ID and approved scene/format values. |
| `GET /api/render-jobs/:id` | Return status for a job owned by the authenticated user. |
| `POST /api/render-jobs/:id/cancel` | Request cancellation where the job has not become non-cancellable. |
| `GET /api/render-jobs/:id/output` | Return a short-lived authorized download URL after success. |

These routes are a design contract, not active endpoints in the current GitHub Pages preview.

## Minimum security and reliability controls

- Authentication and authorization on every private endpoint.
- Server-side MIME sniffing, extension allowlist, file-size cap, and malware/content checks appropriate to the deployment.
- Private buckets, random object keys, short-lived signed URLs, and ownership checks.
- CSRF protection where cookie-based sessions are used; secure session cookies.
- Rate limits per account and IP, abuse controls, and idempotency.
- Signed webhook verification, replay protection, bounded retries, and dead-letter handling.
- Never log media contents, signed URLs, credentials, or unnecessary personal data.
- Reserve credits and enforce per-user plus global provider spend ceilings before submission.
- Explicit output retention, deletion workflow, privacy notice, terms, and model-license review.
- Monitoring for queue age, failure rates, provider latency, and spend.

## Cost-safe development phases

1. **Now — no-cost design and mock mode:** document contracts and test UI/state behavior. No uploads, provider requests, or billing.
2. **Later — backend skeleton:** only after a suitable deployment/storage option is available and the owner approves. Start with health checks and mocked jobs; keep provider calls disabled.
3. **Controlled integration:** only after explicit authorization and available credits. Add strict per-job and global spend caps before the first provider request.
4. **Limited pilot:** private beta with quotas, deletion controls, monitoring, and clear disclosure that outputs are AI-generated.

## Current implementation boundary

The current `functions/api/render.js` deliberately returns HTTP 501. GitHub Pages does not execute Cloudflare Pages Functions. The existing `mock-render.js` only simulates queued → processing → complete in the browser; it does not upload files or generate a video.

**Do not enable a live provider call or create paid cloud resources as part of this design-only phase.**
