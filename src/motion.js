// Android touch playback from Donate nd2. Use the current fork's own Button.tick
// for sampling so changes to springs and poses also apply to the preview.
import { pocket, config, matchesRole } from './base.js';
import { Spring, calm, animate, stop } from './spring.js';
import { atRest } from './rest.js';

const copy = axes => axes.map(axis => Object.assign(new Spring(), axis));
function sample(button, [press,x,y], dt) {
  const model = {
    press,x,y, motion:button.motion, el:button.el, layoutW:button.layoutW, layoutH:button.layoutH,
    glow:{style:{}}, pose(){}, push:null
  };
  const more = button.tick.call(model,dt);
  return {more, pose:model.push || [0,0,1,1], opacity:model.glow.style.opacity};
}

function sequence(button,axes) {
  const model = copy(axes), frames = [], lights = [];
  // A custom slow spring can need longer than the reference sequence.
  const limit = button.motion ? 900 : 120;
  for (let i = 0; i < limit; i++) {
    const {pose:[x,y,sx,sy],opacity,more} = sample(button,model,i ? 1/60 : 0);
    frames.push({transform:'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')'});
    lights.push({opacity});
    if (!more) break;
  }
  return {frames,lights};
}

// The centered press from rest depends only on the button dimensions.
// Never share live springs, release trajectories or interrupted presses.
const cache = new Map();
const motionKey = b => b.layoutW + '/' + b.layoutH + '/' + b.motionKey;
function prepared(button) {
  const key = motionKey(button);
  if (!cache.has(key)) {
    const press = new Spring();
    press.to = 1;
    if (cache.size >= 32) cache.delete(cache.keys().next().value);
    cache.set(key,sequence(button,[press,new Spring(),new Spring()]));
  }
  return cache.get(key);
}
const queued = new WeakSet();
export const motion = {
  measureButton(entry) {
    const box = entry?.borderBoxSize?.[0] ?? entry?.borderBoxSize;
    const size = Number.isFinite(box?.inlineSize) && Number.isFinite(box?.blockSize) &&
      matchesRole(this.el,'opaqueButton') ? box : null;
    this.layoutW = size ? Math.round(size.inlineSize) : this.el.offsetWidth;
    this.layoutH = size ? Math.round(size.blockSize) : this.el.offsetHeight;
    if (!pocket || !this.el.animate || queued.has(this) || !this.layoutW || !this.layoutH ||
        cache.has(motionKey(this))) return size;
    queued.add(this);
    atRest(() => {
      queued.delete(this);
      if (!this.dead && this.el.isConnected && this.way === 'live' && !this.larger && !calm() &&
          this.layoutW && this.layoutH) prepared(this);
    });
    return size;
  },
  stopButton() {
    const active = this.buttonMotion;
    if (!active) return;
    const time = Math.max(active.face.currentTime ?? 0, active.axes[0].to ? 1000/60 : 0);
    sample(this,active.axes,time * active.rate / 1000);
    [this.press,this.x,this.y].forEach((axis,i) => {
      axis.x = active.axes[i].x; axis.v = active.axes[i].v;
    });
    this.buttonMotion = null;
    active.face.cancel(); active.light.cancel();
    delete this.el.dataset.lgBusy;
  },
  runButton(event,autoplay) {
    const active = this.buttonMotion;
    if (!autoplay && active && event.pointerType === 'touch' && active.rate === config.speed &&
        active.width === this.layoutW && active.height === this.layoutH && !calm() &&
        this.way === 'live' && !this.larger && this.press.to === active.axes[0].to &&
        this.x.to === active.axes[1].to && this.y.to === active.axes[2].to) return;
    this.stopButton();
    if (!pocket || event.pointerType !== 'touch' || !autoplay || calm() || !this.el.animate ||
        !this.layoutW || !this.layoutH || this.way !== 'live' || this.larger || config.speed <= 0) return animate(this);
    stop(this);
    if (this.poseHandle) { this.poseHandle.end(); this.poseHandle = null; this.push = null; }
    const axes = copy([this.press,this.x,this.y]), rate = config.speed;
    const centered = this.press.to === 1 && !this.x.to && !this.y.to &&
      axes.every(a => a.x === 0 && a.v === 0);
    const {frames,lights} = centered ? prepared(this) : sequence(this,axes);
    const options = {duration:(frames.length-1)*1000/(60*rate),fill:'both'};
    this.el.dataset.lgBusy = '';
    const face = this.el.animate(frames,options), light = this.glow.animate(lights,options);
    this.buttonMotion = {axes,face,light,rate,width:this.layoutW,height:this.layoutH};
    if (!this.press.to) face.onfinish = () => {
      if (this.buttonMotion?.face !== face) return;
      this.stopButton(); this.glow.style.opacity = 0;
    };
  }
};
