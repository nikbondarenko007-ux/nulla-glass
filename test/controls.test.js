import assert from 'node:assert/strict';
import test from 'node:test';
import { Slider, Switch } from '../src/controls.js';

for (const Control of [Slider, Switch]) {
  test(Control.name + ' bounds the mirrored input only when the filter padding covers it', () => {
    const style = {}, source = {}, seen = [];
    const control = Object.assign(Object.create(Control.prototype), {
      el: { closest: () => null }, o: {source},
      drop: { o:{}, room:{el:{style}}, lend(){} },
      groove: { able:true, rest(){} },
      soak(pic) { seen.push(pic); }
    });
    control.look();
    assert.equal(style.overflow,'hidden');
    assert.equal(seen[0],source);
    for (const o of [{blur:1}, {rainbow:1}]) {
      control.drop.o = o;
      control.look();
      assert.equal(style.overflow,'');
    }
    control.drop.o = {};
    control.look();
    control.o.source = null;
    control.look();
    assert.equal(style.overflow,'');
  });
}
