import fs from "node:fs/promises";
import path from "node:path";
import Markdown from "react-markdown";
import { pageMeta } from "../site";

// The policy text lives in content/privacy.md: a copy of PRIVACY.md from the
// extension. Keep the two the same when the policy changes.
const LAST_UPDATED = "18 December 2026";

export const metadata = pageMeta(
  "Privacy policy",
  "Zippy's privacy policy: Zippy does not collect, send or share any personal data.",
  "/privacy",
);

export default async function PrivacyPage() {
  const markdown = await fs.readFile(path.join(process.cwd(), "content", "privacy.md"), "utf8");
  // The page draws its own title, so drop the Markdown's first "# ..." heading.
  const body = markdown.replace(/^# .*\n+/, "");

  return (
    <main className="page page-sky">
      <section className="policy-head">
        <img className="policy-zippy" src="/zippy-wave.svg" alt="Zippy waving" />
        <div>
          <h1>
            Zippy&apos;s <span className="mark">privacy policy</span>
          </h1>
          <p className="updated">Last updated {LAST_UPDATED}</p>
        </div>
      </section>

      <article className="card prose">
        <Markdown>{body}</Markdown>
      </article>
    </main>
  );
}
