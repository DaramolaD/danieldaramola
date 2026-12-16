"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";

type Params = Record<string, string | number | boolean>;

/**
 * Records a visitor action in both Google Analytics 4 and Vercel Analytics.
 * Never throws: tracking must not break a click or a form submit.
 *
 * Events in use: contact_form_sent, contact_form_failed, email_click,
 * email_copied, live_site_click.
 */
export function trackEvent(name: string, params: Params = {}) {
  try {
    sendGAEvent("event", name, params);
  } catch {
    // GA not loaded (e.g. blocked by an ad blocker)
  }
  try {
    track(name, params);
  } catch {
    // Vercel Analytics not available (e.g. local development)
  }
}
