import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { PAGE_TRANSITION } from "@/components/story/transitions";
import CaseStudy, { meta } from "@/content/case-study.mdx";
import { Mark } from "@/components/story/Mark";
import "../story.css";
import "./case-study.css";

export const metadata: Metadata = {
  title: "Tessra case study — RCintel Design Studio (concept)",
  description: meta.subtitle,
  alternates: { canonical: "/case-study" },
  openGraph: {
    type: "article",
    siteName: "Tessra",
    url: "/case-study",
    title: meta.title,
    description: meta.subtitle,
    // a page's own openGraph replaces the site-wide one, picture included: name it again
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Tessra badge hanging on its lanyard as the T of TESSRA, drawn in pencil." }],
  },
};

// The full case study. The words live in content/case-study.mdx so the same file can move into
// rcintel.vercel.app; this page only gives it the Tessra notebook look.
export default function Page() {
  return (
    <ViewTransition {...PAGE_TRANSITION}>
    <div className="cs">
      <header className="story-header" style={{ viewTransitionName: "site-header" }}>
        <Link href="/" className="lockup" aria-label="Tessra, back to the story" transitionTypes={["nav-back"]}>
          <Mark className="lockup-mark" />
          <span>Tessra</span>
        </Link>
        <a href="https://rcintel.vercel.app" className="header-link">
          A concept by RCintel Design Studio
        </a>
      </header>
      <article className="cs-article">
        <p className="panel-label">
          <span className="panel-num" aria-hidden="true">
            ✎
          </span>
          Case study
        </p>
        <h1>{meta.title}</h1>
        <p className="lede">{meta.subtitle}</p>
        <p className="cs-meta">{meta.line}</p>
        <CaseStudy />
        <p className="cs-back">
          <Link href="/" transitionTypes={["nav-back"]}>
            ← Back to the Tessra story
          </Link>
        </p>
      </article>
    </div>
    </ViewTransition>
  );
}
