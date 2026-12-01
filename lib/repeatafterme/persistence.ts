// Browsers treat an origin's quota-managed storage — IndexedDB (db.ts), localStorage
// (aiSettings.ts, syncSettings.ts, introSettings.ts) and Cache Storage (sw.js) — as
// "best-effort" by default, which means exactly what it sounds like: all of it is
// eligible for eviction, and the browser neither asks nor tells you. Three ways that
// bites a local-first app with no account to fall back on:
//
//   • Chrome/Edge evict least-recently-used best-effort origins when the disk gets
//     tight. Nothing about the app is at fault and nothing is logged.
//   • Safari's ITP deletes ALL script-writable storage for a site after 7 days
//     without a first-party interaction.
//   • Firefox clears it on quit if "Delete cookies and site data when Firefox is
//     closed" is on.
//
// In every case the magic key in localStorage goes with the decks in IndexedDB, so
// the learner comes back to a first-time-visitor app AND can't restore from the
// synced copy. Hence this file: one call, made on mount, that moves the origin from
// "best-effort" to "persistent" so the browser has to keep it until the user clears
// it deliberately.
//
// It is a request, not a command. Chrome grants it silently when the site is
// installed as a PWA or has enough engagement and otherwise refuses without a
// prompt; Firefox prompts; Safari grants it for installed web apps. A refusal is not
// an error — it's the honest state, which is why the Save & Sync panel reports it
// rather than swallowing it.

export type PersistState =
  /** The browser has promised to keep this origin's storage until the user clears it. */
  | "persisted"
  /** Storage works, but the browser may evict it at any time without warning. */
  | "best-effort"
  /** No Storage API — nothing to ask, and nothing can be promised. */
  | "unsupported";

/** Idempotent and cheap to call again: checks before asking, so a page that already
 *  holds the grant doesn't re-request it on every mount. */
export async function requestPersistentStorage(): Promise<PersistState> {
  try {
    if (typeof navigator === "undefined" || !navigator.storage?.persist || !navigator.storage?.persisted) {
      return "unsupported";
    }
    if (await navigator.storage.persisted()) return "persisted";
    return (await navigator.storage.persist()) ? "persisted" : "best-effort";
  } catch {
    // Private browsing and some embedded webviews throw rather than return false.
    return "unsupported";
  }
}

/** Reports without asking — for rendering status without triggering a Firefox prompt. */
export async function getPersistState(): Promise<PersistState> {
  try {
    if (typeof navigator === "undefined" || !navigator.storage?.persisted) return "unsupported";
    return (await navigator.storage.persisted()) ? "persisted" : "best-effort";
  } catch {
    return "unsupported";
  }
}
