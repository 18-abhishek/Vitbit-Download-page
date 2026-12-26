import { track } from "@vercel/analytics";

const CLICK_DEDUPE_MS = 1500;
let lastDownloadClickAt = 0;

/**
 * Records an APK download button click asynchronously without blocking navigation.
 * Deduplicates accidental rapid double-clicks within 1.5s.
 */
export function trackApkDownloadClick(): void {
  if (typeof window === "undefined") return;

  const now = Date.now();
  if (now - lastDownloadClickAt < CLICK_DEDUPE_MS) {
    return;
  }
  lastDownloadClickAt = now;

  try {
    track("apk_download_click");
  } catch {
    // Analytics must never interrupt download flow
  }

  try {
    const endpoint = "/api/track?event=apk_download_click";
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(endpoint);
    } else {
      void fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  } catch {
    // Ignore beacon/network errors
  }
}
