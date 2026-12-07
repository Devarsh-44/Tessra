import Link from "next/link";
import { ViewTransition } from "react";
import { Hero } from "@/components/story/Hero";
import { MarginNote } from "@/components/story/MarginNote";
import { Mark } from "@/components/story/Mark";
import { Stage } from "@/components/story/Stage";
import { StoryClient } from "@/components/story/StoryClient";
import { SketchBoil } from "@/components/story/SketchBoil";
import { color } from "@/lib/tokens";
import { PAGE_TRANSITION } from "@/components/story/transitions";
import "./story.css";

// The Tessra landing page: a 9-beat scroll story. Beside the copy, a pencil drawing of the
// badge (in the style of concept sketch v0) draws itself as you scroll, one drawing per beat.
// Every word is HTML. Figures and their labels: docs/research-findings.md §2 and §8.

const RCINTEL = "https://rcintel.vercel.app";
// the "talk to us" buttons go straight to the studio's project-start page
const RCINTEL_START = `${RCINTEL}/start`;

const LAYERS = [
  ["Front bezel", "plastic, matte: no glare on the QR"],
  ["2.4″ TFT display", "240 × 320"],
  ["Main PCB", "ESP32-S3, charger, buttons, USB-C"],
  ["LiPo battery", "≈ 1,000 mAh (estimate)"],
  ["Ferrite sheet", "shields the tag from the battery"],
  ["NFC tag", "moved to the back cover"],
  ["Back cover", "screwed, with a printed-card slot"],
] as const;


function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="panel-label">
      <span className="panel-num" aria-hidden="true">
        {n}
      </span>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <ViewTransition {...PAGE_TRANSITION}>
    <div className="story">
      <StoryClient />
      <SketchBoil />

      <header className="story-header" style={{ viewTransitionName: "site-header" }}>
        <a href="#token" className="lockup" aria-label="Tessra, back to top">
          <Mark className="lockup-mark" />
          <span>Tessra</span>
        </a>
        <nav className="header-nav" aria-label="Site">
          <Link href="/case-study" transitionTypes={["nav-forward"]}>
            Case study
          </Link>
          <a href={RCINTEL} className="header-link">
            A concept by RCintel Design Studio
          </a>
        </nav>
      </header>


      {/* 1 · The token: the badge hangs from the top of the page and is the T of TESSRA */}
      <section className="hero" id="token" aria-labelledby="h-token">
        <p className="sr-only">Tessra</p>
        <Hero />
        <div className="hero-copy">
          <div>
            <h1 id="h-token">Every handshake counts.</h1>
            <p className="lede">
              Tessra is a badge you tap to share who you are, and a system that turns every meeting at an event into a
              lead both sides agreed to.
            </p>
          </div>
          <div>
            <p>
              In ancient Rome, a host and a guest each kept half of a small token, a <i>tessera</i>, so they would
              recognise each other later. Tessra is that token, rebuilt for the trade-show floor.
            </p>
            <div className="ctas">
              <a className="btn btn--primary" href={RCINTEL_START}>
                Talk to RCintel about a product like this <span aria-hidden="true">→</span>
              </a>
              <a className="btn" href="#inside">
                See how it&rsquo;s built <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="concept-line">
              A self-initiated product concept by RCintel Design Studio. Not a commercial product.
            </p>
          </div>
        </div>
      </section>

      <div className="story-body">
        <div className="viewer-col">
          <Stage />
        </div>

        <div className="beats">

          {/* 2 · The waste */}
          <section className="beat" id="waste" data-beat-key="waste" aria-labelledby="h-waste">
            <Label n="2">The waste</Label>
            <h2 id="h-waste">Most event conversations end in a pile of cards.</h2>
            <p>
              Attendees lose contacts. Exhibitors go home with leads they can&rsquo;t sort and can&rsquo;t prove were
              welcome. Organisers are asked &ldquo;what did we get?&rdquo; and have no clear answer.
            </p>
            <figure className="box cost" data-reveal>
              <figcaption className="box-title">What one exhibitor spends for a 9 m² stall</figcaption>
              <dl>
                <div>
                  <dt>Space, 9 m²</dt>
                  <dd>≈ ₹1.24 lakh</dd>
                </div>
                <div>
                  <dt>Stall design and build</dt>
                  <dd>≈ ₹0.72–1.35 lakh</dd>
                </div>
                <div className="cost-total">
                  <dt>Before travel, staff and print</dt>
                  <dd>
                    <span aria-hidden="true" data-count="2.6">
                      ≈ ₹2–2.6 lakh
                    </span>
                    <span className="sr-only">≈ ₹2–2.6 lakh</span>
                  </dd>
                </div>
              </dl>
              <p className="source">
                <span className="tag">Estimate</span> Our arithmetic from space rates (Mordor Intelligence, 2022) and
                stall fabricator estimates (2025–26). Card names are fictional.
              </p>
            </figure>
            <MarginNote q="Where does ₹2–2.6 lakh come from?" href="/case-study#the-waste">
              <p>
                It is my arithmetic, labelled as an estimate: space at about ₹13,800 per m² (Mordor Intelligence, 2022)
                plus stall design and build at ₹8,000–15,000 per m² (fabricator estimates, 2025–26), for 9 m². The
                sources disagree, so it is a range, before travel, staff and print.
              </p>
            </MarginNote>
          </section>

          {/* 3 · The sketch */}
          <section className="beat beat--long" id="sketch" data-beat-key="sketch" aria-labelledby="h-sketch">
            <Label n="3">The sketch</Label>
            <h2 id="h-sketch">It started as an engineer&rsquo;s sketch.</h2>
            <p>
              One sheet: front, rear and side views, an exploded assembly, a board layout, the lanyard, how the first
              prototype should work, and what to verify before ordering parts.
            </p>
            <p>
              It had the right idea, and the problems an engineer finds on a second look. A design review found ten
              of them. Nine could be fixed inside the badge without changing how it looks; one is left open for the
              next revision.
            </p>
            <MarginNote q="What were the ten issues?" href="/case-study#freeze-the-outside-fix-the-inside">
              <p>
                The NFC tag behind the battery, a coil drawn on the PCB, a 500 mAh battery, a metal-look case, a glossy
                front, a QR too small to scan, gradient screens, a single lug, side buttons and USB-C without CC
                resistors. Nine were fixed inside. The lug stays: a two-point mount would change the outside, so it
                waits for Rev B.
              </p>
            </MarginNote>
          </section>

          {/* 4 · The turn */}
          <section className="beat" id="turn" data-beat-key="turn" aria-labelledby="h-turn">
            <Label n="4">The turn</Label>
            <h2 id="h-turn">The research said: the money isn&rsquo;t in the screen.</h2>
            <p>
              Organisers pay ₹10–40 for a printed badge. Exhibitors already pay ₹4,000–12,000 per show to capture leads.
              So Tessra became a lead and consent system first, and it works with ordinary printed badges. The colour
              badge is an optional premium, for speakers, VIPs and booth staff.
            </p>
            <figure className="box bars" data-reveal>
              <figcaption className="box-title">What each side pays, drawn to scale</figcaption>
              <div className="bar-row">
                <p>
                  Event badge, per person <b>₹10–40</b>
                </p>
                <div className="bar-track">
                  <div className="bar bar--badge" style={{ "--w": 40 / 12000 } as React.CSSProperties} />
                </div>
              </div>
              <div className="bar-row">
                <p>
                  Lead capture, per exhibitor per show <b>₹4,000–12,000</b>
                </p>
                <div className="bar-track">
                  <div className="bar bar--lead" style={{ "--w": 1 } as React.CSSProperties} />
                </div>
              </div>
              <p className="source">
                <span className="tag">Research</span> Badge: published prices, IndiaMART listings, Dec 2026. Lead
                capture: estimate, TradeFairTimes, 19 May 2026. Bars drawn to the top of each range.
              </p>
            </figure>
            <p className="pull">Sometimes the most valuable deliverable is what not to build.</p>
            <MarginNote q="Who else is already in this market?" href="/case-study#research-before-pixels">
              <p>
                Smart badges priced for big enterprise events, battery-free e-paper badges with little software, and
                free badge-scanning apps that make &ldquo;scan a QR&rdquo; a commodity. The gap: lead capture and
                sponsor proof priced for Indian mid-size shows, sold through organisers.
              </p>
            </MarginNote>
          </section>

          {/* 5 · Fix the inside */}
          <section className="beat" id="inside" data-beat-key="inside" aria-labelledby="h-inside">
            <Label n="5">Fix the inside</Label>
            <h2 id="h-inside">Freeze the outside. Fix the inside.</h2>
            <p>
              The review found ten issues in the sketch. Nine were fixed inside the badge, without changing how it looks.
              The biggest: the NFC tag sat between the board and the battery, where they detune it. It moves to the back
              cover, behind a ferrite sheet. The corrected order, front to back:
            </p>
            <ol className="layers">
              {LAYERS.map(([name, note]) => (
                <li key={name}>
                  <b>{name}</b> <span>{note}</span>
                </li>
              ))}
            </ol>
            <p className="note-line">
              Phones tap the <b>back</b>: the screen&rsquo;s metal frame would block NFC at the front.
            </p>
            <MarginNote q="Why move the NFC tag to the back?" href="/case-study#freeze-the-outside-fix-the-inside">
              <p>
                Copper on the circuit board and the battery&rsquo;s foil detune an NFC tag. On the back cover, with a
                ferrite sheet behind it, the tag reads cleanly, and phones tap the back, away from the screen&rsquo;s
                metal frame. The outside of the badge does not change at all.
              </p>
            </MarginNote>
          </section>

          {/* 6 · The screen */}
          <section className="beat" id="screen" data-beat-key="screen" aria-labelledby="h-screen">
            <Label n="6">The screen</Label>
            <h2 id="h-screen">Designed for 240&nbsp;×&nbsp;320 pixels, read from two metres.</h2>
            <p>
              The screens are drawn at the panel&rsquo;s real size, in its real 16-bit colour, with text at 7 : 1
              contrast or more for glare. It is the same problem as a race-car steering-wheel display: one glance,
              physical buttons, bad light.
            </p>
            <ul className="points">
              <li>
                <b>One job per screen.</b> In the sketch the QR shares the name screen and ends up about 15 mm wide, too
                small to scan. It gets its own full screen.
              </li>
              <li>
                <b>Three buttons, on the front.</b> Previous, select, next. Side buttons get pressed against the chest.
              </li>
            </ul>
            <MarginNote q="Why does the badge look like a terminal?" href="/case-study#designing-for-240-320-and-three-buttons">
              <p>
                The badge is a small programmable computer, so it looks like one: pixel-crisp type, a prompt, a
                cursor. It is also honest about the panel: 16-bit colour bands on gradients, so screens are flat. A
                cleaner theme exists for formal events.
              </p>
            </MarginNote>
          </section>

          {/* 7 · The bond */}
          <section className="beat" id="bond" data-beat-key="bond" aria-labelledby="h-bond">
            <Label n="7">The bond</Label>
            <h2 id="h-bond">Tap. Agree. Follow up.</h2>
            <ol className="flow">
              <li>
                <b>Tap or scan.</b> A visitor taps the back of a Tessra badge, or scans its screen. Their profile opens
                on the other phone. No app.
              </li>
              <li>
                <b>Agree.</b> The exhibitor captures the lead. A consent stamp records what was shared, and when.
                <span className="stamp">Consented 10:42 · shared: name, company, email</span>
              </li>
              <li>
                <b>Follow up.</b> After the show, exhibitors export rated leads and organisers send each sponsor a
                one-page report.
              </li>
            </ol>
            <p className="small">
              <b>Recognised, with consent.</b> A Tessra lead only exists if the attendee agreed to share. The organiser
              decides how event data is used; Tessra only processes it on their behalf, as India&rsquo;s DPDP Act 2023
              expects. Concept only: no personal data is collected on this site. Stamp shown is sample data.
            </p>
            <MarginNote q="Who owns the data?" href="/case-study#consent-as-a-design-element">
              <p>
                The organiser. Under India&rsquo;s DPDP Act 2023 the organiser decides how event data is used, and
                Tessra only processes it on their behalf. Each lead carries a consent stamp, so &ldquo;did they
                agree?&rdquo; is answered on screen, not in a policy.
              </p>
            </MarginNote>
          </section>

          {/* 8 · The system */}
          <section className="beat" id="system" data-beat-key="system" aria-labelledby="h-system">
            <Label n="8">The system</Label>
            <h2 id="h-system">One studio, one system.</h2>
            <p>
              A hardware launch usually means four vendors: a branding agency, a UI freelancer, a web developer and a
              dashboard developer. Four briefs, four styles, and the founder becomes the integrator.
            </p>
            <p>
              Tessra is done the other way: one token file, three colours and one type family, for the badge screens, the
              dashboard and this page.
            </p>
            <div className="swatches">
              {(
                [
                  ["Drawing Paper", color.paper],
                  ["Case Black", color.caseBlack],
                  ["Board Blue", color.board],
                ] as const
              ).map(([n, hex]) => (
                <div className="swatch" key={n}>
                  <span className="chip" style={{ background: hex }} />
                  <span>
                    {n} <code>{hex}</code>
                  </span>
                </div>
              ))}
            </div>
            <MarginNote q="Why one token file?" href="/case-study#one-system-three-surfaces">
              <p>
                When the badge, the dashboard and the website read the same colours, type and spacing from one file,
                they cannot drift apart. It is how one studio replaces four vendors without the founder becoming the
                integrator.
              </p>
            </MarginNote>
          </section>

          {/* 9 · The ask */}
          <section className="beat beat--ask" id="ask" data-beat-key="ask" aria-labelledby="h-ask">
            <Label n="9">The ask</Label>
            <h2 id="h-ask">Building something with a small screen, data or physical controls?</h2>
            <p className="lede">
              Talk to RCintel. I design products that live on small screens and in the real world, and I make sure
              they&rsquo;re worth building first.
            </p>
            <div className="ctas">
              <a className="btn btn--primary" href={RCINTEL_START}>
                Talk to RCintel about a product like this <span aria-hidden="true">→</span>
              </a>
              <Link className="btn" href="/case-study" transitionTypes={["nav-forward"]}>
                Read the full case study <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="small">
              Tessra is a self-initiated product concept by RCintel Design Studio, exploring a programmable event badge
              with consented contact exchange, exhibitor lead capture and sponsor reporting. It is not a commercial
              product.
            </p>
            <p className="signoff">
              <b>Tessra</b> · Every handshake counts.
            </p>
          </section>
        </div>
      </div>
    </div>
    </ViewTransition>
  );
}
