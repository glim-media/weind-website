import { readFile } from "node:fs/promises";
import { join } from "node:path";

async function listings(filters: URLSearchParams) {
  const snapshot = JSON.parse(await readFile(join(process.cwd(), "app", "jm-ajax", "get_listings", "index.html"), "utf8"));
  const keywords = (filters.get("search_keywords") ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const location = (filters.get("search_location") ?? "").trim().toLowerCase();
  const types = [...filters.getAll("filter_job_type[]"), ...filters.getAll("filter_job_type")].filter(Boolean);
  const found = keywords.every(word => "medical billing executive ar caller weind provider solutions".includes(word))
    && "gurugram gurgaon".includes(location)
    && (!types.length || types.includes("full-time"))
    && Number(filters.get("page") || filters.get("paged") || 1) <= 1;
  return Response.json({
    ...snapshot,
    found_jobs: found,
    max_num_pages: found ? 1 : 0,
    showing_links: "",
    html: found ? snapshot.html
      .replace(/https:\/\/weindprovidersolutions\.com\/wp-content\/uploads\//g, "/uploads/")
      .replace("https://weindprovidersolutions.com/?post_type=job_listing&#038;p=5696", "/career/medical-billing-executive-ar-caller/")
      .replace("status-expired", "status-publish")
      .replace(/<time\b[^>]*>[\s\S]*?<\/time>/, "Open for applications") : '<li class="no_job_listings_found">No matching jobs found.</li>',
  });
}

export async function GET(request: Request) {
  return listings(new URL(request.url).searchParams);
}

export async function POST(request: Request) {
  return listings(new URLSearchParams(await request.text()));
}
