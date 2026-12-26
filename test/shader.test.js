import test from 'node:test';
import assert from 'node:assert/strict';
import { Shader } from '../src/shader.js';
import { drawEye, unstamp } from '../src/eyepiece.js';

function fixture() {
  const calls = [];
  const record = (...args) => calls.push(structuredClone(args));
  const gl = { uniform1f:record, uniform2fv:record, uniformMatrix4fv:record, uniform4fv:record,
    useProgram(){}, enable(){}, blendFunc(){}, drawArrays(){} };
  const shader = new Shader({ getContext: () => gl });
  const program = () => ({ at: { n:1, xy:2, transform:3 }, saved:Object.create(null) });
  return { shader, program, calls };
}

test('uniform snapshots follow the linked program, not array identity or active context', () => {
  const {shader,program,calls} = fixture(), a = program(), b = program();
  const values = { n:0, xy:[1,2], transform:Array(16).fill(0), ignored:12 };
  shader.set(a,values); shader.set(a,structuredClone(values));
  assert.equal(calls.length,3);
  shader.set(b,values); shader.set(a,values);
  assert.equal(calls.length,6);
  values.transform[15] = 1; values.xy[1] += 1e-9; values.n = -0;
  shader.set(a,values); shader.set(a,values);
  assert.equal(calls.length,9);
  assert.deepEqual(calls.at(-1), [3,false,values.transform]);
  shader.set(program(),values);
  assert.equal(calls.length,12);
});

test('loupe uploads changed tab geometry once, including reused and new programs', () => {
  const {shader,calls} = fixture();
  shader.set = shader.glass = () => {};
  shader.tex = { L:{} };
  const eye = () => ({at:{'tab[0]':1}}), p = eye();
  const g = {w:24,h:24,sx:1,sy:1,sight:{light:{},tabs:[{x:1.1,y:2,w:10,h:8}],ink:{}}};
  drawEye(shader,p,g,{}); drawEye(shader,p,g,{});
  assert.equal(calls.length,1);
  g.sight.tabs[0].w = 14;
  drawEye(shader,p,g,{}); drawEye(shader,eye(),g,{});
  assert.equal(calls.length,3);
  assert.equal(calls[1][1][2],7);
});

test('returning a sheet drops the canvas and replaces its texture just once', () => {
  const L = {holds:{}}, freed = [];
  const sheet = {tex:{L},blank:t=>freed.push(t)};
  unstamp(sheet); unstamp(sheet); unstamp({tex:{}});
  assert.equal(L.holds,null); assert.deepEqual(freed,[L]);
});
