import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";

// Nunito, the same font as the extension (bundled, SIL Open Font License: fonts/OFL.txt).
const nunito = localFont({
  src: "./fonts/Nunito-Variable.ttf",
  weight: "200 1000",
  display: "swap",
  variable: "--font-nunito",
});

export const metadata = {
  title: {
    default: "Zippy · Video Speed Controller",
    template: "%s · Zippy",
  },
  description:
    "Zippy lets you control the speed of videos on YouTube and other sites: on-video controls, shortcut keys, a default speed and time-saved stats.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <img src="/zippy-icon.png" alt="" width="32" height="32" />
            Zippy
          </Link>
          <nav className="site-nav">
            <Link href="/guide" className="nav-pill">
              How to use
            </Link>
            <Link href="/customize" className="nav-pill">
              Customize
            </Link>
            <Link href="/privacy" className="nav-pill">
              Privacy
            </Link>
          </nav>
        </header>

        {children}

        <footer className="site-footer">
          <p>Zippy · Speed Controller for YouTube &amp; more</p>
          <p>
            <Link href="/">Home</Link> · <Link href="/guide">How to use</Link> · <Link href="/customize">Customize</Link> ·{" "}
            <Link href="/privacy">Privacy policy</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
