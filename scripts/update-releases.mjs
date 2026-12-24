// Reads the latest release and CHANGELOG.md of every app listed in apps.js and
// writes them to releases.js, which the site loads. Run by
// .github/workflows/update-releases.yml, or by hand: node scripts/update-releases.mjs
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const ROOT = new URL("../", import.meta.url);
const OUT = new URL("releases.js", ROOT);
const PREFIX = "window.GB_RELEASES = ";
const APK_NAME = "app-release.apk";
const MAX_VERSIONS = 5;

const problems = [];

function readApps() {
  const source = readFileSync(new URL("apps.js", ROOT), "utf8");
  const pattern = /\bid: "([\w-]+)",\s+name: "[^"]+",[\s\S]*?repoUrl: "https:\/\/github\.com\/([\w.-]+\/[\w.-]+)"/g;
  return [...source.matchAll(pattern)].map(([, id, repo]) => ({ id, repo }));
}

function readPrevious() {
  if (!existsSync(OUT)) return {};
  const source = readFileSync(OUT, "utf8");
  return JSON.parse(source.slice(source.indexOf(PREFIX) + PREFIX.length).trim().replace(/;$/, ""));
}

async function get(url, headers = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (attempt === 3) throw new Error(`${url}: ${err.message}`);
      await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    }
  }
}

const bare = (version) => version.replace(/^v/i, "");

// Parses the Keep a Changelog subset used in the app repos. Unreleased sections are left out.
export function parseChangelog(markdown) {
  const versions = [];
  let version = null;
  let section = null;
  let last = null;

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^## +(.*)$/);
    if (heading) {
      const match = heading[1].match(/^\[?v?(\d[\w.+-]*)\]?(?:\s+-\s+(\d{4}-\d{2}-\d{2}))?/i);
      version = match ? { version: match[1], date: match[2] || null, intro: "", sections: [] } : null;
      if (version) versions.push(version);
      section = last = null;
      continue;
    }
    if (!version || /^\[[^\]]+\]:\s/.test(line)) continue;

    const title = line.match(/^### +(.*)$/);
    const item = line.match(/^\s*[-*] +(.*)$/);
    if (title) {
      section = { title: title[1].trim(), items: [] };
      version.sections.push(section);
      last = null;
    } else if (item) {
      if (!section) version.sections.push((section = { title: "", items: [] }));
      section.items.push(item[1].trim());
      last = section;
    } else if (!line.trim()) {
      last = null;
    } else if (last) {
      last.items[last.items.length - 1] += ` ${line.trim()}`;
    } else if (!section) {
      version.intro = `${version.intro} ${line.trim()}`.trim();
    }
  }
  return versions;
}

async function readApp({ id, repo }, previous) {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "gatobolso.github.io" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const [releaseText, changelogText] = await Promise.all([
      get(`https://api.github.com/repos/${repo}/releases/latest`, headers),
      get(`https://raw.githubusercontent.com/${repo}/HEAD/CHANGELOG.md`)
    ]);

    if (!releaseText) {
      if (!previous) {
        console.log(`${id}: no releases yet`);
        return null;
      }
      problems.push(`${repo}: the latest release can no longer be read. The site keeps showing ${previous.version}.`);
      return previous;
    }

    const release = JSON.parse(releaseText);
    const tag = release.tag_name;
    const hasApk = release.assets.some((asset) => asset.name === APK_NAME);
    if (!hasApk) {
      problems.push(`${repo} ${tag}: the release has no ${APK_NAME}. The site links to the releases page instead.`);
    }

    const all = parseChangelog(changelogText || "");
    const start = all.findIndex((entry) => entry.version === bare(tag));
    if (start < 0) problems.push(`${repo} ${tag}: CHANGELOG.md has no section for this version.`);
    const changelog = all.slice(Math.max(start, 0), Math.max(start, 0) + MAX_VERSIONS);

    console.log(`${id}: ${tag}, ${changelog.length} changelog version(s)`);
    return {
      version: `v${bare(tag)}`,
      date: release.published_at.slice(0, 10),
      url: release.html_url,
      hasApk,
      changelogUrl: changelogText ? `https://github.com/${repo}/blob/HEAD/CHANGELOG.md` : null,
      changelogLang: /^### +(Added|Changed|Fixed|Removed|Deprecated|Security)\b/m.test(changelogText || "") ? "en" : "es",
      changelog
    };
  } catch (err) {
    problems.push(`${repo}: ${err.message}`);
    return previous || null;
  }
}

const apps = readApps();
if (!apps.length) throw new Error("No apps found in apps.js");

const previous = readPrevious();
const results = await Promise.all(apps.map((app) => readApp(app, previous[app.id])));
const data = {};
apps.forEach((app, i) => {
  if (results[i]) data[app.id] = results[i];
});

writeFileSync(
  OUT,
  `// Generated by scripts/update-releases.mjs. Do not edit by hand.\n${PREFIX}${JSON.stringify(data, null, 2)};\n`
);

for (const problem of problems) console.log(process.env.GITHUB_ACTIONS ? `::error::${problem}` : `PROBLEM: ${problem}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `problems=${problems.length}\n`);
