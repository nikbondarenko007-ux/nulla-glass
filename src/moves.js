// Modified by Nulla Glass: Mono 23 integration.
// Things on a page move for many reasons: somebody scrolls, the window gets another size, something is dragged, CSS
// animates it. Glass that keeps in step with a picture is then asked to look where it is now, in every frame.
const lookers = new Set();
let queued = null, unwire, until = 0, rounds = 0;

const LONG = 900;      // ms: so long everybody goes on looking after CSS has begun to move something
const AFTER = 250;     // ms: and so long after something was last seen to move

/** Whoever finds that something has moved returns true, and then everybody looks again in the next frame. */
function look() {
  queued = null; let moved = false;
  lookers.forEach((fn) => { if (fn()) moved = true; });
  if (moved) stay(AFTER);
  if (performance.now() < until) lookSoon();
}
export function lookSoon() { if (lookers.size && queued === null) queued = requestAnimationFrame(look); }
const stay = (ms) => { until = Math.max(until, performance.now() + ms); };

/** CSS tells when it begins to move something, but not where that is. So from then on everybody looks for a while. */
export function lookOn(event) {
  if (lookers.size === 1 && (event?.propertyName === 'filter' || event?.propertyName === 'opacity') &&
      lookers.values().next().value.ignores?.(event.target)) return;
  if (/^(color|background-color|border-.*-color|box-shadow)$/.test(event?.propertyName)) return;
  stay(LONG); lookSoon();
}

// A script moves things, or hides them, and tells nobody. So somebody looks now and then, even when it is quiet.
function patrol() { clearTimeout(rounds); if (lookers.size && !document.hidden) { lookSoon(); rounds = setTimeout(patrol, 280); } }

/** fn is called whenever something may have moved, and returns true if it has. Returns how to stop that. */
export function onMove(fn) {
  lookers.add(fn);
  if (!unwire) { unwire = wire(); patrol(); }
  return () => {
    if (!lookers.delete(fn) || lookers.size) return;
    unwire(); unwire = null; clearTimeout(rounds);
    if (queued !== null) cancelAnimationFrame(queued);
    queued = null; until = 0;
  };
}
function wire() {
  const off = [];
  const listen = (type, fn, options) => {
    addEventListener(type, fn, options);
    off.push(() => removeEventListener(type, fn, options));
  };
  listen('scroll', lookSoon, { capture: true, passive: true });
  listen('resize', lookSoon, { passive: true });
  listen('pointermove', (e) => { if (e.buttons) lookSoon(); }, { capture: true, passive: true });
  for (const n of ['transitionrun', 'transitionstart', 'animationstart']) listen(n, lookOn, { capture: true, passive: true });
  for (const n of ['click', 'keydown']) listen(n, lookSoon, { capture: true, passive: true });
  document.addEventListener('visibilitychange', patrol);
  return () => {
    document.removeEventListener('visibilitychange', patrol);
    off.forEach(remove => remove());
  };
}
