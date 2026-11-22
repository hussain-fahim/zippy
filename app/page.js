import Link from "next/link";

// Fill these in once Zippy is live in the stores; each button only shows when it has a link.
const STORE_LINKS = {
  firefox: "", // e.g. "https://addons.mozilla.org/firefox/addon/..."
  chrome: "", //  e.g. "https://chromewebstore.google.com/detail/..."
};

const FEATURES = [
  { emoji: "🎛️", title: "Controls on the video", text: "− and + right on the player, the current speed, and how long is left at that speed." },
  { emoji: "⌨️", title: "Shortcut keys", text: "[ slower, ] faster, \\ back to 1x. Change them to whatever you like." },
  { emoji: "⏩", title: "Hold Z to zip", text: "Zip through slow or unwanted parts at 5x. Let go to carry on at your speed." },
  { emoji: "⏱️", title: "Time saved", text: "See the time you've saved, with a day streak and milestones along the way." },
];

export default function Home() {
  const hasStoreLinks = STORE_LINKS.firefox || STORE_LINKS.chrome;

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
            {STORE_LINKS.firefox && (
              <a className="pill dark" href={STORE_LINKS.firefox}>
                Get it for Firefox
              </a>
            )}
            {STORE_LINKS.chrome && (
              <a className="pill dark" href={STORE_LINKS.chrome}>
                Get it for Chrome
              </a>
            )}
            {!hasStoreLinks && <span className="pill soon">Coming soon to Firefox and Chrome</span>}
            <Link className="pill light" href="/privacy">
              Privacy policy
            </Link>
          </div>
        </div>
        <img className="hero-zippy" src="/zippy-run.svg" alt="Zippy, a red play button in sunglasses, running" />
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <div className="card feature" key={f.title}>
            <div className="feature-emoji" aria-hidden="true">
              {f.emoji}
            </div>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <p className="promise">No tracking, no accounts, no data collected.</p>
    </main>
  );
}
