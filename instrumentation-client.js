import posthog from "posthog-js";

// Cookieless, memory-only analytics: page views (with UTM properties) only.
// No autocapture, no session replay, nothing written to browser storage.
// Skipped in local dev so test sessions never send events to production.
if (process.env.NODE_ENV === "production") {
  posthog.init("phc_swZK9z9seeFSmfCnNas734MtVJUh6w39ustKFdpGoJMo", {
    api_host: "/ingest",
    ui_host: "https://eu.posthog.com",
    persistence: "memory",
    autocapture: false,
    capture_pageview: "history_change",
    capture_pageleave: false,
    disable_session_recording: true,
    disable_surveys: true,
  });
}
