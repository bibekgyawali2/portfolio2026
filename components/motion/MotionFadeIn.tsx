import type { ReactNode } from "react";

/**
 * Fade-and-rise on load, done in CSS so content is visible even before or
 * without JavaScript. Respects prefers-reduced-motion (see globals.css).
 */
export function MotionFadeIn({
  children,
  delay = 0,
  duration = 0.35,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}) {
  return (
    <div
      className={`fade-in ${className}`}
      style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    >
      {children}
    </div>
  );
}
