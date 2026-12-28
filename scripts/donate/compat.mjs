import { execFileSync } from 'node:child_process';
// Historical A/B preview only. Its patches target the unchanged preview base.
// Never patch the standalone runtime or load Git in the production build.
const originals=new Map();
export function original(name) {
  if(!originals.has(name)) originals.set(name,execFileSync('git',['show','08664aaf69ff9a97f935ffd9b4b038864a9b9613:src/'+name],{encoding:'utf8'}));
  return originals.get(name);
}
// Development-only port of Nulla Donate's 1.4.1-nd2 local changes (see its NOTICE).
// Only touch known source anchors. A conflict must leave the last good build running.
export function adapt(name, source, assets, storefront=false) {
  if(source.startsWith('// Modified by Nulla Glass: Mono 23 integration.')) source=original(name);
  function change(from, to) {
    if (source.split(from).length !== 2) throw Error(name + ': review Donate integration at ' + from);
    source = source.replace(from, () => to);
  }
  if (name === 'index.js') {
    source += `
import { boxLight } from './paint.js';
import { setLight } from './base.js';
import { dpr } from './drop.js';
glass.rim = (button,width,height,radius) => {
  const span = document.createElement('span');
  setLight(span,boxLight(width,height,radius,button.o,dpr()));
  return span.style;
};`;
    change('n.nodeType === 1 ?', "n.nodeType === 1 && n.localName !== 'lg-layer' && n.namespaceURI !== 'http://www.w3.org/2000/svg' ?");
    change('m.removedNodes.forEach', "if (m.target.localName === 'lg-layer' || m.target.namespaceURI === 'http://www.w3.org/2000/svg') return; m.removedNodes.forEach");
  }
  if (name === 'tabs.js') {
    source += "\nimport { tabLayout } from '../scripts/donate/tab-layout.js';";
    change('const r = rectIn(el, i);', 'const r = layout ? layout.item(i) : rectIn(el, i);');
    change('r.width / this.el.offsetWidth', 'r.width / (this.trackWidth || this.el.offsetWidth)');
    // The item radius already wins over the pane. Read the bar transform
    // before live() mutates the label tree, not during the first spring tick.
    change('const bar = this.bar?.box().r', `if (this.drop.optics?.flow & 1 && t.r) return Math.min(t.r,t.w/2,t.h/2);
    const bar = this.bar?.box().r`);
    change('this.live(); this.give?.to(true);', `if (this.drop.optics?.flow & 1 && this.give) this.give.hand ||= nudge(this.el);
    this.live(); this.give?.to(true);`);
    change("for (const e of this.drop.inks) e.style.setProperty('--lg-big', (1 + (this.drop.o.zoom - 1) * k).toFixed(3));", `const zoom=(1 + (this.drop.o.zoom - 1) * k).toFixed(3);
    for (const e of this.drop.inks) {
      if (this.drop.optics?.flow & 2) {
        if (e._zoom!==zoom) {
          e._zoom=zoom;
          for (let c=e.firstElementChild;c;c=c.nextElementSibling) c.style.setProperty('scale',zoom,'important');
        }
      } else e.style.setProperty('--lg-big',zoom);
    }`);
    if (!storefront) {
      source += "\nimport { pocket } from './base.js'; import { prepareReturn } from '../scripts/donate/launch.js';";
      change('this.read(); this.go(this.marked(), true);', 'this.read(); this.go(this.marked(), true); if (pocket && !calm()) prepareReturn(this);');
    }
    change('read() {', `read() {
      const layout = this.drop.optics?.flow === 23 && tabLayout(this.el);
      this.trackWidth = layout?.width;
      this.layoutWidth = this.el.offsetWidth;
      this.drop.layoutBox = {clientWidth:this.el.clientWidth, clientHeight:this.el.clientHeight};`);
    change('el.offsetWidth * 0.026) * up.x) / el.offsetWidth', 'this.tabs.layoutWidth * 0.026) * up.x) / this.tabs.layoutWidth');
    change('  wire() {', `  clear() {
    this.on = -1; this.landing = 0; this.drop.rest.style.display = 'none';
    this.items.forEach(item => item.el.removeAttribute('data-lg-on'));
    if (this.drop.lifted) this.drop.lift(false);
    else if (!this.drop.busy) this.settle();
  }
  wire() {`);
    change('      this.grab();', `      const strip = el.parentElement, press = this.p;
      if (e.pointerType !== 'touch' || !strip?.hasAttribute('data-glass-scroll') || strip.scrollWidth <= strip.clientWidth) return this.grab();
      press.timer = setTimeout(() => {
        if (!this.dead && this.p === press && !press.moved) this.grab();
      }, 100);`);
    change('this.p = null; this.give?.to(false, p.moved);', `if (p.timer) { clearTimeout(p.timer); if (!p.on && !p.moved) this.grab(); }
      this.p = null; this.give?.to(false, p.moved);`);
    change('this.p = null; this.give?.to(false); if (p.on) this.go(this.on);', 'clearTimeout(p.timer); this.p = null; this.give?.to(false); if (p.on) this.on < 0 ? this.clear() : this.go(this.on);');
    change('this.dead = true;', 'this.dead = true; clearTimeout(this.p?.timer);');
    change('if (this.items[i] && this.marked()', 'if (!this.dead && this.on === i && this.items[i] && this.marked()');
  }
  if (name === 'drop.js') {
    // Android test only. Preserve the exact spring box and original label
    // scale. The copy and the underlying label use complementary clips.
    source += "\nimport { tabOptics } from '../scripts/donate/tab-optics.js';";
    change('paper(s) {', 'paper(s) { if (this.optics?.zoomOnly) return;');
    change("this.way === 'none' || this.drawn ? null", "this.way === 'none' || this.drawn || this.optics?.flatPane ? null");
    change('this.onframe?.(box, k, s.pad);', `if (this.optics?.zoomOnly && this.inked && this.inks.length) {
      const rect = {...box,x:box.x+SPILL,y:box.y+SPILL};
      this.inks[0].style.clipPath = 'path("' + boxPath(rect) + '")';
    }
    this.onframe?.(box, k, s.pad);`);
    change('else setBackdrop(this.bent, filterCss(g,', "else if (!this.optics?.clearLens) setBackdrop(this.bent, filterCss(g,");
    change('const pane = (this.mirror || this.deep) && this.pane,', "const pane = !this.optics?.flatPane && (this.mirror || this.deep) && this.pane,");
    source += "\nimport { repaintMode, isolateTint, releaseTint, boundMask, copyLens } from '../scripts/donate/repaint.js';";
    change('lens.set(map, W, H, { turn, pad, blur:', `if (!(this.repaint & 4) || copy || !copyLens(this.now?.lens,lens,map,turn,pad,W,H,Math.max(0.4,a.melt/dpr())))
          lens.set(map, W, H, { turn, pad, blur:`);
    change("this.edge = new Edge(this.veil);", `this.edge = new Edge(this.veil);
    this.optics = pocket && this.way==='live' ? ${storefront ?
      "this.host.matches('#topup .nd-tabs') ? {single:true,clearLens:true,flatPane:true,flow:23} : null" :
      "tabOptics(this.host,location.search)"} : null;
    ${storefront ? '' : "if (this.optics?.single) this.optics.flow=Number(new URLSearchParams(location.search).get('flow'));"}
    this.repaint = ${storefront ? '0' : 'pocket ? repaintMode(this.host) : 0'};
    if (this.repaint & 1) this.aperture = isolateTint(pane);
    this.edge.quiet = !!(this.repaint & 4);`);
    change('this.wear(s);', `if (this.repaint & 4) {
      if (s.print) s.print.direct=true;
      if (this.pane?.lens) this.pane.lens.direct=true;
    }
    this.wear(s);`);
    change('cut(tint, rect, 0, 0, w, H); cut(light, rect, -halo, -halo, w + halo * 2, H + halo * 2);',
      `if ((this.repaint & 2) && rect && lens?.gap)
      boundMask(lens.gap,rect,lens.pad,rect.w / s.W,rect.h / s.H);
    const bleed = this.repaint & 2 ? 3 : 99;
    cut(this.aperture || tint, rect, 0, 0, w, H, bleed);
    cut(light, rect, -halo, -halo, w + halo * 2, H + halo * 2, bleed);`);
    change('veil.style.opacity = pane.tint.style.opacity; this.edge.wash.style.opacity = (1 - (1 - o.veil) * h).toFixed(3);',
      `const alpha = pane.tint.style.opacity, wash = (1 - (1 - o.veil) * h).toFixed(3);
      if (!this.edge.quiet || this.veilAlpha !== alpha) veil.style.opacity = this.veilAlpha = alpha;
      if (!this.edge.quiet || this.washAlpha !== wash) this.edge.wash.style.opacity = this.washAlpha = wash;`);
    if (assets) {
      source += "\nimport { fixedTabs } from './paint.js';";
      source += `
function matchingPull(drop,o) {
  const last=drop.pullOptions;
  if (!last || last.bezel!==o.bezel || last.depth!==o.depth || last.gap!==o.gap ||
      last.ior!==o.ior || last.profile!==o.profile || last.most!==o.most) {
    drop.pullOptions=o;
    drop.rimPull=pullOf(o);
  }
  return drop.rimPull;
}`;
      change('warm(sizes) {', `warm(sizes) {
    if (fixedTabs && this.host.classList.contains('nd-tabs')) {
      this.widest = Math.max(...sizes.map(s=>s.w));
      return;
    }`);
    }
    source += "\nimport { LiveLens } from '../scripts/donate/render.js';";
    source += storefront ? "\nconst sharedTabs=false;" : "\nconst sharedTabs = pocket && new URLSearchParams(location.search).get('renderer') === 'shared';";
    change('null : new Lens(copy)', 'null : sharedTabs && !copy && this.host.classList.contains("nd-tabs") ? new LiveLens(this,Lens) : new Lens(copy)');
    change('s.W, s.H, rect, h);', 's.W, s.H, rect, h, s.lens instanceof LiveLens);');
    change('this.now = s; this.look = look;', 'this.now = s; this.look = look; s.lens?.select?.();');
    change('this.night, !!this.room);', 'this.night, !!this.room, (this.optics?.flow & 4) || s.lens instanceof LiveLens ? this : null, this.optics?.single);');
    const pull = assets ? 'fixedTabs ? matchingPull(this,o) : pullOf(o)' : 'pullOf(o)';
    change('pull: pullOf(o), shaped', 'pull: '+pull+', zeroOutside: pocket, shaped');
    source += "\nimport { pocket } from './base.js'; import { piecesAtRest } from './rest.js';";
    // The pane, veil and labels use the same relative path in different
    // coordinate systems. Only the absolute move needs formatting again.
    change('export function boxPath({ x, y, w, h, rx, ry }) {', `let lastOutline;
export function boxPath(rect) {
  if (!pocket) return originalOutline(rect);
  const { x, y, w, h, rx, ry } = rect, old = lastOutline;
  if (old && w === old.w && h === old.h && rx === old.rx && ry === old.ry)
    return 'M' + (x + rx).toFixed(2) + ' ' + y.toFixed(2) + old.relative;
  const path = originalOutline(rect);
  lastOutline = { w, h, rx, ry, relative:path.slice(path.indexOf('h')) };
  return path;
}
function originalOutline({ x, y, w, h, rx, ry }) {`);
    change("drop.way !== 'live' || calm()", storefront ? "drop.way !== 'live' || calm() || pocket" :
      "drop.way !== 'live' || calm() || (pocket && (!ink || !drop.host.isConnected || !drop.pane?.b || new URLSearchParams(location.search).get('warm') !== '1'))");
    change('const kind = [o.rainbow', "const kind = pocket ? 'android-tabs' : [o.rainbow");
    change('atRest(() => {', '(pocket ? requestAnimationFrame : atRest)(() => { if (pocket && !host.isConnected) { flown.delete(kind); return; }');
    change('d.aim(at, drop.radius ?? 20); d.lift(true);', `d.aim(at, drop.radius ?? 20);
    if (pocket) {
      // Exercise both scale directions on the rehearsal double only.
      // Uniform scaling misses the stretched light and compressed print.
      d.up.jump(.25); d.m.ex.jump(.06); d.m.ey.jump(-.09); d.draw();
      requestAnimationFrame(() => {
        const width = Math.max(...Array.from(host.querySelectorAll('[data-lg-item]'), item => item.offsetWidth), w);
        d.w.jump(width); d.m.x.jump(width/2+4);
        d.up.jump(.96); d.m.ex.jump(-.16); d.m.ey.jump(.14); d.draw();
        requestAnimationFrame(() => { d.destroy(); bar?.destroy(); stage.remove(); });
      });
      return;
    }
    d.lift(true);`);
    change('s.print?.draw(box, this.host,', 's.print?.draw(box, this.layoutBox || this.host,');
    change('clearTimeout(this.later);\n    const next = () => { const t = performance.now(); while (list.length && performance.now() - t < 6) this.lensFor(...list.shift()); if (list.length) this.later = setTimeout(next, 30); };\n    this.later = setTimeout(next, 120);', `this.pendingShapes = list;
    piecesAtRest(() => {
      if (this.pendingShapes !== list || !list.length) return false;
      const start = performance.now();
      do { this.lensFor(...list.shift()); } while (list.length && performance.now()-start < 6);
      return list.length > 0;
    });`);
    change('stop(this); clearTimeout(this.later);', `stop(this);
    if (this.aperture) releaseTint(this.pane,this.aperture);
    this.pendingShapes = null; clearTimeout(this.later);`);
  }
  if (name === 'spring.js') change("export const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;", "const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'); export const calm = () => reduced && reduced.matches;");
  if (name === 'moves.js') change('function lookOn() {', "function lookOn(event) { if (/^(color|background-color|border-.*-color|box-shadow)$/.test(event?.propertyName)) return;");
  if (name === 'base.js') change('const all = () => requestAnimationFrame(() => themed.forEach((f) => f()));', `let scheduled = false;
    const theme = () => document.documentElement.style.cssText.replace(/--(?:tg-(?:viewport|safe-area|content-safe-area|controls)|home-controls|ios-(?:safe|content|status|obscured)|desktop-tg)[^:]*:[^;]*;?/g,'').trim();
    let previous = theme();
    const all = records => {
      if (scheduled || (Array.isArray(records) && records.every(r => r.attributeName === 'style') && theme() === previous)) return;
      scheduled = true;
      requestAnimationFrame(() => { scheduled = false; previous = theme(); themed.forEach(f => f()); });
    };`);
  if (name === 'paint.js') {
    if (assets) {
      const enabled=storefront ? "pocket" : "pocket && new URLSearchParams(location.search).get('assets')==='1'";
      source += "\nexport const fixedTabs = "+enabled+" ? "+JSON.stringify(assets)+" : null;";
      change('shelf.get(key) || make()', 'shelf.get(key) || fixedTabs?.[key] || make()');
    }
    // Expose the fork's existing math to the preview only.
    source += "\nexport { once, walkBox, grain, pen, fade, cutOf, ALL }; import { pocket } from './base.js';";
    change('x0, X, W], [y0, Y, H], fn) {','x0, X, W], [y0, Y, H], fn, pixels) {');
    change('fn(j * W + i, d, q);',`fn(j * W + i, d, q);
      // The horizontal straight has identical depth and normal. Never
      // duplicate a dithered map pixel or cross into the rounded corners.
      if (pixels && !q.x && x > c + edge && x < w - c - edge) {
        const end = Math.min(W, Math.floor((w - c - edge - x0) * W / X));
        if (end > i + 1) {
          pixels.fill(pixels[j * W + i], j * W + i + 1, j * W + end);
          i = end - 1;
        }
      }`);
    change('shadeAt(d, o)));', 'shadeAt(d, o)), pocket && whole ? new Uint32Array(img.data.buffer) : null);');
  }
  if (name === 'print.js' || name === 'lens.js') {
    source += '\nfunction svgWrite(el,k,v) { if (el.getAttribute(k) !== v) el.setAttribute(k,v); }';
    source += "\nimport { placeTiles } from '../scripts/donate/tiles.js'; import { pocket } from './base.js';";
    const print = name === 'print.js';
    const head = 'for (const [m, p, el] of this.' + (print ? 'pictures' : 'gap.list') + ') {';
    const call = print ? 'this.pictures,W,H,x0,y0,kx,ky' :
      'this.gap.list,w,h,this.pad + rect.x,this.pad + rect.y,kx,ky';
    change(head, 'if (pocket) return placeTiles(' + call + ',this.direct);\n    ' + head);
    change('el.setAttribute(k, a[k].toFixed(3))', 'svgWrite(el,k,a[k].toFixed(3))');
    if (name === 'lens.js') {
      source += "\nimport { updateHole } from '../scripts/donate/render.js';";
      change('hole(map, w, h, rect, k) {', `hole(map, w, h, rect, k, reuse) {
    const current = this.gap || this.parked;
    if (reuse && rect && current && map && current.map !== map) updateHole(current,map);`);
      // Park at most one detached mask per lens, only between live flights.
      change('this.gap = null; this.size(w + pad', 'this.parked = null; this.gap = null; this.size(w + pad');
      change('this.gap?.nodes.forEach((e) => e.remove());', `if (pocket && !rect && this.gap) this.parked = this.gap;
      this.gap?.nodes.forEach((e) => e.remove());`);
      change("const kids = document.createDocumentFragment(), list = pictures(map, 'hole', kids)",
        `if (this.parked && this.parked.map === map) {
        this.gap = this.parked;
        this.el.append(...this.gap.nodes);
      } else {
      const kids = document.createDocumentFragment(), list = pictures(map, 'hole', kids)`);
      change('this.el.append(kids); this.size(this.w, this.h);', `this.el.append(kids);
      }
      this.parked = null;
      this.size(this.w, this.h);`);
    }
    if (name === 'print.js') {
      if (assets) {
        source += "\nimport { fixedTabs } from './paint.js'; import { copyPrint } from '../scripts/donate/copy-print.js';";
      }
      source += "\nimport { printMaps } from '../scripts/donate/print-maps.js';";
      source += "\nimport { sharePrint } from '../scripts/donate/render.js';";
      change('scale, night, asWindow)', 'scale, night, asWindow, owner, single)');
      change('this.window && safari() ? ONCE', 'single || (this.window && safari()) ? ONCE');
      change('this.el = node(\'filter\'', `const maps = pocket && !this.window && (split || single) &&
      printMaps(size.W,size.H,Math.max(0,R-inset),o,readings.map(([at])=>at*ALONG*scale));
    if (maps && owner && sharePrint(owner,this,maps,night,Math.max(SOFT*scale,0.65/dpr).toFixed(3))) return;
    ${assets ? 'if (maps && fixedTabs && !owner && copyPrint(this,id,maps,night,Math.max(SOFT*scale,0.65/dpr).toFixed(3),shelf())) return;' : ''}
    this.el = node('filter'`);
      change('draw(rect, host, pull) {', 'draw(rect, host, pull) { this.select?.();');
      change('const map = boxBend(size.W', 'const map = maps ? maps[i] : boxBend(size.W');
      change('this.el.setAttribute(k, a[k].toFixed(4))', 'svgWrite(this.el,k,a[k].toFixed(4))');
      change("el.setAttribute('scale', (scale * pull", "svgWrite(el,'scale', (scale * pull");
    }
  }
  if (name === 'edge.js') {
    change("this.wash.style.background = tint.style.background; this.wash.style.setProperty('--lg-more', tint.style.getPropertyValue('--lg-more'));",
      `const bg=tint.style.background, more=tint.style.getPropertyValue('--lg-more');
    if (!this.quiet || this.washBg!==bg) this.wash.style.background=this.washBg=bg;
    if (!this.quiet || this.washMore!==more) this.wash.style.setProperty('--lg-more',this.washMore=more);`);
    // Cache both densities of each corner, preserving all sample points.
    change('const bow = (cx, cy, a) => {', `const arcs = this.arcs ||= [];
    let corner = 0;
    const bow = (cx, cy, a) => {`);
    change('for (let i = 1; i < k; i++) { const q = a + (Math.PI / 2) * (i / k), c = Math.cos(q), s = Math.sin(q); put(cx + c * r, cy + s * r, -c, -s); }',
      `const slot = 2 * corner++ + Number(near);
      let arc = arcs[slot];
      if (!arc || arc.cx !== cx || arc.cy !== cy || arc.r !== r || arc.k !== k) {
        const points = [];
        for (let i = 1; i < k; i++) {
          const q = a + (Math.PI / 2) * (i / k), c = Math.cos(q), s = Math.sin(q);
          points.push(cx + c * r, cy + s * r, -c, -s);
        }
        arc = arcs[slot] = {cx,cy,r,k,points};
      }
      const p = arc.points;
      for (let i = 0; i < p.length; i += 4) put(p[i],p[i+1],p[i+2],p[i+3]);`);
    // Beyond the outer bounds pullOf is zero, and neither chromatic
    // path accepts depth below -2*STEP. Include the inset and a px margin.
    change("let edge = '', thin = '';", `const inset = this.thin ? Math.abs(this.at) : 0;
    const marginX = 1 + inset + 2 * STEP * sx, marginY = 1 + inset + 2 * STEP * sy;
    this.fixed ||= [];
    let edge = '', thin = '';`);
    change('const p = seen(i, 0, 0);', `if (s.zeroOutside && (
        X[i] < cx - marginX || X[i] > cx + drop.w + marginX ||
        Y[i] < cy - marginY || Y[i] > cy + drop.h + marginY)) {
        D[i] = -Infinity;
        const last = this.fixed[i];
        if (!last || last.x !== X[i] || last.y !== Y[i] || last.nx !== N[i] ||
            last.ny !== M[i] || last.at !== this.at || last.thin !== !!this.thin) {
          const text = f(X[i]) + ' ' + f(Y[i]);
          const inner = this.thin ? f(X[i] + N[i] * this.at) + ' ' + f(Y[i] + M[i] * this.at) : '';
          this.fixed[i] = {x:X[i],y:Y[i],nx:N[i],ny:M[i],at:this.at,thin:!!this.thin,text,inner};
        }
        edge += (i ? 'L' : 'M') + this.fixed[i].text;
        if (this.thin) thin += (i ? 'L' : 'M') + this.fixed[i].inner;
        continue;
      }
      const p = seen(i, 0, 0);`);
    // Keep the same Float64 math and exact SVG commands. Only the populated
    // prefix is read. A panel owns its scratch space until it is destroyed.
    change('const P = new Float64Array(n * 2), D = new Float64Array(n);', `if (!this.depths || this.depths.length < n) {
      const capacity = Math.ceil(n / 64) * 64;
      this.points = new Float64Array(capacity * 2);
      this.depths = new Float64Array(capacity);
      this.rays = new Float64Array(capacity * 3);
      this.labels = new Array(capacity);
    }
    const P = this.points, D = this.depths, rays = this.rays, labels = this.labels;`);
    // The colour paths share the centre ray. Save it before the inset
    // stroke overwrites q, preserving the order of floating point operations.
    change('out.d = d; return out;', 'out.d = d; out.pull = c; return out;');
    change("edge += (i ? 'L' : 'M') + f(p.x) + ' ' + f(p.y);", `
      rays[3*i] = q.x; rays[3*i+1] = q.y; rays[3*i+2] = p.pull;
      labels[i] = f(p.x) + ' ' + f(p.y);
      edge += (i ? 'L' : 'M') + labels[i];`);
    change('const p = seen(i, 0, way * a * (1 - smooth((D[i] / z - NEAR) / (DEEP - NEAR)))), x = P[i * 2]',
      `const aside = way * a * (1 - smooth((D[i] / z - NEAR) / (DEEP - NEAR)));
        const nx = rays[3*i], ny = rays[3*i+1], c = rays[3*i+2];
        out.x = X[i] + (nx * c + ny * aside) * sx;
        out.y = Y[i] + (ny * c - nx * aside) * sy;
        const p = out, x = P[i * 2]`);
    change("const here = f(x) + ' ' + f(y), off", "const here = labels[i], off");
    change("this.hues.forEach((e, i) => e.setAttribute('d', paths[i]));",
      "this.hues.forEach((e, i) => { if (e.getAttribute('d') !== paths[i]) e.setAttribute('d', paths[i]); });");
  }
  if (name === 'pane.js') {
    change('this.paint(); this.o = this.resolve(); this.refresh();','this.refresh();');
    change("this.way === 'live' ? new Lens()","this.way === 'live' && !this.measureButton ? new Lens()");
    change('resized() {','resized() { this.measureButton?.();');
    change('const was = this.o, o =','const was = this.o || {}, o =');
    change('this.glass = [b, o, dpr];', 'this.glass = [b, o, dpr]; this.pendingBend = this.covers && this.full === 1; if (this.pendingBend) return;');
    change('this.lens?.strength(k * z);', `if (this.pendingBend && (k !== 1 || !this.covers)) {
      this.pendingBend = false; this.grind(this.lens ||= new Lens(this.way === 'copy'));
    }
    this.lens?.strength(k * z);`);
    change("this.covers && (k === 1 || this.way === 'copy')", "this.covers && (k === 1 || (this.way === 'copy' && this.solid))");
  }
  if (name === 'button.js') {
    if (storefront) {
      // Match the shipped Android Mono 23 button profile. Keep the original
      // spring/label motion and leave non-Android and non-live paths untouched.
      change("import { make } from './base.js';", "import { make, pocket, radiusOf } from './base.js';");
      change('export class Button extends Pane {', `const ndMono23 = {single:true, clearLens:true, flatPane:true, flow:23};
export class Button extends Pane {
  get monoProfile() { return pocket && this.way === 'live' ? ndMono23 : null; }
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
  }`);
    }
    source += "\nimport { motion } from '../scripts/donate/motion.js'; Object.assign(Button.prototype,motion);";
    change('this.down = (e)', 'this.measureButton(); this.down = (e)');
    change('this.move(e); animate(this);', 'this.move(e);');
    change('10); animate(this);', "10); this.runButton(e, e.type === 'pointerdown');");
    change('this.unhook(); animate(this);', 'this.unhook(); this.runButton(e,true);');
    change('return this.solid && this.full', 'return this.full === 1 || this.solid && this.full');
    change('const w = el.offsetWidth, h = el.offsetHeight', 'const w = this.layoutW || el.offsetWidth, h = this.layoutH || el.offsetHeight');
    change('destroy() { stop(this);', 'destroy() { this.stopButton(); stop(this);');
  }
  return source;
}
