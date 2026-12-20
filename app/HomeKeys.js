"use client";

// The keys drawn on the home page ([ ] \ z g ← →) press down like real keys:
// on a tap or click, and when the same key is pressed on the keyboard (they stay
// down while it's held). Hovering sinks them a little (globals.css, .home kbd.key).
// The key in the hero's animation (HeroShot) is left alone.
import { useEffect } from "react";

const KEYS = "main.home kbd.key:not(.shot-hint > .key)";
const ARROWS = { ArrowLeft: "←", ArrowRight: "→" };

// "]" or "z" or "ArrowLeft" -> the text on the matching keys
const labelFor = (key) => ARROWS[key] || key.toLowerCase();

export default function HomeKeys() {
  useEffect(() => {
    const keysLabelled = (label) =>
      [...document.querySelectorAll(KEYS)].filter((k) => k.textContent.trim().toLowerCase() === label);

    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const down = e.type === "keydown";
      keysLabelled(labelFor(e.key)).forEach((k) => k.classList.toggle("down", down));
    }

    // Taps and clicks (a touch screen has no hover, so this is what shows the press).
    let pressed = null;
    function onPointerDown(e) {
      const key = e.target.closest?.(KEYS);
      if (!key) return;
      pressed = key;
      key.classList.add("down");
    }
    function onPointerUp() {
      pressed?.classList.remove("down");
      pressed = null;
    }
    // let go of everything if the window loses focus while a key is held
    function releaseAll() {
      document.querySelectorAll(KEYS).forEach((k) => k.classList.remove("down"));
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("keyup", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("blur", releaseAll);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keyup", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("blur", releaseAll);
    };
  }, []);

  return null;
}
