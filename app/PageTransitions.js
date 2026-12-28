"use client";

// Page transitions: the colour sweep. Click a link to another page of the site
// and the next page's colour rises from the bottom with a curved edge, like a
// wave. The page changes behind it, then the new page's content floats in.
// The header stays on top the whole time and changes colour as the wave reaches it.
//
// Clicking another page while it plays always wins: the wave turns that page's
// colour (or a new wave starts) and that page opens.
//
// With "reduce motion" turned on, pages change instantly. The browser's back and
// forward buttons change the page straight away, so only the "float in" part plays.
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

const COLOURS = { blue: "#2f5fe8", sky: "#5bb4f5", yellow: "#f6c143", pink: "#ff9fc4", green: "#74d39b" };

// Each page's colour (its <main className="page page-…">). Anything else is blue.
const PAGE_COLOURS = {
  "/": "blue",
  "/guide": "yellow",
  "/customize": "pink",
  "/whats-new": "green",
  "/feedback": "sky",
  "/privacy": "sky",
  "/goodbye": "sky",
  "/hello": "sky",
};

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The new page's sections float up one after another. A section with its own
// full-width background (the home page's blue hero) keeps its background, and
// only what's inside it floats in, so the page behind never shows through.
const FLOAT_PIECES = "main > :not(.home-hero), main > .home-hero > *";

function floatIn() {
  const main = document.querySelector("main");
  if (!main) return null;
  gsap.set(main, { clearProps: "all" });
  return gsap.fromTo(
    document.querySelectorAll(FLOAT_PIECES),
    { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "back.out(1.4)", clearProps: "all" },
  );
}

export default function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const sheet = useRef(null);
  // What's happening: "idle", "rising" (the wave is coming up), "waiting" (the
  // new page is loading behind it) or "floating" (the new page is floating in).
  const phase = useRef("idle");
  const target = useRef(null); // the page we're going to: { href, path, colour }
  const arrived = useRef(null); // called when a page has rendered
  const floating = useRef(null); // the float-in animation
  const firstPage = useRef(true);
  const headerDone = useRef(false); // the wave has passed the header

  useEffect(() => {
    const html = document.documentElement;

    const setHeader = () => (html.dataset.sweep = target.current.colour === "blue" ? "blue" : "light");

    function aim(href, path) {
      target.current = { href, path, colour: PAGE_COLOURS[path] || "blue" };
    }

    // Clicked another page while the wave is up: it turns that page's colour.
    function retarget(href, path) {
      const before = target.current.colour;
      aim(href, path);
      if (target.current.colour !== before) {
        gsap.to(sheet.current, { backgroundColor: COLOURS[target.current.colour], duration: 0.2, ease: "power1.out" });
        if (headerDone.current) setHeader();
      }
    }

    // Open the target page behind the wave; resolves once it has rendered.
    function openTarget() {
      return new Promise((resolve) => {
        const timeout = setTimeout(done, 4000); // never wait longer than this
        function done() {
          clearTimeout(timeout);
          arrived.current = null;
          resolve();
        }
        arrived.current = () => {
          if (location.pathname === target.current.path) done();
        };
        if (location.pathname === target.current.path) done(); // already there
        else router.push(target.current.href);
      });
    }

    async function sweep() {
      phase.current = "rising";
      headerDone.current = false;
      const el = sheet.current;
      gsap.killTweensOf(el);
      el.style.background = COLOURS[target.current.colour];
      html.dataset.sweeping = "";

      // The old page fades away as the wave rises.
      const main = document.querySelector("main");
      if (main) gsap.to(main, { opacity: 0, y: -16, duration: 0.25, ease: "power1.in" });

      // The wave: one fixed shape (a gentle curve on top, a little wider than
      // the window) that glides up in one movement, until its curve has gone
      // off the top and its flat part fills the window. Its shape never changes.
      const deep = Math.min(200, innerWidth * 0.16); // how deep the curve is
      el.style.height = innerHeight + deep + "px";
      el.style.borderRadius = `50% 50% 0 0 / ${deep}px ${deep}px 0 0`;
      const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
      await gsap.fromTo(
        el,
        { y: innerHeight, visibility: "visible" },
        {
          y: -deep,
          duration: 0.6,
          ease: "power2.inOut",
          // the header turns the new page's colours as the wave passes it
          onUpdate() {
            if (!headerDone.current && gsap.getProperty(el, "y") < headerBottom - deep / 2) {
              headerDone.current = true;
              setHeader();
            }
          },
        },
      );
      headerDone.current = true;
      setHeader();

      // Change page behind the wave (another click now changes where it goes).
      phase.current = "waiting";
      await openTarget();
      await new Promise((resolve) => requestAnimationFrame(resolve));

      // The new page is the wave's colour, so the wave can just go.
      phase.current = "floating";
      gsap.set(el, { visibility: "hidden" });
      delete html.dataset.sweep;
      delete html.dataset.sweeping;
      const float = floatIn();
      floating.current = float;
      if (float) await new Promise((resolve) => float.eventCallback("onComplete", resolve));
      if (floating.current === float) {
        floating.current = null;
        phase.current = "idle";
      }
    }

    function go(href, path) {
      if (phase.current === "rising") return retarget(href, path);
      if (phase.current === "waiting") {
        retarget(href, path);
        if (location.pathname === path) arrived.current?.();
        else router.push(href);
        return;
      }
      // Idle, or the last page is still floating in: a new wave starts from
      // right where things are (no jumping ahead), and the half-shown page
      // simply fades out under it.
      if (floating.current) {
        floating.current.kill();
        floating.current = null;
      }
      aim(href, path);
      sweep();
    }

    // Catch clicks on links to other pages of the site, before Next.js follows them.
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
      if (reducedMotion()) return;
      const moving = phase.current === "rising" || phase.current === "waiting";
      // a spot on this page: it glides there (unless a wave is already going elsewhere)
      if (url.pathname === location.pathname && !moving) return;
      e.preventDefault();
      e.stopPropagation();
      go(url.pathname + url.search + url.hash, url.pathname);
    }

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  // A new page has rendered.
  useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false;
      return;
    }
    if (arrived.current) arrived.current(); // a wave is waiting for it
    else if (phase.current === "idle" && !reducedMotion()) floatIn(); // back / forward buttons
  }, [pathname]);

  return <div ref={sheet} className="page-sweep" aria-hidden="true" />;
}
