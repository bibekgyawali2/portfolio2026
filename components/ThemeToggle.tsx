"use client";

const STORAGE_KEY = "theme";
const CHROME = { light: "#ffffff", dark: "#161616" } as const;

/**
 * Light is the default. A chosen theme is stored and re-applied by the
 * inline script in the layout, before first paint. The label is switched in
 * CSS from the root's data-theme, so it is right before hydration too.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", CHROME[next]);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Blocked storage: the theme still applies for this visit.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="when-light">
        Dark<span className="sr-only"> mode</span>
      </span>
      <span className="when-dark">
        Light<span className="sr-only"> mode</span>
      </span>
    </button>
  );
}
