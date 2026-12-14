// STACKZILLA hand-in program for the make.fun roguelike deckbuilder
// bounty (Node 22, standard library only).
//
// The game is game/index.html beside this file: one static file a desktop
// browser plays offline, no build step, no network, no external assets.
// A street-food chef stacks dishes into a tower and serves it to a kaiju:
// DAMAGE = TASTE x HEIGHT. Hold the tower for a bigger combo, but a hit
// that leaks through Block wobbles it and halves its Height.
//
// This program copies game/ and screenshots/ to /output, writes
// dossier.json with the vendored make.fun library, then verifies its own
// work: every copied file is compared by size and sha256, and a
// manifest.json (no timestamp, so reruns are byte-identical) lists what
// was handed in. dossier.json is left exactly as buildDossier writes it;
// the gate rebuilds and compares it byte for byte.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function listFiles(root: string, rel = ''): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(rel === '' ? root : join(root, rel), { withFileTypes: true })) {
    const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
    if (entry.isDirectory()) found.push(...listFiles(root, path));
    else if (entry.isFile()) found.push(path);
    else fail(`${path} is not a plain file`);
  }
  return found.sort();
}

for (const needed of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, needed))) fail(`${needed} is missing beside main.ts`);
}
if (!statSync(join(here, 'game/index.html')).isFile()) fail('game/index.html is not a plain file');
const gameBytes = statSync(join(here, 'game/index.html')).size;
if (gameBytes === 0) fail('game/index.html is empty, the tower never got stacked');
const shots = listFiles(join(here, 'screenshots'));
if (shots.length < 3 || shots.length > 4) fail(`screenshots/ holds ${shots.length} files, the bounty wants 3 or 4`);
for (const shot of shots) {
  const size = statSync(join(here, 'screenshots', shot)).size;
  if (size > 256 * 1024) fail(`screenshots/${shot} is ${size} bytes, over the 256 KiB cap`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) fail(`buildDossier refused this entry: ${err.message}`);
  throw err;
}

/* verify the copy byte for byte, then write a deterministic manifest */
const handedIn = [
  ...listFiles(join(out, 'game')).map((p) => `game/${p}`),
  ...listFiles(join(out, 'screenshots')).map((p) => `screenshots/${p}`),
  'dossier.json',
].sort();
const manifest: { path: string; bytes: number; sha256: string }[] = [];
let totalBytes = 0;
for (const path of handedIn) {
  const data = readFileSync(join(out, path));
  if (!path.startsWith('dossier')) {
    const source = readFileSync(join(here, path));
    if (!data.equals(source)) fail(`${path} changed while being copied`);
  }
  totalBytes += data.length;
  manifest.push({ path, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') });
}
writeFileSync(join(out, 'manifest.json'), JSON.stringify({ game: 'STACKZILLA', files: manifest }, null, 2) + '\n');
console.log(`STACKZILLA handed in: ${manifest.length} files, ${totalBytes} bytes, screenshots ${shots.join(', ')}`);
