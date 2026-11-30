import type { PostHog } from "posthog-js";
import type { CountAdapter } from "./count";

const EU_POSTHOG_HOST = "https://eu.i.posthog.com";

// posthog-js is ~100 KB of JS that is only needed once a visitor Accepts
// Consent, so it is fetched on first init() instead of shipping in the main
// bundle. Every call is chained onto `ready` so their order is preserved
// while the SDK is still downloading.
export const createPosthogAdapter = (
  key = process.env.NEXT_PUBLIC_POSTHOG_KEY,
  host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? EU_POSTHOG_HOST
): CountAdapter => {
  let ready: Promise<PostHog | null> | null = null;
  let capturing = false;

  const withSdk = (fn: (posthog: PostHog) => void) => {
    void ready?.then((posthog) => {
      if (posthog) fn(posthog);
    });
  };

  return {
    init: () => {
      if (!key) return;
      if (!ready) {
        ready = import("posthog-js")
          .then(({ default: posthog }) => {
            posthog.init(key, {
              api_host: host,
              autocapture: false,
              capture_pageview: false,
              capture_pageleave: false,
              rageclick: false,
              capture_dead_clicks: false,
              disable_session_recording: true,
              disable_surveys: true,
              advanced_disable_flags: true,
            });
            return posthog;
          })
          .catch(() => null);
      } else {
        withSdk((posthog) => posthog.opt_in_capturing());
      }
      capturing = true;
    },
    capture: (event, properties) => {
      if (!capturing) return;
      withSdk((posthog) => posthog.capture(event, properties));
    },
    shutdown: () => {
      if (!capturing) return;
      withSdk((posthog) => {
        posthog.opt_out_capturing();
        posthog.reset();
      });
      capturing = false;
    },
  };
};
