import Link from "next/link";
import { STORE_LINKS } from "../store-links";
import GoodbyeForm from "./GoodbyeForm";

// Opened by the browser when someone removes Zippy (background.js sets it with
// runtime.setUninstallURL). Not in the sitemap, and search engines skip it.
export const metadata = {
  title: "Sorry to see you go",
  robots: { index: false },
};

export default function GoodbyePage() {
  return (
    <main className="page page-sky">
      <section className="policy-head">
        <img className="policy-zippy" src="/zippy-wave.svg" alt="Zippy waving goodbye" />
        <div>
          <h1>
            Sorry to see you <span className="mark">go.</span>
          </h1>
          <p className="updated">Zippy has been removed, along with your settings and time-saved stats.</p>
        </div>
      </section>

      <article className="card prose goodbye">
        <h2>Why did you remove Zippy?</h2>
        <p>
          Optional, and anonymous: we don&apos;t know who you are, and Zippy sent nothing to this page. It
          just helps us make Zippy better.
        </p>
        <GoodbyeForm />
      </article>

      <div className="card prose goodbye-help">
        <p>
          <strong>Removed it by mistake?</strong>
        </p>
        <p>
          {STORE_LINKS.firefox && <a href={STORE_LINKS.firefox}>Get it again for Firefox</a>}
          {STORE_LINKS.firefox && STORE_LINKS.chrome && " · "}
          {STORE_LINKS.chrome && <a href={STORE_LINKS.chrome}>Get it again for Chrome</a>}
        </p>
        <p>
          <strong>Was something not working?</strong>
        </p>
        <p>
          The <Link href="/guide#faq">questions and answers</Link> cover the common problems, like the
          shortcut keys not responding or the controls not showing on a site. Or{" "}
          <Link href="/feedback">tell us what went wrong</Link>.
        </p>
      </div>
    </main>
  );
}
