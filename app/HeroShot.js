"use client";

// The home page's product shot: a browser playing a video with Zippy's
// controls, the popup beside it, and Zippy running. The video plays a loop:
// ] ] ] (faster), hold Z (zip), let go, \ (back to 1x). The hint below shows
// the key being pressed. With reduced motion it stays on one still frame.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// The shot is laid out at this size, then scaled down to fit its column
// (any window width), so nothing gets cut off.
const STAGE_W = 640;
const STAGE_H = 560;

const LENGTH = 14 * 60 + 8; // the pretend video: 14:08

// Each step: the key pressed, the speed, whether it's zipping, how long it lasts (ms).
const STEPS = [
  { key: null, speed: 1, ms: 1500 },
  { key: "]", speed: 1.25, ms: 800 },
  { key: "]", speed: 1.5, ms: 800 },
  { key: "]", speed: 1.75, ms: 1700 },
  { key: "z", speed: 5, zip: true, ms: 2400 },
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

export default function HeroShot() {
  const box = useRef(null);
  const [scale, setScale] = useState(1);
  const [step, setStep] = useState(4); // still frame: zipping at 5x
  const [played, setPlayed] = useState(5 * 60);
  const [moving, setMoving] = useState(false);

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
    const timer = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEPS[step].ms);
    return () => clearTimeout(timer);
  }, [step, moving]);

  // The video plays along at the current speed (sped up, so the time left visibly moves).
  useEffect(() => {
    if (!moving) return;
    const timer = setInterval(() => {
      setPlayed((p) => {
        const next = p + STEPS[step].speed * 0.6;
        return next >= LENGTH - 60 ? 5 * 60 : next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [step, moving]);

  const { key, speed, zip } = STEPS[step];
  const hintKey = key || "z";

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
            <span className="look-vc-left">{formatLeft((LENGTH - played) / speed)}</span>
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
      <img className="shot-popup" src="/looks/popup-light.png" alt="" />
      <div className={`shot-hint ${key ? "on" : ""}`} aria-hidden="true">
        <kbd className={`key ${key ? "down" : ""}`}>{hintKey}</kbd>
        {key ? HINTS[key] : HINTS.z}
      </div>
      <img className="shot-zippy" src="/zippy-run.svg" alt="" />
      </div>
    </div>
  );
}
