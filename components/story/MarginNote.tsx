// A hand-written note in the margin of a beat: a question in blue pencil that opens the real
// decision behind the beat, with a link into the full case study. Plain <details>: works with
// the keyboard and without JavaScript.

import Link from "next/link";
import type { ReactNode } from "react";

export function MarginNote({ q, href, children }: { q: string; href: string; children: ReactNode }) {
  return (
    <details className="mnote">
      <summary>
        <span className="mnote-q">{q}</span>
      </summary>
      <div className="mnote-body">
        {children}
        <Link className="mnote-more" href={href} transitionTypes={["nav-forward"]}>
          Read this part of the case study →
        </Link>
      </div>
    </details>
  );
}
