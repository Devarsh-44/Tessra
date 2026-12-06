# Brand research — Tessra

Step 1 of the brand phase. Research done 6 December 2026.
Chosen direction going in: **the engineering-notebook look** of
`reference/badge-concept-sketch-v0.png` (warm paper, ink linework, numbered panels,
callouts, dimension lines, checklists). This document checks that direction against
history, competitors and drawing conventions, and turns it into a brief for step 2 (strategy).

Confidence labels: **[F]** fact with a source · **[O]** my observation · **[?]** needs checking.

---

## 1. The story: what a *tessera hospitalis* really was

| Finding | Label |
|---|---|
| A small token that recorded a bond of *hospitium* (guest-friendship) between a host and a guest, or between communities. | [F] Nicols; Warwick |
| A 19th-century Latin dictionary describes a small die given by the host to a departing guest and **broken in two**, each side keeping half, so descendants could recognise each other and renew the bond. | [F] Wikiversity (Rich's *Illustrated Companion*) |
| The Warwick numismatics blog says the token "might be broken in two parts, one for the guest and one for the host", and was **personalised for each occasion**. | [F] Warwick |
| Surviving examples are usually **bronze**, sometimes ivory or bone. Shapes: **clasped hands**, **animals** (pig, fish, deer, wolf) and simple **geometric** forms. | [F] Nicols; Univ. Valladolid papers |
| Most carry a **short inscription naming one or more people**. One corpus lists 11 Latin, 33 Celtiberian, 2 Greek and some Etruscan tesserae; 10 have no text. | [F] Zaguán (Univ. Zaragoza) |
| Animal shapes may commemorate the animal shared at the ritual meal that sealed the bond. | [F] Nicols (presented as a possibility) |
| Whether *surviving* objects show matching broken halves, or whether "broken in half" is mainly a literary/dictionary description. | [?] Check the Nicols catalogue and *Tesseram conferre* (2020) before stating it as fact in the case study |

**What this gives the brand**
- **A name plate, not a gadget.** A tessera was a small object with a person's name on it,
  carried to be recognised. That is a name badge. The story fits without stretching.
- **Two halves that fit = recognition.** The matching edge was the proof. In Tessra the
  "fit" is the consented exchange: both sides agree, then the contact is shared.
  This is the strongest mark idea (the split token), and it carries the consent story.
- **Hands, not waves.** The clasped-hands tessera is the historical symbol of the bond.
  It is a more original source than NFC waves, but a literal handshake icon is a cliché,
  so use it as a meaning, not as a drawing.
- **Bronze and bone** are the historical materials: a reason to consider a warm metallic
  or bone/paper palette.
- **Wording to use in copy:** "said to be broken in two" or "often described as broken in
  two" until [?] is resolved. Honesty rule §4.

---

## 2. Competitor visual audit

Homepages looked at on 6 Dec 2026. These are my impressions of their visual language,
for positioning only. Do not copy any of them (honesty rule §4.6).

| Brand | What it does | What the brand looks like | [O] |
|---|---|---|---|
| Bizzabo (Klik) | Event platform + smart badge | White page, black wordmark, bright blue pill buttons, big photo/video hero | Standard enterprise SaaS |
| KonfHub (India) | Ticketing, check-in, badges | White with a faint perspective grid, navy buttons, collage of event posters, "AI-Powered Event Platform" | Busy; leads with "AI" |
| Popl | Lead capture / event GTM | **Warm off-white paper**, isometric grid of pastel tiles, dark brown pill button, serif-free clean type | **Closest to our territory**: warm and calm |
| Wave Connect | NFC cards + badge scanning | White, electric blue, phone + dashboard mock-up, "The AI for everyone you meet" | Generic app-SaaS |
| Vendelux | Event intelligence | Pink/peach gradient illustration, rose buttons, product UI screenshot | Soft, illustrative, gradients |
| Hipoink | E-paper badges and price tags | Busy diagonal photo collage, navy and white, "become our distributor" | Hardware-catalogue feel |

**Patterns in the category**
1. **Blue buttons** almost everywhere (Bizzabo, Wave, KonfHub's navy).
2. **"AI"** in the headline (KonfHub, Wave, Popl).
3. **Phone + dashboard mock-ups** as the hero image.
4. **Gradients and soft illustration** (Vendelux), or **stock event photos**.
5. **No one uses technical drawing, annotation or a hardware-honest look.**
   That space is open.

**Risk to manage:** Popl already uses warm paper with a grid. Warm paper alone will not
set Tessra apart. The difference has to come from **linework, annotation, numbered panels
and the drawn hardware**: the engineering layer, not the background colour.

**Things to avoid** (from the audit and the design spec): NFC wave/wifi arcs, QR-pixel
logos, blue CTAs, gradients, "AI-powered" headlines, stock handshake photos.

---

## 3. The engineering-notebook language: real conventions to borrow

If the brand looks like an engineering drawing, it should follow real drawing rules.
That is what makes it feel *exact* rather than *decorated*.

### 3.1 Line types (ISO 128-20 letter codes, via drafting references)

| Code | Line | Meaning on a drawing | Brand use |
|---|---|---|---|
| A | Continuous thick | Visible outlines | Main object outlines, the mark |
| B | Continuous thin | Dimension, projection and leader lines, hatching | Callouts, dimension arrows, grid |
| C | Thin freehand / zig-zag | Break lines | The tessera "break" edge, cut-off sections |
| D | Dashed | Hidden outlines | Inner parts (NFC tag behind the cover), "future" items |
| E | Thin chain (dash-dot) | Centre lines | Alignment axes, symmetry of the mark |

- ISO 128-24: mechanical drawings normally use **two line widths at a 1:2 ratio** [F].
  → Brand rule: **thin = 1 unit, thick = 2 units** (e.g. 1 px / 2 px on screen,
  0.25 mm / 0.5 mm in print). No third weight except for the logo.
- Standard pen widths come from a fixed series (0.13, 0.18, 0.25, 0.35, 0.5, 0.7 … mm) [F].

### 3.2 Lettering
- Technical drawings use **ISO 3098** lettering: simple, monoline, upright or slanted
  15° [F]. Labels are usually set in capitals by drafting convention [O].
- **osifont** is a free ISO 3098-style font for CAD, licensed GPL with the font exception
  (fine to embed in a website; check the licence file before using it in the logo) [F/?].

### 3.3 Drawing furniture we can turn into brand elements
- **Numbered panels** ① ② ③ with boxed titles (already in the sketch)
- **Dimension lines** with arrows and "≈ 55 mm (provisional)" notes
- **Leader-line callouts** to parts
- **A title block** (bottom-right box on real drawings: name, drawing no., scale, revision,
  date). The brand sheet and case-study images can each carry one, e.g.
  `TESSRA · DWG BR-01 · REV A · PROVISIONAL`. This shows honesty ("concept",
  "provisional") as part of the style, not as an apology.
- **Revision marks** (Rev A → Rev B) to show the process: sketch v0 → corrected v1.
  This is the case study's story told in the drawing's own language.
- **Checklists and "Verify before ordering" boxes**

---

## 4. Type research

| Role | Candidate | Why | Licence |
|---|---|---|---|
| Annotations (hand) | **Kalam** — Indian Type Foundry, **Ahmedabad**, 2014 (Lipi Raval, Jonny Pinhorn) | Real handwriting feel; Latin **and Devanagari**; made in Tessra's home city | SIL OFL [F] |
| Technical labels | **osifont** (ISO 3098) | Authentic drawing-label lettering | GPL + font exception [F] |
| Reading / UI | Inter or IBM Plex Sans | Clear, good numerals, works small | OFL |
| Data / codes | JetBrains Mono or IBM Plex Mono | Badge codes, hex values, dimensions | OFL |

**Rule of thumb:** handwriting is seasoning. Use it for annotations and callouts only
(around 10% of text), never for paragraphs, buttons, data or the badge screen. Too much
handwriting turns "engineer's notebook" into "kids' party invite".

Kalam's Devanagari support is a bonus: a Gujarati/Hindi annotation in the brand world
would be honest to the Ahmedabad context. (Kalam covers Devanagari, **not Gujarati
script** [?]; check before using Gujarati text.)

---

## 5. Colour notes for step 3

> **Superseded 6 Dec 2026:** the palette is now Drawing Paper / Case Black / Board Blue, taken from the sketch (see `03-visual-identity.md` §2). The options below are kept as the record of what was considered.

| Source | Colour idea | Note |
|---|---|---|
| Sketch | Warm paper ~ `#EFE9DD`, graphite ink, **teal** screen accent | Teal is pleasant but the sketch uses it on a decorative wave |
| History | **Bronze** and **bone** | Tessera materials; bronze could be the signal colour |
| Earlier proposal | Terracotta `#B4441F` | Fired-clay reading; less direct than bronze |
| Category | Blue | **Avoid**: the competitors' default |

Two or three palette trials go into step 3 (visual directions): e.g. *graphite + bronze*,
*graphite + teal*, *graphite + terracotta*, each tested for badge contrast (≥ 7:1) and
RGB565.

---

## 6. Audience: what each person must feel

From `docs/product-and-business.md`:

| Who | Situation | Must feel |
|---|---|---|
| Organiser (buyer) | Has to prove exhibitor ROI to resell stalls | "This is reliable and thought through. It won't embarrass me on show day." |
| Exhibitor / sponsor (payer) | Business-card piles, lost leads | "I'll know exactly who visited and what they agreed to." |
| Attendee (wearer) | Wants to share contacts quickly, worries about data | "I'm in control of what I share." |

The engineering-notebook look supports all three: it shows that the work was done
(organiser), it's exact (exhibitor), and it's transparent about what's inside (attendee).

---

## 7. Name check: first pass

- A web search for "Tessra" found **no company, app or brand with that exact name** [F, 6 Dec 2026].
- Close names: **Tescra** (IT services, California), many **Tessera** entities (a US
  trademark filed Sept 2025 by Tessera Global LLC, a design-pattern app, a defence
  start-up), and a dead **Tessara** US trademark.
- "Tessera" is crowded. The dropped "e" in Tessra helps set it apart, but expect people to
  mistype it as "Tessera". The wordmark must make the spelling obvious.
- **Second pass (6 Dec 2026):** an Indian company **Tessra Inframech Pvt Ltd** (incorporated
  Dec 2020; infrastructure/mechanical by its name, not event tech); a "Tessra" developer tool on
  a community wiki; a Framer template called "Tessra Brandbook". **No clash in events, badges
  or lead capture.**
- **Domains (Vercel registry lookup, 6 Dec 2026):** tessra.com, tessra.co, tessra.io,
  tessra.app are **taken**; gettessra.com is **free**; tessra.in returned no answer.
  The concept uses a placeholder domain (`TSR.EXAMPLE`), so no domain is needed.
- **Still to do (Devarsh):** IP India public trade-mark search for "TESSRA" in classes 9
  (hardware/software) and 42 (SaaS): https://tmrsearch.ipindia.gov.in/tmrpublicsearch/ .
  The site uses a captcha, so it has to be done by hand.

---

## 8. Brief for step 2 (strategy) — what the research says

1. **Story:** Tessra is the modern tessera: a named token carried to be recognised.
   The bond is sealed when **both halves agree** → consent.
2. **Look:** engineering notebook, done properly: ISO line types, two weights (1:2),
   numbered panels, title blocks with revisions, honest "provisional" notes.
3. **Stand apart by:** linework and annotation (not paper colour, which Popl already uses),
   no blue, no "AI", no gradients, no wave icons.
4. **Mark:** start from the **split token** (two halves, a break line, a precise fit).
   The mark is the clean, engineered part; the notebook is the world around it.
5. **Type:** clean sans + mono for reading, Kalam (Ahmedabad) for annotations,
   ISO 3098 lettering for labels.
6. **Colour:** paper + graphite, plus one warm metal/earth accent (bronze, teal or terracotta)
   to choose in step 3.

### Open questions for Devarsh
- Bronze vs teal vs terracotta: any early preference?
- Should the brand use Devanagari annotations occasionally, or stay English-only?
- Do you want the sketches in Figma (good Figma practice) or as SVG in the repo?

---

## Sources

- Wikiversity, *Illustrated Companion to the Latin Dictionary — Tessera*: https://en.wikiversity.org/wiki/Illustrated_Companion_to_the_Latin_Dictionary/Tessera
- Warwick numismatics blog, "Tessera hospitalis: a gift for your guests" (2018): https://blogs.warwick.ac.uk/numismatics/entry/tessera_hospitalis_a/
- J. Nicols, "The practice of hospitium on the Roman frontier": https://pdfs.semanticscholar.org/5e55/a709ec6b3247bbc130156e362dd094e69586.pdf
- Univ. Zaragoza (Zaguán), corpus study of tesserae hospitales: https://zaguan.unizar.es/record/128031/files/texto_completo.pdf
- "The Celtiberian Tessera from Virovesca": https://revistas.uva.es/index.php/hispaanti/en/article/view/3920
- "A Celtiberian Tessera with Wolf Figure from Burgos": https://revistas.uva.es/index.php/bsaaarq/en/article/view/1955
- Competitor homepages (viewed 6 Dec 2026): bizzabo.com/klik, konfhub.com, popl.co, wavecnct.com, vendelux.com, hipoink.com
- ISO 128-24 sample: https://cdn.standards.iteh.ai/samples/29095/b2e50c3f669649ae9387373c7a73346d/ISO-128-24-1999.pdf
- Draftsperson.net, pen sizes and line types: https://blog.draftsperson.net/pen-sizes-and-line-types-metric/
- osifont (Fedora wiki): https://fedoraproject.org/wiki/OSI_fonts · Font Library: https://fontlibrary.org/en/font/osifont
- Kalam (ITF) on GitHub: https://github.com/itfoundry/kalam · licence: https://www.fontsquirrel.com/license/kalam
- Name check: https://www.cbinsights.com/company/tescra · https://markinton.com/trademark/tessera-99404219 · https://markinton.com/trademark/tessara-97724189
