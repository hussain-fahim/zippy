"use client";

// The home page's product shot: a browser playing a video with Zippy's
// controls, the popup beside it, and Zippy running. The video plays a loop:
// ] ] ] (faster), hold Z (zip), let go, \ (back to 1x). The hint below shows
// the key being pressed. The popup's "This video" card follows along live, like
// the real one. With reduced motion it all stays on one still frame.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// The shot is laid out at this size, then scaled down to fit its column
// (any window width), so nothing gets cut off.
const STAGE_W = 640;
const STAGE_H = 560;

const LENGTH = 14 * 60 + 8; // the pretend video: 14:08
const START = { played: 5 * 60 + 12, saved: 2 * 60 + 4 }; // where it starts (and starts again)
const POPUP_SCALE = 220 / 320; // the popup picture is shown 220px wide; the real popup is 320px

// Each step: the key pressed, the speed, whether it's zipping, how long it lasts (ms).
const STEPS = [
  { key: null, speed: 1, ms: 1500 },
  { key: "]", speed: 1.25, ms: 800 },
  { key: "]", speed: 1.5, ms: 800 },
  { key: "]", speed: 1.75, ms: 1700 },
  { key: "z", speed: 6, zip: true, ms: 2400 },
  { key: null, speed: 1.75, ms: 1700 },
  { key: "\\", speed: 1, ms: 1400 },
];

const HINTS = {
  "]": "Faster",
  "\\": "Back to 1x",
  z: "Hold to zip through the slow bits",
};

function formatLeft(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} left`;
}

// Like the popup's clock: 252 -> "4:12"
function formatClock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function HeroShot() {
  const box = useRef(null);
  const [scale, setScale] = useState(1);
  const [step, setStep] = useState(4); // still frame: zipping at 6x
  // What the video and popup show: a snapshot of the running clock, taken once a
  // second (and when the speed changes), so every number ticks at the same moment.
  const [clock, setClock] = useState(START);
  const [moving, setMoving] = useState(false);
  const running = useRef(START); // the clock itself: seconds of video played, and saved so far
  const real = useRef(0); // real seconds since it started
  const lastShown = useRef(0); // when (in real seconds) the numbers last changed
  const stepNow = useRef(step);
  stepNow.current = step;

  // Fit the whole shot (browser, popup, hint, Zippy) to the space it has.
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(1, box.current.clientWidth / STAGE_W));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMoving(true);
    setStep(0);
  }, []);

  useEffect(() => {
    if (!moving) return;
    // a new speed: the numbers that go with it show in the same moment, and the
    // once-a-second ticking starts again from here
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
      setClock(running.current);
      lastShown.current = real.current;
    }, STEPS[step].ms);
    return () => clearTimeout(timer);
  }, [step, moving]);

  // The video plays in real time at the current speed: at 1x one second a second,
  // at 6x six. So "time left" counts down once a second, like on a real video,
  // and jumps when the speed changes. Time saved grows by (speed - 1) a second.
  useEffect(() => {
    if (!moving) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const seconds = Math.min(0.25, (now - last) / 1000); // (a hidden tab pauses it)
      last = now;
      const { speed } = STEPS[stepNow.current];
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

  const { key, speed, zip } = STEPS[step];
  const hintKey = key || "z";
  const { played, saved } = clock;
  const restAt1x = LENGTH - played;

  return (
    <div
      ref={box}
      className="shot"
      style={{ height: STAGE_H * scale }}
      aria-label="Zippy's speed controls on a video, and the Zippy popup"
    >
      <div className="shot-stage" style={{ transform: `scale(${scale})` }}>
      <div className="shot-browser" aria-hidden="true">
        <div className="shot-bar">
          <i />
          <i />
          <i />
          <span className="shot-url">youtube.com/watch?v=…</span>
          <img className="shot-toolbar-icon" src="/looks/icons/ff-cherry-candy.svg" alt="" />
        </div>
        <div className="look-video shot-video">
          <div className={`look-vc ${zip ? "zipping" : ""}`}>
            <span className="look-vc-left">{formatLeft(restAt1x / speed)}</span>
            <span className={`look-vc-btn ${key === "[" ? "pressed" : ""}`}>−</span>
            <span className="look-vc-speed">{speed.toFixed(2)}x</span>
            <span className={`look-vc-btn ${key === "]" ? "pressed" : ""}`}>+</span>
          </div>
          <div className="shot-title">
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
                <span>
                  {formatClock(played)} / {formatClock(LENGTH)}
                </span>
              </div>
            </div>
            <div className="now-stats">
              <div>
                <b>{formatClock(Math.ceil(restAt1x / speed))}</b>
                <span>left at {Math.round(speed * 100) / 100}x</span>
              </div>
              <div>
                <b>{formatClock(restAt1x - Math.ceil(restAt1x / speed))}</b>
                <span>quicker than 1x</span>
              </div>
              <div>
                <b>{formatClock(saved)}</b>
                <span>saved so far</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`shot-hint ${key ? "on" : ""}`} aria-hidden="true">
        <kbd className={`key ${key ? "down" : ""}`}>{hintKey}</kbd>
        {key ? HINTS[key] : HINTS.z}
      </div>
      <img className="shot-zippy" src="/zippy-run.svg" alt="" />
      </div>
    </div>
  );
}
