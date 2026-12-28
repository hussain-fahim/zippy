"use client";

// The header stays at the top of the window (globals.css, .site-header). Scrolling
// down slides it away, to leave room for reading; scrolling up brings it back.
// Near the top of the page it always shows, as the normal header. Once its own
// spot has scrolled out of view, it comes back as a floating white pill
// (data-header-scrolled).
import { useEffect } from "react";

const NUDGE = 8; // px: smaller scrolls (a wobble on a trackpad) don't flip it

export default function HeaderScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const header = document.querySelector(".site-header");
    let lastY = window.scrollY;
    let queued = false;

    function update() {
      queued = false;
      const y = Math.max(0, window.scrollY);
      const dy = y - lastY;
      // the header's own spot at the top of the page: until that has scrolled
      // fully away, it stays the normal header (as a pill, the page behind it
      // would show above it: cream on the home page)
      const top = header?.offsetHeight || 80;
      if (y > top) html.dataset.headerScrolled = "";
      else delete html.dataset.headerScrolled;
      if (y <= top) {
        delete html.dataset.headerHidden;
        lastY = y;
      } else if (Math.abs(dy) >= NUDGE) {
        if (dy > 0) html.dataset.headerHidden = "";
        else delete html.dataset.headerHidden;
        lastY = y;
      }
    }

    function onScroll() {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      delete html.dataset.headerHidden;
      delete html.dataset.headerScrolled;
    };
  }, []);

  return null;
}
