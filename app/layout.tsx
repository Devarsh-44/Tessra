import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, Kalam } from "next/font/google";
import { cssVariables, color } from "@/lib/tokens";
import { Disclaimer } from "@/components/Disclaimer";
import "./globals.css";

// Brand type (docs/brand/03-visual-identity.md §3): Plex Sans for reading, Plex Mono for
// drawing labels and data, Kalam for the hand-lettered sketch look (headings, labels, notes).
const sans = IBM_Plex_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });
const note = Kalam({ variable: "--font-note", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Tessra — a recognition token for events (concept)",
  description:
    "A self-initiated product concept by RCintel Design Studio: a programmable event badge plus consented contact exchange, exhibitor lead capture and sponsor reporting.",
};

export const viewport: Viewport = { themeColor: color.paper };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${note.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: cssVariables() }} />
      </head>
      <body>
        <main>{children}</main>
        <footer className="site-footer">
          <Disclaimer />
        </footer>
      </body>
    </html>
  );
}
