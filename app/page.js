import Link from "next/link";
import { STORE_LINKS } from "./store-links";

const FEATURES = [
  { id: "controls", emoji: "🎛️", title: "Controls on the video", text: "− and + right on the player, the current speed, and how long is left at that speed." },
  { id: "keys", emoji: "⌨️", title: "Shortcut keys", text: "[ slower, ] faster, \\ back to 1x. Change them to whatever you like." },
  { id: "zip", emoji: "⏩", title: "Hold Z to zip", text: "Zip through slow or unwanted parts at 5x or 10x. Let go to carry on at your speed." },
  { id: "saved", emoji: "⏱️", title: "Time saved", text: "See the time you've saved, with a weekly chart and milestones along the way." },
];

export default function Home() {
  return (
    <main className="page page-blue">
      <section className="hero">
        <div className="hero-text">
          <h1>
            Watch videos at <span className="yellow">your</span> speed.
          </h1>
          <p className="lead">
            Zippy is a browser extension for Firefox and Chrome that puts speed controls right on the
            video, on YouTube and other sites.
          </p>
          <div className="buttons">
            {STORE_LINKS.firefox ? (
              <a className="pill dark" href={STORE_LINKS.firefox}>
                Get it for Firefox
              </a>
            ) : (
              <span className="pill soon">Firefox: coming soon</span>
            )}
            {STORE_LINKS.chrome ? (
              <a className="pill dark" href={STORE_LINKS.chrome}>
                Get it for Chrome
              </a>
            ) : (
              <span className="pill soon">Chrome: coming soon</span>
            )}
            <Link className="pill light" href="/guide">
              How to use Zippy
            </Link>
          </div>
        </div>
        <img className="hero-zippy" src="/zippy-run.svg" alt="Zippy, a pink speed blob in sunglasses, running" />
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <Link className="card feature" key={f.title} href={`/guide#${f.id}`}>
            <div className="feature-emoji" aria-hidden="true">
              {f.emoji}
            </div>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
            <span className="feature-more">How it works →</span>
          </Link>
        ))}
      </section>

      <p className="promise">No tracking, no accounts, no data collected.</p>
    </main>
  );
}
