#!/usr/bin/env node
/**
 * Daily Skill Knowledge Collector
 * Zero-dependency Node.js 22 script that gathers fresh releases, tools,
 * technical discussions, and papers across coding, Three.js/VRM game dev,
 * and AI image generation, then writes structured Markdown digests.
 */

import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, "config.json");
const DIGESTS_DIR = path.join(ROOT, "digests");

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const now = new Date();
const isoDate = now.toISOString().slice(0, 10);
const year = isoDate.slice(0, 4);
const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
const sevenDaysAgoIso = sevenDaysAgo.toISOString().slice(0, 10);
const sevenDaysAgoUnix = Math.floor(sevenDaysAgo.getTime() / 1000);

function ghHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "daily-skill-knowledge-collector",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchJson(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchText(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function cleanSnippet(text, maxLen = 220) {
  if (!text) return "";
  const cleaned = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).trim()}…`;
}

async function collectTrackedReleases(repos) {
  const results = [];
  for (const repo of repos) {
    try {
      let data = null;
      try {
        data = await fetchJson(
          `https://api.github.com/repos/${repo}/releases/latest`,
          { headers: ghHeaders() }
        );
      } catch {
        const list = await fetchJson(
          `https://api.github.com/repos/${repo}/releases?per_page=1`,
          { headers: ghHeaders() }
        );
        data = Array.isArray(list) && list.length > 0 ? list[0] : null;
      }

      if (data) {
        const published = (data.published_at || data.created_at || "").slice(0, 10);
        const isRecent = published >= sevenDaysAgoIso;
        results.push({
          repo,
          tag: data.tag_name || data.name || "latest",
          published,
          isRecent,
          url: data.html_url,
          summary: cleanSnippet(data.body, 240),
        });
      } else {
        const tags = await fetchJson(
          `https://api.github.com/repos/${repo}/tags?per_page=1`,
          { headers: ghHeaders() }
        );
        const latestTag = tags?.[0]?.name || "none";
        results.push({
          repo,
          tag: latestTag,
          published: "-",
          isRecent: false,
          url: `https://github.com/${repo}/releases/tag/${encodeURIComponent(latestTag)}`,
          summary: "Latest tag (no GitHub Release body).",
        });
      }
    } catch (err) {
      results.push({
        repo,
        tag: "unavailable",
        published: "-",
        isRecent: false,
        url: `https://github.com/${repo}/releases`,
        summary: `Could not fetch release (${err.message})`,
      });
    }
  }
  return results;
}

async function collectTrendingRepos(topicQueries) {
  const sections = [];
  for (const item of topicQueries) {
    const q = `${item.query} pushed:>=${sevenDaysAgoIso}`;
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(
      q
    )}&sort=updated&order=desc&per_page=5`;
    try {
      const data = await fetchJson(url, { headers: ghHeaders() });
      const repos = (data.items || []).map((r) => ({
        name: r.full_name,
        stars: r.stargazers_count,
        updated: (r.pushed_at || "").slice(0, 10),
        url: r.html_url,
        description: cleanSnippet(r.description || "No description", 180),
      }));
      sections.push({ label: item.label, repos });
    } catch (err) {
      sections.push({ label: item.label, error: err.message, repos: [] });
    }
  }
  return sections;
}

async function collectHackerNews(hnQueries) {
  const sections = [];
  for (const item of hnQueries) {
    const terms = item.terms || (item.query ? [item.query] : []);
    const seen = new Map();
    let lastError = null;
    for (const term of terms) {
      const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(
        term
      )}&tags=story&numericFilters=${encodeURIComponent(
        `created_at_i>${sevenDaysAgoUnix},points>=15`
      )}&hitsPerPage=4`;
      try {
        const data = await fetchJson(url);
        for (const h of data.hits || []) {
          if (!seen.has(h.objectID)) {
            seen.set(h.objectID, {
              title: h.title,
              points: h.points || 0,
              comments: h.num_comments || 0,
              url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
              hnUrl: `https://news.ycombinator.com/item?id=${h.objectID}`,
            });
          }
        }
      } catch (err) {
        lastError = err.message;
      }
    }
    const stories = Array.from(seen.values())
      .sort((a, b) => b.points - a.points)
      .slice(0, 5);
    sections.push({
      label: item.label,
      error: stories.length === 0 ? lastError : null,
      stories,
    });
  }
  return sections;
}

function parseArxivEntries(xml) {
  const entries = [];
  const matches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g);
  for (const m of matches) {
    const block = m[1];
    const title = cleanSnippet(
      (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "",
      160
    );
    const id = ((block.match(/<id>([\s\S]*?)<\/id>/) || [])[1] || "").trim();
    const published = (
      (block.match(/<published>([\s\S]*?)<\/published>/) || [])[1] || ""
    ).slice(0, 10);
    const summary = cleanSnippet(
      (block.match(/<summary>([\s\S]*?)<\/summary>/) || [])[1] || "",
      200
    );
    if (title && id) {
      entries.push({ title, url: id, published, summary });
    }
  }
  return entries;
}

async function collectArxiv(arxivQueries) {
  const sections = [];
  for (const item of arxivQueries) {
    const url = `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(
      item.query
    )}&sortBy=submittedDate&sortOrder=descending&max_results=4`;
    try {
      const xml = await fetchText(url, {
        headers: { "User-Agent": "daily-skill-knowledge-collector" },
      });
      sections.push({ label: item.label, papers: parseArxivEntries(xml) });
    } catch (err) {
      sections.push({ label: item.label, error: err.message, papers: [] });
    }
  }
  return sections;
}

async function synthesizeSkillCandidates(rawMarkdown) {
  if (!GEMINI_API_KEY) return null;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;

  const prompt = [
    "You are distilling a daily technical digest for a Three.js / WebGPU / VRM / TypeScript game developer who also uses AI image generation for game assets.",
    "From the raw digest below, extract 3 to 6 concrete, high-signal 'Skill Merge Candidates' — actionable API changes, performance techniques, gotchas, or workflows worth merging into Antigravity skills.",
    "Format as concise Markdown bullet points grouped by target skill (e.g., `threejs-webgpu-tsl-perf`, `ts-game-loop-architecture`, `game-asset-image-gen`, or a new skill name). Skip hype and filler.",
    "",
    rawMarkdown.slice(0, 12000),
  ].join("\n");

  try {
    const data = await fetchJson(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
      }),
    });
    const text =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
    return text.trim() || null;
  } catch (err) {
    return `_Optional Gemini synthesis skipped (${err.message})._`;
  }
}

function buildDigestMarkdown({ releases, trending, hn, arxiv, synthesis }) {
  const lines = [];
  lines.push(`# Daily Skill Digest — ${isoDate}`);
  lines.push("");
  lines.push(
    `> Automated daily briefing for **coding**, **Three.js / WebGPU / VRM game dev**, and **AI image generation**.`
  );
  lines.push(`> Generated at \`${now.toISOString()}\``);
  lines.push("");

  if (synthesis) {
    lines.push("## Skill Merge Candidates (AI Synthesis)");
    lines.push("");
    lines.push(synthesis);
    lines.push("");
  }

  lines.push("## 1. Tracked Stack Releases");
  lines.push("");
  lines.push("| Repository | Latest Tag | Published | Status | Notes |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const r of releases) {
    const status = r.isRecent ? "NEW (<=7d)" : "stable";
    const safeNotes = (r.summary || "-").replace(/\|/g, "\\|");
    lines.push(
      `| [${r.repo}](https://github.com/${r.repo}) | [${r.tag}](${r.url}) | ${r.published} | ${status} | ${safeNotes} |`
    );
  }
  lines.push("");

  lines.push("## 2. Active Open-Source Repositories (Updated Last 7 Days)");
  lines.push("");
  for (const sec of trending) {
    lines.push(`### ${sec.label}`);
    if (sec.error) {
      lines.push(`- _Fetch warning: ${sec.error}_`);
    } else if (sec.repos.length === 0) {
      lines.push("- _No matching repositories updated in the last 7 days._");
    } else {
      for (const repo of sec.repos) {
        lines.push(
          `- **[${repo.name}](${repo.url})** (★ ${repo.stars}, updated ${repo.updated}) — ${repo.description}`
        );
      }
    }
    lines.push("");
  }

  lines.push("## 3. Technical Discussions (Hacker News, Last 7 Days)");
  lines.push("");
  for (const sec of hn) {
    lines.push(`### ${sec.label}`);
    if (sec.error) {
      lines.push(`- _Fetch warning: ${sec.error}_`);
    } else if (sec.stories.length === 0) {
      lines.push("- _No matching high-signal stories in the last 7 days._");
    } else {
      for (const s of sec.stories) {
        lines.push(
          `- [${s.title}](${s.url}) (${s.points} pts · [${s.comments} comments](${s.hnUrl}))`
        );
      }
    }
    lines.push("");
  }

  lines.push("## 4. Recent Research Papers (arXiv)");
  lines.push("");
  for (const sec of arxiv) {
    lines.push(`### ${sec.label}`);
    if (sec.error) {
      lines.push(`- _Fetch warning: ${sec.error}_`);
    } else if (sec.papers.length === 0) {
      lines.push("- _No matching papers returned._");
    } else {
      for (const p of sec.papers) {
        lines.push(`- **[${p.title}](${p.url})** (${p.published}) — ${p.summary}`);
      }
    }
    lines.push("");
  }

  lines.push("---");
  lines.push(
    "_To merge insights from this digest into your Antigravity skills database, ask Antigravity: `run daily skill learner`._"
  );
  lines.push("");

  return lines.join("\n");
}

async function rebuildIndex() {
  const entries = [];
  let years = [];
  try {
    years = await fs.readdir(DIGESTS_DIR);
  } catch {
    return;
  }

  for (const y of years) {
    if (!/^\d{4}$/.test(y)) continue;
    const yearDir = path.join(DIGESTS_DIR, y);
    const files = await fs.readdir(yearDir);
    for (const f of files) {
      if (/^\d{4}-\d{2}-\d{2}\.md$/.test(f)) {
        entries.push({ date: f.slice(0, 10), relPath: `${y}/${f}` });
      }
    }
  }

  entries.sort((a, b) => b.date.localeCompare(a.date));
  const recent = entries.slice(0, 30);

  const lines = [
    "# Daily Skill Digest Index",
    "",
    `- **Latest:** [LATEST.md](./LATEST.md) (${entries[0]?.date || isoDate})`,
    "",
    "## Recent Digests (Last 30)",
    "",
    ...recent.map((e) => `- [${e.date}](./${e.relPath})`),
    "",
  ];

  await fs.writeFile(path.join(DIGESTS_DIR, "INDEX.md"), lines.join("\n"), "utf8");
}

async function main() {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, "utf8"));

  console.log(`[daily-skill-digest] Collecting digest for ${isoDate}...`);
  const [releases, trending, hn, arxiv] = await Promise.all([
    collectTrackedReleases(config.trackedRepos || []),
    collectTrendingRepos(config.githubTopicQueries || []),
    collectHackerNews(config.hackerNewsQueries || []),
    collectArxiv(config.arxivQueries || []),
  ]);

  const rawMarkdown = buildDigestMarkdown({
    releases,
    trending,
    hn,
    arxiv,
    synthesis: null,
  });

  const synthesis = await synthesizeSkillCandidates(rawMarkdown);
  const finalMarkdown = synthesis
    ? buildDigestMarkdown({ releases, trending, hn, arxiv, synthesis })
    : rawMarkdown;

  const yearDir = path.join(DIGESTS_DIR, year);
  await fs.mkdir(yearDir, { recursive: true });

  const datedPath = path.join(yearDir, `${isoDate}.md`);
  const latestPath = path.join(DIGESTS_DIR, "LATEST.md");

  await fs.writeFile(datedPath, finalMarkdown, "utf8");
  await fs.writeFile(latestPath, finalMarkdown, "utf8");
  await rebuildIndex();

  console.log(`[daily-skill-digest] Wrote ${datedPath} and ${latestPath}`);
}

main().catch((err) => {
  console.error("[daily-skill-digest] Fatal error:", err);
  process.exit(1);
});
