import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const read = file => readFileSync(file, 'utf8');
const pkg = JSON.parse(read('package.json'));
const base = 'b707f7e5c877f9b871b76874a35d83ed52630fe9';
const original = file => execFileSync('git', ['show', base + ':' + file], { encoding: 'utf8' });
const notices = ['LICENSE', 'NOTICE', 'licenses/Apache-2.0.txt'];
const bundles = ['dist/liquid-glass.min.js', 'dist/liquid-glass.mjs', 'dist/liquid-glass.donate.min.js', 'dist/liquid-glass-warm.js'];
assert.equal(pkg.private, true);
assert.equal(pkg.license, 'MIT AND Apache-2.0');
for (const key of ['dependencies', 'optionalDependencies', 'peerDependencies', 'bundledDependencies', 'bundleDependencies']) assert.ok(!pkg[key], key);
assert.deepEqual(pkg.devDependencies, { esbuild: '0.28.1' });
// Changing even an optional platform artifact requires a new review.
assert.equal(createHash('sha256').update(read('package-lock.json')).digest('hex'),
  '16eb58726558607d15619e66daff1f5e4c3d9fa815e04b4c3d7e3f4e71402776', 'Review dependency changes');
const deps = Object.entries(JSON.parse(read('package-lock.json')).packages).filter(([p]) => p);
for (const [path, dep] of deps) {
  assert.match(path, /^node_modules\/(esbuild|@esbuild\/[\w-]+)$/);
  assert.equal(dep.license, 'MIT', path);
  assert.equal(dep.version, pkg.devDependencies.esbuild);
  assert.match(dep.integrity, /^sha512-/);
}
assert.match(read('node_modules/esbuild/LICENSE.md'), /MIT License[\s\S]*Evan Wallace/);
for (const file of notices) {
  assert.equal(read(file), original(file), file);
  assert.equal(read('dist/' + file), read(file), file);
  for (const bundle of bundles) {
    const banner = read(bundle).split('*/', 1)[0];
    assert.match(banner, /Nulla Glass .*Modified from Liquid Glass/);
    assert.ok(banner.includes(read(file)), bundle + ' missing ' + file);
  }
}
for (const file of ['src/eyepiece.js', 'src/loupe.js', 'src/paint.js', 'src/optics.js']) {
  if (read(file) !== original(file)) assert.match(read(file).slice(0, 400), /Modified by Nulla Glass/, file);
}
const sources = execFileSync('git', ['ls-tree', '-r', '--name-only', base, 'src'], { encoding: 'utf8' }).trim().split('\n');
sources.push(...['donate','raster','worker-raster','warm','warm-worker','effects','transitions','gestures','motion-presets','surfaces','chat','apply','presets','interactions','motion','tiles','render','copy-print','print-maps','mono-maps','tab-layout'].map(n=>'src/'+n+'.js'));
assert.equal(read('src/types.d.ts'),read('dist/liquid-glass.d.ts'));
for(const bundle of bundles){
  if (!bundle.includes('.donate.')) assert.doesNotMatch(read(bundle),/#topup|\.nd-tabs|\.offer-tabs|\.nd-poster/);
  assert.doesNotMatch(read(bundle),/location\.search|EventSource|prepareReturn/);
  assert.ok(read(bundle).startsWith('/*! Nulla Glass v'+pkg.version+' | Modified from Liquid Glass 1.4.1'));
}
const expected = ['package.json', 'README.md', ...sources, ...bundles, 'dist/liquid-glass.d.ts',
  ...notices, ...notices.map(f => 'dist/' + f)].sort();
if (process.argv.includes('--dry-run')) {
  const out=execFileSync(process.execPath,[process.env.npm_execpath,'pack','--offline','--ignore-scripts','--json','--dry-run']);
  const files=JSON.parse(out)[0].files.map(f=>f.path).sort();
  assert.deepEqual(files,expected);
  console.log('Dry run: notices, %d files and %d MIT build dependencies verified',files.length,deps.length);
  process.exit(0);
}
const dir = mkdtempSync(join(tmpdir(), 'nulla-pack-'));
try {
  const out = execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--offline', '--ignore-scripts', '--json', '--pack-destination', dir]);
  const archive = join(dir, JSON.parse(out)[0].filename);
  const tar = (...args) => execFileSync('tar', args, { encoding: 'utf8' });
  assert.deepEqual(tar('-tf', archive).trim().split(/\r?\n/).sort(), expected.map(p => 'package/' + p));
  for (const file of expected) {
    if (file !== 'package.json') assert.ok(tar('-xOf', archive, 'package/' + file) === read(file), file);
  }
  console.log('Notices and package verified, %d files, %d MIT build dependencies', expected.length, deps.length);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
