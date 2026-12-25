interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
}

interface GitHubAsset {
  name?: string;
  browser_download_url?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  assets?: GitHubAsset[];
  message?: string;
}

const GITHUB_LATEST_API =
  "https://api.github.com/repos/bakaprince/vitbit-stable/releases/latest";
const GITHUB_LATEST_WEB =
  "https://github.com/bakaprince/vitbit-stable/releases/latest";
const REQUEST_TIMEOUT_MS = 8000;

async function resolveApkFromWebFallback(): Promise<string | null> {
  const latestRes = await fetch(GITHUB_LATEST_WEB, {
    redirect: "manual",
    headers: { "User-Agent": "vitbit-download-page" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const location = latestRes.headers.get("location");
  const tagMatch = location?.match(/\/releases\/tag\/([^/?#]+)/);
  if (!tagMatch) return null;

  const tag = tagMatch[1];
  const expandedUrl = `https://github.com/bakaprince/vitbit-stable/releases/expanded_assets/${encodeURIComponent(tag)}`;
  const assetsRes = await fetch(expandedUrl, {
    headers: { "User-Agent": "vitbit-download-page" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!assetsRes.ok) return null;
  const html = await assetsRes.text();
  const apkMatch = html.match(/href="([^"]+\.apk)"/i);
  if (!apkMatch) return null;

  const href = apkMatch[1];
  return href.startsWith("http") ? href : `https://github.com${href}`;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "vitbit-download-page",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const apiRes = await fetch(GITHUB_LATEST_API, {
      headers,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (apiRes.status === 404) {
      res.setHeader("Cache-Control", "no-store");
      res.status(404).json({ error: "No published release found." });
      return;
    }

    if (apiRes.status === 403 || apiRes.status === 429) {
      const fallbackUrl = await resolveApkFromWebFallback();
      if (fallbackUrl) {
        res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
        res.setHeader("Location", fallbackUrl);
        res.status(302).end();
        return;
      }
      res.setHeader("Cache-Control", "no-store");
      res.status(502).json({ error: "GitHub API rate limit exceeded." });
      return;
    }

    if (!apiRes.ok) {
      res.setHeader("Cache-Control", "no-store");
      res.status(502).json({ error: `GitHub API error (HTTP ${apiRes.status}).` });
      return;
    }

    const release = (await apiRes.json()) as GitHubReleaseResponse;
    const apkAsset = release.assets?.find(
      (asset) =>
        typeof asset?.name === "string" &&
        asset.name.toLowerCase().endsWith(".apk") &&
        typeof asset?.browser_download_url === "string"
    );

    if (!apkAsset?.browser_download_url) {
      res.setHeader("Cache-Control", "no-store");
      res.status(404).json({ error: "No APK asset found in the latest release." });
      return;
    }

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.setHeader("Location", apkAsset.browser_download_url);
    res.status(302).end();
  } catch {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "Unable to reach GitHub Releases API." });
  }
}
