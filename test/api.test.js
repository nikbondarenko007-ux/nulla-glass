import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import * as library from '@millkivey/liquid-glass';
import * as optics from '@millkivey/liquid-glass/optics';
import * as water from '@millkivey/liquid-glass/water';

const read = file => readFileSync(file, 'utf8');
const original = file => execFileSync('git', ['show', 'b707f7e5c877f9b871b76874a35d83ed52630fe9:' + file], {encoding:'utf8'});

test('package entry points, declarations and named imports still match 1.4.1', () => {
  const pkg = JSON.parse(read('package.json')), base = JSON.parse(original('package.json'));
  for (const k of ['name','exports','main','module','types','sideEffects']) assert.deepEqual(pkg[k],base[k]);
  assert.equal(read(pkg.types), original(pkg.types));
  assert.equal(typeof optics.bendTable,'function');
  assert.ok(Object.keys(water).length);
  assert.deepEqual(Object.keys(library),['auto','config','defaults','glass','play']);
  for (const k of ['get','remove']) assert.equal(typeof library.glass[k],'function');
});

test('the classic script exposes the same global before DOMContentLoaded', () => {
  const scope = {document:{ readyState:'loading',addEventListener(){} }};
  runInNewContext(read('dist/liquid-glass.min.js'),scope);
  assert.deepEqual(Object.keys(scope.LiquidGlass).sort(),Object.keys(library));
});
