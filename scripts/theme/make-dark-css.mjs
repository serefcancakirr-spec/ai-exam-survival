// Stage 29C: writes src/theme/dark-colors.css, the dark-mode colour for every colour class used in the app.
// The light look (Stage 26 "Sakin turkuaz") is not changed: these rules apply only while <html> has the class "theme-dark".
// Colours are mapped in OKLCH by role: light surfaces become dark surfaces (cards stay a little lighter than the page),
// dark text becomes light text, light borders become dark borders; saturated buttons and the deep teal blocks keep their colour.
// Run after adding or changing colour classes:  node scripts/theme/make-dark-css.mjs   (stage29c-model checks the file is up to date)
// Options: --palette=teal|grey (default teal = teacher's choice A "Gece turkuazı"; grey was sample B), --scope=<extra root class>
// (used only for side-by-side samples), --out=<file> (stage29c-model writes a copy and compares).
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = join(ROOT, 'artifacts/ai-exam-survival/src');
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));

// ---------- colour maths (sRGB <-> OKLab/OKLCH) ----------
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
export function hexToRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
export function rgbToOklch([r, g, b]) {
  const [R, G, B] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(a, bb), ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360];
}
function oklchToRgb([L, C, H]) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const inGamut = (rgb) => rgb.every((c) => c >= -0.0005 && c <= 1.0005);
function oklchToHex([L, C, H]) {
  let c = C;
  let rgb = oklchToRgb([L, c, H]);
  while (!inGamut(rgb) && c > 0) {
    c = Math.max(0, c - 0.002);
    rgb = oklchToRgb([L, c, H]);
  }
  return `#${rgb.map((v) => Math.round(Math.min(1, Math.max(0, toGam(Math.min(1, Math.max(0, v))))) * 255).toString(16).padStart(2, '0')).join('')}`;
}

// ---------- the dark palettes ----------
const PALETTES = {
  // "Gece turkuazı": deep teal-navy surfaces, close to the light look.
  teal: { surface: 0.235, step: 0.3, surfaceChroma: (c) => Math.min(0.035, c * 1.1 + 0.014), surfaceHue: (h, c) => (c < 0.01 ? 205 : h) },
  // "Yumuşak gri": neutral dark grey surfaces, teal only in the accents.
  grey: { surface: 0.245, step: 0.3, surfaceChroma: (c) => (c > 0.035 ? c * 0.45 : 0.003), surfaceHue: (h) => h },
};

export function mapColor(hex, role, palette = PALETTES.teal) {
  const [L, C, H] = rgbToOklch(hexToRgb(hex));
  if (role === 'bg') {
    if (L >= 0.88) return oklchToHex([palette.surface + (L - 0.88) * palette.step, palette.surfaceChroma(C), palette.surfaceHue(H, C)]);
    if (L >= 0.6) return oklchToHex([0.34 + (L - 0.6) * 0.25, Math.min(C, 0.06) * 0.8, H]);
    return hex; // buttons, deep teal blocks, chart bars keep their colour
  }
  if (role === 'text') {
    if (L > 0.72) return hex; // already light (used on dark blocks)
    return oklchToHex([Math.min(0.94, 1.03 - L * 0.55), C * 0.85, H]);
  }
  if (role === 'border') {
    if (L >= 0.8) return oklchToHex([0.33 + (L - 0.8) * 0.25, Math.min(C, 0.03), C < 0.01 ? 205 : H]);
    if (L >= 0.6) return oklchToHex([0.5 + (L - 0.6) * 0.2, Math.min(C, 0.08), H]);
    return oklchToHex([Math.min(0.75, 0.45 + (0.6 - L) * 0.3), C, H]);
  }
  return hex; // ring, gradient, accent: accents keep their colour
}

// ---------- the classes used in the code ----------
const NAMED = { white: '#ffffff', black: '#000000', 'gray-50': '#f9fafb', 'gray-600': '#4b5563', 'gray-700': '#374151', 'gray-800': '#1f2937', 'gray-900': '#111827' };
const PROPS = {
  bg: ['bg', 'background-color'],
  text: ['text', 'color'],
  border: ['border', 'border-color'],
  'border-l': ['border', 'border-left-color'],
  'border-r': ['border', 'border-right-color'],
  'border-t': ['border', 'border-top-color'],
  'border-b': ['border', 'border-bottom-color'],
  ring: ['ring', '--tw-ring-color'],
  from: ['gradient', '--tw-gradient-from'],
  to: ['gradient', '--tw-gradient-to'],
  via: ['gradient', '--tw-gradient-via'],
  accent: ['accent', 'accent-color'],
};
const VARIANTS = { hover: ':hover', focus: ':focus', 'focus-visible': ':focus-visible', disabled: ':disabled', placeholder: '::placeholder' };

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx|ts)$/.test(name) ? [p] : [];
  });
}
export function findTokens() {
  const re = /(?<![\w-])((?:[a-z-]+:)*)(bg|text|border(?:-[lrtb])?|ring|from|to|via|accent)-(\[#[0-9a-fA-F]{3,8}\]|white|black|gray-(?:50|600|700|800|900))(?:\/(\d+))?(?![\w-])/g;
  const found = new Map();
  for (const f of files(SRC)) {
    if (f.includes('/theme/') || f.includes('/components/menti.tsx') || f.includes('/components/ui/')) continue;
    for (const m of readFileSync(f, 'utf8').matchAll(re)) found.set(m[0], m);
  }
  return [...found.values()].sort((a, b) => a[0].localeCompare(b[0]));
}
const esc = (s) => s.replace(/([^a-zA-Z0-9_-])/g, '\\$1');

export function buildCss(paletteName = 'teal', scope = '') {
  const palette = PALETTES[paletteName];
  const root = `:root.theme-dark${scope ? `.${scope}` : ''}`;
  const out = [];
  for (const m of findTokens()) {
    const [token, variantText, prop, value, alpha] = m;
    const variants = variantText.split(':').filter(Boolean);
    const [role, cssProp] = PROPS[prop];
    const hex = value.startsWith('[') ? value.slice(1, -1).toLowerCase() : NAMED[value];
    if (!hex) continue;
    if (prop === 'text' && hex === '#ffffff') continue; // white text stays white
    if (value === 'black') continue;
    let color = mapColor(hex, role, palette);
    if (color.toLowerCase() === hex && !alpha) continue;
    if (alpha) color = `color-mix(in oklab, ${color} ${alpha}%, transparent)`;
    let sel = `.${esc(token)}`;
    let media = '';
    for (const v of variants) {
      if (v === 'group-hover') sel = `.group:hover ${sel}`;
      else if (v === 'md') media = '@media (width >= 48rem)';
      else if (v === 'sm') media = '@media (width >= 40rem)';
      else if (VARIANTS[v]) sel += VARIANTS[v];
      else sel = null;
      if (sel === null) break;
    }
    if (!sel) continue;
    const rule = `${root} ${sel} { ${cssProp}: ${color}; }`;
    out.push(media ? `${media} { ${rule} }` : rule);
  }
  const page = mapColor('#f2f9f7', 'bg', palette);
  const text = mapColor('#1d4547', 'text', palette);
  return [
    `/* Generated by scripts/theme/make-dark-css.mjs (palette: ${paletteName}). Do not edit by hand. */`,
    `${root} { color-scheme: dark; }`,
    `${root} body { background-color: ${page}; color: ${text}; }`,
    `${root} ::selection { background: #1f6f69; color: #ffffff; }`,
    // Menti's speech bubble (menti.tsx keeps its own colours; only the bubble text and border follow the dark look).
    `${root} .menti-bubble { color: ${mapColor('#27305a', 'text', palette)}; border-color: ${mapColor('#dcdff0', 'border', palette)}; }`,
    `${root} .menti-bubble > span:first-child { border-color: ${mapColor('#dcdff0', 'border', palette)}; }`,
    ...out,
    '',
  ].join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const target = args.out ?? join(SRC, 'theme/dark-colors.css');
  const css = buildCss(args.palette ?? 'teal', args.scope ?? '');
  writeFileSync(target, css);
  console.log(`${target}: ${css.split('\n').length} lines`);
}
