// Draws the project cards, the stack cross-section and the doorbell panel.
// Run by hand after changing a screenshot or a label: node scripts/sections.mjs
import { themes, svg, save, jpg, esc, n } from './lib.mjs';

const t = (cls, x, y, size, fill, s, extra = '') => `<text class="${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;

// Two images sit side by side at 50% each. The gutter lives inside the drawing, so both outer edges line up.
const half = (h, title, css, body, i) => svg(424, h, title, css, i % 2 ? `<g transform="translate(12)">${body}</g>` : body);

const live = [
  ['rezolve', 'Rezolve', 'Debt settlement without a single call'],
  ['drivapi', 'DrivAPI', 'A ready-made car site under the dealer’s name'],
  ['mahriah', 'Al Mahriah', 'News site and live stream of a TV channel'],
  ['turyed', 'TURYED', 'Home of the Yemeni community in Turkey'],
];
// Unreleased work. Products whose name is not settled are shown by what they do.
const building = [
  ['laafta', 'Laafta', 'Arabic design studio, files stay editable'],
  ['kayan', 'Kayan', 'A company staffed by AI, run from one office'],
  ['pay', 'Payment gateway', 'One checkout for Yemen’s wallets, in sandbox'],
  ['school', 'School platform', 'Management system for Saudi schools'],
  ['circuit', 'Circuit teacher', 'Type an idea, get a working 3D circuit'],
  ['radar', 'Video radar', 'Spots the video taking off in your niche'],
];

// Each project is a window you look through: frame, mullion-free glass, and a sill that throws light.
function card([key, name, line], c, i, mobile) {
  const W = 412, gh = 232, H = mobile ? 312 : 316;
  const body = `<defs><clipPath id="g"><rect x="7" y="7" width="398" height="${gh - 8}" rx="3"/></clipPath></defs>`
    + `<rect x=".5" y=".5" width="411" height="${gh + 5}" rx="7" fill="${c.body[1]}" stroke="${c.edge}"/>`
    + `<image href="${jpg(key)}" x="7" y="7" width="398" height="224" preserveAspectRatio="xMidYMin slice" clip-path="url(#g)"/>`
    + `<path d="M0 ${gh + 5}h412v8H0z" fill="${c.edge}"/><path d="M0 ${gh + 5}h412v2.500H0z" fill="${c.lit[0]}"/>`
    + (mobile ? t('d', 2, 292, 38, c.ink, name, 'letter-spacing="-.8"') : t('d', 2, 278, 23, c.ink, name, 'letter-spacing="-.4"') + t('t', 2, 303, 16.5, c.muted, line));
  return half(H, `${name}: ${line}`, '', body, i);
}

// The lead: one wide window, the phone app leaning on it, and what the system is made of.
function lead(c, mobile) {
  const parts = [['Storefront', 'Arabic, English and Russian'], ['Customer app', 'On the App Store and Google Play'], ['Staff admin and app', 'Orders, invoices, WhatsApp, calls'], ['API and MCP server', 'For partners and AI agents']];
  const w = mobile ? 400 : 560, gh = Math.round((w - 14) * 9 / 16), pw = mobile ? 78 : 120, ph = Math.round(pw * 2.169), px = w - pw - (mobile ? 16 : 26), py = gh + 14 - ph + (mobile ? 22 : 30);
  const win = `<defs><clipPath id="g"><rect x="7" y="7" width="${w - 14}" height="${gh}" rx="3"/></clipPath><clipPath id="q"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${pw * 0.13}"/></clipPath></defs>`
    + `<rect x=".5" y=".5" width="${w - 1}" height="${gh + 13}" rx="7" fill="${c.body[1]}" stroke="${c.edge}"/><image href="${jpg('lead')}" x="7" y="7" width="${w - 14}" height="${gh}" preserveAspectRatio="xMidYMin slice" clip-path="url(#g)"/>`
    + `<path d="M0 ${gh + 13}h${w}v8H0z" fill="${c.edge}"/><path d="M0 ${gh + 13}h${w}v2.500H0z" fill="${c.lit[0]}"/>`
    + `<rect x="${px - 4}" y="${py - 4}" width="${pw + 8}" height="${ph + 8}" rx="${pw * 0.16}" fill="#0b0f16" stroke="${c.edge}" stroke-width="1.500"/><image href="${jpg('phone')}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMin slice" clip-path="url(#q)"/>`;
  let b = win;
  if (mobile) {
    const y0 = gh + 74;
    b += t('d', 0, y0, 34, c.ink, 'Dokan Mazad', 'letter-spacing="-.7"') + t('t', 0, y0 + 30, 17, c.muted, 'Cars from Korean auctions, shipped worldwide');
    parts.forEach(([a, x], i) => { const y = y0 + 66 + i * 50; b += `<path d="M0 ${y - 18}h400" stroke="${c.line}"/>` + t('d', 0, y + 6, 18, c.ink, a) + t('t', 0, y + 26, 15.5, c.muted, x); });
    return svg(400, y0 + 262, 'Dokan Mazad: cars from Korean auctions, shipped worldwide', '', b);
  }
  const x = 592;
  b += t('d', x, 34, 33, c.ink, 'Dokan Mazad', 'letter-spacing="-.7"') + t('t', x, 62, 16, c.muted, 'Cars from Korean auctions,') + t('t', x, 83, 16, c.muted, 'shipped worldwide');
  parts.forEach(([a, v], i) => { const y = 126 + i * 57; b += `<path d="M${x} ${y - 20}H840" stroke="${c.line}"/>` + t('d', x, y + 3, 17.5, c.ink, a) + t('t', x, y + 24, 14.5, c.muted, v); });
  return svg(840, 368, 'Dokan Mazad: cars from Korean auctions, shipped worldwide', '', b);
}

// Unfinished work still hangs from the crane.
function hoist([key, name, line], c, i, mobile) {
  const top = 46, gh = 224, H = mobile ? 352 : 358;
  const body = `<defs><clipPath id="g"><rect x="7" y="${top + 7}" width="398" height="${gh}" rx="3"/></clipPath></defs>`
    + `<path d="M206 0V10M206 22L28 ${top}M206 22L384 ${top}" stroke="${c.accentInk}" stroke-width="1.500" fill="none"/><path d="M200 10h12v7h-12z" fill="${c.accentInk}"/><path d="M206 17v3a4 4 0 1 1-4 4" stroke="${c.accentInk}" stroke-width="2" fill="none"/>`
    + `<rect x=".75" y="${top}" width="410.500" height="${gh + 14}" rx="4" fill="${c.body[1]}" stroke="${c.edge}" stroke-width="1.500"/><g fill="${c.accentInk}"><circle cx="28" cy="${top}" r="3.500"/><circle cx="384" cy="${top}" r="3.500"/></g>`
    + `<image href="${jpg(key)}" x="7" y="${top + 7}" width="398" height="${gh}" preserveAspectRatio="xMidYMin slice" clip-path="url(#g)"/>`
    + (mobile ? t('d', 2, 332, 35, c.ink, name, 'letter-spacing="-.8"') : t('d', 2, 317, 23, c.ink, name, 'letter-spacing="-.4"') + t('t', 2, 342, 16.5, c.muted, line));
  return half(H, `${name}: ${line}`, '', body, i);
}

// The route. Dates are from my public LinkedIn; the houses only show the order, not a quantity.
const stops = [['2017', 'Accounting student', 'Sana’a University'], ['2022', 'Coding bootcamp', 'YouThink Academy'], ['2023', 'Full-stack developer', 'Meshdp'], ['2023', 'Team leader', 'Skyline Holding'], ['2025', 'CTO', 'Dokan Mazad']];
function house(x, base, i, c) {
  const cols = [3, 3, 4, 4, 5][i], rows = [2, 3, 4, 6, 8][i], p = 11, q = 14, w = cols * p + 8, h = rows * q + 10, y = base - h;
  let b = `<path d="M${x} ${base}V${y}h${w}V${base}z" fill="${c.body[i % 3]}"/>`;
  if (i < 3) { for (let k = 0; k <= cols; k++) b += `<path d="M${n(x + k * (w - 5) / cols)} ${y}v-4h5v4z" fill="${c.body[i % 3]}"/>`; b += `<path d="M${x + 2} ${y + 4}h${w - 4}" stroke="${c.trim}" stroke-width="1.500" stroke-dasharray="3 2"/>`; }
  else b += `<path d="M${x + w / 2} ${y}v-16M${x + w / 2 - 9} ${y}v-6h18v6" stroke="${c.edge}" stroke-width="1.500" fill="${c.body[i % 3]}"/>`;
  let d = '';
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const wx = n(x + 4 + k * p + 2), wy = y + 9 + r * q; d += i < 3 ? `M${wx} ${wy + 9}v-5.500a3.500 3.500 0 0 1 7 0v5.500z` : `M${wx} ${wy}h7v9h-7z`; }
  return b + `<path class="r" style="animation-delay:${n(0.4 + i * 0.5)}s" d="${d}" fill="${c.lit[0]}"/>`;
}
function route(c, mobile) {
  const css = '.r{animation:r .6s linear both}@keyframes r{from{opacity:0}30%{opacity:.9}45%{opacity:.2}}.m{animation:m 26s ease-in-out infinite alternate}@keyframes m{to{transform:translateX(690px)}}';
  const label = 'My route: ' + stops.map((s) => s.join(', ')).join('. ') + '.';
  if (mobile) {
    let b = `<path d="M96 58V${58 + 4 * 150}" stroke="${c.edge}" stroke-width="4"/>`;
    stops.forEach(([y, a, o], i) => { const cy = 48 + i * 150; b += `<path d="M0 ${cy + 40}h78" stroke="${c.edge}" stroke-width="3"/>` + `<g transform="translate(${i === 4 ? 0 : 6} 0) scale(1)">${house(i === 4 ? 6 : 10, cy + 38, Math.min(i, 4), c)}</g>`
      + `<circle cx="96" cy="${cy + 10}" r="8" fill="${i === 4 ? c.lit[0] : c.room}" stroke="${i === 4 ? c.lit[0] : c.accentInk}" stroke-width="3"/>` + t('t', 122, cy - 8, 16, c.muted, y) + t('d', 122, cy + 17, 22, c.ink, a) + t('t', 122, cy + 40, 16.5, c.muted, o); });
    return svg(400, 48 + 4 * 150 + 52, label, css, b);
  }
  const base = 142, step = 172;
  let b = `<path d="M0 ${base}h840v4H0z" fill="${c.edge}"/>`;
  stops.forEach(([y, a, o], i) => { const x = i * step; b += house(x + 24, base, i, c)
    + `<circle cx="${x + 8}" cy="${base + 2}" r="7" fill="${i === 4 ? c.lit[0] : c.room}" stroke="${i === 4 ? c.lit[0] : c.accentInk}" stroke-width="3"/>`
    + t('d', x, base + 38, 22, c.ink, y) + t('t', x, base + 62, 15.5, c.ink, a) + t('t', x, base + 83, 14.5, c.muted, o); });
  b += `<g class="m"><path d="M66 ${base - 17}h46a4 4 0 0 1 4 4v9H62v-9a4 4 0 0 1 4-4z" fill="${c.accentInk}"/><path d="M67 ${base - 13}h9v5h-9zM79 ${base - 13}h9v5h-9zM91 ${base - 13}h9v5h-9zM103 ${base - 13}h8v5h-8z" fill="${c.room}"/><path d="M89 ${base - 17}v-5M83 ${base - 22}h12" stroke="${c.accentInk}" stroke-width="1.300"/><circle cx="73" cy="${base - 2}" r="2.500" fill="${c.accentInk}"/><circle cx="105" cy="${base - 2}" r="2.500" fill="${c.accentInk}"/></g>`;
  return svg(840, base + 92, label, css, b);
}

const floors = [
  ['4', 'AI', ['Agents', 'Evals', 'MCP servers', 'Claude API']],
  ['3', 'Interface', ['React', 'Next.js', 'React Native', 'Flutter']],
  ['2', 'Services', ['TypeScript', 'NestJS', 'Python', 'Laravel']],
  ['1', 'Data', ['PostgreSQL', 'Redis', 'Prisma', 'Drizzle']],
  ['0', 'Shipping', ['Docker', 'Linux', 'Cloudflare', 'GitHub Actions']],
];
// Furniture drawn from the left-bottom corner of a room. s = stroke, a = light, d = dark fill.
const furniture = [
  (s, a, d) => `<path d="M4 -58h100v42H4zM20 -16L12 0M88 -16L96 0" stroke="${s}" fill="${d}"/><path d="M22 -37L46 -48M22 -37L46 -26M46 -48L70 -37M46 -26L70 -37M70 -37h16" stroke="${s}"/><g fill="${a}" stroke="none"><circle cx="22" cy="-37" r="4"/><circle class="k" cx="46" cy="-48" r="4"/><circle class="k k1" cx="46" cy="-26" r="4"/><circle class="k k2" cx="70" cy="-37" r="4"/><circle cx="87" cy="-37" r="4"/></g>`,
  (s, a, d) => `<path d="M6 0V-22H74V0M0 -22H80" stroke="${s}"/><path d="M22 -52h36v24H22zM40 -28v6" stroke="${s}" fill="${d}"/><path d="M27 -46h15M27 -41h22M27 -36h11" stroke="${a}"/><path d="M96 0v-15M88 -15h17M88 0v-15M105 0v-15M105 -15v-20" stroke="${s}"/>`,
  (s, a, d) => [0, 38, 76].map((x, k) => `<path d="M${x} 0v-54h30V0z" stroke="${s}" fill="${d}"/><path d="M${x + 5} -45h20M${x + 5} -36h20M${x + 5} -27h20M${x + 5} -18h20M${x + 5} -9h20" stroke="${s}" stroke-opacity=".6"/><path class="k k${k}" d="M${x + 5} -45h5M${x + 5} -27h8M${x + 5} -9h4" stroke="${a}" stroke-width="2.400"/>`).join(''),
  (s, a, d) => [0, 56].map((x, k) => `<path d="M${x} -44v38a22 6 0 0 0 44 0v-38" stroke="${s}" fill="${d}"/><ellipse cx="${x + 22}" cy="-44" rx="22" ry="6" stroke="${k ? s : a}" fill="${d}"/><path d="M${x} -31a22 6 0 0 0 44 0M${x} -18a22 6 0 0 0 44 0" stroke="${s}"/>`).join(''),
  (s, a, d) => `<path d="M0 -10h62v-34H0zM62 -10h32v-17l-9 -12H62z" stroke="${s}" fill="${d}"/><path d="M68 -33h14l6 8H68z" stroke="${a}"/><path d="M12 -44v34M25 -44v34M38 -44v34M50 -44v34" stroke="${s}" stroke-opacity=".6"/><circle cx="15" cy="-7" r="7" stroke="${s}" fill="${d}"/><circle cx="78" cy="-7" r="7" stroke="${s}" fill="${d}"/>`,
];
function stack(c, mobile) {
  const W = mobile ? 400 : 840, fh = mobile ? 116 : 78, top = 34, slab = 7, left = mobile ? 0 : 128;
  const H = top + floors.length * (fh + slab) + 12;
  let b = '';
  const bw = W - left;
  b += `<path d="M${left + 14} ${top}v-14h${mobile ? 60 : 84}v14M${left + 34} ${top - 14}v-7M${left + 24} ${top - 31}a10 10 0 0 0 17 9zM${W - 90} ${top}v-20h44v20" stroke="${c.edge}" fill="none" stroke-width="1.500"/>`;
  floors.forEach(([lvl, name, tech], i) => {
    const y = top + i * (fh + slab), floor = y + slab + fh;
    b += `<path d="M${left} ${y}h${bw}v${slab}H${left}z" fill="${c.edge}"/><path d="M${left} ${y + slab}h${bw}v${fh}H${left}z" fill="${c.room}"/>`;
    const lx = W - (mobile ? 74 : 92), cone = mobile ? 62 : 84;
    b += `<g class="r" style="animation-delay:${n(0.5 + (floors.length - 1 - i) * 0.45)}s"><path d="M${lx - 6} ${y + slab + 15}h12L${lx + cone} ${floor}H${lx - cone}z" fill="${c.lit[0]}" fill-opacity=".17"/><path d="M${lx - 9} ${y + slab + 16}l4 -7h10l4 7z" fill="${c.lit[0]}"/></g><path d="M${lx} ${y + slab}v9" stroke="${c.edge}" stroke-width="1.500"/>`;
    b += `<g transform="translate(${lx - 56} ${floor - 1})${mobile ? ' ' : ''}" fill="none" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">${furniture[i](c.furn, c.accentInk, c.room)}</g>`;
    if (mobile) {
      b += t('t', 14, y + slab + 26, 16, c.muted, name);
      b += t('d', 14, y + slab + 58, 21, c.ink, [tech[0], i % 4 ? tech[1] : tech[2]].join('   '), 'xml:space="preserve"') + t('d', 14, y + slab + 88, 21, c.ink, [i % 4 ? tech[2] : tech[1], tech[3]].join('   '), 'xml:space="preserve"');
    } else {
      // Level marks, as an architect writes them on a section.
      b += `<path d="M0 ${floor}H${left - 10}" stroke="${c.line}"/><path d="M${left - 24} ${floor - 9}h12l-6 8z" fill="${c.accentInk}"/>`;
      b += t('d', 0, floor - 30, 17, c.ink, name) + t('t', 0, floor - 10, 14, c.muted, `Level ${lvl}`);
      const xs = [22, 146, 262, 404];
      tech.forEach((s, k) => { b += t('d', left + xs[k], y + slab + fh / 2 + 7.5, 20, c.ink, s, 'letter-spacing="-.3"'); });
    }
  });
  const gy = top + floors.length * (fh + slab);
  b += `<path d="M${left} ${top}V${gy}M${W} ${top}V${gy}" stroke="${c.edge}" stroke-width="6"/><path d="M0 ${gy}h${W}v7H0z" fill="${c.edge}"/>`;
  const css = `.r{animation:r .6s linear both}@keyframes r{from{opacity:0}30%{opacity:.9}45%{opacity:.2}}.k{animation:k 1.700s steps(1) infinite}.k1{animation-duration:2.300s}.k2{animation-duration:1.300s}@keyframes k{50%{opacity:.25}}`;
  return svg(W, H, 'The stack, floor by floor. ' + floors.map(([, a, x]) => `${a}: ${x.join(', ')}`).join('. ') + '.', css, b);
}

const bells = [
  ['email', 'Email', 'alaliee.github@gmail.com'],
  ['linkedin', 'LinkedIn', 'in/mohammedalalie'],
  ['studio', 'Studio', 'rukntech.net'],
  ['instagram', 'Instagram', '@alaliee'],
];
function bell([, label, value], c, i, mobile) {
  const W = 412, H = mobile ? 120 : 76, by = H / 2, r = mobile ? 24 : 15, bx = W - (mobile ? 44 : 36);
  const small = mobile && value.length > 17;
  const body = `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="8" fill="${c.plate}" stroke="${c.edge}" stroke-width="1.500"/>`
    + `<g fill="${c.edge}"><circle cx="10" cy="10" r="2"/><circle cx="10" cy="${H - 10}" r="2"/><circle cx="${W - 10}" cy="10" r="2"/><circle cx="${W - 10}" cy="${H - 10}" r="2"/></g>`
    + (mobile ? t('t', 24, 47, 28, c.muted, label) + t('d', 24, 88, small ? 24 : 32, c.ink, value, 'letter-spacing="-.4"')
      : t('t', 24, 31, 14.5, c.muted, label) + t('d', 24, 56, 20, c.ink, value, 'letter-spacing="-.2"'))
    + `<circle cx="${bx}" cy="${by}" r="${r + 4}" fill="none" stroke="${c.edge}" stroke-width="1.500"/><circle cx="${bx}" cy="${by}" r="${r}" fill="${c.lit[0]}"/><circle class="g" style="animation-delay:${i * 1.2}s" cx="${bx}" cy="${by}" r="${r}" fill="#fff3d6"/>`;
  return half(H, `${label}: ${value}`, '.g{opacity:0;animation:g 4.800s infinite}@keyframes g{0%,18%{opacity:0}6%{opacity:.75}}', body, i);
}

for (const [name, c] of Object.entries(themes)) for (const mobile of [false, true]) {
  const sfx = `${name}${mobile ? '-mobile' : ''}.svg`;
  save(`lead-${sfx}`, lead(c, mobile));
  live.forEach((p, i) => save(`work-${p[0]}-${sfx}`, card(p, c, i, mobile)));
  building.forEach((p, i) => save(`build-${p[0]}-${sfx}`, hoist(p, c, i, mobile)));
  save(`route-${sfx}`, route(c, mobile));
  save(`stack-${sfx}`, stack(c, mobile));
  bells.forEach((b, i) => save(`bell-${b[0]}-${sfx}`, bell(b, c, i, mobile)));
}
