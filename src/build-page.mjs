// Builds page.html from page.template.html: draws the dot-matrix world map,
// a zoomed Middle East/Europe inset, and the numbered card pins as inline SVG,
// so the page needs no network at render time.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SCENES } from './scenes.mjs';

const here = dirname(fileURLToPath(import.meta.url));

// Rough coastlines in [longitude, latitude], good enough for a locator map.
const LAND = [
  [[-168,66],[-160,71],[-140,70],[-125,71],[-110,73],[-95,73],[-82,70],[-64,61],[-56,51],[-66,45],[-70,42],[-75,36],[-80,31],[-81,25],[-90,29],[-97,26],[-105,20],[-115,30],[-124,40],[-125,48],[-135,58],[-150,60],[-168,66]],
  [[-105,20],[-95,18],[-88,21],[-83,8],[-77,8],[-79,15],[-86,16],[-92,15],[-105,20]],
  [[-81,8],[-72,12],[-60,11],[-50,0],[-35,-6],[-38,-16],[-48,-26],[-58,-35],[-66,-45],[-72,-54],[-75,-45],[-70,-30],[-78,-10],[-81,8]],
  [[-10,36],[-9,44],[0,49],[-5,58],[-10,64],[5,70],[20,71],[30,70],[40,66],[40,55],[30,45],[20,40],[10,38],[0,36],[-10,36]],
  [[-6,50],[-3,58],[0,54],[-5,50]],
  [[-24,65],[-14,66],[-14,63],[-24,65]],
  [[-17,15],[-16,21],[-5,31],[10,37],[25,32],[34,31],[43,12],[51,12],[42,-2],[40,-15],[35,-28],[26,-34],[18,-35],[12,-18],[9,4],[-8,5],[-17,15]],
  [[35,30],[48,30],[57,25],[59,22],[52,15],[45,13],[40,17],[35,30]],
  [[30,45],[45,45],[60,42],[70,38],[80,32],[88,28],[97,22],[105,20],[110,10],[118,15],[122,25],[130,43],[142,48],[150,60],[170,62],[180,66],[180,72],[60,75],[30,70],[30,45]],
  [[68,24],[72,31],[80,30],[88,22],[92,22],[88,18],[82,8],[77,8],[74,15],[68,24]],
  [[95,10],[100,14],[108,10],[110,2],[120,0],[130,-4],[140,-8],[120,-10],[105,-6],[98,2],[95,10]],
  [[114,-22],[122,-18],[130,-12],[142,-11],[150,-18],[153,-28],[150,-38],[140,-38],[130,-32],[116,-35],[114,-22]],
  [[145,-41],[148,-41],[148,-43.5],[145,-43.5]],
  [[130,32],[136,35],[141,40],[145,44],[143,38],[138,34],[130,32]],
  [[166,-35],[174,-37],[176,-41],[172,-45],[167,-46],[166,-40],[166,-35]],
  [[43,-13],[50,-14],[49,-25],[45,-25],[43,-18],[43,-13]],
  [[-45,60],[-25,68],[-20,76],[-35,82],[-55,80],[-60,70],[-45,60]],
];

// The 12 card pins. `detail` pins are separated out into the inset.
const PINS = [
  { n: 1, lon: 56.3, lat: 26.6, detail: true },
  { n: 2, lon: 30.5, lat: 50.45, detail: true },
  { n: 3, lon: 116.4, lat: 39.9 },
  { n: 4, lon: 35.2, lat: 31.8, detail: true },
  { n: 5, lon: -16.6, lat: 13.45 },
  { n: 6, lon: -25.5, lat: 37.75 },
  { n: 7, lon: 77.2, lat: 28.6, detail: true },
  { n: 8, lon: 147, lat: -42 },
  { n: 9, lon: -84.4, lat: 33.75 },
  { n: 10, lon: 54.6, lat: 24.5, detail: true },
  { n: 11, lon: -30, lat: -5 },
  { n: 12, lon: -122.1, lat: 37.4, dx: -20, dy: -10 },
  { n: 13, lon: 104.1, lat: 30.6, dx: -6, dy: 8 },
];

// Inset pins carry hand-placed offsets because Jerusalem and Beirut are
// less than a degree apart on the map.
const INSET_PINS = [
  { n: 1, lon: 56.3, lat: 26.6 },
  { n: 2, lon: 30.5, lat: 50.45 },
  { n: 4, lon: 35.2, lat: 31.8, dx: -12, dy: 10 },
  { n: 7, lon: 77.2, lat: 28.6, dx: -8, dy: 14 },
  { n: 10, lon: 54.6, lat: 24.5, dx: 14, dy: 10 },
];

const WORLD = { w: 350, h: 150, lon0: -180, lon1: 180, lat0: 74, lat1: -56 };
const INSET = { w: 132, h: 77, lon0: 15, lon1: 80, lat0: 60, lat1: 5 };

const px = (lon, b) => ((lon - b.lon0) / (b.lon1 - b.lon0)) * b.w;
const py = (lat, b) => ((b.lat0 - lat) / (b.lat0 - b.lat1)) * b.h;

function inside(lon, lat, poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function dotGrid(b, stepLon, stepLat, r, opacity) {
  const out = [];
  for (let lat = b.lat0 - 1.2; lat > b.lat1; lat -= stepLat) {
    for (let lon = b.lon0 + 1; lon < b.lon1; lon += stepLon) {
      if (LAND.some((poly) => inside(lon, lat, poly))) {
        out.push(`<circle cx="${px(lon, b).toFixed(1)}" cy="${py(lat, b).toFixed(1)}" r="${r}"/>`);
      }
    }
  }
  return `<g fill="#8e8778" opacity="${opacity}">${out.join('')}</g>`;
}

function pin(p, b, rOuter, rInner, fontSize) {
  const x = px(p.lon, b) + (p.dx ?? 0);
  const y = py(p.lat, b) + (p.dy ?? 0);
  const ox = px(p.lon, b);
  const oy = py(p.lat, b);
  const leader = p.dx || p.dy
    ? `<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#121212" stroke-width=".5" opacity=".65"/>`
    : '';
  return `${leader}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rOuter}" fill="#f2eee3" stroke="#121212" stroke-width=".8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rInner}" fill="#121212"/><text x="${x.toFixed(1)}" y="${(y + fontSize * 0.36).toFixed(1)}" class="map-num" font-size="${fontSize}">${p.n}</text>`;
}

const worldLabels = [
  ['AMERICAS', -105, 55],
  ['EUROPE', 8, 61],
  ['AFRICA', 24, -6],
  ['ASIA', 95, 50],
  ['OCEANIA', 134, -27],
].map(([name, lon, lat]) => `<text x="${px(lon, WORLD).toFixed(1)}" y="${py(lat, WORLD).toFixed(1)}" class="map-label">${name}</text>`);

const worldPins = PINS.filter((p) => !p.detail).map((p) => pin(p, WORLD, 6.2, 4.9, 5.4)).join('');
const clusterDots = PINS.filter((p) => p.detail)
  .map((p) => `<circle cx="${px(p.lon, WORLD).toFixed(1)}" cy="${py(p.lat, WORLD).toFixed(1)}" r="1.8" fill="#b3261e"/>`)
  .join('');
const clusterRing = `<ellipse cx="212" cy="50" rx="31" ry="14" fill="none" stroke="#b3261e" stroke-width=".8" stroke-dasharray="2.5 2.5" opacity=".65"/><text x="212" y="38" class="map-note">DETAIL</text>`;

const worldSvg = `<svg viewBox="0 0 ${WORLD.w} ${WORLD.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="World map with numbered news locations">
<style>
.map-label{font:600 4.25px 'Segoe UI',Arial,sans-serif;letter-spacing:1.5px;fill:#b0a898;text-anchor:middle}
.map-num{font:700 5.4px 'Segoe UI',Arial,sans-serif;fill:#f2eee3;text-anchor:middle}
.map-note{font:700 4.1px 'Segoe UI',Arial,sans-serif;fill:#b3261e;letter-spacing:1px;text-anchor:middle}
</style>
${dotGrid(WORLD, 3.4, 3.0, 0.9, 0.82)}
<g>${worldLabels.join('')}</g>
${clusterRing}${clusterDots}${worldPins}
</svg>`;

const insetLabels = [
  ['EUROPE', 28, 56],
  ['AFRICA', 28, 14],
  ['ASIA', 66, 22],
].map(([name, lon, lat]) => `<text x="${px(lon, INSET).toFixed(1)}" y="${py(lat, INSET).toFixed(1)}" class="inset-label">${name}</text>`);

const insetSvg = `<svg viewBox="0 0 ${INSET.w} ${INSET.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Middle East and Europe detail map">
<style>
.inset-label{font:600 3.6px 'Segoe UI',Arial,sans-serif;letter-spacing:1px;fill:#b0a898;text-anchor:middle}
.inset-num{font:700 4.6px 'Segoe UI',Arial,sans-serif;fill:#f2eee3;text-anchor:middle}
</style>
${dotGrid(INSET, 2.4, 2.4, 0.72, 0.82)}
<g>${insetLabels.join('')}</g>
${INSET_PINS.map((p) => pin(p, INSET, 5.2, 4.0, 4.5)).join('')}
</svg>`;

const template = readFileSync(join(here, 'page.template.html'), 'utf8');
if (!template.includes('{{MAP_SVG}}') || !template.includes('{{INSET_SVG}}')) throw new Error('page.template.html is missing a map placeholder');

// Swap the template's placeholder scene art for the twelve 300x70 scenes, in
// card order, so the 240x70 card bands crop rather than stretch the artwork.
let sceneIndex = 0;
let page = template.replace(/<div class="card-scene">[\s\S]*?<\/div>/g, () => `<div class="card-scene">${SCENES[sceneIndex++]}</div>`);
if (sceneIndex !== SCENES.length) throw new Error(`expected ${SCENES.length} card scenes, replaced ${sceneIndex}`);
page = page.replace('{{MAP_SVG}}', worldSvg).replace('{{INSET_SVG}}', insetSvg);
writeFileSync(join(here, 'page.html'), page);
console.log('page.html written: world map, detail inset, 13 pins, 12 scenes');



