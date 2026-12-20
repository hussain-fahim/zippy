import Link from "next/link";
import { pageMeta } from "../site";
import FeedbackForm from "./FeedbackForm";

// Sends to /api/feedback, which passes it on to FEEDBACK_WEBHOOK_URL.
export const metadata = pageMeta(
  "Feedback",
  "Tell us about a problem with Zippy, an idea for it, or anything else.",
  "/feedback",
);

export default function FeedbackPage() {
  return (
    <main className="page page-sky">
      <section className="policy-head">
        <img className="policy-zippy" src="/zippy-wave.svg" alt="Zippy waving" />
        <div>
          <h1>
            Tell us what you <span className="mark">think.</span>
          </h1>
          <p className="updated">Something not working, an idea, or just a hello: it all helps make Zippy better.</p>
        </div>
      </section>

      <article className="card prose goodbye">
        <h2>What&apos;s it about?</h2>
        <p>
          Anonymous: we don&apos;t know who you are, and we can&apos;t write back, so please put everything
          we need in your message.
        </p>
        <FeedbackForm />
      </article>

      <div className="card prose goodbye-help">
        <p>
          <strong>Need help right now?</strong>
        </p>
        <p>
          The <Link href="/guide#faq">questions and answers</Link> cover the common problems, like the
          shortcut keys not responding or the controls not showing on a site.
        </p>
      </div>
    </main>
  );
}
