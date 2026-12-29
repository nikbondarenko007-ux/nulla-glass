// Modified by Nulla Glass: Mono 23 integration.
// A button of glass: a ring of light around a clear middle. Under a finger it swells,
// gets brighter and leans after the touch, then springs back.
import { Pane } from './pane.js';
import { Spring, animate, stop, calm } from './spring.js';
import { matchesRole, rgba, isDark, make, pocket, radiusOf, mono23 } from './base.js';

const soft = (d, most) => most * Math.tanh(d / (most * 6));
const looks = {
  light: { shine: 0.96, side: 0.28, back: 1, glow: 0.2, shade: 0.12 },
  dark: { shine: 0.27, side: 0.4, back: 0.4, glow: 0, shade: 0.04 },
  solid: { shine: 0.5, side: 0.36, back: 0.72, glow: 0.07, shade: 0.05 },
};

export class Button extends Pane {
  get monoProfile() { return pocket && this.way === 'live' ? mono23 : null; }
  box() {
    if (!this.monoProfile) return super.box();
    const style = getComputedStyle(this.pane);
    const w = parseFloat(style.width), h = parseFloat(style.height);
    if (!(w > 0 && h > 0)) return super.box();
    return {w,h,r:Math.min(Math.max(0,this.o.radius ?? radiusOf(this.el,w,h)),w/2,h/2)};
  }
  grind(lens) {
    if (!this.monoProfile?.single) return super.grind(lens);
    const [box,settings,dpr] = this.glass;
    this.glass = [box,{...settings,rainbow:0},dpr];
    try { super.grind(lens); } finally { this.glass = [box,settings,dpr]; }
  }
  constructor(el, options = {}) {
    super(el, options);
    el.classList.add('lg-button');
    this.glow = make('lg-glow', this.pane);
    this.press = new Spring(); this.x = new Spring(); this.y = new Spring();
    this.motion = options.motion;
    const m = this.motion;
    this.motionKey = m && [m.gain,m.pressSpeed,m.pressDamping].join('/');
    this.down = (e) => {
      if (e.button || el.disabled || this.quiet) return;
      this.id = e.pointerId; this.box0 = el.getBoundingClientRect(); this.measureButton(); this.press.to = 1; this.move(e);
      addEventListener('pointermove', this.move, { passive: true }); addEventListener('pointerup', this.lift); addEventListener('pointercancel', this.lift);
    };
    this.move = (e) => {
      if (e.pointerId !== this.id) return;
      const b = this.box0, dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2;
      this.glow.style.setProperty('--lg-x', ((e.clientX - b.left) / b.width) * 100 + '%'); this.glow.style.setProperty('--lg-y', ((e.clientY - b.top) / b.height) * 100 + '%');
      const out = (d, half) => Math.sign(d) * Math.max(0, Math.abs(d) - half * 0.4);
      const shift = this.motion?.offset ?? 1;
      this.x.to = soft(out(dx, b.width / 2), 10) * shift; this.y.to = soft(out(dy, b.height / 2), 10) * shift; this.runButton(e, e.type === 'pointerdown');
    };
    this.lift = (e) => { if (e.pointerId !== this.id) return; this.press.to = this.x.to = this.y.to = 0; this.unhook(); this.runButton(e,true); };
    el.addEventListener('pointerdown', this.down);
  }
  // A coloured button is a colour first and glass second: it keeps its background whole.
  thin([r, g, b, a]) { this.solid = a > 0.5 && Math.max(r, g, b) - Math.min(r, g, b) > 45; return this.solid ? `rgba(${r},${g},${b},${a})` : super.thin([r, g, b, a]); }
  get covers() { return this.full === 1 || this.solid && this.full > 0.99; }
  paint() {
    this.solid = false;
    const el = this.el;
    // Only a fresh explicit opaque fill can replace the two style flushes in Pane.paint.
    if (!this.b && !this.suit && !Object.keys(this.own).length && matchesRole(el,'opaqueButton') &&
        el.parentElement && !el.hasAttribute('data-lg-bare')) {
      const cs = getComputedStyle(el), bg = rgba(cs.backgroundColor);
      const tint = cs.getPropertyValue('--glass-tint').trim();
      if (bg[3] === 1 && /^#[0-9a-f]{6}$/i.test(tint) &&
          [0,1,2].every(i => parseInt(tint.slice(1+i*2,3+i*2),16) === bg[i]) &&
          tint !== getComputedStyle(el.parentElement).getPropertyValue('--glass-tint').trim()) {
        this.wear = null;
        this.tone = cs.getPropertyValue('--glass-tone').trim() || (isDark(cs.color) ? 'light' : 'dark');
        this.tint.style.background = tint;
        el.dataset.lgBare = '';
        this.full = 1;
        this.look = this.looks(this.tone, this.full);
        return;
      }
    }
    super.paint(); if (!this.tint.style.background && this.tone === 'dark') this.tint.style.background = 'linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,.08))'; }
  looks(tone, tint) { return { bezel: 12, depth: 14, gap: 6, ...looks[this.solid || (tint > 0.75 && tone === 'dark') ? 'solid' : tone] }; }

  unhook() { removeEventListener('pointermove', this.move); removeEventListener('pointerup', this.lift); removeEventListener('pointercancel', this.lift); }
  tick(dt) {
    const { press, x, y, el } = this, held = press.to;
    const m = this.motion;
    press.step(dt, held ? m?.pressSpeed ?? 26 : m?.releaseSpeed ?? 17, held ? m?.pressDamping ?? 0.7 : m?.releaseDamping ?? 0.5); x.step(dt, 20, held ? 0.9 : 0.5); y.step(dt, 20, held ? 0.9 : 0.5);
    const done = press.still(0.002) && x.still() && y.still();
    if (done) [press, x, y].forEach((s) => s.jump(s.to));
    this.glow.style.opacity = Math.max(0, Math.min(1, press.x)).toFixed(3);
    if (!calm()) {
      // it grows as a whole, by about 10 px on each side, so the words on it keep their shape
      const w = this.layoutW || el.offsetWidth, h = this.layoutH || el.offsetHeight, swell = 1 + Math.min(0.2, 20 / w) * (m?.gain ?? 1) * press.x;
      const sx = swell + (Math.abs(x.x) * 0.9 - Math.abs(y.x) * 0.35) / w, sy = swell + (Math.abs(y.x) * 0.9 - Math.abs(x.x) * 0.35) / h;
      this.push = done && !held ? null : [x.x, y.x, sx, sy]; this.pose();
    }
    return !done;
  }
  destroy() { this.stopButton(); stop(this); this.unhook(); this.el.removeEventListener('pointerdown', this.down); this.el.classList.remove('lg-button'); super.destroy(); }
}

import { motion } from './motion.js'; Object.assign(Button.prototype,motion);
