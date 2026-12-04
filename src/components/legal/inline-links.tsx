import type { ReactNode } from "react";

const LINK_PATTERN = /<a href="([^"]+)">([^<]*)<\/a>/g;

/**
 * Renders a legal paragraph's `html` string, which (by the backend's schema)
 * may contain only plain `<a href="...">text</a>` links. Links are rebuilt as
 * React elements instead of using dangerouslySetInnerHTML, so any other markup
 * is shown as literal text rather than injected.
 */
export function InlineLinks({ html }: { html: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of html.matchAll(LINK_PATTERN)) {
    const [whole, href, label] = match;
    nodes.push(html.slice(lastIndex, match.index));
    const external = /^https?:\/\//.test(href);
    nodes.push(
      <a
        key={match.index}
        href={href}
        className="text-primary underline underline-offset-4 hover:text-foreground"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </a>,
    );
    lastIndex = match.index + whole.length;
  }
  nodes.push(html.slice(lastIndex));

  return <>{nodes}</>;
}
