// Renders src/page.html to entry.png with headless Chrome at exactly 1024x1024.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const page = join(root, 'src', 'page.html');
const out = join(root, 'entry.png');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error('No Chrome or Edge found');

const args = [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-extensions',
  '--force-device-scale-factor=1',
  '--run-all-compositor-stages-before-draw',
  '--virtual-time-budget=2000',
  '--window-size=1024,1024',
  `--screenshot=${out}`,
  pathToFileURL(page).href,
];
const run = spawnSync(chrome, args, { encoding: 'utf8', timeout: 120000 });
if (run.error) throw run.error;
if (run.status !== 0) throw new Error(`Chrome exited ${run.status}: ${run.stderr || run.stdout}`);

const b = readFileSync(out);
if (b.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error('entry.png is not a PNG');
const width = b.readUInt32BE(16);
const height = b.readUInt32BE(20);
const bytes = statSync(out).size;
console.log(`entry.png: ${width}x${height}, ${bytes} bytes (${(bytes / 1024).toFixed(0)} KiB)`);
if (width !== 1024 || height !== 1024) throw new Error(`wrong size ${width}x${height}`);
if (bytes > 1048576) throw new Error(`too large: ${bytes} bytes`);
