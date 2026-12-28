import Link from "next/link";
import { HeroStoreButtons } from "../stores";
import Practice from "./Practice";

// Opened by the extension right after it's installed (background.js): a real
// video to learn the keys on. Not in the sitemap, and search engines skip it.
export const metadata = {
  title: "Try Zippy",
  description: "A practice video to learn Zippy's keys on.",
  robots: { index: false },
};

export default function HelloPage() {
  return (
    <main className="page page-sky page-hello">
      <section className="hello-head">
        <h1>
          Hi! Let&apos;s <span className="mark">try it.</span>
        </h1>
        <p>Here&apos;s a video to practise on. Press the keys on your keyboard, or tap them here.</p>
      </section>

      {/* The buttons show only if Zippy isn't running on this page */}
      <Practice>
        <HeroStoreButtons />
      </Practice>

      <p className="hello-end">
        That&apos;s all there is to it. Forgot a key later? Press <kbd className="key">h</kbd> on any video to see
        them all, or read <Link href="/guide">the guide</Link>. For Zippy&apos;s settings, click his icon in your
        browser&apos;s toolbar (pin it, so it&apos;s always there).
      </p>
    </main>
  );
}
