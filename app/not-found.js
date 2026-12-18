import Link from "next/link";

export const metadata = { title: "Page not found" };

// Shown for any address that doesn't exist on the site.
export default function NotFound() {
  return (
    <main className="page page-blue not-found">
      <img className="not-found-zippy" src="/zippy-run.svg" alt="Zippy running off" />
      <h1>
        This page <span className="mark">zipped</span> off.
      </h1>
      <p className="lead">We couldn&apos;t find it. It may have moved, or the link has a typo.</p>
      <div className="buttons">
        <Link className="pill dark" href="/">
          Go home
        </Link>
        <Link className="pill light" href="/guide">
          How to use Zippy
        </Link>
      </div>
    </main>
  );
}
