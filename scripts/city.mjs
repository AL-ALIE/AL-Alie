// Draws the city in the header from the public contribution graph.
// One building = one month. One lit window = 10 contributions.
// Usage: node scripts/city.mjs            (reads github.com)
//        node scripts/city.mjs daily.json (reads [["2026-01-01", 12], ...])
import { readFileSync } from 'node:fs';
import { themes, svg, save, n } from './lib.mjs';

const USER = process.env.PROFILE_USER || 'AL-ALIE';
const FIRST_YEAR = 2022;
const PER_WINDOW = 10;

async function fetchDaily() {
  const out = [];
  for (let y = FIRST_YEAR; y <= new Date().getUTCFullYear(); y++) {
    const res = await fetch(`https://github.com/users/${USER}/contributions?from=${y}-01-01&to=${y}-12-31`, {
      headers: { 'X-Requested-With': 'XMLHttpRequest', 'User-Agent': 'profile-city' },
    });
    if (!res.ok) throw new Error(`contributions ${y}: HTTP ${res.status}`);
    const html = await res.text();
    const dates = {};
    for (const [td] of html.matchAll(/<td[^>]*>/g)) {
      const d = td.match(/data-date="([\d-]+)"/), id = td.match(/\sid="([^"]+)"/);
      if (d && id) dates[id[1]] = d[1];
    }
    let sum = 0;
    for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)/g)) {
      const c = m[2].trim().match(/^([\d,]+) contribution/);
      if (!dates[m[1]]) continue;
      const v = c ? +c[1].replace(/,/g, '') : 0;
      out.push([dates[m[1]], v]); sum += v;
    }
    // GitHub prints the year total itself. If the two disagree the page changed: stop, keep yesterday's city.
    const total = html.match(/([\d,]+)\s+contributions?\s+in/);
    if (!total || +total[1].replace(/,/g, '') !== sum) throw new Error(`contributions ${y}: parsed ${sum}, page says ${total?.[1]}`);
  }
  return out;
}

const daily = process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : await fetchDaily();
const now = process.env.CITY_NOW || new Date().toISOString().slice(0, 7);
const byMonth = {};
for (const [d, c] of daily) byMonth[d.slice(0, 7)] = (byMonth[d.slice(0, 7)] || 0) + c;
const months = Object.keys(byMonth).sort().filter((m) => m <= now);
while (months.length && !byMonth[months[0]]) months.shift();
const total = months.reduce((s, m) => s + byMonth[m], 0);
const totalText = total.toLocaleString('en-US');
const firstYear = months[0].slice(0, 4);

// Stable pseudo-random per month, so a building never changes its looks between runs.
const rnd = (seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return ((h >>> 0) % 10000) / 10000; }; };

function plan({ width, ground, py, slim, textRight, textBottom, top }) {
  const make = (px) => {
    let x = 0;
    const list = months.map((m) => {
      const r = rnd(m), count = byMonth[m], w = count ? Math.max(1, Math.round(count / PER_WINDOW)) : 0;
      let cols = w ? Math.max(1, Math.round(Math.sqrt(w / ((2 + r() * 1.5) * slim)))) : 1;
      const roof = r(), tone = Math.floor(r() * 3);
      const limit = () => (x < textRight + 14 ? textBottom + 16 : top);
      while (w && ground - (Math.ceil(w / cols) + 1) * py < limit()) cols++;
      const floors = Math.ceil(w / cols);
      const b = { m, w, cols, floors, roof, tone, x, width: cols * px + px * 0.9, r };
      x += b.width + px * (0.42 + r() * 0.35);
      return b;
    });
    return { list, end: x - px * 0.5 };
  };
  let px = 4.6;
  for (let i = 0; i < 40; i++) { const { end } = make(px); px *= 1 + (width / end - 1) * 0.8; }
  return { ...make(px), px };
}

function draw(theme, o) {
  const c = themes[theme], { W, H, ground, py, pad } = o;
  const { list, px } = plan({ width: W - pad * 2, ...o });
  const ww = n(px * 0.62), wh = n(py * 0.62);
  let bodies = '', trims = '', lights = '', sparks = '', years = '', lastYear = '';
  let tallest = list[0];
  const starts = list.filter((b, i) => !i || b.m.slice(0, 4) !== list[i - 1].m.slice(0, 4));
  const span = (yr) => { const k = starts.findIndex((b) => b.m.startsWith(yr)); return (starts[k + 1]?.x ?? W) - starts[k].x; };
  const label = (yr) => { const s = span(yr), z = o.yearSize; return s > z * 3 ? yr : s > z * 1.9 ? `’${yr.slice(2)}` : ''; };
  list.forEach((b, i) => {
    const x = n(b.x + pad), w = n(b.width), low = b.floors <= 7;
    const h = b.w ? n(b.floors * py + py * (low ? 1.1 : 0.9)) : 0, y = n(ground - h);
    b.sx = x; b.top = y;
    if (b.floors > tallest.floors) tallest = b;
    const yr = b.m.slice(0, 4);
    if (yr !== lastYear) {
      years += `<path d="M${x} ${ground}v20" stroke="${c.quayInk}" stroke-opacity=".5"/><text class="t" x="${n(x + 6)}" y="${ground + 14.5}" font-size="${o.yearSize}" fill="${c.quayInk}">${label(yr)}</text>`;
      lastYear = yr;
    }
    if (!b.w) { bodies += `<path d="M${x} ${ground}v-2.4h${w}v2.4z" fill="${c.body[0]}"/>`; return; }
    bodies += `<path d="M${x} ${ground}V${y}h${w}V${ground}z" fill="${c.body[b.tone]}"/>`;
    // Roofs. Low houses get the crenels and white plaster band of old Sana'a, tall ones masts and setbacks.
    if (low) {
      const teeth = Math.max(2, Math.round(w / 3.4)), s = w / (teeth * 2 - 1);
      let d = ''; for (let k = 0; k < teeth; k++) d += `M${n(x + k * 2 * s)} ${y}v-2h${n(s)}v2z`;
      bodies += `<path d="${d}" fill="${c.body[b.tone]}"/>`;
      trims += `<path d="M${n(x + 0.6)} ${n(y + 1.5)}H${n(x + w - 0.6)}" stroke="${c.trim}" stroke-width=".8" stroke-dasharray="1.4 .9"/>`;
    } else if (b.roof < 0.34) {
      const sw = n(w * 0.52), sx = n(x + w * 0.24);
      bodies += `<path d="M${sx} ${y}v-7h${sw}v7z" fill="${c.body[b.tone]}"/><path d="M${n(sx + sw / 2)} ${n(y - 7)}v-13" stroke="${c.edge}" stroke-width="1.1"/>`;
      b.mast = n(y - 20); b.mx = n(sx + sw / 2);
    } else if (b.roof < 0.6) {
      bodies += `<path d="M${x} ${y}l${w} ${n(-w * 0.28)}V${y}z" fill="${c.body[b.tone]}"/>`;
    } else if (b.roof < 0.8) {
      const r = n(w * 0.3), cx = n(x + w / 2);
      bodies += `<path d="M${n(cx - r)} ${y}a${r} ${r} 0 0 1 ${n(r * 2)} 0z" fill="${c.body[b.tone]}"/><path d="M${cx} ${n(y - r)}v-6" stroke="${c.edge}" stroke-width="1"/>`;
    } else {
      bodies += `<path d="M${n(x + w * 0.16)} ${y}v-5h${n(w * 0.26)}v5z" fill="${c.body[b.tone]}"/>`;
    }
    trims += `<path d="M${n(x + 0.4)} ${ground}V${y}" stroke="${c.edge}" stroke-width=".8" stroke-opacity=".8"/>`;
    // Windows: exactly b.w lit ones, the few spare cells of the grid stay dark.
    const cells = b.cols * b.floors, spare = new Set(), lit = ['', '', ''];
    while (spare.size < cells - b.w) spare.add(Math.floor(b.r() * cells));
    let dark = '';
    for (let k = 0; k < cells; k++) {
      const wx = n(x + px * 0.45 + (k % b.cols) * px + (px - ww) / 2);
      const wy = n(y + py * (low ? 0.75 : 0.5) + Math.floor(k / b.cols) * py + (py - wh) / 2);
      const r = n(ww / 2);
      const d = low ? `M${wx} ${n(wy + wh)}v${n(r - wh)}a${r} ${r} 0 0 1 ${ww} 0v${n(wh - r)}z` : `M${wx} ${wy}h${ww}v${wh}h-${ww}z`;
      if (spare.has(k)) dark += d;
      else if (b.r() < 0.02) sparks += `<path class="s" style="animation-delay:${n(5 + b.r() * 14)}s;animation-duration:${n(7 + b.r() * 9)}s" d="${d}" fill="${c.lit[1]}"/>`;
      else { const q = b.r(); lit[q < 0.55 ? 0 : q < 0.8 ? 1 : 2] += d; }
    }
    if (dark) bodies += `<path d="${dark}" fill="${c.unlit}"/>`;
    lights += `<g class="l" style="animation-delay:${n(0.3 + i * 0.065)}s">${lit.map((d, k) => (d ? `<path d="${d}" fill="${c.lit[k]}"/>` : '')).join('')}</g>`;
  });
  // This month is still being built, so it gets the crane.
  const last = list.at(-1), cx = n(Math.min(last.sx + last.width - 3, W - pad - 4));
  // The jib has to clear every roof it swings over, also on the first of the month when the new lot is empty.
  const jib = o.jib, under = list.filter((b) => b.w && b.sx + b.width > cx - jib);
  const ctop = n(Math.min(ground - 40, ...under.map((b) => b.top - (b.width < 30 ? 0 : 4))) - 26), tie = n(ctop - 9);
  const crane = `<g stroke="${c.accentInk}" fill="none" stroke-width="1.3"><path d="M${cx} ${n(last.top)}V${tie}M${n(cx - jib)} ${ctop}H${n(cx + 12)}M${cx} ${tie}L${n(cx - jib * 0.7)} ${ctop}M${cx} ${tie}L${n(cx + 11)} ${ctop}"/></g>`
    + `<path d="M${n(cx + 7)} ${ctop}h5v5h-5z" fill="${c.accentInk}"/>`
    + `<g class="h"><path d="M${n(cx - jib * 0.78)} ${ctop}v12" stroke="${c.accentInk}" stroke-width="1"/><path d="M${n(cx - jib * 0.78 - 3.5)} ${n(ctop + 12)}h7v4.5h-7z" fill="${c.accentInk}"/></g>`;
  const beacon = tallest.mast ? `<circle class="b" cx="${tallest.mx}" cy="${tallest.mast}" r="1.8" fill="#ff5a4f"/>`
    : `<path d="M${n(tallest.sx + tallest.width / 2)} ${tallest.top}v-16" stroke="${c.edge}" stroke-width="1.1"/><circle class="b" cx="${n(tallest.sx + tallest.width / 2)}" cy="${n(tallest.top - 17)}" r="1.8" fill="#ff5a4f"/>`;
  const shore = ground + 20, wd = o.water;
  const water = `<defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity="${c.water}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    + `<pattern id="p" width="46" height="5" patternUnits="userSpaceOnUse"><path d="M0 1.6h30M34 4.1h12" stroke="#000" stroke-width="1.1"/></pattern>`
    + `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="${shore}" width="${W}" height="${wd}"><path d="M0 ${shore}h${W}v${wd}H0z" fill="url(#f)"/><path class="w" d="M-46 ${shore}h${W + 92}v${wd}H-46z" fill="url(#p)"/></mask></defs>`
    + `<g mask="url(#m)"><use href="#c" transform="translate(0 ${n(shore + ground * 0.4)}) scale(1 -.4)"/></g>`;
  const fy = shore + wd * 0.56;
  const ferry = `<g class="f"><path d="M0 ${n(fy)}h34l-4 5.5H4z" fill="${c.body[2]}"/><path d="M5 ${n(fy)}v-4.500h22v4.500zM10 ${n(fy - 4.5)}v-3.500h11v3.500z" fill="${c.body[1]}" stroke="${c.edge}" stroke-width=".5"/><path d="M7 ${n(fy - 2.4)}h18" stroke="${c.lit[0]}" stroke-width="1.6" stroke-dasharray="2 1.4"/></g>`;
  const css = `.l{animation:on .5s linear both}@keyframes on{from{opacity:0}}.s{animation:s 9s infinite}@keyframes s{0%,62%{opacity:1}64%,88%{opacity:.12}90%{opacity:1}}`
    + `.b{animation:b 2.4s infinite}@keyframes b{0%,55%{opacity:1}65%,90%{opacity:.15}}.h{animation:h 16s ease-in-out infinite alternate}@keyframes h{to{transform:translateX(${n(jib * 0.55)}px)}}`
    + `.w{animation:w 7s linear infinite}@keyframes w{to{transform:translateX(46px)}}.f{animation:f 90s linear infinite}@keyframes f{from{transform:translateX(${n(W * 0.2)}px)}to{transform:translateX(${W + 40}px)}}`;
  const body = `<g id="c">${bodies}${trims}${lights}${sparks}</g>${crane}${beacon}`
    + `<path d="M0 ${ground}h${W}v20H0z" fill="${c.quay}"/>${years}${water}${ferry}${o.text(c)}`;
  return svg(W, H, `The code is private. The lights are on. A city drawn from ${totalText} GitHub contributions since ${firstYear}: each building is one month, each lit window is ${PER_WINDOW} contributions.`, css, body);
}

const t = (cls, x, y, size, fill, s, extra = '') => `<text class="${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
const wide = { W: 840, H: 436, ground: 326, py: 7.1, slim: 1.32, pad: 0, top: 40, textRight: 420, textBottom: 170, jib: 46, water: 58, yearSize: 12.5,
  text: (c) => t('d', 0, 44, 46, c.ink, 'The code is private.', 'letter-spacing="-1.1"') + t('d', 0, 94, 46, c.accentInk, 'The lights are on.', 'letter-spacing="-1.1"')
    + t('t', 0, 128, 16.5, c.muted, 'Mohammed Alalie, CTO at Dokan Mazad, Istanbul')
    + t('t', 0, 429, 14.5, c.muted, `<tspan fill="${c.ink}">${totalText} contributions</tspan> since ${firstYear}. Each building is a month, each lit window is ${PER_WINDOW}.`) };
const tall = { W: 400, H: 560, ground: 434, py: 5, slim: 3.1, pad: 0, top: 170, textRight: 250, textBottom: 170, jib: 30, water: 48, yearSize: 12,
  text: (c) => t('d', 0, 40, 39, c.ink, 'The code is private.', 'letter-spacing="-1"') + t('d', 0, 83, 39, c.accentInk, 'The lights are on.', 'letter-spacing="-1"')
    + t('t', 0, 116, 17, c.muted, 'Mohammed Alalie') + t('t', 0, 139, 17, c.muted, 'CTO at Dokan Mazad, Istanbul')
    + t('t', 0, 527, 16, c.ink, `${totalText} contributions since ${firstYear}`) + t('t', 0, 550, 16, c.muted, `A building is a month, a lit window is ${PER_WINDOW}.`) };
for (const theme of ['dark', 'light']) { save(`city-${theme}.svg`, draw(theme, wide)); save(`city-${theme}-mobile.svg`, draw(theme, tall)); }
console.log(`${total} contributions, ${months.length} months, ${months[0]} to ${months.at(-1)}`);
