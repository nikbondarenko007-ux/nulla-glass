// Android strip and Mono tab precomputation. A single speculative shape is in flight.
// A press never consults this queue. It always uses the synchronous renderer.
import { config } from './base.js';
import { moving } from './spring.js';
import { keys, known, admit } from './raster.js';

const script = typeof document !== 'undefined' && document.currentScript?.src;
const jobs = new Map(), pointers = new Set();
const events = ['pointerdown','pointerup','pointercancel','touchstart','touchmove','touchend','touchcancel',
  'wheel','scroll','keydown','visibilitychange','pagehide','pageshow','blur'];
const capture = {capture:true,passive:true};
let worker, pending, failed, listening, hidden, timer, last = 0, id = 0;

function dispose() {
  clearTimeout(pending?.timeout);
  pending = null;
  worker?.terminate();
  worker = null;
}
function schedule(delay = 50) {
  clearTimeout(timer);
  if (!jobs.size || document.hidden || hidden || pointers.size) return;
  timer = setTimeout(pump, Math.max(delay,500 - (performance.now()-last)));
}
function activity(event) {
  const {type,pointerId} = event;
  if (type === 'pointerdown') pointers.add(pointerId);
  if (type === 'pointerup' || type === 'pointercancel') pointers.delete(pointerId);
  if (type === 'pagehide' || type === 'pageshow') hidden = type === 'pagehide';
  if (type === 'blur' || hidden || document.hidden) pointers.clear();
  if (hidden || document.hidden || (pending && ['pointerdown','touchstart','keydown','wheel','scroll','touchmove'].includes(type))) dispose();
  last = performance.now();
  schedule();
}
function cleanup() {
  for (const [owner,job] of jobs) if (!job.valid()) jobs.delete(owner);
  if (pending && !pending.job.valid()) dispose();
  if (jobs.size || !listening) return;
  dispose();
  clearTimeout(timer);
  listening = hidden = false;
  pointers.clear();
  for (const name of events) removeEventListener(name,activity,capture);
}
export function cancelWarm(owner) {
  if (!jobs.delete(owner)) return;
  if (pending?.job.owner === owner) dispose();
  cleanup();
  schedule();
}
export function queueWarm(job) {
  if (jobs.get(job.owner)?.plan === job.plan) return;
  cancelWarm(job.owner);
  if (!job.build && !available()) return;
  if (jobs.size >= 16) cancelWarm(jobs.keys().next().value);
  job.begin();
  jobs.set(job.owner,job);
  if (!listening) {
    listening = true;
    last = performance.now();
    for (const name of events) addEventListener(name,activity,capture);
  }
  schedule();
}
function fail() {
  dispose();
  failed = true;
  schedule();
}
function available() {
  return !failed && config.warmWorker !== false && typeof Worker === 'function' && typeof OffscreenCanvas === 'function';
}
function request(job,requests,signature) {
  if (!available()) return false;
  try {
    if (!worker) {
      if (!config.warmWorker && !script) return false;
      const url = config.warmWorker ? new URL(config.warmWorker,document.baseURI) : new URL('liquid-glass-warm.js',script);
      if (url.origin !== location.origin) return false;
      if (!config.warmWorker) url.search = new URL(script).search;
      const current = worker = new Worker(url);
      current.onmessage = ({data}) => {
        if (current !== worker || !pending || data.id !== pending.id) return;
        const task = pending;
        clearTimeout(task.timeout);
        pending = null;
        if (data.error || !Array.isArray(data.keys) || !Array.isArray(data.entries)) return fail();
        if (task.job.valid()) {
          admit(data.entries);
          if (task.job.build) task.job.ready = {signature:task.signature,keys:data.keys};
          else advance(task.job);
        }
        schedule(0);
      };
      current.onerror = current.onmessageerror = () => { if (worker === current) fail(); };
    }
    pending = {id:++id,job,signature,timeout:setTimeout(fail,15000)};
    worker.postMessage({id,requests,cached:keys()});
    return true;
  } catch { fail(); return false; }
}
function pump() {
  cleanup();
  if (!jobs.size || document.hidden || hidden || pointers.size || pending) return;
  if (moving() || performance.now()-last < 500) return schedule(120);
  const job = jobs.values().next().value;
  const requests = job.requests();
  if (requests) {
    // Fixed tabs populate only the raster shelf. There is no second
    // main-thread build to match against a serialized request.
    const signature = job.build && JSON.stringify(requests);
    const ready = job.ready && job.ready.signature === signature && job.ready.keys.every(known);
    job.ready = null;
    if (!ready && request(job,requests,signature)) return;
    job.build?.();
  }
  advance(job);
  schedule(16);
}
function advance(job) {
  job.advance();
  jobs.delete(job.owner);
  if (job.valid()) jobs.set(job.owner,job);
  cleanup();
}
