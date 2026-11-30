import snapshot from "@/data/changelog-snapshot.md?raw";

/**
 * Release facts for the page: the current npm version and the newest changelog
 * entries. Both are read live (cached for an hour) so the site never shows an old
 * version; a bundled CHANGELOG snapshot covers a failed or slow fetch.
 */
export type Release = { version: string; date: string; items: string[] };
export type ReleaseInfo = { version: string; releases: Release[] };

const changelogUrl =
  "https://raw.githubusercontent.com/ossianravn/Friction/main/CHANGELOG.md";
const npmUrl = "https://registry.npmjs.org/@ossianravn%2ffriction/latest";
const cacheMilliseconds = 60 * 60 * 1000;
const fetchTimeoutMilliseconds = 1500;

let cached: { at: number; info: ReleaseInfo } | undefined;

export function parseChangelog(markdown: string): Release[] {
  const releases: Release[] = [];
  let current: Release | undefined;

  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const heading = /^## (\d+\.\d+\.\d+) - (\d{4}-\d{2}-\d{2})\s*$/.exec(line);

    if (heading) {
      current = { version: heading[1]!, date: heading[2]!, items: [] };
      releases.push(current);
    } else if (line.startsWith("## ")) {
      current = undefined;
    } else if (current && line.startsWith("- ")) {
      current.items.push(line.slice(2).trim());
    } else if (current && line.startsWith("  ") && current.items.length > 0) {
      const last = current.items.length - 1;
      current.items[last] = `${current.items[last]} ${line.trim()}`;
    }
  }

  return releases;
}

function compareVersions(left: string, right: string): number {
  const a = left.split(".").map(Number);
  const b = right.split(".").map(Number);

  for (let index = 0; index < 3; index += 1) {
    const difference = (a[index] ?? 0) - (b[index] ?? 0);
    if (difference !== 0) return difference;
  }

  return 0;
}

async function fetchText(url: string): Promise<string | undefined> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(fetchTimeoutMilliseconds),
    });
    return response.ok ? await response.text() : undefined;
  } catch {
    return undefined;
  }
}

async function fetchLatestVersion(): Promise<string | undefined> {
  const body = await fetchText(npmUrl);
  if (body === undefined) return undefined;

  try {
    const version: unknown = JSON.parse(body).version;
    return typeof version === "string" && /^\d+\.\d+\.\d+$/.test(version)
      ? version
      : undefined;
  } catch {
    return undefined;
  }
}

export async function getReleaseInfo(): Promise<ReleaseInfo> {
  if (cached && Date.now() - cached.at < cacheMilliseconds) {
    return cached.info;
  }

  const [liveVersion, liveChangelog] = await Promise.all([
    fetchLatestVersion(),
    fetchText(changelogUrl),
  ]);
  const parsedLive = liveChangelog ? parseChangelog(liveChangelog) : [];
  const all = parsedLive.length > 0 ? parsedLive : parseChangelog(snapshot);
  const version = liveVersion ?? all[0]?.version ?? "";
  // The changelog can name a version minutes before npm publishes it.
  const releases = all.filter(
    (release) => version === "" || compareVersions(release.version, version) <= 0,
  );
  const info = { version, releases };

  // A partial answer is kept for five minutes, so an outage neither slows every
  // request nor pins the fallback for an hour.
  const complete = liveVersion !== undefined && parsedLive.length > 0;
  cached = { at: Date.now() - (complete ? 0 : cacheMilliseconds - 5 * 60 * 1000), info };

  return info;
}
