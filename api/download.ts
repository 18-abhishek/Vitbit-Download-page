import type { IncomingMessage, ServerResponse } from "node:http";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

type ApiRequest = IncomingMessage;

type ApiResponse = ServerResponse & {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
};

interface GitHubAsset {
  name?: string;
  browser_download_url?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  assets?: GitHubAsset[];
  message?: string;
}

interface ResolvedRelease {
  apkUrl: string;
  tag: string;
}

const GITHUB_LATEST_API =
  "https://api.github.com/repos/bakaprince/vitbit-stable/releases/latest";
const GITHUB_LATEST_WEB =
  "https://github.com/bakaprince/vitbit-stable/releases/latest";
const CONTROL_CENTER_DOWNLOAD_URL =
  "https://vitbit-control-center.vitbit-helpdesk.workers.dev/v1/public/download/latest?source=website";
const API_TIMEOUT_MS = 8000;
const STREAM_TIMEOUT_MS = 30000;

export function buildApkFilename(tag?: string): string {
  if (!tag || typeof tag !== "string") {
    return "VITBIT-latest.apk";
  }

  const withoutHash = tag.trim().replace(/-[0-9a-f]{5,}$/i, "");
  const sanitized = withoutHash.replace(/[^A-Za-z0-9._-]/g, "");

  if (!sanitized) {
    return "VITBIT-latest.apk";
  }

  return `VITBIT-${sanitized}.apk`;
}

async function resolveApkFromWebFallback(): Promise<ResolvedRelease | null> {
  const latestRes = await fetch(GITHUB_LATEST_WEB, {
    redirect: "manual",
    headers: { "User-Agent": "vitbit-download-page" },
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  });

  const location = latestRes.headers.get("location");
  const tagMatch = location?.match(/\/releases\/tag\/([^/?#]+)/);
  if (!tagMatch) return null;

  const tag = decodeURIComponent(tagMatch[1]);
  const expandedUrl = `https://github.com/bakaprince/vitbit-stable/releases/expanded_assets/${encodeURIComponent(tag)}`;
  const assetsRes = await fetch(expandedUrl, {
    headers: { "User-Agent": "vitbit-download-page" },
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  });

  if (!assetsRes.ok) return null;
  const html = await assetsRes.text();
  const apkMatch = html.match(/href="([^"]+\.apk)"/i);
  if (!apkMatch) return null;

  const href = apkMatch[1];
  const apkUrl = href.startsWith("http") ? href : `https://github.com${href}`;
  return { apkUrl, tag };
}

async function resolveLatestRelease(): Promise<
  | { ok: true; data: ResolvedRelease }
  | { ok: false; status: number; error: string }
> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vitbit-download-page",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const apiRes = await fetch(GITHUB_LATEST_API, {
    headers,
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  });

  if (apiRes.status === 404) {
    return { ok: false, status: 404, error: "No published release found." };
  }

  if (apiRes.status === 403 || apiRes.status === 429) {
    const fallback = await resolveApkFromWebFallback();
    if (fallback) {
      return { ok: true, data: fallback };
    }
    return { ok: false, status: 502, error: "GitHub API rate limit exceeded." };
  }

  if (!apiRes.ok) {
    return { ok: false, status: 502, error: `GitHub API error (HTTP ${apiRes.status}).` };
  }

  const release = (await apiRes.json()) as GitHubReleaseResponse;
  const apkAsset = release.assets?.find(
    (asset) =>
      typeof asset?.name === "string" &&
      asset.name.toLowerCase().endsWith(".apk") &&
      typeof asset?.browser_download_url === "string"
  );

  if (!apkAsset?.browser_download_url) {
    return { ok: false, status: 404, error: "No APK asset found in the latest release." };
  }

  return {
    ok: true,
    data: {
      apkUrl: apkAsset.browser_download_url,
      tag: release.tag_name ?? "",
    },
  };
}

async function resolveViaControlCenter(): Promise<
  | { ok: true; data: ResolvedRelease }
  | { ok: false; disabled: true; status: number; error: string }
  | { ok: false; disabled: false }
> {
  try {
    const ccRes = await fetch(CONTROL_CENTER_DOWNLOAD_URL, {
      redirect: "manual",
      headers: { "User-Agent": "vitbit-download-page" },
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
    });

    if (ccRes.status === 503) {
      return {
        ok: false,
        disabled: true,
        status: 503,
        error: "APK downloads are temporarily paused for maintenance.",
      };
    }

    const location = ccRes.headers.get("location");
    if (ccRes.status >= 300 && ccRes.status < 400 && location) {
      const tagMatch = location.match(/\/releases\/download\/([^/]+)\//);
      const tag = tagMatch ? decodeURIComponent(tagMatch[1]) : "";
      return { ok: true, data: { apkUrl: location, tag } };
    }
  } catch {
    // Fail open to direct GitHub resolution if Control Center is unreachable
  }

  return { ok: false, disabled: false };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  try {
    let resolved:
      | { ok: true; data: ResolvedRelease }
      | { ok: false; status: number; error: string }
      | null = null;

    const rangeHeader =
      typeof req.headers.range === "string" ? req.headers.range.trim() : "";
    const isInitialDownload = !rangeHeader || /^bytes=0-/i.test(rangeHeader);

    // Route initial GET downloads through Control Center so D1 download_events records the download
    if (req.method !== "HEAD" && isInitialDownload) {
      const cc = await resolveViaControlCenter();
      if (cc.ok) {
        resolved = cc;
      } else if (cc.disabled) {
        res.setHeader("Cache-Control", "no-store");
        res.status(cc.status).json({ error: cc.error });
        return;
      }
    }

    if (!resolved) {
      resolved = await resolveLatestRelease();
    }

    if (!resolved.ok) {
      res.setHeader("Cache-Control", "no-store");
      res.status(resolved.status).json({ error: resolved.error });
      return;
    }

    const filename = buildApkFilename(resolved.data.tag);
    const apkHeaders: Record<string, string> = {
      "User-Agent": "vitbit-download-page",
    };
    if (rangeHeader && req.method !== "HEAD") {
      apkHeaders.Range = rangeHeader;
    }

    const apkRes = await fetch(resolved.data.apkUrl, {
      method: req.method === "HEAD" ? "HEAD" : "GET",
      redirect: "follow",
      headers: apkHeaders,
      signal: AbortSignal.timeout(STREAM_TIMEOUT_MS),
    });

    if (!apkRes.ok) {
      res.setHeader("Cache-Control", "no-store");
      res.status(502).json({ error: `Failed to fetch APK asset (HTTP ${apkRes.status}).` });
      return;
    }

    res.setHeader("Content-Type", "application/vnd.android.package-archive");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control", "no-store");

    const contentLength = apkRes.headers.get("content-length");
    if (contentLength) {
      res.setHeader("Content-Length", contentLength);
    }

    const contentRange = apkRes.headers.get("content-range");
    if (contentRange) {
      res.setHeader("Content-Range", contentRange);
    }

    res.status(apkRes.status === 206 ? 206 : 200);

    if (req.method !== "HEAD" && isInitialDownload) {
      const ua = typeof req.headers["user-agent"] === "string" ? req.headers["user-agent"] : "";
      const device = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
        ? "mobile"
        : "desktop";
      console.info(
        JSON.stringify({
          type: "vitbit_analytics",
          event: "apk_download_initiated",
          version: resolved.data.tag || "latest",
          filename,
          device,
          ts: new Date().toISOString(),
        })
      );
    }

    if (req.method === "HEAD" || !apkRes.body) {
      res.end();
      return;
    }

    await pipeline(Readable.fromWeb(apkRes.body as never), res);
  } catch {
    if (!res.headersSent) {
      res.setHeader("Cache-Control", "no-store");
      res.status(502).json({ error: "Unable to stream APK from GitHub Releases." });
    } else {
      res.end();
    }
  }
}
