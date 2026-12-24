"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

/** Sections starting above this line (px from the top) count as reached. */
const READING_LINE = 120;

/** The nav link for the section being read, or null off the homepage. */
function currentHref(): string | null {
  const sections = nav.flatMap(({ href }) => {
    const el = document.getElementById(href.split("#")[1]);
    return el ? [{ href, rect: el.getBoundingClientRect() }] : [];
  });
  if (!sections.length) return null;

  const view = window.innerHeight;
  const left = document.documentElement.scrollHeight - view - window.scrollY;

  // A link just followed wins, even if the page is too short to bring its
  // section up to the top.
  const target = sections.find(({ href }) => href === `/${window.location.hash}`);
  if (target) {
    const { top } = target.rect;
    if (top >= 0 && top <= (left < 2 ? view : READING_LINE)) return target.href;
  }

  // Over the last screenful the line slides down to the bottom of the window,
  // so the closing sections are reached too.
  const slide = Math.min(1, Math.max(0, 1 - left / view));
  const line = window.scrollY > 0 ? READING_LINE + slide * (view - READING_LINE) : READING_LINE;
  return sections.findLast(({ rect }) => rect.top <= line)?.href ?? sections[0].href;
}

/** Sticky top bar: section links (a menu on narrow screens) and the theme toggle. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const current = pathname.startsWith("/projects") ? "/#projects" : section;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setSection(currentHref()));
    };
    const events = ["scroll", "resize", "hashchange"] as const;
    update();
    events.forEach((e) => window.addEventListener(e, update, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => window.removeEventListener(e, update));
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header className="topbar print:hidden">
      <nav ref={navRef} className="topbar-inner" aria-label="Sections">
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <ul id="site-nav" className={`nav${open ? " open" : ""}`}>
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={item.href === current ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
