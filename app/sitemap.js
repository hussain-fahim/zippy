import { SITE_URL } from "./site";

// /sitemap.xml: the pages search engines should know about.
// (Not /hello or /goodbye: they're for people who just added or removed Zippy.)
export default function sitemap() {
  return ["", "/guide", "/customize", "/whats-new", "/feedback", "/privacy"].map((path) => ({
    url: SITE_URL + path,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
