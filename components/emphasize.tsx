import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Renders *asterisk emphasis* and [markdown links](url) in content strings. */
export function emphasize(text: string): ReactNode {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith("[") && part.endsWith(")")) {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match) {
        const [, label, url] = match;
        const isExternal = url.startsWith("http://") || url.startsWith("https://");
        if (isExternal) {
          return (
            <a
              key={i}
              href={url}
              target="_blank"
              rel="noopener"
              className="text-inherit underline decoration-accent/40 underline-offset-[0.2em] transition-colors duration-140 hover:text-accent hover:decoration-accent font-medium"
            >
              {label}
            </a>
          );
        }
        return (
          <Link
            key={i}
            href={url}
            className="text-inherit underline decoration-accent/40 underline-offset-[0.2em] transition-colors duration-140 hover:text-accent hover:decoration-accent font-medium"
          >
            {label}
          </Link>
        );
      }
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }

    return <Fragment key={i}>{part}</Fragment>;
  });
}
