import { SITE_URL } from "./site";

// /robots.txt: search engines may visit every page except the form endpoint.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/goodbye"] },
    sitemap: SITE_URL + "/sitemap.xml",
  };
}
