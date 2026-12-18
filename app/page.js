import Link from "next/link";
import { STORE_LINKS } from "./store-links";
import HeroShot from "./HeroShot";

// A store button: a link when Zippy is in that store, otherwise "coming soon".
// (Safari isn't in store-links.js yet, so it always says "coming soon".)
function StoreButton({ store, name, style = "dark", label }) {
  const link = STORE_LINKS[store];
  if (!link) {
    return (
      <span className="btn soon">
        <span className={`browser-dot ${store}`} aria-hidden="true" />
        <span className="soon-label">
          {name}
          <span className="soon-colon">:</span> <small>coming soon</small>
        </span>
      </span>
    );
  }
  return (
    <a className={`btn ${style}`} href={link}>
      <span className={`browser-dot ${store}`} aria-hidden="true" />
      {label || `Add to ${name}`}
    </a>
  );
}

const STEPS = [
  ["Add Zippy", "One click from your browser's add-on store. Pin it to your toolbar."],
  ["Play any video", "The controls appear when you hover over it. New videos start at your speed."],
  [
    "Speed it up",
    <>
      Press <kbd className="key">]</kbd> for faster, <kbd className="key">[</kbd> for slower, or hold{" "}
      <kbd className="key">z</kbd> to zip.
    </>,
  ],
];

const ICONS = [
  "ff-cherry-candy", "z-sunset", "ff-lagoon", "z-galaxy", "ff-mint", "z-berry",
  "z-flame", "ff-unicorn", "z-blueberry", "ff-twilight", "z-neon", "ff-aurora",
];

const PROMISES = [
  ["🔒", "No data collected", "Nothing is ever sent anywhere."],
  ["👤", "No account", "Install it and go."],
  ["🧾", "One permission", "Just storage, for your settings."],
  ["🪶", "Light", "Does almost nothing until a video plays."],
];

export default function Home() {
  return (
    <main className="home">
      {/* ---------- Hero ---------- */}
      <section className="home-hero">
        <div className="home-wrap hero-grid">
          <div className="hero-copy">
            <Link className="hero-badge" href="/whats-new#v1-5-0">
              <b>NEW</b> Version 1.5: pick your controls&apos; size →
            </Link>
            <h1>
              Watch videos at <span className="yellow">your</span> speed.
            </h1>
            <p className="hero-lead">
              Speed controls right on the video, shortcut keys, and a hold-to-zip key, on YouTube and other
              sites.
            </p>
            <div className="hero-buttons">
              <StoreButton store="firefox" name="Firefox" label="Add to Firefox, it's free" />
              <StoreButton store="chrome" name="Chrome" />
              <StoreButton store="safari" name="Safari" />
            </div>
            <ul className="hero-trust">
              <li>Free</li>
              <li>No account</li>
              <li>No tracking</li>
            </ul>
          </div>
          <HeroShot />
        </div>
      </section>

      <div className="home-wrap">
        {/* ---------- Facts ---------- */}
        <div className="facts">
          <div className="fact">
            <b>0.25x – 16x</b>
            <span>any speed you like</span>
          </div>
          <div className="fact">
            <b>YouTube &amp; more</b>
            <span>and other sites with HTML5 video</span>
          </div>
          <div className="fact">
            <b>18 icon styles</b>
            <span>plus light, dark and 3 sizes</span>
          </div>
          <div className="fact">
            <b>0 data</b>
            <span>collected, ever</span>
          </div>
        </div>

        {/* ---------- How it works ---------- */}
        <section className="home-block home-center">
          <span className="eyebrow">How it works</span>
          <h2>Faster videos in three steps.</h2>
          <ol className="home-steps">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="home-step">
                <span className="home-step-num">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Features ---------- */}
        <section className="home-row">
          <div className="home-vis vis-blue" aria-hidden="true">
            <div className="vis-sizes">
              <div className="look-vc">
                <span className="look-vc-left">7:19 left</span>
                <span className="look-vc-btn">−</span>
                <span className="look-vc-speed">1.75x</span>
                <span className="look-vc-btn">+</span>
              </div>
              <div className="look-vc simple light">
                <span className="look-vc-btn">−</span>
                <span className="look-vc-speed">1.75x</span>
                <span className="look-vc-btn">+</span>
              </div>
              <div className="look-vc mini">
                <span className="look-vc-speed">1.75x</span>
              </div>
              <span className="vis-label">Full · Simple · Mini</span>
            </div>
          </div>
          <div>
            <span className="eyebrow">On the video</span>
            <h2>Controls right where you&apos;re watching.</h2>
            <p>
              − and + on the player, your speed, and how long is really left at that speed. Drag them
              anywhere; Zippy remembers the spot for each site.
            </p>
            <ul className="home-points">
              <li>Dark glass or frosted white</li>
              <li>Full, simple or mini</li>
              <li>Shrinks to a badge on small videos</li>
            </ul>
            <Link className="home-more" href="/guide#controls">
              How the controls work →
            </Link>
          </div>
        </section>

        <section className="home-row flip">
          <div className="home-vis vis-yellow" aria-hidden="true">
            <div className="vis-keys">
              {[["[", "Slower"], ["]", "Faster"], ["\\", "Back to 1x"], ["z", "Hold to zip"]].map(([k, label]) => (
                <div key={k} className="vis-key">
                  <kbd className={k === "z" ? "key big zip" : "key big"}>{k}</kbd>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">Shortcut keys</span>
            <h2>Never reach for the mouse.</h2>
            <p>
              Change speed with one key, or hold <kbd className="key">z</kbd> to rush through a slow intro at
              5x or 10x. Let go and you&apos;re back at your own speed.
            </p>
            <ul className="home-points">
              <li>Change any key in the popup</li>
              <li>Works in fullscreen</li>
              <li>Ignores you while you&apos;re typing</li>
            </ul>
            <Link className="home-more" href="/guide#keys">
              All the keys →
            </Link>
          </div>
        </section>

        <section className="home-row">
          <div className="home-vis vis-sky">
            <img
              className="vis-popup"
              src="/looks/popup-saved.png"
              alt="Zippy's Saved tab: 2h 46m saved this week, shown as a chart"
            />
          </div>
          <div>
            <span className="eyebrow">Time saved</span>
            <h2>See the hours you get back.</h2>
            <p>
              Watch 10 minutes at 2x and you&apos;ve saved 5. Zippy adds it up: your week as a chart, what
              it&apos;s worth (&quot;That&apos;s 7 TV episodes&quot;), and milestones along the way.
            </p>
            <Link className="home-more" href="/guide#saved">
              About time saved →
            </Link>
          </div>
        </section>

        <section className="home-row flip">
          <div className="home-vis vis-pink" aria-hidden="true">
            <div className="vis-icons">
              {ICONS.map((icon) => (
                <img key={icon} src={`/looks/icons/${icon}.svg`} alt="" width="64" height="64" />
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">Make it yours</span>
            <h2>Your icon, your colours.</h2>
            <p>
              Fast-forward or a Z, in 12 colours or 6 fun styles. The popup and Zippy follow your pick, in
              light, dark or auto.
            </p>
            <Link className="home-more" href="/customize">
              Try every look →
            </Link>
          </div>
        </section>

        {/* ---------- Privacy ---------- */}
        <section className="home-privacy">
          <div>
            <span className="eyebrow">Private by design</span>
            <h2>What you watch stays with you.</h2>
            <p>
              Zippy works entirely in your browser. No accounts, no analytics, no servers watching over your
              shoulder. <Link href="/privacy">Read the privacy policy</Link>.
            </p>
          </div>
          <div className="promise-grid">
            {PROMISES.map(([emoji, title, text]) => (
              <div key={title} className="promise-card">
                <span aria-hidden="true">{emoji}</span>
                <b>{title}</b>
                <small>{text}</small>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Final call ---------- */}
        <section className="home-final">
          <div>
            <h2>Ready to watch at your speed?</h2>
            <p>
              {STORE_LINKS.chrome
                ? "Free for Firefox and Chrome. Safari is coming soon."
                : "Free for Firefox. Chrome and Safari are coming soon."}
            </p>
            <div className="hero-buttons">
              <StoreButton store="firefox" name="Firefox" style="light" />
              {STORE_LINKS.chrome && <StoreButton store="chrome" name="Chrome" style="light" />}
            </div>
          </div>
          <img src="/zippy-wave.svg" alt="Zippy waving" />
        </section>
      </div>
    </main>
  );
}
