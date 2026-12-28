"use client";

// The practice video and its five jobs. With Zippy installed, the controls on the
// video are the real ones: Zippy's own code finds this video like any other, and
// we tick jobs off by watching the video's speed and where the controls are.
// Without Zippy, the page draws a copy that works the same, so it never looks
// broken, and says where to get the real thing.
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../Icon";

const JOBS = [
  ["faster", "]", "Go faster", "Press it a few times"],
  ["slower", "[", "Go slower", "One step down"],
  ["zip", "z", "Zip", "Hold it, then let go"],
  ["reset", "\\", "Back to normal", "Straight to 1x"],
  ["move", null, "Move the controls", "Drag them anywhere on the video"],
];
const CHEERS = [
  "Zippy's cheering you on.",
  "One down!",
  "You're getting it.",
  "Look at you go.",
  "Nearly there...",
  "You know everything. Off you go!",
];
const KEY_JOBS = { "]": "faster", "[": "slower", z: "zip", "\\": "reset" };
const COLOURS = ["#f6c143", "#ff4f9a", "#6aa8ff", "#4fb477", "#e8323c"];
const ZIP = 6;

const round = (n) => Math.round(n * 100) / 100;

function formatLeft(video, speed) {
  const s = Math.max(0, Math.ceil(((video?.duration || 0) - (video?.currentTime || 0)) / speed));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} left`;
}

export default function Practice({ children }) {
  const stage = useRef(null);
  const video = useRef(null);
  const [done, setDone] = useState([]);
  const [real, setReal] = useState(null); // is the real Zippy on the video? null = still looking
  const [held, setHeld] = useState(null); // the key that's down
  const [speed, setSpeed] = useState(1);
  const [left, setLeft] = useState("");
  const [spot, setSpot] = useState(null); // where the copy of the controls was dragged to
  const zipFrom = useRef(null); // the speed to land on, while the page itself is zipping
  const realNow = useRef(false);

  const finish = useCallback((job) => setDone((d) => (d.includes(job) ? d : [...d, job])), []);

  // The video is made here and not in the page's HTML: Zippy adds its controls
  // next to it, and React mustn't trip over them.
  useEffect(() => {
    const el = document.createElement("video");
    Object.assign(el, { src: "/practice.mp4", muted: true, autoplay: true, playsInline: true, preload: "auto" });
    el.setAttribute("aria-label", "Practice video: Zippy running through the hills");
    // (Not el.loop: Zippy leaves silent looping videos alone.)
    const again = () => {
      el.currentTime = 0;
      el.play().catch(() => {});
    };
    const toggle = () => (el.paused ? el.play().catch(() => {}) : el.pause());
    el.addEventListener("ended", again);
    el.addEventListener("click", toggle);
    stage.current.prepend(el);
    video.current = el;
    el.play().catch(() => {});

    // What the real controls do shows in the video's speed.
    let last = 1;
    let zipping = false;
    const onRate = () => {
      const now = round(el.playbackRate);
      const wasZipping = zipping;
      zipping = !!stage.current?.querySelector(".vc-boost") || zipFrom.current !== null;
      setSpeed(now);
      if (zipping !== wasZipping) {
        if (!zipping) finish("zip");
      } else if (!zipping && now > last) finish("faster");
      // from 1.25x down to 1x could be either key: [ is one step
      else if (!zipping && now < last) finish(now === 1 && last - now > 0.26 ? "reset" : "slower");
      last = now;
    };
    el.addEventListener("ratechange", onRate);
    const onTime = () => setLeft(formatLeft(el, el.playbackRate));
    el.addEventListener("timeupdate", onTime);

    // Is the real Zippy here? And has it been dragged somewhere?
    let dragging = false;
    const look = () => {
      const overlay = stage.current?.querySelector(".vc-overlay");
      if (overlay && !realNow.current) {
        realNow.current = true;
        setReal(true);
      }
      const drag = !!overlay?.classList.contains("vc-dragging");
      if (dragging && !drag) finish("move");
      dragging = drag;
    };
    const watcher = new MutationObserver(look);
    watcher.observe(stage.current, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    look();
    const giveUp = setTimeout(() => setReal((r) => r ?? false), 2500);

    return () => {
      clearTimeout(giveUp);
      watcher.disconnect();
      el.removeEventListener("ended", again);
      el.pause();
      el.remove();
    };
  }, [finish]);

  // The keys drawn on the page change the video themselves (the real Zippy goes
  // along with it, like with any speed the site picks).
  const press = useCallback(
    (key) => {
      const el = video.current;
      setHeld(key);
      if (!el) return;
      if (key === "z") {
        if (zipFrom.current !== null) return;
        if (el.paused) el.play().catch(() => {});
        zipFrom.current = el.playbackRate;
        el.playbackRate = ZIP;
        return;
      }
      if (key === "]") el.playbackRate = Math.min(16, round(el.playbackRate + 0.25));
      if (key === "[") el.playbackRate = Math.max(0.25, round(el.playbackRate - 0.25));
      if (key === "\\") el.playbackRate = 1;
      finish(KEY_JOBS[key]);
    },
    [finish],
  );
  const release = useCallback(
    (key) => {
      setHeld((h) => (h === key ? null : h));
      if (key !== "z" || zipFrom.current === null) return;
      video.current.playbackRate = zipFrom.current;
      zipFrom.current = null;
      finish("zip");
    },
    [finish],
  );

  // The keyboard: the real Zippy has its own keys, so then we only show them going down.
  useEffect(() => {
    const keyOf = (e) => (e.key.toLowerCase() in KEY_JOBS ? e.key.toLowerCase() : null);
    const onDown = (e) => {
      const key = keyOf(e);
      if (!key || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (realNow.current) setHeld(key);
      else press(key);
    };
    const onUp = (e) => {
      const key = keyOf(e);
      if (key) release(key);
    };
    const letGo = () => ["z", "]", "[", "\\"].forEach(release);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", letGo);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", letGo);
    };
  }, [press, release]);

  // Dragging the copy of the controls
  const grab = useRef(null);
  const copy = {
    onPointerDown(e) {
      if (e.target.closest("button")) return;
      const box = e.currentTarget.getBoundingClientRect();
      grab.current = { x: e.clientX - box.left, y: e.clientY - box.top, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove(e) {
      if (!grab.current) return;
      const area = stage.current.getBoundingClientRect();
      const box = e.currentTarget.getBoundingClientRect();
      const keep = (v, max) => Math.min(Math.max(v, 8), max - 8);
      grab.current.moved = true;
      setSpot({
        left: keep(e.clientX - grab.current.x - area.left, area.width - box.width),
        top: keep(e.clientY - grab.current.y - area.top, area.height - box.height),
        right: "auto",
      });
    },
    onPointerUp() {
      if (grab.current?.moved) finish("move");
      grab.current = null;
    },
    onPointerCancel() {
      grab.current = null;
    },
  };

  const holdable = (key) => ({
    onPointerDown: (e) => {
      if (e.button === 0) press(key);
    },
    onPointerUp: () => release(key),
    onPointerLeave: () => release(key),
    onPointerCancel: () => release(key),
    onContextMenu: (e) => e.preventDefault(), // a long press on a phone
    onClick: (e) => {
      if (e.detail !== 0) return; // Enter or Space on a focused key: a tap (or a short zip)
      press(key);
      setTimeout(() => release(key), key === "z" ? 1200 : 150);
    },
  });

  const count = done.length;
  const all = count === JOBS.length;

  return (
    <>
      <div className="hello-grid">
        <div ref={stage} className="hello-video">
          {real === false && (
            <div className={`look-vc ${zipFrom.current !== null ? "zipping" : ""}`} style={spot || undefined} {...copy}>
              <span className="look-vc-left">{left}</span>
              <button type="button" className="look-vc-btn" aria-label="Slower" onClick={() => { press("["); release("["); }}>
                −
              </button>
              <span className="look-vc-speed">{speed.toFixed(2)}x</span>
              <button type="button" className="look-vc-btn" aria-label="Faster" onClick={() => { press("]"); release("]"); }}>
                +
              </button>
            </div>
          )}
        </div>

        <ol className="hello-jobs">
          {JOBS.map(([id, key, name, how]) => (
            <li key={id} className={done.includes(id) ? "done" : ""}>
              {key ? (
                <button type="button" className={`key ${held === key ? "down" : ""}`} aria-label={name} {...holdable(key)}>
                  {key}
                </button>
              ) : (
                <span className="hello-hand">
                  <Icon name="hand" />
                </span>
              )}
              <span className="hello-job">
                <b>{name}</b>
                <small>{how}</small>
              </span>
              <span className="hello-tick" aria-label={done.includes(id) ? "Done" : "Not done yet"} role="img">
                {done.includes(id) ? "✓" : ""}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className={`hello-progress ${all ? "all" : ""}`}>
        <img src="/zippy-wave.svg" alt="" />
        <div>
          <b role="status">{all ? "All done!" : `${count} of ${JOBS.length} done`}</b>
          <span>{CHEERS[count]}</span>
          <div className="hello-bar">
            <i style={{ width: (count / JOBS.length) * 100 + "%" }} />
          </div>
        </div>
        {all && (
          <div className="hello-confetti" aria-hidden="true">
            {Array.from({ length: 36 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 37) % 100}%`,
                  background: COLOURS[i % COLOURS.length],
                  animationDelay: `${(i % 9) * 0.08}s`,
                  "--turn": `${(i % 2 ? 1 : -1) * (200 + (i % 5) * 90)}deg`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {real === false && (
        <div className="card hello-get">
          <b>You&apos;re playing with a copy</b>
          <p>Zippy isn&apos;t on in this browser. Add it and these controls show up on YouTube and other sites.</p>
          {children}
        </div>
      )}
    </>
  );
}
