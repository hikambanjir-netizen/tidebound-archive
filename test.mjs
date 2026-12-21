// Self-test: build the dossier into a temp dir and check the entry's shape.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert';

const here = new URL('.', import.meta.url).pathname;
const out = mkdtempSync(join(tmpdir(), 'tidebound-'));
execFileSync(process.execPath, [join(here, 'main.ts')], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out }, stdio: 'pipe',
});
const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf8'));
assert.ok(dossier, 'dossier.json parses');
assert.ok(statSync(join(out, 'game/index.html')).size < 1024 * 1024, 'index.html under 1 MiB');
const shots = readdirSync(join(out, 'screenshots')).sort();
assert.deepEqual(shots, ['1-start.jpg', '2-play.jpg', '3-keypad.jpg', '4-end.jpg'], '4 screenshots copied');
for (const s of shots) {
  const b = readFileSync(join(out, 'screenshots', s));
  assert.ok(b.length <= 262144, `${s} <= 256 KiB (${b.length})`);
  assert.equal(b[0], 0xff); assert.equal(b[1], 0xd8); // JPEG magic
}
// No external references in the game itself (offline, no network).
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
for (const f of walk(join(here, 'game'))) {
  const text = readFileSync(f, 'utf8');
  assert.ok(!/https?:\/\//.test(text), `${f} has no external URL`);
}
const main = readFileSync(join(here, 'game/src/main.js'), 'utf8');
for (const needle of ['417', '839', '265', 'shot']) assert.ok(main.includes(needle), `main.js has ${needle}`);
console.log('test.mjs: all checks passed — dossier, 4 screenshots, offline game');
