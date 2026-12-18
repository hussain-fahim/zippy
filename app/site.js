// The website's address, and the details every page shares in its link
// preview (what shows when someone shares a link in a chat or on social media).
export const SITE_URL = "https://zippy-extension.vercel.app";

// A page's title, description and link preview, from one place.
//   pageMeta("How to use Zippy", "A quick guide...", "/guide")
export function pageMeta(title, description, path) {
  const shareTitle = title.includes("Zippy") ? title : `${title} · Zippy`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: "Zippy",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
