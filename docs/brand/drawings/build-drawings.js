// Builds the Tessra drawing set as SVG:
//   pr-01-tessra-badge.svg   product drawing of the badge (Rev A, corrected internals)
//   br-01-brand-sheet.svg    one-page brand sheet
// Run: node docs/brand/drawings/build-drawings.js
const fs = require('fs');
const path = require('path');
const OUT = __dirname;

// ---------- tokens ----------
const C = { paper: '#F4E8D8', paper2: '#FBF5EC', ink: '#24221F', pencil: '#6B655E', rule: '#D8CBB8',
  board: '#29506B', deep: '#163A57', tint: '#B9D3EA', ok: '#B7E08A', gun: '#3A3631', gunLine: '#5A544D' };
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=Kalam:wght@400&amp;display=swap');`;
const STYLE = `<style>${FONTS}
text{font-family:'IBM Plex Sans',system-ui,sans-serif;fill:${C.ink}}
.m{font-family:'IBM Plex Mono',ui-monospace,monospace}
.k{font-family:Kalam,cursive;fill:${C.board}}
.lbl{font-family:'IBM Plex Mono',monospace;font-size:12px}
.sub{fill:${C.pencil}}
.thin{stroke:${C.ink};stroke-width:1;fill:none}
.thick{stroke:${C.ink};stroke-width:2;fill:none}
.hid{stroke:${C.ink};stroke-width:1;fill:none;stroke-dasharray:6 4}
.ctr{stroke:${C.pencil};stroke-width:1;fill:none;stroke-dasharray:14 4 2 4}
.dim{stroke:${C.board};stroke-width:1;fill:none}
</style>`;

// Final mark (T-slot badge), 64-unit grid
const MARK_DEFS = (id, fill) => `<symbol id="${id}" viewBox="0 0 64 64"><mask id="${id}-m"><rect width="64" height="64" fill="#fff"/><path d="M10 44H28.5V30H20.5V23H43.5V30H35.5V44H54" fill="none" stroke="#000" stroke-width="3"/><rect x="27" y="9" width="10" height="3.2" rx="1.6" fill="#000"/></mask><rect x="15" y="4" width="34" height="56" rx="6" fill="${fill}" mask="url(#${id}-m)"/></symbol>`;

// ---------- helpers ----------
const panel = (n, title, x, y, w, h) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" class="thick"/>
<line x1="${x}" y1="${y + 34}" x2="${x + w}" y2="${y + 34}" class="thin"/>
<circle cx="${x + 20}" cy="${y + 17}" r="10" class="thin" stroke-width="1.5"/><text x="${x + 20}" y="${y + 21.5}" text-anchor="middle" class="m" font-size="12" font-weight="500">${n}</text>
<text x="${x + 38}" y="${y + 22}" class="m" font-size="13" font-weight="500">${title}</text></g>`;
const arrowH = (x1, x2, y, label, below = true) => `<g><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="dim"/>
<path d="M${x1} ${y}l8-3.5v7zM${x2} ${y}l-8-3.5v7z" fill="${C.board}"/>
<text x="${(x1 + x2) / 2}" y="${below ? y + 17 : y - 7}" text-anchor="middle" class="lbl" style="fill:${C.board}">${label}</text></g>`;
const arrowV = (x, y1, y2, label) => `<g><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" class="dim"/>
<path d="M${x} ${y1}l-3.5 8h7zM${x} ${y2}l-3.5-8h7z" fill="${C.board}"/>
<text x="${x - 8}" y="${(y1 + y2) / 2}" text-anchor="middle" class="lbl" style="fill:${C.board}" transform="rotate(-90 ${x - 8} ${(y1 + y2) / 2})">${label}</text></g>`;
// leader: dot at part (px,py), elbow to label at (lx,ly)
const leader = (px, py, lx, ly, lines, anchor = 'start') => {
  const tx = anchor === 'start' ? lx + 4 : lx - 4;
  return `<g><circle cx="${px}" cy="${py}" r="2.5" fill="${C.ink}"/><path d="M${px} ${py}L${lx} ${ly}" class="thin"/>` +
    lines.map((t, i) => `<text x="${tx}" y="${ly + 4 + i * 15}" text-anchor="${anchor}" class="lbl${i ? ' sub' : ''}">${t}</text>`).join('') + `</g>`;
};

// Badge screen (240x320 logical), Name screen with a fictional person
const nameScreen = `<rect width="240" height="320" fill="${C.deep}"/>
<svg x="14" y="14" width="22" height="22" viewBox="0 0 64 64"><use href="#markP"/></svg>
<text x="226" y="30" text-anchor="end" class="m" font-size="13" style="fill:${C.tint}">82%</text>
<text x="16" y="130" font-size="46" font-weight="600" style="fill:${C.paper}">Ria</text>
<text x="16" y="180" font-size="46" font-weight="600" style="fill:${C.paper}">Shah</text>
<text x="16" y="214" font-size="19" style="fill:${C.paper}">Product Designer</text>
<text x="16" y="240" font-size="17" style="fill:${C.tint}">Pallav Looms</text>
<rect x="16" y="262" width="104" height="30" rx="15" fill="${C.tint}"/><circle cx="33" cy="277" r="5" fill="#2F6B3F"/>
<text x="44" y="282" font-size="15" font-weight="500">Attendee</text>`;

// ---------- PR-01: product drawing ----------
function pr01() {
  const W = 1600, H = 1000;
  // body geometry at 4 px/mm: 55 x 85 mm -> 220 x 340
  const front = (x, y) => `<g>
  <rect x="${x + 82}" y="${y - 32}" width="56" height="34" rx="6" fill="${C.gun}" stroke="${C.ink}" stroke-width="2"/>
  <rect x="${x + 94}" y="${y - 22}" width="32" height="10" rx="5" fill="${C.paper}" stroke="${C.ink}" stroke-width="1"/>
  <rect x="${x}" y="${y}" width="220" height="340" rx="24" fill="${C.gun}" stroke="${C.ink}" stroke-width="3"/>
  <rect x="${x + 8}" y="${y + 8}" width="204" height="324" rx="18" fill="none" stroke="${C.gunLine}" stroke-width="1.5"/>
  <rect x="${x + 36}" y="${y + 26}" width="148" height="236" rx="4" fill="${C.ink}"/>
  <svg x="${x + 37}" y="${y + 33}" width="146.6" height="195.5" viewBox="0 0 240 320">${nameScreen}</svg>
  <rect x="${x + 36}" y="${y + 26}" width="148" height="236" rx="4" fill="none" stroke="${C.gunLine}" stroke-width="1"/>
  ${[0, 1, 2].map(i => `<rect x="${x + 54 + i * 40}" y="${y + 276}" width="32" height="28" rx="6" fill="#2B2825" stroke="${C.gunLine}" stroke-width="1.5"/>`).join('')}
  <g fill="none" stroke="${C.paper}" stroke-width="2"><path d="M${x + 74} ${y + 283}l-6 7 6 7"/><circle cx="${x + 110}" cy="${y + 290}" r="4.5"/><path d="M${x + 146} ${y + 283}l6 7-6 7"/></g>
  <circle cx="${x + 28}" cy="${y + 290}" r="4" fill="${C.ok}" stroke="${C.ink}" stroke-width="1"/>
  </g>`;
  const rear = (x, y) => `<g>
  <rect x="${x + 82}" y="${y - 32}" width="56" height="34" rx="6" fill="${C.gun}" stroke="${C.ink}" stroke-width="2"/>
  <rect x="${x + 94}" y="${y - 22}" width="32" height="10" rx="5" fill="${C.paper}" stroke="${C.ink}" stroke-width="1"/>
  <rect x="${x}" y="${y}" width="220" height="340" rx="24" fill="${C.gun}" stroke="${C.ink}" stroke-width="3"/>
  ${[[18, 18], [202, 18], [18, 322], [202, 322]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="6" fill="${C.gunLine}" stroke="${C.ink}"/><path d="M${x + dx - 3} ${y + dy}h6M${x + dx} ${y + dy - 3}v6" stroke="${C.ink}"/>`).join('')}
  <rect x="${x + 30}" y="${y + 60}" width="160" height="210" rx="6" fill="${C.paper2}" stroke="${C.ink}" stroke-width="1.5"/>
  <text x="${x + 46}" y="${y + 92}" font-size="20" font-weight="600">Ria Shah</text>
  <text x="${x + 46}" y="${y + 112}" font-size="12" class="sub">Product Designer</text>
  <rect x="${x + 46}" y="${y + 128}" width="64" height="64" fill="none" stroke="${C.ink}" stroke-width="1"/>
  <path d="M${x + 50} ${y + 132}h14v14h-14zM${x + 92} ${y + 132}h14v14h-14zM${x + 50} ${y + 174}h14v14h-14z" fill="${C.ink}"/>
  <text x="${x + 78}" y="${y + 214}" text-anchor="middle" class="lbl sub">QR card</text>
  <rect x="${x + 128}" y="${y + 128}" width="48" height="64" rx="8" class="hid"/>
  <rect x="${x + 134}" y="${y + 134}" width="36" height="52" rx="5" class="hid"/>
  <text x="${x + 152}" y="${y + 214}" text-anchor="middle" class="lbl sub">NFC, inside</text>
  <g transform="translate(${x + 94} ${y + 236})"><svg width="16" height="16" viewBox="0 0 64 64"><use href="#markI"/></svg><text x="22" y="13" class="lbl" font-weight="500">TAP HERE</text></g>
  <rect x="${x + 96}" y="${y + 334}" width="28" height="9" rx="3" fill="${C.ink}"/>
  <rect x="${x + 180}" y="${y + 335}" width="16" height="7" rx="2" fill="${C.ink}"/>
  </g>`;
  const side = (x, y) => `<g>
  <rect x="${x + 16}" y="${y - 32}" width="24" height="34" rx="5" fill="${C.gun}" stroke="${C.ink}" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="56" height="340" rx="10" fill="${C.gun}" stroke="${C.ink}" stroke-width="3"/>
  <line x1="${x + 8}" y1="${y + 6}" x2="${x + 8}" y2="${y + 334}" stroke="${C.gunLine}" stroke-width="1.5"/>
  <line x1="${x + 46}" y1="${y + 6}" x2="${x + 46}" y2="${y + 334}" stroke="${C.gunLine}" stroke-width="1.5" stroke-dasharray="6 4"/>
  </g>`;

  // exploded: oblique layers, front -> back, left -> right
  const L = [
    { n: 1, name: 'Front bezel', note: 'plastic, matte window', draw: `<rect width="150" height="230" rx="16" fill="${C.gun}" stroke="${C.ink}" stroke-width="2"/><rect x="22" y="18" width="106" height="150" rx="3" fill="${C.paper}" stroke="${C.ink}"/>` },
    { n: 2, name: '2.4" TFT display', note: '240 × 320, metal frame', draw: `<rect x="18" y="14" width="114" height="160" rx="2" fill="${C.ink}" stroke="${C.ink}" stroke-width="2"/><rect x="24" y="20" width="102" height="136" fill="${C.deep}"/><rect x="60" y="174" width="30" height="26" fill="${C.pencil}" stroke="${C.ink}"/>` },
    { n: 3, name: 'Main PCB', note: 'ESP32-S3, charger, buttons', draw: `<rect width="150" height="230" rx="12" fill="${C.board}" stroke="${C.ink}" stroke-width="2"/><rect x="55" y="70" width="40" height="40" fill="${C.ink}"/><rect x="112" y="14" width="28" height="22" fill="none" stroke="${C.paper}" stroke-dasharray="4 3"/>${[0, 1, 2].map(i => `<circle cx="${45 + i * 30}" cy="190" r="8" fill="${C.paper}" stroke="${C.ink}"/>`).join('')}<rect x="61" y="222" width="28" height="8" fill="${C.ink}"/>` },
    { n: 4, name: 'LiPo battery', note: '≈ 1,000 mAh, JST', draw: `<rect x="14" y="20" width="122" height="180" rx="10" fill="${C.rule}" stroke="${C.ink}" stroke-width="2"/><rect x="60" y="200" width="30" height="12" fill="${C.ink}"/>` },
    { n: 5, name: 'Ferrite sheet', note: 'shields the tag', draw: `<rect x="20" y="30" width="110" height="160" rx="4" fill="${C.pencil}" stroke="${C.ink}" stroke-width="2"/>` },
    { n: 6, name: 'NFC tag', note: 'NTAG213 sticker', draw: `<rect x="20" y="30" width="110" height="160" rx="10" fill="${C.paper2}" stroke="${C.ink}" stroke-width="2"/>${[0, 1, 2].map(i => `<rect x="${32 + i * 6}" y="${42 + i * 6}" width="${86 - i * 12}" height="${136 - i * 12}" rx="${8 - i * 2}" fill="none" stroke="${C.ink}"/>`).join('')}` },
    { n: 7, name: 'Back cover', note: 'screwed, card slot', draw: `<rect x="61" y="-24" width="28" height="28" rx="5" fill="${C.gun}" stroke="${C.ink}" stroke-width="2"/><rect width="150" height="230" rx="16" fill="${C.gun}" stroke="${C.ink}" stroke-width="2"/><rect x="24" y="40" width="102" height="140" rx="4" fill="${C.paper2}" stroke="${C.ink}"/>${[[12, 12], [138, 12], [12, 218], [138, 218]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="${C.gunLine}" stroke="${C.ink}"/>`).join('')}` },
  ];
  const ex0 = 1040, ey0 = 210, dx = 66;
  const exploded = L.map((l, i) => {
    const X = ex0 + i * dx, Y = ey0;
    const cx = X + 37.5, top = Y - 37.5 + 0; // top-right corner shear
    return `<g transform="translate(${X} ${Y}) matrix(0.5,-0.25,0,1,0,0)">${l.draw}</g>
    <line x1="${X + 20}" y1="${Y - 26}" x2="${X + 20}" y2="${ey0 - 70}" class="thin"/>
    <circle cx="${X + 20}" cy="${ey0 - 82}" r="11" class="thin" stroke-width="1.5"/><text x="${X + 20}" y="${ey0 - 77.5}" text-anchor="middle" class="m" font-size="12" font-weight="500">${l.n}</text>`;
  }).join('');
  const screws = [0, 1, 2, 3].map(i => `<g transform="translate(${ex0 + 7 * dx + 4} ${ey0 + 10 + i * 58})"><circle r="4" fill="${C.gunLine}" stroke="${C.ink}"/><line x1="4" y1="0" x2="18" y2="0" stroke="${C.ink}" stroke-width="2"/></g>`).join('');
  const legend = L.map((l, i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    const x = 1030 + col * 270, y = 500 + row * 28;
    return `<circle cx="${x}" cy="${y - 4}" r="9" class="thin"/><text x="${x}" y="${y}" text-anchor="middle" class="m" font-size="11">${l.n}</text>
    <text x="${x + 16}" y="${y}" font-size="13" font-weight="500">${l.name}</text><text x="${x + 16}" y="${y + 13}" class="lbl sub" font-size="11">${l.note}</text>`;
  }).join('');

  const specs = [['Footprint', '≈ 55 × 85 mm'], ['Thickness', '≈ 12–15 mm'], ['Display', '2.4" colour TFT, 240 × 320, ≈ 167 ppi'],
    ['Controller', 'ESP32-S3'], ['Sharing', 'Passive NFC (NTAG213) + on-screen QR'], ['Controls', '3 buttons: ◀ previous · ● select · ▶ next'],
    ['Battery', '≈ 1,000 mAh LiPo · about one show day (estimate)'], ['Charging', 'USB-C, 5.1 kΩ on CC1/CC2'], ['Radios', 'BLE for setup only · Wi-Fi off'],
    ['Case', 'Plastic, gunmetal finish, matte window'], ['Weight', '≈ 60–90 g (estimate)']];
  const specRows = specs.map(([k, v], i) => `<text x="60" y="${700 + i * 23}" class="lbl" font-weight="500">${k}</text><text x="170" y="${700 + i * 23}" font-size="13">${v}</text><line x1="60" y1="${706 + i * 23}" x2="600" y2="${706 + i * 23}" stroke="${C.rule}"/>`).join('');

  const notes = ['Frozen design: the outside is the concept sketch (v0).',
    'Fixed inside: NFC tag moved to the back cover, with ferrite behind it.',
    'Fixed inside: battery 500 → ≈ 1,000 mAh.',
    'Case is plastic, not metal: metal would block NFC and BLE.',
    'Matte window: glare kills QR scans.',
    'QR has its own full screen; the Name screen shows the name.',
    'Phones tap the back: the TFT has a metal frame.',
    'Rev B candidate: two-point lanyard mount.'];
  const noteRows = notes.map((t, i) => `<text x="660" y="${700 + i * 24}" font-size="13"><tspan class="m" style="fill:${C.board}">${i < 6 ? '✓' : '•'}</tspan>  ${t}</text>`).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Tessra Badge — product drawing, DWG PR-01, Rev A</title>${STYLE}
<defs>${MARK_DEFS('markI', C.ink)}${MARK_DEFS('markP', C.paper)}</defs>
<rect width="${W}" height="${H}" fill="${C.paper}"/>
<rect x="20" y="20" width="${W - 40}" height="${H - 40}" class="thick"/>
<text x="44" y="64" font-size="28" font-weight="600">Tessra Badge</text>
<text x="230" y="64" font-size="18" class="sub">product drawing · Rev A</text>
<text x="1556" y="62" text-anchor="end" font-size="20" font-weight="600">Every handshake counts.</text>

${panel('1', 'FRONT VIEW', 40, 90, 430, 530)}
${front(110, 175)}
${arrowH(110, 330, 548, '≈ 55 mm (provisional)')}
${arrowV(78, 175, 515, '≈ 85 mm (provisional)')}
${leader(268, 260, 360, 215, ['2.4" TFT', '240 × 320'])}
${leader(230, 155, 360, 150, ['lanyard lug'])}
${leader(296, 465, 360, 440, ['3 buttons', '◀  ●  ▶'])}
${leader(138, 469, 150, 528, ['status LED'])}
<text x="360" y="300" class="k" font-size="15">matte, no</text><text x="360" y="318" class="k" font-size="15">glare on the QR</text>

${panel('2', 'REAR VIEW', 490, 90, 330, 530)}
${rear(545, 175)}
${leader(655, 513, 655, 600, ['USB-C'], 'start')}
${leader(733, 513, 805, 560, ['power'], 'end')}
<text x="505" y="556" class="k" font-size="15">tap the back,</text><text x="505" y="573" class="k" font-size="15">not the screen</text>

${panel('3', 'SIDE VIEW', 840, 90, 150, 530)}
${side(887, 175)}
${arrowH(887, 943, 548, '≈ 12–15 mm')}
<text x="893" y="170" text-anchor="end" class="lbl sub" font-size="11">front</text><text x="937" y="170" class="lbl sub" font-size="11">back</text>

${panel('4', 'EXPLODED VIEW · CORRECTED LAYER ORDER', 1010, 90, 550, 530)}
<line x1="${ex0 - 10}" y1="${ey0 + 96}" x2="${ex0 + 7 * dx + 30}" y2="${ey0 + 96}" class="ctr"/>
${exploded}${screws}
<text x="1030" y="466" class="lbl sub">front →  back</text>
${legend}

${panel('5', 'SPEC · PROVISIONAL', 40, 640, 580, 320)}
${specRows}

${panel('6', 'ENGINEERING NOTES · FIX INSIDE, KEEP OUTSIDE', 640, 640, 520, 320)}
${noteRows}

<g>
<rect x="1180" y="640" width="380" height="320" class="thick"/>
<svg x="1200" y="660" width="56" height="56" viewBox="0 0 64 64"><use href="#markI"/></svg>
<text x="1262" y="696" font-size="26" font-weight="600">Tessra</text>
${[['DRAWING', 'Tessra Badge'], ['DWG NO.', 'PR-01'], ['REVISION', 'A'], ['DATE', '06 DEC 2026'], ['UNITS', 'mm · views not to scale'], ['STATUS', 'PROVISIONAL'], ['DESIGN', 'RCintel Design Studio']].map(([k, v], i) =>
    `<line x1="1180" y1="${730 + i * 26}" x2="1560" y2="${730 + i * 26}" class="thin"/><text x="1194" y="${748 + i * 26}" class="lbl sub">${k}</text><text x="1300" y="${748 + i * 26}" class="lbl" font-weight="500">${v}</text>`).join('')}
<text x="1194" y="932" font-size="11" class="sub">Tessra is a self-initiated product concept by</text>
<text x="1194" y="947" font-size="11" class="sub">RCintel Design Studio. Not a commercial product.</text>
</g>
</svg>`;
}

// ---------- BR-01: brand sheet ----------
function br01() {
  const W = 1600, H = 1000;
  // ① mark with construction
  const mx = 130, my = 140, ms = 5; // 64u * 5 = 320px
  const grid = Array.from({ length: 17 }, (_, i) => `<line x1="${mx + i * 4 * ms}" y1="${my}" x2="${mx + i * 4 * ms}" y2="${my + 320}" stroke="${C.rule}" stroke-width="0.8"/><line x1="${mx}" y1="${my + i * 4 * ms}" x2="${mx + 320}" y2="${my + i * 4 * ms}" stroke="${C.rule}" stroke-width="0.8"/>`).join('');
  const sw = [['Drawing Paper', C.paper, '0xF73A', 'Main · 70%', 'the page', C.ink], ['Case Black', C.ink, '0x2104', 'Second · 20%', 'the enclosure', C.paper], ['Board Blue', C.board, '0x2A8D', 'Accent · 10%', 'the circuit board', C.paper]];
  const swatches = sw.map(([n, hex, v, role, from, txt], i) => {
    const x = 1100 + i * 150;
    return `<rect x="${x}" y="140" width="136" height="250" fill="${hex}" stroke="${C.ink}" stroke-width="1.5"/>
    <text x="${x + 12}" y="370" font-size="16" font-weight="600" style="fill:${txt}">${n}</text>
    <text x="${x}" y="414" class="lbl" font-weight="500">${hex}</text><text x="${x}" y="431" class="lbl sub">RGB565 ${v}</text>
    <text x="${x}" y="448" class="lbl sub">${role}</text><text x="${x}" y="470" class="k" font-size="15">${from}</text>`;
  }).join('');
  const lines = [['thick', 'Object outline', '2 px · 0.5 mm', ''], ['thin', 'Notes, dimensions', '1 px · 0.25 mm', ''], ['hid', 'Hidden part', 'dashed', ''], ['ctr', 'Centre line', 'chain', '']];
  const lineRows = lines.map(([c, n, s], i) => `<line x1="64" y1="${700 + i * 34}" x2="200" y2="${700 + i * 34}" class="${c}"/><text x="216" y="${704 + i * 34}" font-size="14" font-weight="500">${n}</text><text x="380" y="${704 + i * 34}" class="lbl sub">${s}</text>`).join('');
  const donts = [
    ['rotated', `<g transform="rotate(-18 32 32)"><use href="#markI" width="64" height="64"/></g>`],
    ['two colours', `<use href="#markI" width="64" height="64"/><rect x="15" y="44.5" width="34" height="15.5" rx="4" fill="${C.board}"/>`],
    ['in a circle', `<circle cx="32" cy="32" r="31" fill="${C.board}"/><g transform="translate(9 9) scale(0.72)"><use href="#markP" width="64" height="64"/></g>`],
  ].map(([t, g], i) => {
    const x = 850 + i * 100;
    return `<svg x="${x}" y="684" width="80" height="80" viewBox="0 0 64 64">${g}</svg><path d="M${x + 4} ${688}L${x + 76} ${760}" stroke="#A3362A" stroke-width="3"/><text x="${x + 40}" y="786" text-anchor="middle" class="lbl">${t}</text>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Tessra — brand sheet, DWG BR-01, Rev B</title>${STYLE}
<defs>${MARK_DEFS('markI', C.ink)}${MARK_DEFS('markP', C.paper)}${MARK_DEFS('markB', C.board)}</defs>
<rect width="${W}" height="${H}" fill="${C.paper}"/>
<rect x="20" y="20" width="${W - 40}" height="${H - 40}" class="thick"/>
<text x="44" y="64" font-size="28" font-weight="600">Tessra</text>
<text x="150" y="64" font-size="18" class="sub">brand sheet</text>
<text x="1556" y="62" text-anchor="end" font-size="20" font-weight="600">Every handshake counts.</text>

${panel('1', 'THE MARK · T-SLOT BADGE', 40, 90, 480, 520)}
${grid}
<line x1="${mx + 160}" y1="${my - 10}" x2="${mx + 160}" y2="${my + 330}" class="ctr"/>
<svg x="${mx}" y="${my}" width="320" height="320" viewBox="0 0 64 64"><use href="#markI"/></svg>
<path d="M${mx + 50} ${my + 220}H${mx + 142.5}V${my + 150}H${mx + 102.5}V${my + 115}H${mx + 217.5}V${my + 150}H${mx + 177.5}V${my + 220}H${mx + 270}" fill="none" stroke="${C.board}" stroke-width="1.5"/>
${arrowH(mx + 75, mx + 245, my + 345, '34 u')}
<text x="60" y="${my + 395}" font-size="14">A badge with a lanyard slot, split in two by a <tspan font-weight="600">T-slot joint</tspan>.</text>
<text x="60" y="${my + 415}" font-size="14">The gap draws the T. The halves only fit each other:</text>
<text x="60" y="${my + 435}" font-size="14">host half and guest half, like the Roman <tspan font-style="italic">tessera</tspan>.</text>

${panel('2', 'LOCKUPS', 540, 90, 520, 260)}
<svg x="570" y="140" width="64" height="64" viewBox="0 0 64 64"><use href="#markI"/></svg>
<text x="636" y="185" font-size="40" font-weight="500">Tessra</text>
<rect x="800" y="134" width="240" height="76" fill="${C.ink}"/>
<svg x="814" y="140" width="64" height="64" viewBox="0 0 64 64"><use href="#markP"/></svg>
<text x="880" y="185" font-size="40" font-weight="500" style="fill:${C.paper}">Tessra</text>
<rect x="560" y="226" width="480" height="108" fill="${C.deep}"/>
<svg x="576" y="240" width="80" height="80" viewBox="0 0 64 64"><use href="#markP"/></svg>
<text x="660" y="283" font-size="30" font-weight="600" style="fill:${C.paper}">Every handshake counts.</text>
<text x="660" y="309" class="m" font-size="14" style="fill:${C.tint}">Recognised, with consent.</text>

${panel('3', 'COLOUR · THREE LAYERS OF THE BADGE', 1080, 90, 480, 520)}
${swatches}
<text x="1100" y="510" font-size="13">Contrast: black on paper 13.1 · blue on paper 7.1</text>
<text x="1100" y="530" font-size="13">paper on badge screen (#163A57) 9.8. Badge text needs ≥ 7.</text>
<text x="1100" y="560" font-size="13" class="sub">Flat colours only. Never brighten the blue.</text>

${panel('4', 'TYPE', 540, 370, 520, 240)}
<text x="560" y="450" font-size="56" font-weight="600">Aa</text>
<text x="650" y="430" font-size="20" font-weight="500">IBM Plex Sans</text><text x="650" y="450" class="lbl sub">everything you read · 0123456789</text>
<text x="560" y="510" class="m" font-size="20">① FRONT VIEW · ≈ 55 mm</text><text x="560" y="530" class="lbl sub">IBM Plex Mono · labels, codes, data</text>
<text x="560" y="575" class="k" font-size="24">tap the back, not the screen →</text><text x="900" y="575" class="lbl sub">Kalam · notes only</text>

${panel('5', 'DRAWING LANGUAGE', 40, 630, 480, 330)}
${lineRows}
${arrowH(64, 300, 850, '≈ 55 mm (provisional)')}
<circle cx="340" cy="905" r="2.5" fill="${C.ink}"/><path d="M340 905L380 880H490" class="thin"/><text x="384" y="874" class="lbl">CALLOUT</text>
<rect x="64" y="890" width="250" height="40" class="thick"/><text x="76" y="915" class="lbl">TESSRA · DWG BR-01 · REV B</text>

${panel('6', 'ON THE BADGE', 540, 630, 260, 330)}
<svg x="600" y="680" width="150" height="200" viewBox="0 0 240 320"><rect width="240" height="320" fill="${C.deep}"/>${nameScreen}</svg>
<rect x="600" y="680" width="150" height="200" fill="none" stroke="${C.ink}" stroke-width="2"/>
<text x="675" y="906" text-anchor="middle" class="lbl">240 × 320 · flat colour</text>
<text x="675" y="924" text-anchor="middle" class="lbl sub">sample person</text>

${panel('7', "DON'T", 820, 630, 340, 330)}
${donts}
<text x="840" y="826" font-size="13">Don't curve the T, add NFC waves,</text>
<text x="840" y="846" font-size="13">draw the mark sketchy, or use</text>
<text x="840" y="866" font-size="13">bright "SaaS" blue.</text>
<text x="840" y="904" class="k" font-size="16">the mark is clean;</text>
<text x="840" y="924" class="k" font-size="16">only the world around it is sketched</text>

<g>
<rect x="1180" y="630" width="380" height="330" class="thick"/>
<text x="1196" y="664" font-size="15" font-weight="600">The idea</text>
<text x="1196" y="688" font-size="13">A Roman host and guest each kept half of a</text>
<text x="1196" y="706" font-size="13">token, a <tspan font-style="italic">tessera</tspan>, to recognise each other.</text>
<text x="1196" y="724" font-size="13">Tessra is that token for the trade-show floor.</text>
${[['DRAWING', 'Brand sheet'], ['DWG NO.', 'BR-01'], ['REVISION', 'B'], ['DATE', '06 DEC 2026'], ['DESIGN', 'RCintel Design Studio']].map(([k, v], i) =>
    `<line x1="1180" y1="${750 + i * 28}" x2="1560" y2="${750 + i * 28}" class="thin"/><text x="1194" y="${769 + i * 28}" class="lbl sub">${k}</text><text x="1300" y="${769 + i * 28}" class="lbl" font-weight="500">${v}</text>`).join('')}
<text x="1194" y="922" font-size="11" class="sub">Tessra is a self-initiated product concept by</text>
<text x="1194" y="937" font-size="11" class="sub">RCintel Design Studio. Not a commercial product.</text>
</g>
</svg>`;
}

fs.writeFileSync(path.join(OUT, 'pr-01-tessra-badge.svg'), pr01());
fs.writeFileSync(path.join(OUT, 'br-01-brand-sheet.svg'), br01());
console.log('wrote pr-01-tessra-badge.svg, br-01-brand-sheet.svg');

// ---------- inline versions for HTML pages (scoped ids and CSS, no font import) ----------
function inline(svg, id) {
  let s = svg.replace(/<style>[\s\S]*?<\/style>/, m => {
    const css = m.replace(/<\/?style>/g, '').replace(/@import url\([^)]*\);/, '');
    const scoped = css.split('}').filter(r => r.trim()).map(r => `#${id} ${r.trim()}}`).join('\n');
    return `<style>${scoped}</style>`;
  });
  for (const k of ['markI', 'markP', 'markB']) s = s.split(`"${k}`).join(`"${id}-${k}`).split(`#${k}`).join(`#${id}-${k}`);
  return s.replace(/<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="([^"]+)" width="\d+" height="\d+">/,
    `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" viewBox="$1" style="width:100%;height:auto;display:block">`);
}
fs.writeFileSync(path.join(OUT, 'pr-01.inline.svg'), inline(pr01(), 'pr01'));
fs.writeFileSync(path.join(OUT, 'br-01.inline.svg'), inline(br01(), 'br01'));
console.log('wrote inline versions');
