#!/usr/bin/env node
// Builds the files AI assistants and agents read, from the MDX sources:
//   public/llms.txt        index of every page with a one-line description (llmstxt.org)
//   public/llms-full.txt   every v4 page as plain Markdown, in one file
//   public/<page>.md       a Markdown twin of each page (/cli -> /cli.md, / -> /index.md)
//   public/sitemap.xml     every page, for search engines
// Runs before every build (package.json prebuild, and the Pages workflow). The outputs
// are generated, so they're git-ignored.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const content = join(root, "src/content");
const pub = join(root, "public");
const SITE = "https://docs.boxicons.com";

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    return name.endsWith(".mdx") ? [p] : [];
  });
}

/** src/content/react/free/install.mdx -> /react/free/install ; index.mdx -> its folder. */
function urlPath(file) {
  const rel = relative(content, file).replace(/\.mdx$/, "").split("\\").join("/");
  const parts = rel.split("/");
  if (parts[parts.length - 1] === "index") parts.pop();
  return "/" + parts.join("/");
}
const twinPath = (path) => (path === "/" ? "/index.md" : `${path}.md`);

/** MDX to plain Markdown: drops imports/exports and JSX tags, keeps their text and every code block untouched. */
function toMarkdown(src) {
  const out = [];
  let inCode = false;
  let skipExport = false;
  for (const line of src.replace(/\r/g, "").split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inCode = !inCode;
      out.push(line);
      continue;
    }
    if (inCode) {
      out.push(line);
      continue;
    }
    if (skipExport) {
      if (line.trim() === "") skipExport = false;
      continue;
    }
    if (/^import\s/.test(line)) continue;
    if (/^export\s/.test(line)) {
      skipExport = !/;\s*$/.test(line);
      continue;
    }
    // Inline code is kept as written (`@boxicons/<framework>` is not a tag).
    const spans = [];
    const cleaned = line
      .replace(/`[^`]*`/g, (m) => `\u0000${spans.push(m) - 1}\u0000`)
      .replace(/\{\/\*.*?\*\/\}/g, "") // MDX comments
      .replace(/<[A-Za-z][\w.]*(\s[^<>]*)?\/>/g, "") // self-closing tags
      .replace(/<\/?[A-Za-z][\w.]*(\s[^<>]*)?>/g, "") // opening and closing tags (text inside stays)
      .replace(/\u0000(\d+)\u0000/g, (_, i) => spans[Number(i)])
      .replace(/\s+$/, "");
    out.push(cleaned);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function titleOf(md, file) {
  const h1 = md.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].replace(/[*_`]/g, "").trim();
  const base = file.split("/").pop().replace(/\.mdx$/, "");
  return base.charAt(0).toUpperCase() + base.slice(1);
}

/** The first prose paragraph, as a one-line description. */
function descriptionOf(md) {
  let inCode = false;
  for (const block of md.split(/\n\s*\n/)) {
    const b = block.trim();
    if (/^(```|~~~)/.test(b)) inCode = !(b.match(/```|~~~/g).length % 2 === 0);
    if (inCode || !b || /^(#|```|~~~|\||-|\*|>|!\[|\d+\.)/.test(b)) continue;
    const text = b.replace(/\s+/g, " ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "");
    return text.length > 200 ? text.slice(0, 197).replace(/\s+\S*$/, "") + "…" : text;
  }
  return "";
}

const pages = walk(content)
  .map((file) => {
    const md = toMarkdown(readFileSync(file, "utf8"));
    const path = urlPath(file);
    return { file, path, md, title: titleOf(md, file), description: descriptionOf(md), v3: path.startsWith("/v3") };
  })
  // Hidden redirect stubs ("This page moved to …") aren't pages worth listing.
  .filter((p) => !/^This page moved\b/i.test(p.description))
  .sort((a, b) => a.path.localeCompare(b.path));

// Markdown twins
for (const p of pages) {
  const target = join(pub, twinPath(p.path));
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${p.md}\nSource: ${SITE}${p.path === "/" ? "/" : p.path}\n`);
}

// llms.txt, grouped by top-level section
const sectionOf = (p) => (p.path === "/" ? "Get started" : p.v3 ? "Version 3 (previous version)" : p.path.split("/")[1]);
const SECTION_NAMES = {
  introduction: "Get started", upgrade: "Get started", free: "Licences", license: "Licences",
  cli: "Install", core: "Install", mcp: "AI agents", react: "React", vue: "Vue", svelte: "Svelte", javascript: "JavaScript",
  font: "Icon font", figma: "Figma plugin", framer: "Framer plugin", animate: "Tools on boxicons.com", boxes: "Tools on boxicons.com", showcase: "Tools on boxicons.com",
};
const groups = new Map();
for (const p of pages) {
  const raw = sectionOf(p);
  const name = SECTION_NAMES[raw] ?? raw;
  if (!groups.has(name)) groups.set(name, []);
  groups.get(name).push(p);
}
const order = ["Get started", "Install", "React", "Vue", "Svelte", "JavaScript", "Icon font", "Figma plugin", "Framer plugin", "AI agents", "Tools on boxicons.com", "Licences", "Version 3 (previous version)"];
const sorted = [...groups.keys()].sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));

const llms = [
  "# Boxicons Docs",
  "",
  "> How to use Boxicons, the icon library from boxicons.com: 2,100+ icons in 7 packs (Basic, Filled, Stroke, Duotone, Duotone Solid, Duotone Mix, Stroke Duotone) plus Brands, 7 corner styles and 5 weights. Packages for React, Vue, Svelte and JavaScript, an icon font, Figma and Framer plugins, a CLI, an MCP server and an agent skill.",
  "",
  "Every page has a Markdown version at the same address plus `.md` (listed below). All v4 pages in one file: " + SITE + "/llms-full.txt",
  "",
  "- Free icons: `@boxicons/react`, `@boxicons/vue`, `@boxicons/svelte`, `@boxicons/js` (Basic, Filled and Brands, Regular style).",
  "- Boxicons Pro: every pack, style and weight, from the Pro registry with an API key. Plans: https://boxicons.com/pricing.md",
  "- Guided install: `npx @boxicons/cli`. MCP server: https://mcp.boxicons.com/mcp. Agent skill: `npx skills add box-icons/skills`.",
  "- Icons may not be used to train or feed AI models, the free icons included.",
  "",
  ...sorted.flatMap((name) => [
    `## ${name}`,
    "",
    ...groups.get(name).map((p) => `- [${p.title}](${SITE}${twinPath(p.path)})${p.description ? `: ${p.description}` : ""}`),
    "",
  ]),
].join("\n");
writeFileSync(join(pub, "llms.txt"), llms);

// llms-full.txt: v4 only, in llms.txt order
const full = [
  "# Boxicons Docs (v4, full text)",
  "",
  `Generated from ${SITE}. Each section starts with its page address.`,
  "",
  ...sorted.filter((n) => !n.startsWith("Version 3")).flatMap((name) => groups.get(name).map((p) => `---\n\nSource: ${SITE}${p.path}\n\n${p.md}`)),
].join("\n");
writeFileSync(join(pub, "llms-full.txt"), full);

// sitemap.xml
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(pub, "sitemap.xml"), sitemap);

console.log(`agent files: ${pages.length} pages, llms.txt ${llms.length} chars, llms-full.txt ${full.length} chars`);
