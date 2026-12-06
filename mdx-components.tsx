// How MDX renders on this site (required by @next/mdx in the App Router).
// The case study (content/case-study.mdx) is plain markdown on purpose, so it can move into
// rcintel.vercel.app as it is; these components only add the house style:
//  - headings get anchor ids, so the margin notes on the landing page can link to a section
//  - images go through next/image (sizes known below), with the alt text as the caption

import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import type { ReactNode } from "react";

const SIZES: Record<string, [number, number]> = {
  "/case-study/hero.png": [2880, 1400],
  "/case-study/sketch-v0.jpg": [1200, 800],
};
const size = (src: string): [number, number] => SIZES[src] ?? [1444, 1564]; // the drawing-board captures

const text = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(text).join("")
      : n && typeof n === "object" && "props" in n
        ? text((n as { props: { children?: ReactNode } }).props.children)
        : "";
const slug = (n: ReactNode) =>
  text(n)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const components: MDXComponents = {
  h2: ({ children }) => <h2 id={slug(children)}>{children}</h2>,
  h3: ({ children }) => <h3 id={slug(children)}>{children}</h3>,
  img: ({ src, alt }) => {
    const s = typeof src === "string" ? src : "";
    const [w, h] = size(s);
    const wide = w > 2000;
    return (
      <span className={wide ? "cs-fig cs-fig--wide" : "cs-fig"}>
        <Image src={s} alt={alt ?? ""} width={w} height={h} sizes={wide ? "(max-width: 900px) 100vw, 960px" : "(max-width: 900px) 100vw, 520px"} />
      </span>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
