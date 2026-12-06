// Builds page.html from page.template.html: draws the dot-matrix world map and
// its numbered pins as inline SVG, so the page needs no network at render time.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const W = 390;
const H = 150;
const LAT_TOP = 74;
const LAT_BOTTOM = -56;

// Rough coastlines in [longitude, latitude], good enough for a locator map.
const LAND = [
  // North America
  [[-168,66],[-160,71],[-140,70],[-125,71],[-110,73],[-95,73],[-82,70],[-64,61],[-56,51],[-66,45],[-70,42],[-75,36],[-80,31],[-81,25],[-90,29],[-97,26],[-105,20],[-115,30],[-124,40],[-125,48],[-135,58],[-150,60],[-168,66]],
  // Central America
  [[-105,20],[-95,18],[-88,21],[-83,8],[-77,8],[-79,15],[-86,16],[-92,15],[-105,20]],
  // South America
  [[-81,8],[-72,12],[-60,11],[-50,0],[-35,-6],[-38,-16],[-48,-26],[-58,-35],[-66,-45],[-72,-54],[-75,-45],[-70,-30],[-78,-10],[-81,8]],
  // Europe
  [[-10,36],[-9,44],[0,49],[-5,58],[-10,64],[5,70],[20,71],[30,70],[40,66],[40,55],[30,45],[20,40],[10,38],[0,36],[-10,36]],
  // British Isles
  [[-6,50],[-3,58],[0,54],[-5,50]],
  // Iceland
  [[-24,65],[-14,66],[-14,63],[-24,65]],
  // Africa
  [[-17,15],[-16,21],[-5,31],[10,37],[25,32],[34,31],[43,12],[51,12],[42,-2],[40,-15],[35,-28],[26,-34],[18,-35],[12,-18],[9,4],[-8,5],[-17,15]],
  // Arabia
  [[35,30],[48,30],[57,25],[59,22],[52,15],[45,13],[40,17],[35,30]],
  // Asia
  [[30,45],[45,45],[60,42],[70,38],[80,32],[88,28],[97,22],[105,20],[110,10],[118,15],[122,25],[130,43],[142,48],[150,60],[170,62],[180,66],[180,72],[60,75],[30,70],[30,45]],
  // India
  [[68,24],[72,31],[80,30],[88,22],[92,22],[88,18],[82,8],[77,8],[74,15],[68,24]],
  // South-east Asia
  [[95,10],[100,14],[108,10],[110,2],[120,0],[130,-4],[140,-8],[120,-10],[105,-6],[98,2],[95,10]],
  // Australia
  [[114,-22],[122,-18],[130,-12],[142,-11],[150,-18],[153,-28],[150,-38],[140,-38],[130,-32],[116,-35],[114,-22]],
  // Tasmania
  [[145,-41],[148,-41],[148,-43.5],[145,-43.5]],
  // Japan
  [[130,32],[136,35],[141,40],[145,44],[143,38],[138,34],[130,32]],
  // New Zealand
  [[166,-35],[174,-37],[176,-41],[172,-45],[167,-46],[166,-40],[166,-35]],
  // Madagascar
  [[43,-13],[50,-14],[49,-25],[45,-25],[43,-18],[43,-13]],
  // Greenland
  [[-45,60],[-25,68],[-20,76],[-35,82],[-55,80],[-60,70],[-45,60]],
];

const PINS = [
  { n: 1, lon: 56.3, lat: 26.6, hero: true },
  { n: 2, lon: 30.5, lat: 50.45 },
  { n: 3, lon: 35.5, lat: 33.9, dx: -20, dy: 4 },
  { n: 4, lon: 35.2, lat: 31.8, dx: 6, dy: 20 },
  { n: 5, lon: -16.6, lat: 13.45 },
  { n: 6, lon: -25.5, lat: 37.75 },
  { n: 7, lon: 77.2, lat: 28.6 },
  { n: 8, lon: 147, lat: -42 },
  { n: 9, lon: -84.4, lat: 33.75 },
];

const x = (lon) => ((lon + 180) / 360) * W;
const y = (lat) => ((LAT_TOP - lat) / (LAT_TOP - LAT_BOTTOM)) * H;

function inside(lon, lat, poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const dots = [];
for (let lat = LAT_TOP - 1.4; lat > LAT_BOTTOM; lat -= 3.0) {
  for (let lon = -180; lon < 180; lon += 3.4) {
    if (LAND.some((poly) => inside(lon, lat, poly))) {
      dots.push(`<circle cx="${x(lon).toFixed(1)}" cy="${y(lat).toFixed(1)}" r=".84"/>`);
    }
  }
}

const labels = [
  ['AMERICAS', -98, 47],
  ['EUROPE', 15, 56],
  ['AFRICA', 20, 7],
  ['ASIA', 95, 50],
  ['OCEANIA', 134, -27],
].map(([name, lon, lat]) => `<text x="${x(lon).toFixed(1)}" y="${y(lat).toFixed(1)}" class="map-label">${name}</text>`);

const pins = PINS.map((p) => {
  const px = x(p.lon);
  const py = y(p.lat);
  const cx = px + (p.dx ?? 0);
  const cy = py + (p.dy ?? 0);
  const leader = p.dx || p.dy
    ? `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#121212" stroke-width=".6" opacity=".7"/>`
    : '';
  const fill = p.hero ? '#b3261e' : '#121212';
  const ring = p.hero ? `<circle cx="${cx}" cy="${cy}" r="10.4" fill="none" stroke="#b3261e" stroke-width=".8" opacity=".38"/>` : '';
  return `${leader}${ring}<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8.2" fill="#f2eee3" stroke="#121212" stroke-width="1"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6.6" fill="${fill}"/><text x="${cx.toFixed(1)}" y="${(cy + 2.3).toFixed(1)}" class="map-num">${p.n}</text>`;
}).join('');

const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="World map with nine numbered news locations">
<style>
.map-label{font:600 4.7px 'Segoe UI',Arial,sans-serif;letter-spacing:1.5px;fill:#b0a898;text-anchor:middle}
.map-num{font:700 7px 'Segoe UI',Arial,sans-serif;fill:#f2eee3;text-anchor:middle}
</style>
<g fill="#8e8778" opacity=".72">${dots.join('')}</g>
<g>${labels.join('')}</g>
<g>${pins}</g>
</svg>`;

const template = readFileSync(join(here, 'page.template.html'), 'utf8');
if (!template.includes('{{MAP_SVG}}')) throw new Error('page.template.html is missing the {{MAP_SVG}} placeholder');
writeFileSync(join(here, 'page.html'), template.replace('{{MAP_SVG}}', svg));
console.log(`page.html written: ${dots.length} land dots, ${PINS.length} pins`);

