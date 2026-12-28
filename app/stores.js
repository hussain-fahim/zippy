import { STORE_LINKS } from "./store-links";
import CopyLink from "./CopyLink";
import Icon from "./Icon";

// "Get Zippy" buttons that match the visitor's browser.
//
// A tiny script in layout.js (BROWSER_SCRIPT) sets <html data-browser="…"> before
// the page is drawn: firefox, chrome (also Edge, Brave and Opera, which install
// from the Chrome Web Store), safari, phone (phones and tablets, which can't add
// Zippy) or other. Every version of the buttons is in the page; CSS shows only
// the one for that browser (.for-firefox etc. in globals.css), so there's no flash.
// Without the script (e.g. search engines) the "other" version shows: every store.

export const STORES = [
  ["firefox", "Firefox"],
  ["chrome", "Chrome"],
  ["safari", "Safari"],
];
const NAME = Object.fromEntries(STORES);
const BROWSERS = ["firefox", "chrome", "safari"];

// Stores Zippy is in now (store-links.js), e.g. ["firefox"].
const available = () => BROWSERS.filter((b) => STORE_LINKS[b]);

export const BROWSER_SCRIPT = `(function(){try{
var u=navigator.userAgent,b="other";
if(/Android|iPhone|iPad|iPod|Mobile/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))b="phone";
else if(/Firefox\\//.test(u))b="firefox";
else if(/Edg\\/|OPR\\/|Chrome\\/|Chromium\\//.test(u))b="chrome";
else if(/Safari\\//.test(u))b="safari";
document.documentElement.setAttribute("data-browser",b);
}catch(e){}})();`;

// Shown only for the given browsers (display: contents, so it doesn't change the layout).
export function For({ browsers, children }) {
  return <span className={"for " + browsers.map((b) => "for-" + b).join(" ")}>{children}</span>;
}

// A store button: a link when Zippy is in that store, otherwise "coming soon".
export function StoreButton({ store, style = "dark", label }) {
  const link = STORE_LINKS[store];
  const name = NAME[store];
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

// A small link to another store ("Also for: Chrome"), or "Safari (coming soon)".
function OtherStore({ store }) {
  if (!STORE_LINKS[store]) {
    return (
      <span className="also-soon">
        <span className={`browser-dot ${store}`} aria-hidden="true" />
        {NAME[store]} (coming soon)
      </span>
    );
  }
  return (
    <a href={STORE_LINKS[store]}>
      <span className={`browser-dot ${store}`} aria-hidden="true" />
      {NAME[store]}
    </a>
  );
}

// For one browser: its big button and the other stores underneath. If Zippy
// isn't in that browser's store yet: "coming soon", and where it is now.
function ForOneBrowser({ browser, style, bigLabel }) {
  const others = BROWSERS.filter((b) => b !== browser);
  if (STORE_LINKS[browser]) {
    return (
      <>
        <div className="hero-buttons">
          <StoreButton store={browser} style={style} label={bigLabel && `Add to ${NAME[browser]}, it's free`} />
        </div>
        <p className="also">
          <span>Also for:</span>
          {others.map((b) => (
            <OtherStore key={b} store={b} />
          ))}
        </p>
      </>
    );
  }
  return (
    <>
      <div className="hero-buttons">
        <StoreButton store={browser} />
      </div>
      <p className="also">
        <span>Available now for:</span>
        {available().map((b) => (
          <OtherStore key={b} store={b} />
        ))}
      </p>
    </>
  );
}

// Phones and tablets: browser add-ons are for computers.
function ForPhones({ light }) {
  const names = available().map((b) => NAME[b]).join(" or ");
  return (
    <div className={light ? "desk-note light" : "desk-note"}>
      <b>
        <Icon name="laptop" /> Zippy is for computers
      </b>
      <span>Open this page on your computer to add it to {names}.</span>
      <CopyLink />
    </div>
  );
}

// The hero's buttons.
export function HeroStoreButtons() {
  return (
    <>
      {BROWSERS.map((b) => (
        <For key={b} browsers={[b]}>
          <ForOneBrowser browser={b} bigLabel />
        </For>
      ))}
      <For browsers={["phone"]}>
        <ForPhones />
      </For>
      <For browsers={["other"]}>
        <div className="hero-buttons">
          {BROWSERS.map((b, i) => (
            <StoreButton key={b} store={b} label={i === 0 ? `Add to ${NAME[b]}, it's free` : undefined} />
          ))}
        </div>
      </For>
    </>
  );
}

// "Free for Firefox. Chrome and Safari are coming soon." from the visitor's point of view.
function finalLine(browser) {
  const now = available();
  const soon = BROWSERS.filter((b) => !STORE_LINKS[b]);
  const list = (items) => items.map((b) => NAME[b]).join(" and ");
  const soonText = soon.length ? ` ${list(soon)} ${soon.length > 1 ? "are" : "is"} coming soon.` : "";
  if (browser && STORE_LINKS[browser]) {
    const alsoNow = now.filter((b) => b !== browser);
    return `Free for ${NAME[browser]}.${alsoNow.length ? ` Also on ${list(alsoNow)}.` : ""}${soonText}`;
  }
  if (browser) return `Zippy for ${NAME[browser]} is coming soon. It's free for ${list(now)} now.`;
  return `Free for ${list(now)}.${soonText}`;
}

// The closing section's line and button(s).
export function FinalStoreButtons() {
  return (
    <>
      {BROWSERS.map((b) => (
        <For key={b} browsers={[b]}>
          <p>{finalLine(b)}</p>
          <div className="hero-buttons">
            {STORE_LINKS[b] ? (
              <StoreButton store={b} style="light" />
            ) : (
              available().map((a) => <StoreButton key={a} store={a} style="light" />)
            )}
          </div>
        </For>
      ))}
      <For browsers={["phone"]}>
        <p>Free for {available().map((b) => NAME[b]).join(" and ")}, on your computer.</p>
        <ForPhones light />
      </For>
      <For browsers={["other"]}>
        <p>{finalLine(null)}</p>
        <div className="hero-buttons">
          {available().map((a) => (
            <StoreButton key={a} store={a} style="light" />
          ))}
        </div>
      </For>
    </>
  );
}

// The header's "Add to …" button: the visitor's browser if Zippy is in its
// store, otherwise the first store it's in. Hidden on phones.
export function HeaderStoreButton() {
  const first = available()[0];
  if (!first) return null;
  const target = (b) => (STORE_LINKS[b] ? b : first);
  return available().map((store) => {
    const browsers = [...BROWSERS.filter((b) => target(b) === store), ...(store === first ? ["other"] : [])];
    return (
      <For key={store} browsers={browsers}>
        <a href={STORE_LINKS[store]} className="nav-cta">
          <span className={`browser-dot ${store}`} aria-hidden="true" />
          Add to {NAME[store]}
        </a>
      </For>
    );
  });
}
