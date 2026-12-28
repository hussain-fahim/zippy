import Link from "next/link";
import Customize from "./Customize";
import { pageMeta } from "../site";

export const metadata = pageMeta(
  "Make Zippy yours",
  "Every way to customize Zippy: your icon's shape and colour, a light or dark popup, and the style and size of the on-video controls. Try each one here.",
  "/customize",
);

const CONTENTS = [
  ["icon", "Your icon"],
  ["popup", "Popup"],
  ["style", "Controls style"],
  ["size", "Controls size"],
  ["calm", "Reduce animations"],
];

export default function CustomizePage() {
  return (
    <main className="page page-pink">
      <section className="guide-hero">
        <div>
          <h1>
            Make Zippy <span className="mark">yours.</span>
          </h1>
          <p className="lead">
            Every option below is in the <b>Settings</b> tab of the Zippy popup (tap the{" "}
            <b>Zippy logo</b> at the top left to go straight to the icons). Click around here to see what each one looks like.
          </p>
        </div>
        <img className="guide-zippy" src="/zippy-wave.svg" alt="Zippy waving" />
      </section>

      <nav className="contents" aria-label="On this page">
        {CONTENTS.map(([id, name]) => (
          <a key={id} href={`#${id}`} className="chip-link">
            {name}
          </a>
        ))}
      </nav>

      <Customize />

      <p className="guide-end">
        Changed your mind? <b>Back to the default</b> at the bottom of the panel puts your icon back to
        Cherry candy fast-forward. More help is in the <Link href="/guide">guide</Link>.
      </p>
    </main>
  );
}
