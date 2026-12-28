import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "./site";
import { BROWSER_SCRIPT, HeaderStoreButton } from "./stores";
import PageTransitions from "./PageTransitions";
import HeaderScroll from "./HeaderScroll";
import HeaderMenu from "./HeaderMenu";

// Nunito, the same font as the extension (bundled, SIL Open Font License: fonts/OFL.txt).
const nunito = localFont({
  src: "./fonts/Nunito-Variable.ttf",
  weight: "200 1000",
  display: "swap",
  variable: "--font-nunito",
});

const DESCRIPTION =
  "Zippy lets you control the speed of videos on YouTube and other sites: on-video controls, shortcut keys, a default speed and time-saved stats.";

// The link preview picture is app/opengraph-image.png (made from design/og-image.html).
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zippy · Video Speed Controller",
    template: "%s · Zippy",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Zippy · Watch videos at your speed",
    description: DESCRIPTION,
    url: "/",
    siteName: "Zippy",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Zippy · Watch videos at your speed", description: DESCRIPTION },
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: BROWSER_SCRIPT adds data-browser to <html> before React starts.
    <html lang="en" className={nunito.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Which browser this is, so the right "Add to …" buttons show straight away (stores.js) */}
        <script dangerouslySetInnerHTML={{ __html: BROWSER_SCRIPT }} />
      </head>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <img src="/zippy-icon.png" alt="" width="32" height="32" />
            Zippy
          </Link>
          <nav className="site-nav">
            <div className="nav-links">
              <Link href="/guide" className="nav-link">
                How to use
              </Link>
              <Link href="/customize" className="nav-link">
                Customize
              </Link>
              <Link href="/whats-new" className="nav-link">
                What&apos;s new
              </Link>
              <Link href="/feedback" className="nav-link">
                Feedback
              </Link>
            </div>
            <HeaderStoreButton />
            <HeaderMenu />
          </nav>
        </header>

        {children}

        <footer className="site-footer">
          <p>Zippy · Speed Controller for YouTube &amp; more</p>
          <p>
            <Link href="/">Home</Link> · <Link href="/guide">How to use</Link> · <Link href="/customize">Customize</Link> ·{" "}
            <Link href="/whats-new">What&apos;s new</Link> ·{" "}
            <Link href="/feedback">Feedback</Link> · <Link href="/privacy">Privacy policy</Link>
          </p>
        </footer>

        <PageTransitions />
        <HeaderScroll />
      </body>
    </html>
  );
}
