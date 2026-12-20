import Link from "next/link";
import { pageMeta } from "../site";

export const metadata = pageMeta(
  "What's new",
  "Every Zippy update: new features and fixes in each version, newest first.",
  "/whats-new",
);

// Newest first. Each version's id (v1-4-0) is the link the popup opens after an
// update: /whats-new#v1-4-0. Keep in step with the version notes in the
// extension's STORE_LISTING.md.
const VERSIONS = [
  {
    version: "1.7.0",
    date: "December 2026",
    intro: "Skip back and forward with the arrow keys, as far as you like.",
    highlights: [
      {
        title: "Skip back and forward",
        text: (
          <>
            Press ← or → to jump back or forward 10 seconds. Pick how far in the Keys tab: − and + change
            it by 5 seconds, or type any amount. A badge on the video shows how far you skipped, and quick
            presses add up. <Link href="/guide#skip">How it works</Link>.
          </>
        ),
        image: "/whats-new/skip.jpg",
        alt: "The Keys tab with the new Skip back / forward row, and a video showing a 10s skip badge",
      },
    ],
    more: [
      "Three zip speeds to choose from: 4x, 6x or 9x (Keys tab). If you had 5x it's now 6x, and 10x is now 9x",
      "Arrow keys can now be picked for any shortcut",
      "\"Restore defaults\" is now a link under the keys, and \"Reset position\" moved to the Style tab (Appearance → Controls position → Move back)",
      "Something not working, or got an idea? The Sites tab now has a link to tell us",
    ],
    fixes: ["Keys in the Keys tab only sink when your mouse is on them, not anywhere along their row"],
  },
  {
    version: "1.6.0",
    date: "December 2026",
    intro: "Your favourite speed on one key, a new Style tab, and finer control over every press.",
    highlights: [
      {
        title: "Your favourite speed",
        text: (
          <>
            Press G to jump straight to your favourite speed, and press it again to go back to the speed you
            were at. Pick it in the Keys tab: change it by 0.05, or type any speed.{" "}
            <Link href="/guide#favourite">How it works</Link>.
          </>
        ),
        image: "/whats-new/favourite.jpg",
        alt: "The Keys tab with the new Favourite speed row, and the controls on a video showing ★ 2.50x",
      },
      {
        title: "A new Style tab",
        text: (
          <>
            Your icon, its colours, and how the popup and the controls look now have their own tab. Tapping
            the Zippy logo opens it too. <Link href="/customize">See every look</Link>.
          </>
        ),
        image: "/whats-new/style.jpg",
        alt: "The new Style tab, and the Speed tab with the step slider",
      },
    ],
    more: [
      "A slider sets how much each press of − / + or [ ] changes the speed, anywhere from 0.05x to 1x",
      "\"New videos start at\" is now called \"Default speed\"",
    ],
    fixes: [
      "Clicking near the edge of − or + on the video now always changes the speed",
      "Buttons in the popup respond to presses right up to their edges",
    ],
  },
  {
    version: "1.5.0",
    date: "December 2026",
    intro: "Controls that fit: pick their size, and they shrink on small videos.",
    highlights: [
      {
        title: "Pick your size",
        text: (
          <>
            The on-video controls now come in three sizes: full (with the time left), simple (just − speed
            +) or mini (just the speed; hover over it for − and +). Tap the Zippy logo, then Appearance →
            Size. <Link href="/customize#size">Try them all</Link>.
          </>
        ),
        image: "/whats-new/sizes.jpg",
        alt: "The on-video controls in full, simple and mini sizes",
      },
    ],
    more: [
      "On small videos, like YouTube's homepage previews, Shorts and the miniplayer, the controls shrink to a small speed badge at the top centre",
      "\"See every look\" in the icon panel opens a page showing every icon, style and size",
      "After an update, a small \"New in…\" button in the popup shows what's changed",
    ],
    fixes: [
      "The Saved tab's chart no longer replays its animation every few seconds while a video plays",
    ],
  },
  {
    version: "1.4.0",
    date: "December 2026",
    intro: "A fresh look, and lots of ways to make Zippy yours.",
    highlights: [
      {
        title: "Make it yours",
        text: (
          <>
            Tap the Zippy logo in the popup to pick your icon (fast-forward or a Z, in 12 colours or 6 fun
            styles), a light, dark or auto popup, and the style of the on-video controls.{" "}
            <Link href="/customize">See every look</Link>.
          </>
        ),
        image: "/whats-new/9-icon.jpg",
        alt: "The icon panel: icon shapes and colours, and the Appearance options",
      },
      {
        title: "This video",
        text: "The Speed tab now shows the video you're watching: its speed, how long is left at that speed, how much quicker that is than 1x, and the time saved on it so far.",
        image: "/whats-new/2-speed.jpg",
        alt: "The Speed tab with the This video card",
      },
      {
        title: "A new Saved tab",
        text: "Your week as a chart (hover a day to see its time), how you compare with last week, what your time is worth (\"That's 7 TV episodes\"), and your next milestone.",
        image: "/whats-new/3-milestones.jpg",
        alt: "The Saved tab with the week's chart",
      },
    ],
    more: [
      "Dark mode, plus light or auto, with a sun/moon button at the top of the popup",
      "Frosted white controls for bright videos, or auto to match your computer",
      "A new four-step welcome: your starting speed, your look, the keys, and pinning Zippy",
      "A new icon, and Zippy is now a speed blob in sunglasses",
      "The popup feels more alive: keys press down, buttons lift, and choices slide",
    ],
    fixes: [
      "Lighter on your browser: Zippy does less work in the background while you watch",
      "The tab highlight no longer slides past the edge of the tab bar",
      "You can type a default speed with or without the x",
    ],
  },
  {
    version: "1.3.0",
    date: "December 2026",
    intro: "Turn Zippy off where you don't need it.",
    highlights: [
      {
        title: "Sites tab",
        text: "Turn Zippy off on any site: switch it off for the one you're on, or type one in. It covers the whole site and videos embedded in it.",
        image: "/whats-new/10-sites.jpg",
        alt: "The Sites tab",
      },
    ],
    more: ["Choose how fast you zip: hold Z for 5x or 10x (Keys tab)"],
    fixes: ["Time saved is counted accurately at very high speeds"],
  },
  {
    version: "1.2.0",
    date: "November 2026",
    intro: "The first public version of Zippy.",
    highlights: [
      {
        title: "Hold Z to zip",
        text: "Hold Z to rush through slow parts at 5x, and let go to carry on at your own speed.",
        image: "/whats-new/5-zip.jpg",
        alt: "Zipping through a video at 5x",
      },
    ],
    more: [
      "Speed controls right on the video: − and +, the speed, and the time left at that speed",
      "Shortcut keys: [ slower, ] faster, \\ back to 1x, and you can change them",
      "A default speed for new videos, and a choice of step size",
      "Drag the controls anywhere on the video; Zippy remembers the spot for each site",
      "Time-saved stats and milestones",
      "Works in fullscreen, in embedded players and on TikTok",
    ],
    fixes: [],
  },
];

const anchor = (version) => "v" + version.replaceAll(".", "-");

export default function WhatsNewPage() {
  return (
    <main className="page page-green">
      <section className="guide-hero">
        <div>
          <h1>
            What&apos;s <span className="mark">new.</span>
          </h1>
          <p className="lead">Every update to Zippy, newest first.</p>
        </div>
        <img className="guide-zippy" src="/zippy-wave.svg" alt="Zippy waving" />
      </section>

      <nav className="contents" aria-label="Versions">
        {VERSIONS.map((v) => (
          <a key={v.version} href={`#${anchor(v.version)}`} className="chip-link">
            Version {v.version}
          </a>
        ))}
      </nav>

      {VERSIONS.map((v) => (
        <section key={v.version} id={anchor(v.version)} className="guide-section card guide-card release">
          <div className="release-head">
            <h2>Version {v.version}</h2>
            <span className="release-date">{v.date}</span>
          </div>
          <p className="release-intro">{v.intro}</p>

          <div className="release-highlights">
            {v.highlights.map((h) => (
              <figure key={h.title} className="release-highlight">
                <img src={h.image} alt={h.alt} loading="lazy" width="1280" height="800" />
                <figcaption>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {v.more.length > 0 && (
            <>
              <h3>Also new</h3>
              <ul className="dots">
                {v.more.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {v.fixes.length > 0 && (
            <>
              <h3>Fixed</h3>
              <ul className="dots">
                {v.fixes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      ))}
    </main>
  );
}
