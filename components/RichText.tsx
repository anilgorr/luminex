import { createElement, Fragment, type ReactNode } from "react";
import Link from "next/link";

// Renders article copy stored as a small element tree (see scripts/import-blog-docx.py), so post bodies
// need no raw HTML injection. Only the tags below are allowed; anything else renders as its children.
export type RichNode = string | [string, Record<string, string>, RichNode[]];

const allowed = new Set(["p", "h2", "h3", "strong", "em", "a", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "div", "br"]);

function render(n: RichNode, key: number): ReactNode {
  if (typeof n === "string") return n;
  const [tag, attrs, kids] = n;
  const children = kids.map(render);
  if (!allowed.has(tag)) return <Fragment key={key}>{children}</Fragment>;
  if (tag === "a") {
    const href = attrs.href ?? "#";
    return href.startsWith("/")
      ? <Link key={key} href={href}>{children}</Link>
      : <a key={key} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  }
  const props: Record<string, string | number> = { key };
  if (attrs.id && (tag === "h2" || tag === "h3")) props.id = attrs.id;
  if (attrs.class === "table-wrap") props.className = "table-wrap";
  if (tag === "th" || tag === "td") {
    if (attrs.colspan) props.colSpan = Number(attrs.colspan);
    if (attrs.rowspan) props.rowSpan = Number(attrs.rowspan);
    if (attrs.scope) props.scope = attrs.scope;
  }
  return createElement(tag, props, ...(children.length ? children : []));
}

export default function RichText({ nodes }: { nodes: RichNode[] }) {
  return <>{nodes.map(render)}</>;
}

/** Plain text of a node list, for JSON-LD and word counts. */
export const textOf = (nodes: RichNode[]): string =>
  nodes.map((n) => (typeof n === "string" ? n : textOf(n[2]))).join("").replace(/\s+/g, " ").trim();
