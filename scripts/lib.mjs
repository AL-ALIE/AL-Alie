// Shared palette, fonts and helpers. No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(here, '..');

export const themes = {
  dark: {
    ink: '#f0f3f6', muted: '#9ba7b4', line: '#313c4c', body: ['#1b2534', '#202b3c', '#263246'], edge: '#3a4a62',
    unlit: '#2e3b50', lit: ['#ffc24a', '#ffd684', '#f5a92f'], quay: '#161f2c', quayInk: '#9ba7b4', room: '#19222f',
    water: 0.42, trim: '#8796aa', furn: '#8796aa', accentInk: '#ffc24a', plate: '#19222f',
  },
  light: {
    ink: '#141d2b', muted: '#56616f', line: '#c9d0d9', body: ['#1c2a3f', '#22324a', '#2a3b55'], edge: '#46597a',
    unlit: '#3a4c68', lit: ['#ffc24a', '#ffd684', '#ffb02e'], quay: '#141d2b', quayInk: '#c3ccd8', room: '#f3f5f8',
    water: 0.26, trim: '#b9c4d3', furn: '#6d7c92', accentInk: '#c46a00', plate: '#f3f5f8',
  },
};

const b64 = (p) => readFileSync(join(here, p)).toString('base64');
export const fonts = `@font-face{font-family:D;src:url(data:font/woff2;base64,${b64('fonts/display.woff2')})}`
  + `@font-face{font-family:T;src:url(data:font/woff2;base64,${b64('fonts/text.woff2')})}`
  + `.d{font-family:D,ui-sans-serif,system-ui,sans-serif;font-weight:700}.t{font-family:T,ui-sans-serif,system-ui,sans-serif;font-weight:500}`;
export const jpg = (name) => `data:image/jpeg;base64,${b64(`shots/${name}.jpg`)}`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const n = (v) => +v.toFixed(2);

export function svg(w, h, title, css, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">`
    + `<title>${esc(title)}</title><style>${fonts}${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>\n`;
}
export function save(name, content) {
  mkdirSync(join(ROOT, 'assets'), { recursive: true });
  writeFileSync(join(ROOT, 'assets', name), content);
}
