// Netlify build shim for the `cloudflare:workers` module that Base44's managed error-capture file imports.
// On Netlify the server runs on Node, so the env comes from process.env and waitUntil just keeps the promise alive.
export const env = typeof process !== "undefined" ? process.env : {};

export function waitUntil(promise) {
  Promise.resolve(promise).catch(() => {});
}
