export const STOP_JINGLE_EVENT = "iedf:stop-jingle";

/** Pause the homepage jingle so a film can play on its own. */
export function stopJingle() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(STOP_JINGLE_EVENT));
}
