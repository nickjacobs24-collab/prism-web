import posthog from "posthog-js";
import { isOptedOut } from "@/lib/analytics-optout";

// Cookieless, memory-only analytics: page views (with UTM properties) only.
// No autocapture, no session replay, nothing written to browser storage.
// Skipped in local dev so test sessions never send events to production.
// Visitors who used the footer "Opt out of analytics" link are never
// initialised, and before_send drops anything queued if they opt out mid-visit.
// Client IP masking is the project-level "Discard client IP data" setting
// (the SDK's `ip` option is deprecated and has no effect).
if (process.env.NODE_ENV === "production" && !isOptedOut()) {
  posthog.init("phc_swZK9z9seeFSmfCnNas734MtVJUh6w39ustKFdpGoJMo", {
    api_host: "/ingest",
    ui_host: "https://eu.posthog.com",
    persistence: "memory",
    autocapture: false,
    capture_pageview: "history_change",
    capture_pageleave: false,
    disable_session_recording: true,
    disable_surveys: true,
    before_send: (event) => (isOptedOut() ? null : event),
  });
}
