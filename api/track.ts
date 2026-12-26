import type { IncomingMessage, ServerResponse } from "node:http";

type ApiRequest = IncomingMessage;

type ApiResponse = ServerResponse & {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
};

const ALLOWED_EVENTS = new Set([
  "apk_download_click",
  "apk_download_initiated",
]);

function getDeviceCategory(userAgent: string | undefined): "mobile" | "desktop" {
  if (!userAgent) return "desktop";
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)
    ? "mobile"
    : "desktop";
}

function getReferrerHost(referer: string | undefined): string {
  if (!referer) return "direct";
  try {
    return new URL(referer).hostname || "direct";
  } catch {
    return "direct";
  }
}

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST" && req.method !== "GET") {
    res.setHeader("Allow", "GET, POST");
    res.status(405).end();
    return;
  }

  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    const event = url.searchParams.get("event");

    if (!event || !ALLOWED_EVENTS.has(event)) {
      res.setHeader("Cache-Control", "no-store");
      res.status(400).json({ error: "Invalid event." });
      return;
    }

    const ua = typeof req.headers["user-agent"] === "string" ? req.headers["user-agent"] : undefined;
    const referer = typeof req.headers.referer === "string" ? req.headers.referer : undefined;

    console.info(
      JSON.stringify({
        type: "vitbit_analytics",
        event,
        device: getDeviceCategory(ua),
        referrerHost: getReferrerHost(referer),
        ts: new Date().toISOString(),
      })
    );
  } catch {
    // Never fail loudly on analytics
  }

  res.setHeader("Cache-Control", "no-store");
  res.status(204).end();
}
