import Link from "next/link";
import { STORE_LINKS } from "../store-links";
import { pageMeta } from "../site";
import Icon from "../Icon";

export const metadata = pageMeta(
  "How to use Zippy",
  "A quick guide to every Zippy feature: the on-video speed controls, shortcut keys, hold Z to zip, your favourite speed, skipping back and forward, default speed, dark mode and your own icon, time saved, and answers to common questions.",
  "/guide",
);

// A keyboard key, drawn like the chunky keys in the extension's popup.
function Key({ children }) {
  const arrow = children === "←" || children === "→";
  return <kbd className={arrow ? "key arrow" : "key"}>{children}</kbd>;
}

// A copy of the on-video controls, so readers know what to look for.
function OverlayDemo({ speed = "1.75x", left = "4:35 left", zip = false, favourite = false }) {
  const style = zip ? " zip" : favourite ? " favourite" : "";
  return (
    <div className={"overlay-demo" + style} aria-hidden="true">
      <span className="od-left">{left}</span>
      <span className="od-divider" />
      <span className="od-btn">−</span>
      <span className="od-speed">{favourite ? "★ " + speed : speed}</span>
      <span className="od-btn">+</span>
    </div>
  );
}

const CONTENTS = [
  ["start", "Get started"],
  ["controls", "Controls on the video"],
  ["keys", "Shortcut keys"],
  ["zip", "Hold Z to zip"],
  ["favourite", "Favourite speed"],
  ["skip", "Skip back and forward"],
  ["fit", "Fit it in"],
  ["default", "Default speed"],
  ["move", "Move the controls"],
  ["look", "Make it yours"],
  ["data", "Your data"],
  ["sites", "Choose your sites"],
  ["saved", "Time saved"],
  ["tips", "Tips"],
  ["faq", "FAQ"],
];

const MILESTONES = [
  ["coffee", "A coffee break", "5 minutes"],
  ["tv", "A TV episode", "22 minutes"],
  ["movie", "A whole movie", "2 hours"],
  ["workday", "A full workday", "8 hours"],
  ["flight", "A long flight", "14 hours"],
  ["day", "A whole day", "24 hours"],
  ["weekend", "A long weekend", "3 days"],
  ["week", "A whole week", "7 days"],
];

const FAQ = [
  {
    q: "Is Zippy free?",
    a: <>Yes. There are no accounts, no sign-ups and no ads.</>,
  },
  {
    q: "Can I turn Zippy off on some sites?",
    a: (
      <>
        Yes. Open Zippy, go to the <b>Sites</b> tab and flip the switch for the site you&apos;re on, or
        type in any site. Zippy then stays completely out of the way there. See{" "}
        <a href="#sites">Choose where Zippy works</a>.
      </>
    ),
  },
  {
    q: "Which sites does it work on?",
    a: (
      <>
        YouTube, and other sites that use a normal HTML5 video player, including many embedded videos.
        Some sites build their own custom players, and on those not every feature may work. If the
        controls don&apos;t show, try the shortcut keys: they often still work.
      </>
    ),
  },
  {
    q: "What's the fastest and slowest speed?",
    a: (
      <>
        Anything from <b>0.25x</b> to <b>16x</b>. Video players usually stop at 2x; Zippy doesn&apos;t.
      </>
    ),
  },
  {
    q: "Can I speed up live streams?",
    a: (
      <>
        Not while you&apos;re watching live: a stream can&apos;t go faster than it&apos;s happening. The
        controls show <b>LIVE</b> and the video stays at 1x. Go back in the stream (if the site lets you)
        and your speed comes back, so you can catch up. When you reach live again, it&apos;s 1x.
      </>
    ),
  },
  {
    q: "Why does the sound go quiet at very high speeds?",
    a: (
      <>
        Your browser turns the sound off when a video plays very fast (usually above about 4x),
        because it would be too fast to follow. The picture keeps playing, and the sound comes back as
        soon as you slow down.
      </>
    ),
  },
  {
    q: "YouTube keeps putting my speed back to 1x. What do I do?",
    a: (
      <>
        Nothing: Zippy notices when a new video starts and puts your speed back. If you want every
        video to start faster, set a <a href="#default">default speed</a>.
      </>
    ),
  },
  {
    q: "I've just added Zippy and nothing shows on my video.",
    a: (
      <>
        The tab was open before Zippy was, so it needs a refresh. Open Zippy and press <b>Refresh this
        tab</b>, or refresh the page yourself. It&apos;s the same after an update.
      </>
    ),
  },
  {
    q: "The shortcut keys don't do anything.",
    a: (
      <>
        Click on the video first, so the page (and not the address bar) is listening to your keyboard.
        Zippy also ignores your keys while you&apos;re typing in a search box or comment, so you can
        type <Key>[</Key> and <Key>z</Key> normally. The arrow keys only skip once a video has started, or
        when your mouse is over one. If another extension or the site already uses the
        same key, pick a different one in the <b>Keys</b> tab.
      </>
    ),
  },
  {
    q: "Does Zippy work in fullscreen?",
    a: <>Yes. The controls and the shortcut keys work in fullscreen too.</>,
  },
  {
    q: "Can I use Zippy in private or incognito windows?",
    a: (
      <>
        Browsers turn extensions off in private windows unless you allow them.
        <br />
        <b>Firefox:</b> open <code>about:addons</code>, click Zippy, and set <b>Run in Private
        Windows</b> to Allow.
        <br />
        <b>Chrome:</b> open <code>chrome://extensions</code>, click <b>Details</b> on Zippy, and turn
        on <b>Allow in Incognito</b>.
      </>
    ),
  },
  {
    q: "Do my settings follow me to other computers?",
    a: (
      <>
        Your speeds, step size, keys, look and turned-off sites do, if you&apos;re signed in to Firefox or Chrome with sync
        turned on. Your time saved can come too: switch it on in the Settings tab, under{" "}
        <a href="#data">Your data</a>.
      </>
    ),
  },
  {
    q: "Does slowing down make my time saved go down?",
    a: (
      <>
        No. Watching below 1x simply doesn&apos;t add any time saved. Your total never goes down.
      </>
    ),
  },
  {
    q: "Does Zippy collect my data or see what I watch?",
    a: (
      <>
        No. Everything stays in your browser, and nothing is ever sent anywhere. Read the full{" "}
        <Link href="/privacy">privacy policy</Link>.
      </>
    ),
  },
  {
    q: "How do I remove Zippy?",
    a: (
      <>
        Right-click the Zippy icon in your toolbar and choose <b>Remove Extension</b> (Firefox) or{" "}
        <b>Remove from Chrome</b>. Your settings and time-saved stats are deleted with it.
      </>
    ),
  },
];

export default function GuidePage() {
  return (
    <main className="page page-yellow">
      {/* ---------- Intro ---------- */}
      <section className="guide-hero">
        <div>
          <h1>
            How to use <span className="mark">Zippy.</span>
          </h1>
          <p className="lead">
            Everything Zippy can do, in a few minutes. New here? Start at the top. Looking for an answer?
            Jump to the <a href="#faq">FAQ</a>.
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

      {/* ---------- Get started ---------- */}
      <section id="start" className="guide-section">
        <h2>Get started</h2>
        <ol className="steps">
          <li className="card step">
            <span className="step-num">1</span>
            <h3>Add Zippy to your browser</h3>
            <p>
              {STORE_LINKS.firefox ? (
                <a href={STORE_LINKS.firefox}>Get it for Firefox</a>
              ) : (
                "Firefox: coming soon"
              )}
              {" · "}
              {STORE_LINKS.chrome ? (
                <a href={STORE_LINKS.chrome}>Get it for Chrome</a>
              ) : (
                "Chrome: coming soon"
              )}
            </p>
          </li>
          <li className="card step">
            <span className="step-num">2</span>
            <h3>Pin it to your toolbar</h3>
            <p>
              Click the puzzle-piece (Chrome) or extensions button (Firefox) and pin Zippy, so its
              settings are one click away.
            </p>
          </li>
          <li className="card step">
            <span className="step-num">3</span>
            <h3>Play any video</h3>
            <p>
              That&apos;s it. The first time you open Zippy, a quick four-step welcome lets you pick a
              starting speed and your look, shows you the keys, and reminds you to pin it. Want to
              practise? <Link href="/hello">Try the keys on our video</Link>.
            </p>
          </li>
        </ol>
      </section>

      {/* ---------- Controls on the video ---------- */}
      <section id="controls" className="guide-section card guide-card">
        <div className="split">
          <div>
            <h2>Controls on the video</h2>
            <p>
              Move your mouse over a video and Zippy&apos;s controls appear in the corner. They fade away
              when you move off the video, or when the player hides its own controls.
            </p>
            <ul className="dots">
              <li>
                <b>− and +</b> change the speed by one step: 0.25x, unless you{" "}
                <a href="#default">pick another</a>.
              </li>
              <li>
                <b>The speed</b> in the middle is the speed you&apos;re watching at. Click it to pick
                another: each one shows how long you&apos;d have left, and you can type any speed.
              </li>
              <li>
                <b>Time left</b> on the left is how long the rest of the video takes at that speed, not
                at normal speed. Tap it to see when you&apos;ll finish, like &quot;Ends 21:42&quot;, and
                again to see where you are in the video. Zippy remembers which one you like.
              </li>
            </ul>
            <p>
              On small videos, like YouTube&apos;s homepage previews or the miniplayer, the controls
              shrink to just the speed, so they don&apos;t cover the picture. Hover over it to get − and +.
            </p>
            <p>
              Prefer them lighter? Pick the frosted white style, or auto to match your computer, in{" "}
              <a href="#look">Make it yours</a>.
            </p>
          </div>
          <div className="demo-stage">
            <OverlayDemo />
          </div>
        </div>
      </section>

      {/* ---------- Shortcut keys ---------- */}
      <section id="keys" className="guide-section card guide-card">
        <h2>Shortcut keys</h2>
        <p>Keep your hands on the keyboard. These work on any video on the page:</p>
        <div className="key-grid">
          <div className="key-item">
            <Key>[</Key>
            <span>Slower</span>
          </div>
          <div className="key-item">
            <Key>]</Key>
            <span>Faster</span>
          </div>
          <div className="key-item">
            <Key>\</Key>
            <span>Back to 1x</span>
          </div>
          <div className="key-item">
            <Key>g</Key>
            <span>Favourite speed</span>
          </div>
          <div className="key-item">
            <span className="key-pair">
              <Key>←</Key>
              <Key>→</Key>
            </span>
            <span>Skip back / forward</span>
          </div>
          <div className="key-item">
            <Key>z</Key>
            <span>Hold to zip</span>
          </div>
        </div>
        <p>
          When you press a key, the controls pop up for a moment so you can see the new speed. If there
          are several videos, the one under your mouse changes.
        </p>
        <p>
          Forgot one? Press <Key>h</Key> while watching and a card on the video shows all your keys,
          including any you&apos;ve changed. Press <Key>h</Key> again, or Escape, to close it.
        </p>
        <p className="note">
          <b>Change any key:</b> open Zippy, go to the <b>Keys</b> tab, click a key and press the one you
          want. Zippy tells you if two actions would share the same key.
        </p>
      </section>

      {/* ---------- Hold Z to zip ---------- */}
      <section id="zip" className="guide-section card guide-card">
        <div className="split">
          <div>
            <h2>Hold Z to zip</h2>
            <p>
              Got to a slow bit, a long intro or a part you don&apos;t need? Hold <Key>z</Key> and the
              video zips along at <b>6x</b>. Let go and you&apos;re straight back at your own speed.
            </p>
            <ul className="dots">
              <li>
                Want it gentler or faster? Pick <b>4x</b>, <b>6x</b> or <b>9x</b> under <b>Zip speed</b> in the Keys tab.
              </li>
              <li>
                <b>Hands-free:</b> tap <Key>z</Key> twice, quickly, and it keeps zipping. A little padlock
                shows on the controls. Tap <Key>z</Key> once more to land.
              </li>
              <li>Zipping only works while the video is playing. Pausing ends it.</li>
              <li>
                Pressed <Key>]</Key> while zipping? When you let go, you return to the new speed.
              </li>
            </ul>
          </div>
          <div className="demo-stage">
            <OverlayDemo zip speed="6.00x" left="0:43 left" />
          </div>
        </div>
      </section>

      {/* ---------- Favourite speed ---------- */}
      <section id="favourite" className="guide-section card guide-card">
        <div className="split">
          <div>
            <h2>Favourite speed</h2>
            <p>
              Got a speed you keep going back to? Press <Key>g</Key> to jump straight to it, and press
              it again to go back to the speed you were at. The speed turns yellow with a ★ while
              you&apos;re on your favourite.
            </p>
            <ul className="dots">
              <li>
                Pick your favourite in the <b>Keys</b> tab: use − and + to change it by 0.05, or click
                the number and type any speed from 0.25x to 16x. It starts at 2.50x.
              </li>
              <li>
                Changed the speed while on your favourite? The next <Key>g</Key> jumps to your favourite
                again.
              </li>
            </ul>
          </div>
          <div className="demo-stage">
            <OverlayDemo favourite speed="2.50x" left="3:40 left" />
          </div>
        </div>
      </section>

      {/* ---------- Skip back and forward ---------- */}
      <section id="skip" className="guide-section card guide-card">
        <div className="split">
          <div>
            <h2>Skip back and forward</h2>
            <p>
              Missed something? Press <Key>←</Key> to jump back 10 seconds. Press <Key>→</Key> to jump
              ahead. A badge on that side of the video shows how far you went, and quick presses add up:
              10s, 20s, 30s.
            </p>
            <ul className="dots">
              <li>
                Pick how far in the <b>Keys</b> tab: use − and + to change it by 5 seconds, or click the
                number and type any amount.
              </li>
              <li>
                On YouTube, Zippy&apos;s amount replaces YouTube&apos;s own 5-second skip, so the arrows work
                the same on every site.
              </li>
              <li>
                Until a video has started, the arrows still scroll the page. They also work as usual in
                search boxes, menus and sliders.
              </li>
            </ul>
          </div>
          <div className="demo-stage skip-stage">
            <div className="skip-demo" aria-hidden="true">
              <svg viewBox="0 0 24 14">
                <path d="M1 1l10 6-10 6z" />
                <path d="M12 1l10 6-10 6z" />
              </svg>
              10s
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Fit it in ---------- */}
      <section id="fit" className="guide-section card guide-card">
        <h2>Short on time? Fit it in</h2>
        <p>
          Got 25 minutes and a 40-minute video? Tell Zippy how long you&apos;ve got and it works out the
          speed.
        </p>
        <ul className="dots">
          <li>
            Press <Key>h</Key> on the video and choose <b>Short on time? Fit it in</b>, or press{" "}
            <b>Fit it in</b> in the popup&apos;s <b>This video</b> card.
          </li>
          <li>
            Slide to the minutes you have. Zippy shows the speed and the time you&apos;ll finish. Press{" "}
            <b>Play</b> and you&apos;re off.
          </li>
          <li>
            Paused for a bit? Zippy speeds up slightly when you carry on, so you still finish on time.
            Change the speed yourself and it leaves it to you.
          </li>
          <li>If you&apos;d need more than 3x, Zippy says so, and how far you&apos;d get at 2x instead.</li>
        </ul>
        <p>It&apos;s for videos with at least 2 minutes to go, and not for live streams.</p>
      </section>

      {/* ---------- Default speed ---------- */}
      <section id="default" className="guide-section card guide-card">
        <h2>Default speed and step size</h2>
        <p>
          Click the Zippy icon in your toolbar and open the <b>Speed</b> tab.
        </p>
        <ul className="dots">
          <li>
            <b>Default speed</b> is the speed every new video starts at. Set it to 1.5x and every video
            plays at 1.5x from the start. The faster you set it, the faster Zippy runs.
          </li>
          <li>
            <b>Each press changes speed by</b> sets the step size: how much each − / + or{" "}
            <Key>[</Key> <Key>]</Key> changes the speed. Slide it anywhere from 0.05x, for fine
            changes, to 1x, for big jumps.
          </li>
          <li>
            <b>This video</b>, at the top, shows the video playing in your tab: its speed, how long is
            left at that speed, how much quicker that is than 1x, and the time saved on it so far. With no
            video playing, it teaches you a trick instead.
          </li>
          <li>
            <b>On a YouTube playlist</b>, Zippy adds up how long the whole thing takes at your speed. Tap
            another speed to compare. Long playlists load as you scroll, so scroll down to count them all.
          </li>
          <li>
            <b>The sky</b> behind Zippy follows your day: sunrise, midday, sunset and stars, by your
            computer&apos;s clock.
          </li>
        </ul>
      </section>

      {/* ---------- Move the controls ---------- */}
      <section id="move" className="guide-section card guide-card">
        <h2>Move the controls</h2>
        <p>
          Controls covering something? Press and drag them anywhere on the video, then let go. Zippy
          remembers the spot for each website, so YouTube can have them in one corner and another site in
          another.
        </p>
        <p className="note">
          <b>Put them back:</b> open Zippy, go to the <b>Settings</b> tab and click <b>Move back</b>, next to
          Position. Changed your mind? <b>Undo</b> shows for five seconds.
        </p>
      </section>

      {/* ---------- Make it yours ---------- */}
      <section id="look" className="guide-section card guide-card">
        <h2>Make it yours</h2>
        <p>
          Open Zippy and go to the <b>Settings</b> tab. It&apos;s grouped by where you see the change: on
          the video, on YouTube, and the popup and icon.
        </p>
        <ul className="dots">
          <li>
            <b>Your icon:</b> fast-forward arrows or a Z, in 12 colours or 6 fun styles. Your toolbar
            button changes to match, and the popup takes on your icon&apos;s colours. Tap
            the <b>Zippy logo</b> at the top left to go straight there.
          </li>
          <li>
            <b>Popup:</b> light, dark, or auto to follow your computer. The sun/moon button at the top
            right of the popup switches between light and dark too.
          </li>
          <li>
            <b>Colour:</b> the on-video controls in dark glass, frosted white, or auto.
          </li>
          <li>
            <b>Size:</b> full (with the time left), simple (just − speed +), mini (just the speed:
            hover over it for − and +) or keys only (nothing on the video until you press a key).
          </li>
          <li>
            <b>Opacity:</b> make the controls see-through, from 30% to fully solid. They turn solid
            while your mouse is on them, so − and + are always easy to see.
          </li>
          <li>
            <b>Real video lengths</b> shows how long each YouTube video takes at your{" "}
            <a href="#default">default speed</a>, on its picture: 24:10 becomes 13:49 at 1.75x. It&apos;s off
            until you switch it on, and needs a default speed other than 1x.
          </li>
          <li>
            <b>Reduce animations</b> calms everything down: no running, bouncing or sliding. Zippy also
            does this by itself if your computer is set to reduce motion.
          </li>
        </ul>
        <p className="note">
          <b>See them all:</b> <Link href="/customize">try every look</Link> before you pick one.
        </p>
      </section>

      {/* ---------- Your data ---------- */}
      <section id="data" className="guide-section card guide-card">
        <h2>Your data</h2>
        <p>
          Open the <b>Settings</b> tab, scroll down and tap <b>Everything Zippy keeps</b>. It lists it all in
          plain words. It&apos;s kept by your browser, and we can&apos;t see any of it.
        </p>
        <ul className="dots">
          <li>
            <b>Take my time saved to my other computers</b> uses your browser&apos;s own sync, so it needs
            to be turned on in your browser. Each computer counts its own time and Zippy adds them up. It&apos;s
            off until you switch it on.
          </li>
          <li>
            <b>Save a copy</b> puts everything in a small file. <b>Load a copy</b> brings it back, on this
            computer or another one. It replaces what&apos;s there.
          </li>
          <li>
            <b>Delete all of it</b> does just that, and asks first. Changed your mind? There&apos;s an Undo
            for five seconds.
          </li>
        </ul>
      </section>

      {/* ---------- Turn off on a site ---------- */}
      <section id="sites" className="guide-section card guide-card">
        <h2>Choose where Zippy works</h2>
        <p>
          Don&apos;t want Zippy on a particular site? Click the Zippy icon in your toolbar and open the{" "}
          <b>Sites</b> tab.
        </p>
        <ul className="dots">
          <li>
            <b>The site you&apos;re on</b> is at the top, with a switch. Turn it off and the controls
            disappear straight away. You don&apos;t need to reload the page.
          </li>
          <li>
            <b>Add any other site</b> by typing it in, like <code>example.com</code>, and pressing{" "}
            <b>Add</b>.
          </li>
          <li>
            <b>Changed your mind?</b> Press <b>×</b> next to a site in the list, or <b>Turn on</b> at the
            top of the popup, and Zippy is back.
          </li>
          <li>
            <b>Only want it on a few sites?</b> Choose <b>Only on</b> at the top of the tab and add them.
            Zippy then does nothing at all anywhere else. Each choice keeps its own list, so you can switch
            between them.
          </li>
        </ul>
        <p>
          On a turned-off site, videos play just as the site made them: no controls, and Zippy leaves
          your keys alone. Turning off <code>youtube.com</code> also covers <code>www.youtube.com</code>,{" "}
          <code>m.youtube.com</code> and videos embedded in it.
        </p>
      </section>

      {/* ---------- Time saved ---------- */}
      <section id="saved" className="guide-section card guide-card">
        <h2>Time saved</h2>
        <p>
          Whenever you watch faster than 1x, Zippy adds up the time you didn&apos;t have to spend. Watch
          10 minutes of video at 2x and you&apos;ve saved 5 minutes. Silent looping clips, like moving
          backgrounds, don&apos;t count. Open the <b>Saved</b> tab to see:
        </p>
        <ul className="dots">
          <li>
            <b>This week</b> as a chart: hover a day to see its time.
            It also shows how you compare with last week.
          </li>
          <li>
            <b>What it&apos;s worth:</b> your week as something real, like &quot;That&apos;s 7 TV episodes&quot;
          </li>
          <li>
            <b>Today</b> and <b>All time</b>: your total never goes down
          </li>
        </ul>
        <p>As your total grows, Zippy celebrates milestones with you:</p>
        <div className="milestones">
          {MILESTONES.map(([icon, name, time]) => (
            <div className="milestone" key={name}>
              <Icon name={icon} className="milestone-icon" />
              <b>{name}</b>
              <span>{time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Tips ---------- */}
      <section id="tips" className="guide-section">
        <h2>Tips</h2>
        <div className="tips">
          <div className="card tip">
            <h3>Start slow, build up</h3>
            <p>
              New to faster videos? Try 1.25x for a few days, then 1.5x. Your ears catch up quickly,
              and soon 1.5x or 2x feels normal.
            </p>
          </div>
          <div className="card tip">
            <h3>Speed depends on the video</h3>
            <p>
              Talks and tutorials are easy to follow fast. Slow down with <Key>[</Key> for tricky parts,
              then <Key>\</Key> when you need normal speed.
            </p>
          </div>
          <div className="card tip">
            <h3>Zip instead of skipping</h3>
            <p>
              Skipping ahead can make you miss something. Holding <Key>z</Key> still shows you everything,
              just much faster.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="guide-section">
        <h2>Questions and answers</h2>
        <div className="faq">
          {FAQ.map(({ q, a }) => (
            <details className="card faq-item" key={q}>
              <summary>{q}</summary>
              <div className="faq-answer">{a}</div>
            </details>
          ))}
        </div>
      </section>

      <p className="guide-end">
        Still stuck, or got an idea? <Link href="/feedback">Tell us</Link>.
        <br />
        Happy zipping! <Icon name="sunglasses" />
      </p>
    </main>
  );
}
