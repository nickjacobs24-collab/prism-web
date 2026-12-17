// Visitor's PostHog analytics opt-out. The only thing ever stored on the
// device is this single flag; PostHog itself stays memory-only (no cookies,
// no storage).
//
// States: "on" (tracking), "saved" (opted out, choice stored on the device),
// "unsaved" (PostHog off for this visit only: the browser would not let us
// store the choice, or would not let us read it, so we default to no tracking).
// Only opted-out states are cached. "on" is re-read from storage every time,
// so an opt-out made in another open tab is honoured here too.
const KEY = "prism_analytics_opt_out";
let offState = null;

export function analyticsState() {
  if (offState) return offState;
  try {
    if (window.localStorage.getItem(KEY) === "1") offState = "saved";
    return offState || "on";
  } catch {
    // Storage unreadable: we can't know the visitor's choice, so no tracking.
    offState = "unsaved";
    return offState;
  }
}

export function isOptedOut() {
  return analyticsState() !== "on";
}

export function optOut() {
  try {
    window.localStorage.setItem(KEY, "1");
    offState = "saved";
  } catch {
    offState = "unsaved";
  }
  return offState;
}
