// Runs after `vite build`: turns every page into real HTML (content, title, description,
// canonical, share tags and structured data), then writes sitemap.xml, robots.txt and llms.txt.
// Search engines and AI crawlers (ChatGPT, Perplexity, Gemini, Claude) read pages without
// running JavaScript, so this is what lets them see the whole site.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const { render, pageMeta, headHtml, allPaths, llmsTxt, SITE_URL } = await import(join(ssrDir, "entry-server.js"));

const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo:start-->") || !template.includes("<!--app-->")) throw new Error("index.html is missing the <!--seo--> or <!--app--> markers");

async function page(path) {
  const html = await render(path);
  const meta = pageMeta(path);
  return template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headHtml(meta))
    .replace("<!--app-->", html);
}

const write = (file, data) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
};

const paths = allPaths();
for (const { path } of paths) {
  // "/" -> index.html, "/services" -> services.html, "/services/x" -> services/x.html (Vercel cleanUrls)
  const file = path === "/" ? join(dist, "index.html") : join(dist, `${path.slice(1)}.html`);
  write(file, await page(path));
}
write(join(dist, "404.html"), await page("/404"));
console.log(`prerendered ${paths.length} pages + 404`);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(({ path, priority, lastmod }) => `  <url><loc>${SITE_URL}${path === "/" ? "/" : path}</loc><lastmod>${lastmod ?? today}</lastmod><priority>${priority}</priority></url>`)
  .join("\n")}
</urlset>
`;
write(join(dist, "sitemap.xml"), sitemap);

// Welcome every search engine and AI assistant crawler.
const bots = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "CCBot", "DuckDuckBot", "YandexBot"];
const robots = [
  ...bots.flatMap((b) => [`User-agent: ${b}`, "Allow: /", ""]),
  "User-agent: *",
  "Allow: /",
  "",
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  "",
].join("\n");
write(join(dist, "robots.txt"), robots);
write(join(dist, "llms.txt"), llmsTxt());

rmSync(ssrDir, { recursive: true, force: true });
console.log("wrote sitemap.xml, robots.txt, llms.txt");
