import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { SiteFooter } from "./SiteFooter";

export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-3 focus:py-1.5 focus:bg-[var(--bg)] focus:border focus:border-[var(--hair)]"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main-content" className="page">
        {children}
        <SiteFooter />
      </main>
    </>
  );
}
