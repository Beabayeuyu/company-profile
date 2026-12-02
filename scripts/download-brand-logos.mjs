/**
 * Build the local logo assets used by the "Nama-nama brand" section.
 *
 * - Brands that exist in the Simple Icons package keep their official monochrome
 *   mark (with a valid 0 0 24 24 viewBox).
 * - Every other brand receives a locally generated typographic wordmark SVG, so
 *   that all brand tiles always show an image instead of an empty box.
 *
 * Run: npm install && npm run download:brand-logos
 * Re-run whenever the brand list below changes.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as simpleIcons from 'simple-icons';

const outputDir = path.resolve('public/images/brands');
fs.mkdirSync(outputDir, { recursive: true });

/**
 * name    : label used for the SVG aria-label / metadata
 * file    : output file name (must match src/App.jsx)
 * slug    : Simple Icons slug, when the brand is available there
 * color   : accent hex used by the generated wordmark
 */
const brands = [
  { name: '3M', file: '3m.svg', slug: '3m', color: '#ff0000' },
  { name: 'MSA', file: 'msa.svg', color: '#e30613' },
  { name: 'PORTWEST', file: 'portwest.svg', color: '#c2410c' },
  { name: 'DUPONT', file: 'dupont.svg', color: '#e1251b' },
  { name: 'DELTAPLUS', file: 'deltaplus.svg', color: '#00539b' },
  { name: 'JSP', file: 'jsp.svg', color: '#e30613' },
  { name: 'Dräger', file: 'drager.svg', color: '#003c7e' },
  { name: 'Ansell', file: 'ansell.svg', color: '#00539b' },
  { name: 'uvex', file: 'uvex.svg', color: '#a16207' },
  { name: 'MICROGARD', file: 'microgard.svg', color: '#004b87' },
  { name: 'BAYMRO', file: 'baymro.svg', color: '#d9480f' },
  { name: 'Lakeland', file: 'lakeland.svg', color: '#00539b' },
  { name: 'New Pig', file: 'new-pig.svg', color: '#e6007e' },
  { name: 'WELDAS', file: 'weldas.svg', color: '#e30613' },
  { name: 'Honeywell', file: 'honeywell.svg', color: '#e2231a' },
  { name: 'BLUE EAGLE', file: 'blue-eagle.svg', color: '#1e4b9c' },
  { name: 'BW Technologies', file: 'bw-technologies.svg', color: '#e30613' },
  { name: 'BRADY', file: 'brady.svg', color: '#e4002b' },
  { name: 'AMMEX', file: 'ammex.svg', color: '#00539b' },
  { name: 'Bullard', file: 'bullard.svg', color: '#e4002b' },
  { name: 'Kimberly-Clark', file: 'kimberly-clark.svg', color: '#005eb8' },
  { name: 'MOLDEX', file: 'moldex.svg', color: '#00539b' },
  { name: 'Master Lock', file: 'master-lock.svg', color: '#e4002b' },
  { name: 'Medicom', file: 'medicom.svg', color: '#0072ce' },
  { name: 'Spasciani', file: 'spasciani.svg', color: '#003b71' },
  { name: 'Kabelmetal Indonesia', file: 'kabelmetal-indonesia.svg', color: '#e4002b' },
  { name: 'Kabelindo', file: 'kabelindo.svg', color: '#00539b' },
  { name: 'SUPREME', file: 'supreme.svg', color: '#e4002b' },
  { name: 'JEMBO', file: 'jembo.svg', color: '#00539b' },
  { name: 'Schneider Electric', file: 'schneider-electric.svg', slug: 'schneiderelectric', color: '#3dcd58' },
  { name: 'ABB', file: 'abb.svg', slug: 'abb', color: '#ff000f' },
  { name: 'Legrand', file: 'legrand.svg', color: '#ee1c25' },
  { name: 'SIEMENS', file: 'siemens.svg', slug: 'siemens', color: '#009999' },
  { name: 'PHILIPS', file: 'philips.svg', color: '#0b5ed7' },
  { name: 'OSRAM', file: 'osram.svg', color: '#0033a0' },
  { name: 'Panasonic', file: 'panasonic.svg', slug: 'panasonic', color: '#0b4ea2' },
  { name: 'EATON', file: 'eaton.svg', color: '#005eb8' },
  { name: 'HAVELLS', file: 'havells.svg', slug: 'havells', color: '#e4002b' },
  { name: 'Mitsubishi Electric', file: 'mitsubishi-electric.svg', slug: 'mitsubishi', color: '#e60012' },
  // Simple Icons ships the Delta Air Lines mark, not Delta Electronics, so this
  // brand is rendered as a typed wordmark instead of the wrong logo.
  { name: 'DELTA', file: 'delta.svg', color: '#e4002b' },
  { name: 'PRYSMIAN', file: 'prysmian.svg', color: '#00539b' },
  { name: 'Nexans', file: 'nexans.svg', color: '#00539b' },
  { name: 'TRIDONIC', file: 'tridonic.svg', color: '#0369a1' },
  { name: 'BOSCH', file: 'bosch.svg', slug: 'bosch', color: '#ea0016' },
  { name: 'APC', file: 'apc.svg', color: '#2e8b57' },
  { name: 'ide', file: 'ide.svg', color: '#e4002b' },
  { name: 'MikroTik', file: 'mikrotik.svg', slug: 'mikrotik', color: '#293b8f' },
  { name: 'Autonics', file: 'autonics.svg', color: '#00539b' },
  { name: 'Weidmüller', file: 'weidmuller.svg', color: '#b45309' },
];

const escapeXml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ------------------------------------------------------------------ */
/* Typographic wordmark generator                                      */
/* ------------------------------------------------------------------ */

const VIEW_W = 240;
const VIEW_H = 80;
const PAD = 14;
const USABLE_W = VIEW_W - PAD * 2; // 212
const AVG_GLYPH_W = 0.66;          // average advance width of a bold uppercase glyph
const MAX_FONT = 44;

/** Split a long brand name into at most two balanced lines. */
function splitLines(name) {
  if (name.length <= 13) return [name];

  if (name.includes(' ')) {
    const words = name.split(' ');
    let best = [name];
    let bestMax = Infinity;
    for (let i = 1; i < words.length; i++) {
      const lines = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
      const max = Math.max(...lines.map((line) => line.length));
      if (max < bestMax) {
        bestMax = max;
        best = lines;
      }
    }
    return best;
  }

  if (name.includes('-')) {
    const at = name.indexOf('-');
    return [name.slice(0, at + 1), name.slice(at + 1)];
  }

  return [name];
}

/** Build a clean, self-contained SVG wordmark for a brand. */
function buildWordmark(name, color) {
  const lines = splitLines(name);
  const longest = Math.max(...lines.map((line) => line.length));
  const fontSize = Math.min(MAX_FONT, USABLE_W / (longest * AVG_GLYPH_W));
  const lineGap = fontSize * 1.12;
  const firstY = VIEW_H / 2 - ((lines.length - 1) * lineGap) / 2;

  const rules = lines
    .map((line, index) => {
      const width = Math.min(USABLE_W, line.length * AVG_GLYPH_W * fontSize);
      return `<text x="${VIEW_W / 2}" y="${(firstY + index * lineGap).toFixed(2)}" ` +
        `text-anchor="middle" dominant-baseline="central" ` +
        `textLength="${width.toFixed(2)}" lengthAdjust="spacingAndGlyphs" ` +
        `font-family="Arial, Helvetica, sans-serif" font-weight="800" ` +
        `font-size="${fontSize.toFixed(2)}" letter-spacing="0.5" ` +
        `fill="${color}">${escapeXml(line)}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" ` +
    `role="img" aria-label="${escapeXml(name)}">` +
    `<title>${escapeXml(name)}</title>${rules}</svg>`;
}

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */

const iconsBySlug = new Map();
for (const icon of Object.values(simpleIcons)) {
  if (icon && typeof icon === 'object' && typeof icon.path === 'string' && icon.slug) {
    iconsBySlug.set(icon.slug.toLowerCase(), icon);
  }
}

const built = [];

for (const brand of brands) {
  const icon = brand.slug ? iconsBySlug.get(brand.slug.toLowerCase()) : undefined;
  let svg;
  let source;

  if (icon) {
    // Simple Icons uses a 24x24 canvas; `icon.source` is a guideline URL, not a size.
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-label="${escapeXml(brand.name)}">` +
      `<title>${escapeXml(brand.name)}</title>` +
      `<path fill="#${icon.hex || '111111'}" d="${icon.path}"/></svg>`;
    source = `simple-icons:${icon.slug}`;
  } else {
    svg = buildWordmark(brand.name, brand.color);
    source = 'local:wordmark';
  }

  fs.writeFileSync(path.join(outputDir, brand.file), svg);
  built.push({ name: brand.name, file: brand.file, source });
}

const manifest = {
  company_logo: 'bintang-mitra-safindo.png',
  brand_logo_files: brands.map((brand) => brand.file),
};
fs.writeFileSync(path.join(outputDir, 'brand-assets-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

fs.writeFileSync(
  path.join(outputDir, 'download-report.json'),
  `${JSON.stringify({
    note: 'Simple Icons marks are used where available; all other brands use a locally generated typographic wordmark. Verify brand usage permissions and official brand guidelines before publication.',
    totalBrands: brands.length,
    builtCount: built.length,
    simpleIconsCount: built.filter((item) => item.source.startsWith('simple-icons:')).length,
    wordmarkCount: built.filter((item) => item.source === 'local:wordmark').length,
    assets: built,
  }, null, 2)}\n`,
);

console.log(`Brands: ${brands.length}`);
console.log(`SVG files written: ${built.length}`);
console.log(`Simple Icons marks: ${built.filter((item) => item.source.startsWith('simple-icons:')).length}`);
console.log(`Generated wordmarks: ${built.filter((item) => item.source === 'local:wordmark').length}`);
