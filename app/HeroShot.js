"use client";

// The home page's product shot: a browser playing a video with Zippy's
// controls, the popup beside it, and Zippy running. The popup's "This video"
// card follows along live, like the real one.
//
// It plays a loop by itself ([ and ] and a zip) until someone has a go: with the
// keys on their keyboard, the keys drawn underneath, or − and + on the video.
// From then on it's theirs. With reduced motion there's no loop: it waits at 1x.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// The shot is laid out at this size, then scaled down to fit its column
// (any window width), so nothing gets cut off.
const STAGE_W = 640;
const STAGE_H = 535;

const LENGTH = 14 * 60 + 8; // the pretend video: 14:08
const START = { played: 5 * 60 + 12, saved: 2 * 60 + 4 }; // where it starts (and starts again)
const POPUP_SCALE = 220 / 320; // the popup picture is shown 220px wide; the real popup is 320px
const ZIP = 6;

// Each step of the loop: the key pressed, the speed, whether it's zipping, how long it lasts (ms).
const STEPS = [
  { key: null, speed: 1, ms: 1500 },
  { key: "]", speed: 1.25, ms: 800 },
  { key: "]", speed: 1.5, ms: 800 },
  { key: "]", speed: 1.75, ms: 1700 },
  { key: "z", speed: ZIP, zip: true, ms: 2400 },
  { key: null, speed: 1.75, ms: 1700 },
  { key: "\\", speed: 1, ms: 1400 },
];

const KEYS = [
  ["[", "Slower"],
  ["]", "Faster"],
  ["z", "Hold to zip"],
  ["\\", "Back to 1x"],
];

function formatLeft(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} left`;
}

// Like the popup's clock: 252 -> "4:12"
function formatClock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// What to say about the speed they've picked.
function result({ speed, zip }) {
  if (zip) return "Zipping! Let go to land.";
  if (speed > 1) return `At ${speed.toFixed(2)}x you'd finish this one ${formatClock(LENGTH - LENGTH / speed)} sooner.`;
  if (speed < 1) return "Nice and slow.";
  return "Back at normal speed.";
}

export default function HeroShot() {
  const box = useRef(null);
  const [scale, setScale] = useState(1);
  const [step, setStep] = useState(0);
  const [mine, setMine] = useState(null); // { key, speed, zip } once they've had a go
  // What the video and popup show: a snapshot of the running clock, taken once a
  // second (and when the speed changes), so every number ticks at the same moment.
  const [clock, setClock] = useState(START);
  const [looping, setLooping] = useState(false);
  const running = useRef(START); // the clock itself: seconds of video played, and saved so far
  const real = useRef(0); // real seconds since it started
  const lastShown = useRef(0); // when (in real seconds) the numbers last changed
  const now = mine || STEPS[step];
  const speedNow = useRef(1);
  speedNow.current = now.speed;

  // Fit the whole shot (browser, popup, Zippy) to the space it has.
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(1, box.current.clientWidth / STAGE_W));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // A new speed: the numbers that go with it show in the same moment, and the
  // once-a-second ticking starts again from here.
  function showNumbers() {
    setClock(running.current);
    lastShown.current = real.current;
  }

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setLooping(true);
  }, []);

  const playing = looping && !mine;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
      showNumbers();
    }, STEPS[step].ms);
    return () => clearTimeout(timer);
  }, [step, playing]);

  // The video plays in real time at the current speed: at 1x one second a second,
  // at 6x six. So "time left" counts down once a second, like on a real video,
  // and jumps when the speed changes. Time saved grows by (speed - 1) a second.
  const moving = looping || !!mine;
  useEffect(() => {
    if (!moving) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const t = performance.now();
      const seconds = Math.min(0.25, (t - last) / 1000); // (a hidden tab pauses it)
      last = t;
      const speed = speedNow.current;
      const c = running.current;
      const played = c.played + speed * seconds;
      running.current =
        played >= LENGTH - 30 ? START : { played, saved: c.saved + Math.max(0, speed - 1) * seconds };
      real.current += seconds;
      // a second since the numbers last changed: show the new ones, all at once
      if (real.current - lastShown.current >= 1) {
        lastShown.current += 1;
        setClock(running.current);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [moving]);

  // Someone's having a go: press(key) when a key goes down, release(key) when it comes up.
  function press(key) {
    setMine((m) => {
      // their first go starts from normal speed, wherever the loop had got to
      const { speed, zip, back } = m || { speed: 1, zip: false };
      if (key === "z") return zip ? m : { key, speed: ZIP, zip: true, back: speed };
      const from = zip ? back : speed;
      if (key === "]") return { key, speed: Math.min(16, from + 0.25) };
      if (key === "[") return { key, speed: Math.max(0.25, from - 0.25) };
      return { key, speed: 1 };
    });
    showNumbers();
  }
  function release(key) {
    setMine((m) => {
      if (!m) return m;
      if (key === "z" && m.zip) return { key: null, speed: m.back };
      return m.key === key ? { ...m, key: null } : m;
    });
    showNumbers();
  }

  useEffect(() => {
    const isKey = (e) => KEYS.some(([key]) => key === e.key.toLowerCase()) && e.key.toLowerCase();
    function onDown(e) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const key = isKey(e);
      if (key) press(key);
    }
    function onUp(e) {
      const key = isKey(e);
      if (key) release(key);
    }
    const letGo = () => release("z");
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", letGo);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", letGo);
    };
  }, []);

  // The drawn keys and buttons: hold them like real ones. Enter or Space on a
  // focused one (a click with no pointer) taps it; for zip, that's a short zip.
  const holdable = (key) => ({
    type: "button",
    onPointerDown: (e) => {
      if (e.button === 0) press(key);
    },
    onPointerUp: () => release(key),
    onPointerLeave: () => release(key),
    onPointerCancel: () => release(key),
    onContextMenu: (e) => e.preventDefault(), // a long press on a phone
    onClick: (e) => {
      if (e.detail !== 0) return;
      press(key);
      setTimeout(() => release(key), key === "z" ? 1500 : 150);
    },
  });

  const { key, speed, zip } = now;
  const { played, saved } = clock;
  const restAt1x = LENGTH - played;

  return (
    <div className="shot">
      <div ref={box} className="shot-fit" style={{ height: STAGE_H * scale }}>
        <div className="shot-stage" style={{ transform: `scale(${scale})` }}>
          <div className="shot-browser">
            <div className="shot-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="shot-url">youtube.com/watch?v=…</span>
              <img className="shot-toolbar-icon" src="/looks/icons/ff-cherry-candy.svg" alt="" />
            </div>
            <div className="look-video shot-video">
              <div className={`look-vc ${zip ? "zipping" : ""}`}>
                <span className="look-vc-left">{formatLeft(restAt1x / speed)}</span>
                <button className={`look-vc-btn ${key === "[" ? "pressed" : ""}`} aria-label="Slower" {...holdable("[")}>
                  −
                </button>
                <span className="look-vc-speed">{speed.toFixed(2)}x</span>
                <button className={`look-vc-btn ${key === "]" ? "pressed" : ""}`} aria-label="Faster" {...holdable("]")}>
                  +
                </button>
              </div>
              <div className="shot-title" aria-hidden="true">
                How rockets land themselves
                <small>Engineering Explained · 14:08</small>
              </div>
              <span className="look-seek" style={{ "--played": (played / LENGTH) * 100 + "%" }} />
            </div>
          </div>
          <div className="shot-popup" aria-hidden="true">
            <img src="/looks/popup-light.png" alt="" />
            {/* The popup's "This video" card, live, laid over the picture's own */}
            <div className="shot-popup-live" style={{ transform: `scale(${POPUP_SCALE})` }}>
              <div className={`now-card ${zip ? "zipping" : ""}`}>
                <div className="now-head">
                  <span className="live" />
                  <b>This video</b>
                  <span className="now-site">youtube.com</span>
                  <span className="now-state">{zip ? "Zipping" : "Playing"}</span>
                </div>
                <div className="now-main">
                  <span className="now-speed">
                    {speed.toFixed(2)}
                    <small>x</small>
                  </span>
                  <div className="now-progress">
                    <div className="now-track">
                      <div className="now-fill" style={{ width: (played / LENGTH) * 100 + "%" }} />
                    </div>
                    <div className="now-under">
                      <span>
                        {formatClock(played)} / {formatClock(LENGTH)}
                      </span>
                      <i>Fit it in</i>
                    </div>
                  </div>
                </div>
                <div className="now-stats">
                  <div>
                    <b>{formatClock(Math.ceil(restAt1x / speed))}</b>
                    <span>left at {Math.round(speed * 100) / 100}x</span>
                  </div>
                  <div>
                    <b>{formatClock(restAt1x - Math.ceil(restAt1x / speed))}</b>
                    <span>{speed < 1 ? "longer than 1x" : "quicker than 1x"}</span>
                  </div>
                  <div>
                    <b>{formatClock(saved)}</b>
                    <span>saved so far</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <img className="shot-zippy" src="/zippy-run.svg" alt="" />
        </div>
      </div>

      <div className="play-keys">
        <span className="play-badge">Go on, press a key</span>
        <div className="play-row">
          {KEYS.map(([k, label]) => (
            <button key={k} className={`play-key ${key === k ? "down" : ""}`} aria-label={label} {...holdable(k)}>
              <span className="key" aria-hidden="true">
                {k}
              </span>
              <span className="play-label" aria-hidden="true">
                {label}
              </span>
            </button>
          ))}
        </div>
        <p role="status">{mine ? result(mine) : "Try it. You don't need to install anything."}</p>
      </div>
    </div>
  );
}
