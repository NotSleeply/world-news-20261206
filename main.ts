// Entry program for make.fun's news-image-20261206 bounty.
//
// The picture is made before submission (src/page.template.html -> entry.png)
// and this program's only job is to put those exact bytes at the path the gate
// reads. It then checks the gate's published limits itself and prints every
// limit the file is past, so a local run shows a refusal before submission.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir out; MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const source = fileURLToPath(new URL('./entry.png', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

const bytes = statSync(source).size;
const head = readFileSync(source);
const pngSignature = '89504e470d0a1a0a';
const isPng = head.length >= 24 && head.subarray(0, 8).toString('hex') === pngSignature;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
if (statSync(target).size !== bytes) throw new Error('the copied entry.png is not the same size as the source');

const refusals: string[] = [];
if (bytes > MAX_BYTES) refusals.push(`entry.png is ${bytes} bytes; the cap is ${MAX_BYTES}`);
if (!isPng) refusals.push('entry.png does not begin with a PNG signature');
if (isPng && (width > MAX_WIDTH || height > MAX_HEIGHT)) {
  refusals.push(`entry.png is ${width}x${height}; the cap is ${MAX_WIDTH}x${MAX_HEIGHT}`);
}
if (isPng && (width < 1 || height < 1)) refusals.push(`entry.png is ${width}x${height}`);

console.log(`copied entry.png to ${target} (${width}x${height}, ${bytes} bytes)`);
for (const line of refusals) console.error(`gate refusal: ${line}`);
