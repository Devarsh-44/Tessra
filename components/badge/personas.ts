// Fictional sample people for the badge screens and simulator.
// Every name, company and event here is invented (CLAUDE.md honesty rules §4.3).

export type Role = "Attendee" | "Speaker" | "Exhibitor" | "Staff";

export type Persona = {
  id: string;
  /** Full name as registered. */
  name: string;
  /** Optional shorter name the person chose for the badge (shown instead of `name`). */
  badgeName?: string;
  title: string;
  company: string;
  role: Role;
  /** Short public profile code, used in the QR URL. Uppercase + digits only (QR alphanumeric mode). */
  profile: string;
};

export const SAMPLE_EVENT = {
  name: "Sabarmati B2B Expo 2027",
  short: "SABARMATI EXPO 27",
  note: "sample event",
};

export const SAMPLE_SPONSOR = { name: "Orvek Steel", line: "Visit us at Hall B, stall 14" };

/** Sample custom screen a wearer might program: a 24 x 24 pixel-art cutting-chai glass. */
function chaiArt(): string[] {
  const g = Array.from({ length: 24 }, () => Array.from({ length: 24 }, () => "."));
  // steam: three wisps
  const wisp = [0, 1, 1, 0, -1, -1, 0];
  [7, 11.5, 16].forEach((x0, i) => {
    for (let r = 0; r < 6; r++) g[r + 1][Math.round(x0) + wisp[(r + i * 2) % wisp.length]] = "s";
  });
  // glass: wider at the top, like a cutting-chai glass
  for (let y = 8; y <= 23; y++) {
    const inset = Math.floor(((y - 8) * 3) / 15);
    const L = 4 + inset, R = 19 - inset;
    g[y][L] = "o";
    g[y][R] = "o";
    for (let x = L + 1; x < R; x++) {
      if (y === 23) g[y][x] = "o";
      else if (y === 10) g[y][x] = "f";
      else if (y > 10) g[y][x] = x === L + 1 ? "h" : (x - L) % 3 === 0 ? "r" : "a";
    }
  }
  return g.map((row) => row.join(""));
}

export const SAMPLE_CUSTOM = {
  file: "chai.px",
  caption: "fuelled by cutting chai",
  palette: { o: "#B9D3EA", a: "#C68A4E", r: "#A86F3A", f: "#F4E8D8", h: "#FBF5EC", s: "#CFC3B0" } as Record<string, string>,
  art: chaiArt(),
};

/** Placeholder domain: the concept owns no real domain. */
export const profileUrl = (p: Persona) => `HTTPS://TSR.EXAMPLE/B/${p.profile}`;

export const PERSONAS: Persona[] = [
  { id: "ria", name: "Ria Shah", title: "Product Designer", company: "Pallav Looms", role: "Attendee", profile: "7KQ2X9" },
  { id: "venkat", name: "Venkataraghavan Subramanian", title: "Head of Procurement", company: "Tarang Polymers", role: "Exhibitor", profile: "M4R8TD" },
  { id: "maria", name: "Dr. Maria-José Fernández-Oliveira", badgeName: "Maria Fernández", title: "Research Lead", company: "Solenne Textile Lab", role: "Attendee", profile: "Q2V6LP" },
  { id: "xu", name: "Xu Li", title: "Sourcing Manager", company: "Harbour Lane Trading", role: "Attendee", profile: "H8N3ZC" },
  { id: "anand", name: "Anand Kumar Bhattacharya (Speaker)", title: "Keynote speaker", company: "Independent", role: "Speaker", profile: "B5W1KA" },
  { id: "meera", name: "Meera Iyer", title: "Event Staff", company: "Help desk, Hall A", role: "Staff", profile: "S9D4GE" },
];
