// Draws the project cards, the stack cross-section and the doorbell panel.
// Run by hand after changing a screenshot or a label: node scripts/sections.mjs
import { themes, svg, save, jpg, esc, n } from './lib.mjs';

const t = (cls, x, y, size, fill, s, extra = '') => `<text class="${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;

// Two images sit side by side at 50% each. The gutter lives inside the drawing, so both outer edges line up.
const half = (h, title, css, body, i) => svg(424, h, title, css, i % 2 ? `<g transform="translate(12)">${body}</g>` : body);

const projects = [
  ['dokan', 'Dokan Mazad', 'Cars from Korean auctions, shipped worldwide'],
  ['drivapi', 'DrivAPI', 'A ready-made car site under the dealer’s name'],
  ['rukn', 'RUKN TECH', 'My software studio in Istanbul'],
  ['turyed', 'TURYED', 'Home of the Yemeni community in Turkey'],
  ['torel', 'Torel', 'Web push notifications for publishers'],
  ['travel', 'Skyline Travel', 'Tours, cars and stays, booked online'],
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

const floors = [
  ['3', 'Interface', ['React', 'Next.js', 'React Native', 'Tailwind CSS']],
  ['2', 'Services', ['TypeScript', 'Node.js', 'NestJS', 'Laravel']],
  ['1', 'Data', ['PostgreSQL', 'Redis', 'MongoDB', 'Prisma']],
  ['0', 'Shipping', ['Docker', 'Linux', 'Nginx', 'GitHub Actions']],
];
// Furniture drawn from the left-bottom corner of a room. s = stroke, a = light, d = dark fill.
const furniture = [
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
    b += `<g class="r" style="animation-delay:${n(0.5 + (3 - i) * 0.45)}s"><path d="M${lx - 6} ${y + slab + 15}h12L${lx + cone} ${floor}H${lx - cone}z" fill="${c.lit[0]}" fill-opacity=".17"/><path d="M${lx - 9} ${y + slab + 16}l4 -7h10l4 7z" fill="${c.lit[0]}"/></g><path d="M${lx} ${y + slab}v9" stroke="${c.edge}" stroke-width="1.500"/>`;
    b += `<g transform="translate(${lx - 56} ${floor - 1})${mobile ? ' ' : ''}" fill="none" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">${furniture[i](c.furn, c.accentInk, c.room)}</g>`;
    if (mobile) {
      b += t('t', 14, y + slab + 26, 16, c.muted, name);
      b += t('d', 14, y + slab + 58, 21, c.ink, [tech[0], i ? tech[1] : tech[2]].join('   '), 'xml:space="preserve"') + t('d', 14, y + slab + 88, 21, c.ink, [i ? tech[2] : tech[1], tech[3]].join('   '), 'xml:space="preserve"');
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
  projects.forEach((p, i) => save(`work-${p[0]}-${sfx}`, card(p, c, i, mobile)));
  save(`stack-${sfx}`, stack(c, mobile));
  bells.forEach((b, i) => save(`bell-${b[0]}-${sfx}`, bell(b, c, i, mobile)));
}
