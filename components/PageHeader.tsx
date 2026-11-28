import type { ReactNode } from "react";

export function PageHeader({
  title,
  lede,
  meta,
  links,
  display = false,
}: {
  title: string;
  lede?: string;
  /** Subtitle, metadata, or contact details set beneath the title in mono. */
  meta?: ReactNode;
  /** Contact links, set beneath the lede. */
  links?: ReactNode;
  /** Larger title, for the front page. */
  display?: boolean;
}) {
  return (
    <header className="mb-6 sm:mb-7 print:mb-6">
      <h1
        className={`m-0 max-w-[28ch] font-semibold text-ink text-balance ${
          display
            ? "text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-[1.1] tracking-[-0.04em]!"
            : "text-[clamp(1.875rem,1.45rem+1.9vw,2.5rem)] leading-[1.15] tracking-[-0.035em]!"
        }`}
      >
        {title}
      </h1>
      {meta ? (
        <div className="mt-3.5 font-mono text-[0.8125rem] text-ink-faint [&>p]:m-0 tracking-[-0.005em]">
          {meta}
        </div>
      ) : null}
      {lede ? (
        <div className="max-w-[38rem] mt-5 text-ink-soft text-[1.0625rem] sm:text-[1.125rem] leading-[1.65] tracking-[-0.014em] text-pretty">
          {lede}
        </div>
      ) : null}
      {links ? <div className="mt-6 sm:mt-7">{links}</div> : null}
    </header>
  );
}
