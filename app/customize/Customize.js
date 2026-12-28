"use client";

// The interactive part of /customize: click an option to see it, like in the
// popup. The icons are the extension's own (made by scripts/make-look-icons.mjs).
import { useEffect, useState } from "react";
import ICONS from "./icons.json";

// A row of choices with one selected, like the popup's sliding buttons.
function Choice({ label, options, value, onChange }) {
  return (
    <div className="look-choice" role="radiogroup" aria-label={label}>
      {options.map(([id, name]) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={value === id}
          className={value === id ? "on" : ""}
          onClick={() => onChange(id)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

// A copy of the on-video controls. size: "full" | "simple" | "mini" | "keys"
// (hidden unless shown, like right after a key press);
// light: the frosted white style.
function Controls({ size = "full", light = false, speed = "1.75x", left = "7:19 left", shown = false }) {
  return (
    <div className={`look-vc ${size} ${light ? "light" : ""} ${shown ? "shown" : ""}`} aria-hidden="true">
      {size === "full" && <span className="look-vc-left">{left}</span>}
      <span className="look-vc-btn">−</span>
      <span className="look-vc-speed">{speed}</span>
      <span className="look-vc-btn">+</span>
    </div>
  );
}

// A pretend video with the controls in its top corner (or top centre).
function Video({ children, bright = false, centre = false, small = false, caption }) {
  return (
    <figure className={`look-video-wrap ${small ? "small" : ""}`}>
      <div className={`look-video ${bright ? "bright" : ""} ${centre ? "centre" : ""}`}>
        {children}
        <span className="look-seek" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const SIZE_TEXT = {
  full: "Everything: how long is left at your speed, − and +, and the speed. This is the default.",
  simple: "Just − speed +. Without the time left it's smaller, and changing speed is still one click.",
  mini: "Only the speed. Hover over it (try it on the video) and − and + slide out.",
  keys: "Nothing on the picture until you press a key. Then the controls show for a moment. Press ] or [ to try it.",
};

export default function Customize() {
  const [shape, setShape] = useState("ff");
  const [colour, setColour] = useState("cherry-candy");
  const [popup, setPopup] = useState("light");
  const [style, setStyle] = useState("dark");
  const [size, setSize] = useState("full");
  const [keySpeed, setKeySpeed] = useState(1.75); // "Keys only": ] and [ show the controls for a moment
  const [keyShown, setKeyShown] = useState(false);

  useEffect(() => {
    if (size !== "keys") return;
    let timer;
    function onKey(e) {
      if ((e.key !== "[" && e.key !== "]") || e.ctrlKey || e.metaKey || e.altKey) return;
      setKeySpeed((s) => Math.min(16, Math.max(0.25, s + (e.key === "]" ? 0.25 : -0.25))));
      setKeyShown(true);
      clearTimeout(timer);
      timer = setTimeout(() => setKeyShown(false), 900);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
      setKeyShown(false);
    };
  }, [size]);

  const all = [...ICONS.colours, ...ICONS.fun];
  const colourName = (all.find(([id]) => id === colour) || all[0])[1];
  const icon = (id) => `/looks/icons/${shape}-${id}.svg`;

  const swatches = (list) =>
    list.map(([id, name]) => (
      <button
        key={id}
        type="button"
        className={`look-swatch ${colour === id ? "on" : ""}`}
        aria-pressed={colour === id}
        title={name}
        onClick={() => setColour(id)}
      >
        <img src={icon(id)} alt={name} width="44" height="44" />
      </button>
    ));

  return (
    <>
      {/* ---------- Your icon ---------- */}
      <section id="icon" className="guide-section card guide-card">
        <h2>Your icon</h2>
        <p>
          Pick fast-forward arrows or a Z, in 12 colours or 6 fun styles. Your toolbar button changes to
          match, and the popup takes on your icon&apos;s colours.
        </p>
        <div className="look-icon">
          <div className="look-icon-preview">
            <img src={icon(colour)} alt="" width="112" height="112" />
            <b>{colourName}</b>
            <span>{shape === "ff" ? "Fast-forward" : "Z monogram"}</span>
          </div>
          <div className="look-icon-pick">
            <Choice
              label="Icon shape"
              options={[["ff", "Fast-forward"], ["z", "Z monogram"]]}
              value={shape}
              onChange={setShape}
            />
            <div className="look-label">Colours</div>
            <div className="look-swatches">{swatches(ICONS.colours)}</div>
            <div className="look-label">Just for fun</div>
            <div className="look-swatches">{swatches(ICONS.fun)}</div>
          </div>
        </div>
        <div className="look-pair">
          <figure>
            <img src="/looks/popup-light.png" alt="The popup with the Cherry candy icon: pink and red highlights" />
            <figcaption>Cherry candy icon</figcaption>
          </figure>
          <figure>
            <img src="/looks/popup-lagoon.png" alt="The popup with the Lagoon icon: blue highlights" />
            <figcaption>Lagoon icon: the highlights and Zippy turn blue</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Popup: light / dark / auto ---------- */}
      <section id="popup" className="guide-section card guide-card">
        <h2>Popup: light, dark or auto</h2>
        <p>
          <b>Auto</b> follows your computer&apos;s setting. The sun/moon button at the top right of the
          popup also switches between light and dark.
        </p>
        <Choice
          label="Popup"
          options={[["light", "Light"], ["dark", "Dark"], ["auto", "Auto"]]}
          value={popup}
          onChange={setPopup}
        />
        <div className="look-popups">
          {popup === "auto" ? (
            <>
              <figure>
                <img src="/looks/popup-light.png" alt="The popup in light mode" />
                <figcaption>When your computer is in light mode</figcaption>
              </figure>
              <figure>
                <img src="/looks/popup-dark.png" alt="The popup in dark mode" />
                <figcaption>When your computer is in dark mode</figcaption>
              </figure>
            </>
          ) : (
            <figure>
              <img src={`/looks/popup-${popup}.png`} alt={`The popup in ${popup} mode`} />
              <figcaption>{popup === "light" ? "Light" : "Dark"}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* ---------- Controls style ---------- */}
      <section id="style" className="guide-section card guide-card">
        <h2>Controls style: dark, light or auto</h2>
        <p>
          The on-video controls come in dark glass or frosted white, which is easier to read on bright
          videos. <b>Auto</b> matches your computer&apos;s light or dark setting.
        </p>
        <Choice
          label="Controls style"
          options={[["dark", "Dark"], ["light", "Light"], ["auto", "Auto"]]}
          value={style}
          onChange={setStyle}
        />
        <div className="look-videos">
          {style === "auto" ? (
            <>
              <Video caption="Computer in dark mode">
                <Controls />
              </Video>
              <Video bright caption="Computer in light mode">
                <Controls light />
              </Video>
            </>
          ) : (
            <>
              <Video caption="On a dark video">
                <Controls light={style === "light"} />
              </Video>
              <Video bright caption="On a bright video">
                <Controls light={style === "light"} />
              </Video>
            </>
          )}
        </div>
      </section>

      {/* ---------- Controls size ---------- */}
      <section id="size" className="guide-section card guide-card">
        <h2>Controls size: full, simple, mini or keys only</h2>
        <p>{SIZE_TEXT[size]}</p>
        <Choice
          label="Controls size"
          options={[["full", "Full"], ["simple", "Simple"], ["mini", "Mini"], ["keys", "Keys only"]]}
          value={size}
          onChange={setSize}
        />
        <div className="look-videos">
          <Video caption={size === "mini" ? "Hover over the speed" : size === "keys" ? "Press ] or [" : "Dark style"}>
            <Controls size={size} speed={keySpeed.toFixed(2) + "x"} shown={keyShown} />
          </Video>
          <Video bright caption="Light style">
            <Controls size={size} light speed={keySpeed.toFixed(2) + "x"} shown={keyShown} />
          </Video>
        </div>
        <p className="note">
          <b>Small videos</b>, like YouTube&apos;s homepage previews, Shorts and the miniplayer, always get
          the mini version at the top centre, so the controls don&apos;t cover the picture (or nothing at all
          with keys only). The time left
          is always in the popup&apos;s <b>This video</b> card.
        </p>
        <div className="look-videos smalls">
          <Video small centre caption="Homepage preview">
            <Controls size="mini" />
          </Video>
          <Video small centre bright caption="Homepage preview, light style">
            <Controls size="mini" light />
          </Video>
        </div>
      </section>

      {/* ---------- Reduce animations ---------- */}
      <section id="calm" className="guide-section card guide-card">
        <h2>Reduce animations</h2>
        <p>
          Calms everything down: Zippy stops running, buttons stop bouncing, and choices stop sliding.
          Zippy also does this by itself if your computer is set to reduce motion.
        </p>
      </section>
    </>
  );
}
