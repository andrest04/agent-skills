#!/usr/bin/env node
// Mirrors every page of https://bun.com/docs into ../references as Markdown.
// Usage: node scripts/sync-docs.mjs   (or: bun scripts/sync-docs.mjs)
//
// The page list is the union of sitemap.xml and llms.txt, because llms.txt omits
// whole sections. Nothing is written unless every page downloads.
//
// The Markdown endpoint leaves out three things that the site shows, so they are
// saved next to the untouched pages: images (images/), the lint messages in rule
// examples (lint-messages/), and the guide categories (index/guides.md).

import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = "https://bun.com";
const CONCURRENCY = 16;
const ATTEMPTS = 4;
const MIN_PAGES = 300; // Fewer than this means the sitemap format changed.
const MAX_GIF_BYTES = 2_000_000; // Larger GIFs are demos that would double the size of the skill.
const SLUG = /^[A-Za-z0-9_-]+(?:[./][A-Za-z0-9_-]+)*$/;
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "references");
const STAGING = `${OUT}.tmp`;

async function get(url, as = "text") {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (res.ok) return { [as === "text" ? "text" : "bytes"]: await res[as](), type: res.headers.get("content-type") ?? "", url: res.url };
      if (res.status < 500 && res.status !== 429) {
        throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
      }
      throw new Error(`HTTP ${res.status}`);
    } catch (error) {
      if (error.status || attempt === ATTEMPTS) {
        throw Object.assign(new Error(`${url}: ${error.message}`), { status: error.status });
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
    }
  }
}

// "https://bun.com/docs/runtime/index.md" and "https://bun.com/docs/runtime" are the same page.
function toSlug(url) {
  const path = new URL(url).pathname.replace(/\.md$/, "").replace(/\/$/, "");
  const match = path.match(/^\/(?:docs\/?(.*)|(guides(?:\/.*)?))$/);
  if (!match) return null;
  const slug = (match[1] ?? match[2]).replace(/(^|\/)index$/, "") || "index";
  if (!SLUG.test(slug)) throw new Error(`Unexpected page path: ${url}`);
  return slug;
}

async function listSlugs() {
  const [sitemap, llms] = await Promise.all([get(`${ORIGIN}/sitemap.xml`), get(`${ORIGIN}/llms.txt`)]);
  const urls = [
    ...[...sitemap.text.matchAll(/<loc>\s*([^<\s]+)/g)].map((m) => m[1]),
    ...[...llms.text.matchAll(/\]\((https:\/\/bun\.com\/[^)\s]+)\)/g)].map((m) => m[1]),
  ];
  const slugs = [...new Set(urls.map(toSlug).filter(Boolean))].sort();
  if (slugs.length < MIN_PAGES) throw new Error(`Only ${slugs.length} pages found; the site layout may have changed.`);
  return slugs;
}

async function getFirst(urls) {
  for (const [i, url] of urls.entries()) {
    try {
      return await get(url);
    } catch (error) {
      if (error.status !== 404 || i === urls.length - 1) throw error;
    }
  }
}

async function isGone(slug) {
  return get(`${ORIGIN}/docs/${slug}`).then(() => false, (error) => error.status === 404);
}

// Returns null for a page that llms.txt still lists but the site has removed.
async function fetchPage(listed) {
  // The sitemap drops a trailing "index" even inside a name ("no-noninteractive-tab").
  const candidates = listed === "index" ? [`${ORIGIN}/docs.md`]
    : listed === "guides" ? [`${ORIGIN}/guides.md`]
    : [`${ORIGIN}/docs/${listed}.md`, `${ORIGIN}/docs/${listed}index.md`];
  let page;
  try {
    page = await getFirst(candidates);
  } catch (error) {
    if (error.status === 404 && (await isGone(listed))) return null;
    throw error;
  }
  const { text, type, url } = page;
  const slug = url === candidates[1] ? `${listed}index` : listed;
  if (!type.includes("markdown") && !type.includes("text/plain")) throw new Error(`${slug}: expected Markdown, got ${type}`);
  const title = text.match(/^# (.+)$/m)?.[1].trim() ?? slug;
  const summary = text.match(/^# .+\n+> (.+)$/m)?.[1].trim() ?? "";
  return { slug, text, title, summary, finalSlug: toSlug(url) };
}

// Runs task over items with limited concurrency, keeping order. Throws if any item fails.
async function pool(items, task) {
  const results = [];
  const errors = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < items.length) {
        const i = next++;
        try {
          results[i] = await task(items[i]);
        } catch (error) {
          errors.push(error.message);
        }
      }
    }),
  );
  if (errors.length) throw new Error(`${errors.length} downloads failed, nothing was written:\n${errors.join("\n")}`);
  return results;
}

async function fetchAll(slugs) {
  const results = await pool(slugs, fetchPage);
  const pages = results.filter(Boolean);
  const gone = slugs.filter((_, i) => !results[i]);
  if (gone.length) console.log(`Listed by Bun but removed from the site (404): ${gone.join(", ")}`);
  // A page listed under both its full and its shortened name is fetched twice.
  const unique = [...new Map(pages.map((page) => [page.slug, page])).values()];
  return unique.sort((a, b) => (a.slug < b.slug ? -1 : 1));
}

function sectionOf(slug) {
  const parts = slug.split("/");
  if (slug.startsWith("lint/rules/")) return "lint-rules";
  const sections = ["bundler", "compiler", "guides", "lint", "pm", "project", "runtime", "test"];
  return sections.includes(parts[0]) ? parts[0] : "general";
}

function renderEntry({ slug, title, summary, finalSlug, notes = [] }) {
  const moved = finalSlug && finalSlug !== slug ? [`moved to \`${finalSlug}\``] : [];
  const all = [...notes, ...moved];
  return `- [${title}](../docs/${slug}.md)${summary ? `: ${summary}` : ""}${all.length ? ` (${all.join("; ")})` : ""}`;
}

function renderIndex(section, pages) {
  return `# Bun docs index: ${section}\n\n${pages.map(renderEntry).join("\n")}\n`;
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function toText(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
      hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(+dec) : (ENTITIES[name] ?? all));
}

// Groups guides the way https://bun.com/guides does, with its card titles where they differ.
function renderGuidesIndex(pages, html) {
  const list = html.slice(html.indexOf('id="guides-list"'));
  const groups = [];
  const placed = new Set();
  const featured = new Set();
  for (const [, heading, body] of list.matchAll(/<h[23][^>]*>(.*?)<\/h[23]><ul[^>]*>(.*?)<\/ul>/gs)) {
    const cards = [...body.matchAll(/href="\/(guides\/[^"#]+)"[^>]*><span[^>]*>(.*?)<\/span>/gs)];
    if (toText(heading) === "Featured") {
      for (const [, slug] of cards) featured.add(slug);
      continue;
    }
    groups.push([toText(heading), cards.map(([, slug, title]) => ({ slug, card: toText(title) }))]);
  }
  if (!groups.length) throw new Error("No categories found on /guides; the page layout may have changed.");
  const bySlug = new Map(pages.map((page) => [page.slug, page]));
  const sections = groups.map(([heading, cards]) => {
    const entries = cards.filter(({ slug }) => !placed.has(slug)).map(({ slug, card }) => {
      const page = bySlug.get(slug);
      if (!page) throw new Error(`/guides links to ${slug}, which was not downloaded.`);
      placed.add(slug);
      const notes = [card !== page.title && `listed as "${card}"`, featured.has(slug) && "featured"].filter(Boolean);
      return renderEntry({ ...page, notes });
    });
    return `## ${heading}\n\n${entries.join("\n")}`;
  });
  const rest = pages.filter(({ slug }) => !placed.has(slug));
  if (rest.length) sections.push(`## Not listed on /guides\n\n${rest.map(renderEntry).join("\n")}`);
  return `# Bun docs index: guides\n\n${sections.join("\n\n")}\n`;
}

// Messages are attached to the underlined code of each example, in a <template>.
function lintMessages(html) {
  const found = new Set();
  for (const block of html.matchAll(/<pre class="shiki">(.*?)<\/pre>/gs)) {
    for (const line of block[1].split('<span class="line">')) {
      const messages = [...line.matchAll(/<template>(.*?)<\/template>/gs)];
      if (!messages.length) continue;
      const code = toText(line.replace(/<template>.*?<\/template>/gs, "")).trim();
      for (const [, message] of messages) {
        const text = toText(message.replace(/<\/?code>/g, "`").replace(/<\/span>(?=<span class="sq-(?:p|li)")/g, " "));
        found.add(`- ${text.replace(/\s+/g, " ").trim()}\n  at: ${code}`);
      }
    }
  }
  return [...found];
}

// Images and videos outside code blocks. Placeholders and buttons carry no information.
function mediaIn({ slug, text }) {
  const prose = text.replace(/^([ \t]*)(`{3,}|~{3,})[\s\S]*?^[ \t]*\2[ \t]*$/gm, "").replace(/(`+)(?!`)[^\n]*?[^`]\1(?!`)/g, "");
  const refs = [
    ...[...prose.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)].map(([, alt, src]) => ({ alt, src })),
    ...[...prose.matchAll(/<(?:img|Image|Card|video|source)\b[^>]*?\s(?:src|img)=["']([^"']+)["'][^>]*>/g)].map(([tag, src]) => ({
      alt: tag.match(/\s(?:alt|caption|title)="([^"]*)"/)?.[1] ?? "",
      src,
    })),
  ];
  return refs
    .filter(({ src }) => /^(\/images\/|https:)/.test(src) && !/button\.svg$|\/\/example\.com/.test(src))
    .map(({ alt, src }) => ({ slug, src, alt: alt.replace(/\s+/g, " ").trim() }));
}

const EXTENSIONS = { "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/svg+xml": "svg", "image/webp": "webp", "video/mp4": "mp4", "video/quicktime": "mov" };
async function fetchMedia(src) {
  const { bytes, type } = await get(src.startsWith("/") ? `${ORIGIN}/docs${src}` : src, "arrayBuffer");
  const extension = EXTENSIONS[type.split(";")[0]];
  if (!extension) throw new Error(`${src}: expected an image or video, got ${type}`);
  const local = src.startsWith("/images/") ? src.slice("/images/".length) : `external/${src.split("/").pop()}`;
  const file = /\.\w+$/.test(local) ? local : `${local}.${extension}`;
  if (!SLUG.test(file)) throw new Error(`Unexpected media path: ${src}`);
  return { src, file, bytes, skipped: extension === "gif" && bytes.byteLength > MAX_GIF_BYTES };
}

const slugs = await listSlugs();
console.log(`Downloading ${slugs.length} pages...`);
const pages = await fetchAll(slugs);

const mediaRefs = pages.filter(({ slug }) => !slug.startsWith("lint/rules/")).flatMap(mediaIn);
const media = new Map((await pool([...new Set(mediaRefs.map(({ src }) => src))], fetchMedia)).map((m) => [m.src, m]));

const rules = pages.filter(({ slug }) => slug.startsWith("lint/rules/"));
console.log(`Downloading ${media.size} images and the messages of ${rules.length} lint rules...`);
const messages = await pool(rules, async ({ slug }) => lintMessages((await get(`${ORIGIN}/docs/${slug}`)).text));
const messageCount = messages.reduce((sum, list) => sum + list.length, 0);
if (messageCount < rules.length) throw new Error(`Only ${messageCount} lint messages found; the page layout may have changed.`);
const { text: rulesHtml } = await get(`${ORIGIN}/docs/lint/rules`);
const deprecated = new Set([...rulesHtml.matchAll(/<article id="([^"]+)"[^>]*>\s*<h3>(.*?)<\/h3>/gs)]
  .filter(([, , heading]) => heading.includes("<small>deprecated</small>")).map(([, id]) => `lint/rules/${id}`));
for (const rule of rules) if (deprecated.has(rule.slug)) rule.notes = ["deprecated"];
const { text: guidesHtml } = await get(`${ORIGIN}/guides`);

await rm(STAGING, { recursive: true, force: true });
for (const { slug, text } of pages) {
  const file = join(STAGING, "docs", `${slug}.md`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
}

await mkdir(join(STAGING, "index"), { recursive: true });
const sections = Map.groupBy
  ? Map.groupBy(pages, (page) => sectionOf(page.slug))
  : pages.reduce((map, page) => {
      const key = sectionOf(page.slug);
      return map.set(key, [...(map.get(key) ?? []), page]);
    }, new Map());
for (const [section, members] of sections) {
  const content = section === "guides" ? renderGuidesIndex(members, guidesHtml) : renderIndex(section, members);
  await writeFile(join(STAGING, "index", `${section}.md`), content);
}

const saved = [...media.values()].filter(({ skipped }) => !skipped);
for (const { file, bytes } of saved) {
  await mkdir(dirname(join(STAGING, "images", file)), { recursive: true });
  await writeFile(join(STAGING, "images", file), new Uint8Array(bytes));
}
const mediaLines = mediaRefs.map(({ slug, src, alt }) => {
  const { file, skipped } = media.get(src);
  const label = alt || "no description";
  const remote = src.startsWith("/") ? `${ORIGIN}/docs${src}` : src;
  const target = skipped ? `[${label}](${remote}) (not copied: large GIF)` : `[${label}](../images/${file}) from \`${src}\``;
  return `- [${slug}](../docs/${slug}.md): ${target}`;
});
await writeFile(join(STAGING, "index", "images.md"), `# Images and videos by page\n\n${[...new Set(mediaLines)].join("\n")}\n`);

await mkdir(join(STAGING, "lint-messages"), { recursive: true });
const byPlugin = new Map();
rules.forEach(({ slug, title }, i) => {
  if (!messages[i].length) return;
  const plugin = slug.split("/")[2];
  const block = `## [${title}](../docs/${slug}.md)\n\n${messages[i].join("\n")}`;
  byPlugin.set(plugin, [...(byPlugin.get(plugin) ?? []), block]);
});
for (const [plugin, blocks] of byPlugin) {
  const intro = "Messages that bun lint reports for the examples on each rule page, with the line they point to.";
  await writeFile(join(STAGING, "lint-messages", `${plugin}.md`), `# Lint messages: ${plugin}\n\n${intro}\n\n${blocks.join("\n\n")}\n`);
}

const release = (await get("https://github.com/oven-sh/bun/releases/latest")).url.match(/bun-v([\d.]+)$/)?.[1] ?? "unknown";
const { text: license } = await get("https://raw.githubusercontent.com/oven-sh/bun/main/LICENSE.md");
await writeFile(join(STAGING, "BUN-LICENSE.md"), license);
await writeFile(
  join(STAGING, "SOURCE.md"),
  `# Source\n\n- Origin: ${ORIGIN}/docs (unmodified Markdown, one file per page)\n- Downloaded: ${new Date().toISOString().slice(0, 10)}\n- Latest Bun release that day: ${release}\n- Pages: ${pages.length}\n- Images and videos: ${saved.length} (\`images/\`, listed in \`index/images.md\`); ${media.size - saved.length} GIFs over 2 MB are only linked\n- Lint messages: ${messageCount} (\`lint-messages/\`, taken from the rendered rule pages)\n- License of the mirrored docs: see \`BUN-LICENSE.md\`\n- Not mirrored: ${ORIGIN}/reference (generated API types; use the \`@types/bun\` package) and ${ORIGIN}/blog\n`,
);

// Move the old copy aside first, so a locked folder fails before anything is deleted.
const OLD = `${OUT}.old`;
await rm(OLD, { recursive: true, force: true });
await rename(OUT, OLD).catch((error) => {
  if (error.code !== "ENOENT") throw error;
});
await rename(STAGING, OUT);
await rm(OLD, { recursive: true, force: true });
for (const [section, members] of sections) console.log(`${section}: ${members.length}`);
console.log(`Wrote ${pages.length} pages, ${saved.length} images and ${messageCount} lint messages to ${OUT}`);
