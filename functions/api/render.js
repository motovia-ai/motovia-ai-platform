/**
 * Cloudflare Pages Function scaffold — intentionally disabled.
 * GitHub Pages does not execute Cloudflare Pages Functions.
 * Do not add provider API keys to browser code or this repository.
 */
export async function onRequestPost() {
  return new Response(JSON.stringify({
    ok: false,
    code: "RENDER_BACKEND_NOT_CONFIGURED",
    message: "MOTOVIA AI rendering is not enabled. This endpoint does not accept or store media."
  }), {
    status: 501,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}
