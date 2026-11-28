/**
 * Download brand logo SVG assets from the Simple Icons npm package.
 * These are standardized brand marks, not guaranteed to be official press-kit files.
 * Run: npm install && npm run download:brand-logos
 */
import fs from 'node:fs';
import path from 'node:path';
import * as simpleIcons from 'simple-icons';

const outputDir = path.resolve('public/images/brands');
fs.mkdirSync(outputDir, { recursive: true });

const brands = [
  ['3M','3m',['3m']],
  ['MSA','msa',['msa-safety','msa']],
  ['PORTWEST','portwest',['portwest']],
  ['DUPONT','dupont',['dupont']],
  ['DELTAPLUS','deltaplus',['deltaplus']],
  ['JSP','jsp',['jsp']],
  ['Dräger','drager',['dräger','draeger','drager']],
  ['Ansell','ansell',['ansell']],
  ['uvex','uvex',['uvex']],
  ['MICROGARD','microgard',['microgard']],
  ['BAYMRO','baymro',['baymro']],
  ['Lakeland','lakeland',['lakeland']],
  ['New Pig','new-pig',['new-pig']],
  ['WELDAS','weldas',['weldas']],
  ['Honeywell','honeywell',['honeywell']],
  ['BLUE EAGLE','blue-eagle',['blue-eagle']],
  ['BW Technologies','bw-technologies',['bw-technologies']],
  ['BRADY','brady',['brady']],
  ['AMMEX','ammex',['ammex']],
  ['Bullard','bullard',['bullard']],
  ['Kimberly-Clark','kimberly-clark',['kimberly-clark']],
  ['MOLDEX','moldex',['moldex']],
  ['Master Lock','master-lock',['master-lock']],
  ['Medicom','medicom',['medicom']],
  ['Spasciani','spasciani',['spasciani']],
  ['Kabelmetal Indonesia','kabelmetal-indonesia',['kabelmetal-indonesia']],
  ['Kabelindo','kabelindo',['kabelindo']],
  ['SUPREME','supreme',['supreme']],
  ['JEMBO','jembo',['jembo']],
  ['Schneider Electric','schneider-electric',['schneider-electric']],
  ['ABB','abb',['abb']],
  ['Legrand','legrand',['legrand']],
  ['SIEMENS','siemens',['siemens']],
  ['PHILIPS','philips',['philips']],
  ['OSRAM','osram',['osram']],
  ['Panasonic','panasonic',['panasonic']],
  ['EATON','eaton',['eaton']],
  ['HAVELLS','havells',['havells']],
  ['Mitsubishi Electric','mitsubishi-electric',['mitsubishi']],
  ['DELTA','delta',['delta']],
  ['PRYSMIAN','prysmian',['prysmian']],
  ['Nexans','nexans',['nexans']],
  ['TRIDONIC','tridonic',['tridonic']],
  ['BOSCH','bosch',['bosch']],
  ['APC','apc',['apc']],
  ['ide','ide',['ide']],
  ['MikroTik','mikrotik',['mikrotik']],
  ['Autonics','autonics',['autonics']],
  ['Weidmüller','weidmuller',['weidmuller']],
];

const allIcons = Object.values(simpleIcons).filter(v => v && typeof v === 'object' && typeof v.title === 'string' && typeof v.path === 'string');
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const missing = [];
const downloaded = [];

for (const [name, filename, aliases] of brands) {
  const icon = allIcons.find(item =>
    aliases.some(alias => normalize(item.slug || '') === normalize(alias) || normalize(item.title) === normalize(alias))
  );
  if (!icon) {
    missing.push({ name, expectedFile: `${filename}.svg` });
    continue;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.source || '24 24'}" role="img" aria-label="${name}"><path fill="#${icon.hex || '111111'}" d="${icon.path}"/></svg>`;
  // Most Simple Icons use a 24x24 viewBox; preserve a valid square canvas.
  const normalizedSvg = svg.replace(/viewBox="0 0 24 24"/, 'viewBox="0 0 24 24"');
  fs.writeFileSync(path.join(outputDir, `${filename}.svg`), normalizedSvg);
  downloaded.push({ name, file: `${filename}.svg`, source: `simple-icons:${icon.slug}` });
}

fs.writeFileSync(path.join(outputDir, 'download-report.json'), JSON.stringify({
  note: 'Simple Icons package marks; verify brand usage permissions and official brand guidelines before publication.',
  totalBrands: brands.length,
  downloadedCount: downloaded.length,
  missingCount: missing.length,
  downloaded,
  missing
}, null, 2));
console.log(`Brand list: ${brands.length}`);
console.log(`SVG assets created: ${downloaded.length}`);
console.log(`Not found in Simple Icons package: ${missing.length}`);
if (missing.length) {
  console.log('Missing brands:');
  for (const item of missing) console.log(`- ${item.name} (${item.expectedFile})`);
}
