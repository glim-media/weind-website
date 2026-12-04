import content from "../site-content.json";

const paths = [
  "/", "/about/", "/services/", "/blog/", "/career/", "/career/medical-billing-executive-ar-caller/", "/contact/",
  "/team/", "/management/", "/privacy-policy/", "/category/blog/",
  ...content.map(item => (item.type === "service" ? "/service/" : "/") + item.slug + "/"),
];

export function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const entries = paths.map(path => `<url><loc>${new URL(path, origin).href}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
