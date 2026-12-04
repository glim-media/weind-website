import { readFile } from "node:fs/promises";
import { join } from "node:path";
import content from "../site-content.json";

const pages = [
  { title: "Home", href: "/", text: "WeInd Provider Solutions healthcare outsourcing" },
  ...["About", "Services", "Blog", "Career", "Contact", "Team", "Management", "Privacy Policy"].map(title => ({
    title, href: "/" + title.toLowerCase().replaceAll(" ", "-") + "/", text: "",
  })),
  ...content.map(item => ({
    title: item.title.replaceAll("&amp;", "&"),
    href: (item.type === "service" ? "/service/" : "/") + item.slug + "/",
    text: item.content.replace(/<!--[^]*?-->|<[^>]+>/g, " "),
  })),
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

export async function GET(request: Request) {
  const query = (new URL(request.url).searchParams.get("s") ?? "").trim().slice(0, 150);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = words.length ? pages.filter(({title, text}) =>
    words.every(word => (title + " " + text).toLowerCase().includes(word))
  ) : [];
  const template = await readFile(join(process.cwd(), "app", "management", "page.html"), "utf8");
  const results = matches.map(({ href, title }) => `<li class="mb-3"><a href="${href}">${escapeHtml(title)}</a></li>`).join("");
  const page = template.replace("<title>Management - WeInd Provider Solution</title>", "<title>Search - WeInd Provider Solution</title>")
    .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">')
    .replace(/(<span class="main_tit">|<li class="active">)Management(?=<)/g, "$1Search")
    .replace(/<main class="auto-container"[\s\S]*?<\/main>/, () => `<main class="auto-container py-5">
      <form role="search" method="get" action="/search/"><label for="search-query">Search the website</label>
      <input id="search-query" type="search" name="s" value="${escapeHtml(query)}" required>
      <button class="theme-btn one" type="submit">Search</button></form>
      ${query ? `<h2 class="mt-4">Results for “${escapeHtml(query)}”</h2>${results ? `<ul>${results}</ul>` : "<p>No results found.</p>"}` : ""}
    </main>`);
  return new Response(page, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
