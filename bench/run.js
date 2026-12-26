import { probe } from './probe.js';

const params = new URLSearchParams(location.search);
const version = params.get('v') === 'original' ? 'original' : 'fork';
const counter = params.has('probe') ? probe() : null;
const { glass, config } = await import('/' + version + '.mjs');
if (params.get('engine') === 'copy') config.engine = 'copy';
const $ = s => document.querySelector(s);
const stage = $('main'), canvas = $('#bg'), pen = canvas.getContext('2d');
function paint(t) {
  const grad = pen.createLinearGradient(0, 0, 780, 1100);
  grad.addColorStop(0, '#78ceff'); grad.addColorStop(.5, '#fce4cb'); grad.addColorStop(1, '#89e7b9');
  pen.fillStyle = grad; pen.fillRect(0, 0, 780, 1100);
  for (let i = -15; i < 24; i++) {
    pen.fillStyle = i % 2 ? '#4332dd66' : '#ff5b5488';
    pen.beginPath(); pen.arc(390 + 310 * Math.sin(i * 2.4 + t), i * 66, 68, 0, Math.PI * 2); pen.fill();
  }
  pen.fillStyle = '#11335566';
  for (let x = 0; x < 780; x += 37) pen.fillRect(x, 0, 3, 1100);
}
paint(0);
let video, stream, animation;
if (params.has('film')) {
  stream = canvas.captureStream();
  video = document.createElement('video');
  video.id = 'bg'; video.muted = video.playsInline = true; video.srcObject = stream;
  canvas.replaceWith(video); paint(0); await video.play();
}
function film() {
  animation = requestAnimationFrame(t => { paint(t / 600); film(); });
}
const els = [...stage.querySelectorAll('[data-glass]')];
const buttons = [...stage.querySelectorAll('nav button')];
const knobs = params.has('knobs');
const subset = knobs ? ['slider','switch'] : params.get('only')?.split('+');
const partial = subset && !subset.includes('all');
const targets = partial ? els.filter(el => subset.includes(el.id || el.dataset.glass)) : els;
const controllers = [].concat(glass(targets, { source: '#bg' }));
const get = type => els.find(el => el.dataset.glass === type);
const loupe = glass.get($('#loupe')), menu = glass.get(get('menu'));
const meta = { version, engine: config.engine, path: loupe?.way ?? config.engine, width: innerWidth, height: innerHeight,
  dpr: devicePixelRatio, components: controllers.length, video: !!video, probe: !!counter };
$('#info').textContent = [version, meta.path, innerWidth + ' × ' + innerHeight, 'DPR ' + devicePixelRatio].join(' · ');
params.set('v', version === 'original' ? 'fork' : 'original');
$('#other').textContent = 'Switch to ' + params.get('v'); $('#other').href = '?' + params;
const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const heap = () => performance.memory?.usedJSHeapSize ?? null;
const long = [], latency = [];
const supported = globalThis.PerformanceObserver?.supportedEntryTypes?.includes('longtask');
if (supported) new PerformanceObserver(list => long.push(...list.getEntries())).observe({ type: 'longtask' });
addEventListener('pointerdown', e => {
  const start = performance.now();
  requestAnimationFrame(() => latency.push(performance.now() - start));
}, true);
function pointer(el, type, x = .5) {
  const r = el.getBoundingClientRect();
  el.dispatchEvent(new PointerEvent('pointer' + type, { bubbles: true, cancelable: true, pointerId: 10,
    pointerType: 'touch', isPrimary: true, buttons: type === 'up' ? 0 : 1,
    clientX: r.left + x * r.width, clientY: r.top + r.height / 2 }));
}
async function press(el, ms = 75) {
  pointer(el, 'down'); await wait(ms); pointer(el, 'up'); el.click();
}
async function drag(el, change) {
  pointer(el, 'down', .15);
  for (let i = 0; i <= 12; i++) {
    const x = .15 + i * .06;
    pointer(el, 'move', x); change?.(x); await wait(16);
  }
  pointer(el, 'up', .87);
}
let phase = 'idle';
async function cycle() {
  phase = 'press';
  await press(get('button')); await press(get('clear'));
  for (let i = 0; i < 4; i++) await press(get('button'), 42);
  phase = 'switch+water'; await press(get('switch')); await press(buttons[4]);
  phase = 'loupe'; await press(buttons[2], 145);
  await drag($('#loupe')); await press(buttons[0], 115);
  phase = 'menu'; menu.open(); await wait(320); menu.close(); await wait(230);
  phase = 'slider'; const slider = get('slider').querySelector('input');
  await drag(slider, x => { slider.value = x * 100; slider.dispatchEvent(new Event('input', { bubbles: true })); });
  phase = 'scrubber'; await drag(get('scrubber')); phase = 'text'; await drag(get('text'));
  phase = 'scroll';
  for (let i = 0; i <= 16; i++) { scrollTo(0, Math.round(140 * Math.sin(i * Math.PI / 16))); await wait(16); }
  phase = 'settle'; await wait(450);
}
const pct = (a, p) => a.length ? a.slice().sort((x,y) => x-y)[Math.ceil(a.length * p) - 1] : null;
async function measure(work) {
  const timeline = [], frames = [], before = heap();
  latency.length = 0; counter?.reset();
  let last = await frame(), first = last, id;
  function sample(t) { if (params.has('timeline')) timeline.push([phase, +(t-last).toFixed(2)]); frames.push(t - last); last = t; id = requestAnimationFrame(sample); }
  id = requestAnimationFrame(sample);
  await work(); await frame(); cancelAnimationFrame(id);
  const span = last - first, hz = Number(params.get('hz')) || Math.round(1000 / pct(frames, .2));
  const tasks = long.filter(e => e.startTime >= first && e.startTime < last);
  return { timeline, span, hz, fps: frames.length * 1000 / span, mean: span / frames.length,
    p95: pct(frames, .95), p99: pct(frames, .99),
    missed: frames.reduce((n, t) => n + Math.max(0, Math.round(t * hz / 1000) - 1), 0),
    downToRafP95: pct(latency, .95), longTasks: supported ? tasks.length : null,
    longMs: supported ? tasks.reduce((n,e) => n + e.duration, 0) : null, heapBefore: before, heapAfter: heap(),
    calls: counter?.read() };
}
async function run() {
  scrollTo(0,0);
  const idle = await measure(() => wait(1200));
  const active = await measure(async () => {
    if (video) film();
    try { for (let i = 0; i < (Number(params.get('loops')) || 1); i++) await cycle(); }
    finally { cancelAnimationFrame(animation); }
  });
  return { meta, idle, active };
}
async function dispose() {
  const failures = [];
  for (const el of els) {
    try { glass.remove(el); } catch (e) { failures.push([el.dataset.glass, String(e)]); }
  }
  stream?.getTracks().forEach(t => t.stop());
  await wait(1200); counter?.reset(); await wait(1200);
  return { failures, alive: els.filter(el => glass.get(el)).length, calls: counter?.read() };
}
window.lab = { run, dispose, meta, pointer, cycle, counter, glass, loupe, menu, get };
$('#start').disabled = !!partial;
$('#start').onclick = async () => {
  $('#start').disabled = true;
  try { $('pre').textContent = JSON.stringify(await run(), null, 2); }
  finally { $('#start').disabled = !!partial; }
};
