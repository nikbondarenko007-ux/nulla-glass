// Android touch playback from Donate nd2. Use the current fork's own Button.tick
// for sampling so changes to springs and poses also apply to the preview.
import { pocket, config } from '../../src/base.js';
import { Spring, calm, animate, stop } from '../../src/spring.js';

const copy = axes => axes.map(axis => Object.assign(new Spring(), axis));
function sample(button, [press,x,y], dt) {
  const model = {
    press,x,y, el:button.el, layoutW:button.layoutW, layoutH:button.layoutH,
    glow:{style:{}}, pose(){}, push:null
  };
  const more = button.tick.call(model,dt);
  return {more, pose:model.push || [0,0,1,1], opacity:model.glow.style.opacity};
}

export const motion = {
  measureButton() { this.layoutW = this.el.offsetWidth; this.layoutH = this.el.offsetHeight; },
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
    this.stopButton();
    if (!pocket || event.pointerType !== 'touch' || !autoplay || calm() || !this.el.animate ||
        !this.layoutW || !this.layoutH || this.way !== 'live' || this.larger || config.speed <= 0) return animate(this);
    stop(this);
    if (this.poseHandle) { this.poseHandle.end(); this.poseHandle = null; this.push = null; }
    const axes = copy([this.press,this.x,this.y]), model = copy(axes);
    const frames = [], lights = [], rate = config.speed;
    for (let i = 0; i < 120; i++) {
      const {pose:[x,y,sx,sy],opacity,more} = sample(this,model,i ? 1/60 : 0);
      frames.push({transform:'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')'});
      lights.push({opacity});
      if (!more) break;
    }
    const options = {duration:(frames.length-1)*1000/(60*rate),fill:'both'};
    this.el.dataset.lgBusy = '';
    const face = this.el.animate(frames,options), light = this.glow.animate(lights,options);
    this.buttonMotion = {axes,face,light,rate};
    if (!this.press.to) face.onfinish = () => {
      if (this.buttonMotion?.face !== face) return;
      this.stopButton(); this.glow.style.opacity = 0;
    };
  }
};
