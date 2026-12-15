import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Renders *bold* and [markdown links](url) in content strings. */
export function emphasize(text: string): ReactNode {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, url] = link;
      if (/^https?:\/\//.test(url)) {
        return (
          <a key={i} href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      }
      return (
        <Link key={i} href={url}>
          {label}
        </Link>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <strong key={i}>{part.slice(1, -1)}</strong>;
    }

    return <Fragment key={i}>{part}</Fragment>;
  });
}
