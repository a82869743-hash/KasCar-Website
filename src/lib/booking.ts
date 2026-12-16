import { waLink } from "../config/site";

/**
 * Sends a booking straight to KasCar's WhatsApp (the number in config/site.ts):
 * opens WhatsApp with a neat, filled-in message to the owner — the customer just taps Send.
 * Returns the link so the form can show a "tap here" fallback.
 */
export function sendBooking(title: string, fields: [label: string, value: string | undefined][]): string {
  const lines = [
    `*${title}*`,
    "",
    ...fields.filter(([, v]) => v && v.trim()).map(([k, v]) => `*${k}:* ${v!.trim()}`),
    "",
    "_Sent from the KASCAR website_",
  ];
  const url = waLink(lines.join("\n"));
  // phones: go straight into the WhatsApp app; computers: open WhatsApp Web / Desktop in a new tab
  const touch = window.matchMedia?.("(pointer: coarse)").matches;
  if (touch) window.location.href = url;
  else {
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url; // pop-up blocked: go there in this tab
  }
  return url;
}

/** Indian mobile numbers: 10 digits, optional +91 / 0 in front. */
export const PHONE_PATTERN = "(\\+?91[\\s\\-]?|0)?[6-9]\\d{4}[\\s\\-]?\\d{5}";
export const PHONE_HINT = "Enter a 10-digit mobile number, e.g. 98765 43210";
