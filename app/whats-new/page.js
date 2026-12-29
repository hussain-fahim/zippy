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
    version: "1.9.0",
    date: "December 2026",
    intro: "Click the speed to change it, use Zippy in your language, and take your time saved with you.",
    highlights: [
      {
        title: "Click the speed",
        text: (
          <>
            The number on the video now opens your speeds, each with how long you&apos;d have left. Pick one,
            or type any speed you like. <Link href="/guide#controls">The controls</Link>.
          </>
        ),
        image: "/whats-new/menu.jpg",
        alt: "The speeds open under the controls on a video: 1x to 2.5x, each with the time left, and a box to type any speed",
      },
      {
        title: "Zippy speaks your language",
        text: (
          <>
            Zippy now comes in Spanish, German, French, Portuguese and Japanese, as well as English. There&apos;s
            nothing to set: it follows your browser&apos;s language.
          </>
        ),
        image: "/whats-new/languages.jpg",
        alt: "Zippy's popup in Spanish, French and Japanese",
      },
      {
        title: "Your data, on one page",
        text: (
          <>
            See everything Zippy keeps, in plain words: Settings tab, then Your data. Save a copy to a file, load
            it back, or delete all of it. You can also take your time saved to your other computers.{" "}
            <Link href="/guide#data">How it works</Link>.
          </>
        ),
        image: "/whats-new/data.jpg",
        alt: "The Your data page, listing the time saved, keys, positions and websites Zippy keeps",
      },
    ],
    more: [
      "Take your time saved to your other computers, using your browser's own sync. Off until you switch it on (Settings tab, Your data)",
    ],
    fixes: [
      "With the Mini size or on small videos, the \"Fit it in\" button on the keys card (H) shows properly",
    ],
  },
  {
    version: "1.8.0",
    date: "December 2026",
    intro: "Zip hands-free, fit a video into the time you've got, and choose just the sites you want.",
    highlights: [
      {
        title: "Short on time? Fit it in",
        text: (
          <>
            Got 25 minutes and a 40-minute video? Say how long you&apos;ve got and Zippy works out the speed,
            and when you&apos;ll finish. Press H on the video, or Fit it in on the popup&apos;s Speed tab.{" "}
            <Link href="/guide#fit">How it works</Link>.
          </>
        ),
        image: "/whats-new/fit.jpg",
        alt: "A card on a video: 42 minutes to go, I've got 25 minutes, 1.68x, you'll finish at 22:05",
      },
      {
        title: "Know how long it really takes",
        text: (
          <>
            See how long each YouTube video takes at your default speed, right on its picture, before you
            click: 24:10 becomes 13:49 at 1.75x. It&apos;s off until you switch on Real video lengths in the
            Settings tab, and needs a default speed other than 1x. <Link href="/guide#look">How it works</Link>.
          </>
        ),
        image: "/whats-new/lengths.jpg",
        alt: "Four video pictures, each with its usual length crossed out and a shorter one beside it, at a default speed of 1.75x",
      },
      {
        title: "How long will this playlist take?",
        text: (
          <>
            Open Zippy on a YouTube playlist and the Speed tab adds the whole thing up at your speed, with
            the time you&apos;d save. Tap another speed to compare. Long playlists load as you scroll, so
            scroll down to count them all. <Link href="/guide#default">How it works</Link>.
          </>
        ),
        image: "/whats-new/playlist.jpg",
        alt: "The popup on a playlist of 16 videos: 3h 1m becomes 2h 1m at 1.5x, saving 1h",
      },
      {
        title: "Zip hands-free",
        text: (
          <>
            Tap Z twice and the video keeps zipping, with a little padlock on the controls. Tap Z once more
            to land. Holding Z still works just as before. <Link href="/guide#zip">More about zipping</Link>.
          </>
        ),
        image: "/whats-new/hands-free.jpg",
        alt: "The controls zipping at 6x with a padlock, and the Z key tapped twice",
      },
      {
        title: "See your keys with H",
        text: (
          <>
            Forgot a shortcut? Press H while watching a video and a card shows all your keys, including any
            you&apos;ve changed. Press H again, Escape or click to close it.{" "}
            <Link href="/guide#keys">The keys</Link>.
          </>
        ),
        image: "/whats-new/keys-card.jpg",
        alt: "A video showing Zippy's keys card, listing every shortcut",
      },
      {
        title: "Only on the sites you choose",
        text: (
          <>
            The Sites tab now has two ways to work: everywhere except the sites you list, or only on the
            ones you pick. <Link href="/guide#sites">Choose your sites</Link>.
          </>
        ),
        image: "/whats-new/sites.jpg",
        alt: "The Sites tab set to Only on, with youtube.com and coursera.org in the list",
      },
      {
        title: "Live streams stay live",
        text: (
          <>
            While you&apos;re watching live, the controls show LIVE and the video stays at 1x: it can&apos;t
            go faster than live. Go back in the stream and your speed comes back.
          </>
        ),
        image: "/whats-new/live.jpg",
        alt: "Two videos: one watching live with the LIVE tag at 1x, one gone back 5 minutes at 1.50x",
      },
    ],
    more: [
      "Tap the time on the controls to see when you'll finish, like \"Ends 21:42\", or where you are in the video",
      "Keys only: a fourth size that keeps the video clear until you press a key (Settings tab → Size)",
      "Opacity: make the on-video controls see-through, from 30% to solid (Settings tab → On the video). They turn solid while your mouse is on them",
      "The Style tab is now Settings, grouped by where you see the change: on the video, on YouTube, and the popup and icon. Tap the Zippy logo to go straight to choosing your icon",
      "Undo: restored the defaults, moved the controls back or changed your sites by mistake? You have five seconds to undo it",
      "The sky behind Zippy follows your day, from sunrise to stars",
      "With no video playing, the Speed tab teaches you a trick",
      "New to Zippy? A practice page opens after you add it, with a real video to try the keys on. You can play on the home page too",
      "Zippy's own icons in place of emojis, in the Saved tab, the welcome steps and the \"New in\" button, so they look the same on every computer",
    ],
    fixes: [
      "On pages with certain pictures in Chrome, Zippy could stop looking for videos too early, so the controls sometimes didn't appear",
      "Time saved no longer counts silent looping clips, like moving backgrounds. Zippy leaves them alone",
      "\"Restore defaults\" only changes your keys and speeds. It used to turn Reduce animations off too",
      "Tabs that were already open when you added or updated Zippy: the popup now offers to refresh them, instead of saying Zippy can't run there",
      "Small words in the popup are bigger, and the hard-to-read ones are darker",
      "The keys card is read out by screen readers",
    ],
  },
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
        image: "/whats-new/milestones.jpg",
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
        image: "/whats-new/zip.jpg",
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
