"use client";

// Phones only (globals.css hides it on wider screens, where the links sit in
// the header): a round menu button that opens a white card of the page links,
// each with an icon in that page's colour. It closes on a link, a tap outside,
// Escape, or a scroll.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const svg = (children) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

const PAGES = [
  {
    href: "/guide",
    name: "How to use",
    colour: "yellow",
    icon: svg(
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
        <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
      </>,
    ),
  },
  {
    href: "/customize",
    name: "Customize",
    colour: "pink",
    icon: svg(
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-1 1.1-2-.6-1.2.2-2.5 1.5-2.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z" />
        <circle cx="7.5" cy="11" r="1" />
        <circle cx="10" cy="7" r="1" />
        <circle cx="15" cy="7" r="1" />
      </>,
    ),
  },
  {
    href: "/whats-new",
    name: "What's new",
    colour: "green",
    icon: svg(<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" />),
  },
  {
    href: "/feedback",
    name: "Feedback",
    colour: "sky",
    icon: svg(<path d="M4 5h16v11H9l-5 4z" />),
  },
];

export default function HeaderMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const box = useRef(null);

  // a new page: closed
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const close = () => setOpen(false);
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        box.current?.querySelector(".menu-button")?.focus();
      }
    };
    const onPointer = (e) => {
      if (!box.current?.contains(e.target)) close();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 40) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div className="header-menu" ref={box}>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="header-menu-card"
        aria-label={open ? "Close menu" : "Menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <nav id="header-menu-card" className={`menu-card${open ? " open" : ""}`} aria-label="Pages">
        {PAGES.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="menu-link"
            aria-current={pathname === p.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            <span className={`menu-icon ${p.colour}`}>{p.icon}</span>
            {p.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
