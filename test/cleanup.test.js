import test from 'node:test';
import assert from 'node:assert/strict';
import { onMove, lookSoon } from '../src/moves.js';
import { Liquid } from '../src/liquid.js';

function browser(t) {
  const listeners = new Set(), frames = new Map(), timers = new Set();
  let id = 0;
  const events = {
    addEventListener(type, fn) { listeners.add(fn); },
    removeEventListener(type, fn) { listeners.delete(fn); },
  };
  const mock = { ...events, document: events, requestAnimationFrame(fn) { frames.set(id,fn); return id++; },
    cancelAnimationFrame(n) { frames.delete(n); },
    setTimeout(fn) { timers.add(fn); return fn; }, clearTimeout(fn) { timers.delete(fn); } };
  for (const [key, value] of Object.entries(mock)) {
    const old = Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(() => old ? Object.defineProperty(globalThis,key,old) : delete globalThis[key]);
  }
  return {listeners, frames, timers};
}

test('movement listeners, polling and pending frames follow first mount and last removal', t => {
  const {listeners,frames,timers} = browser(t);
  for (let n = 0; n < 2; n++) {
    const leaveA = onMove(() => false), leaveB = onMove(() => false);
    lookSoon(); lookSoon();
    assert.equal(frames.size,1);
    assert.equal(timers.size,1);
    leaveA();
    assert.ok(listeners.size);
    leaveB(); lookSoon();
    assert.equal(listeners.size + frames.size + timers.size,0);
  }
});

test('liquid text teardown does not confuse the picture method with a pose handle', t => {
  browser(t);
  const text = Object.create(Liquid.prototype);
  const noop = () => {}, observer = { disconnect:noop };
  let restored = false, ended = false;
  Object.assign(text, {
    el:{ classList:{remove:noop}, dataset:{} }, off:[], words:observer, size:observer, keep:observer,
    pane:{remove:noop}, offTheme:noop, restore() { restored = true; }
  });
  text.pose();
  assert.equal(typeof text.hand, 'function');
  text.poseHandle = {end() { ended = true; }};
  text.destroy();
  assert.ok(ended && restored && text.dead);
});
