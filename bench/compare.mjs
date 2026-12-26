// Optional local driver. Use an already installed playwright-core, outside the library.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { serve } from './server.mjs';
import assert from 'node:assert/strict';

const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const [engine = 'chrome', options = 'probe&hz=60', mode = 'profile', rounds = '1'] = process.argv.slice(2);
const webkit = engine === 'webkit', android = engine === 'android-ua';
const server = await serve();
const url = 'http://127.0.0.1:' + server.address().port + '/?';
const browser = await (webkit ? pw.webkit : pw.chromium).launch(webkit ? {} : {
  channel: engine === 'edge' ? 'msedge' : 'chrome', args: ['--enable-precise-memory-info']
}).catch(e => { server.close(); throw e; });
const dir = '_lab/' + engine + '-' + mode + '-' + options.replace(/[^a-z0-9-]/gi,'_');
mkdirSync(dir, {recursive: true});
const metrics = async session => Object.fromEntries((await session.send('Performance.getMetrics')).metrics
  .filter(m => /^(LayoutCount|LayoutDuration|RecalcStyleCount|RecalcStyleDuration|ScriptDuration|TaskDuration)$/.test(m.name))
  .map(m => [m.name,m.value]));
async function test(version, round) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, ...(android && { userAgent: 'Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36' }) });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0,200)); });
  const session = !webkit && await context.newCDPSession(page);
  if (session) await session.send('Performance.enable');
  await page.addInitScript(() => {
    let seed = 372;
    Math.random = () => (seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296;
  });
  if (mode === 'frames') {
    await page.clock.install({time: new Date('2025-01-01T00:00:00Z')});
    await page.clock.pauseAt(new Date('2025-01-01T00:00:02Z'));
  }
  await page.goto(url + 'v=' + version + '&' + options);
  await page.waitForFunction(() => !!window.lab, null, {timeout:8000}).catch(e => {throw Error(errors.join('\n') || e.message);});
  if (mode === 'frames') {
    await page.clock.runFor(2600); await page.waitForTimeout(700); await page.clock.runFor(1500);
  } else await page.waitForTimeout(3000);
  const meta = await page.evaluate(() => lab.meta);
  assert.equal(meta.components, options.includes('knobs') ? 2 : 10);
  assert.equal(meta.width, 390);
  if (android || options.includes('engine=copy')) assert.equal(meta.path, 'copy');
  if (mode === 'frames') {
    const { capture } = await import('./frames.mjs');
    const result = await capture(page, dir, version, options.includes('knobs'));
    assert.deepEqual(errors, []);
    await context.close();
    return result;
  }
  if (mode === 'warm') {
    await page.evaluate(() => lab.cycle());
    await page.waitForTimeout(1600);
  }
  const events = [];
  if (session && mode === 'trace') {
    session.on('Tracing.dataCollected', ({value}) => {
      for (const e of value) if (e.ph === 'X' && ['Paint','Layout','CompositeLayers','Layerize','UpdateLayoutTree','RasterTask'].includes(e.name)) events.push(e);
    });
    await session.send('Tracing.start', {categories:'devtools.timeline,disabled-by-default-devtools.timeline'});
  }
  const before = session && await metrics(session);
  const result = await page.evaluate(() => lab.run());
  if (session) {
    const after = await metrics(session);
    result.cpu = Object.fromEntries(Object.keys(after).map(k => [k,after[k]-before[k]]));
  }
  if (session && mode === 'trace') {
    const done = new Promise(resolve => session.once('Tracing.tracingComplete',resolve));
    await session.send('Tracing.end'); await done;
    result.trace = {};
    for (const e of events) {
      const bucket = result.trace[e.name] ||= { count:0, ms:0 };
      bucket.count++; bucket.ms += e.dur / 1000;
    }
  }
  result.after = await page.evaluate(() => lab.dispose());
  result.browser = browser.version();
  result.errors = errors;
  writeFileSync(dir + '/' + version + round + '.json', JSON.stringify(result,null,2));
  const {active:a, idle:i, cpu, after} = result;
  console.log(version, round, meta.path, JSON.stringify({fps:a.fps, p95:a.p95, p99:a.p99, missed:a.missed,
    long:a.longTasks, cpu:cpu?.TaskDuration, layouts:cpu?.LayoutCount, idle:i.calls?.draw,
    ...a.calls, eyeGpuMs:a.calls?.eyeGpuMs?.length, after:after.calls?.raf, failures:after.failures, errors},
    (k,v) => typeof v === 'number' ? +v.toFixed(3) : v));
  if (version === 'fork') {
    assert.deepEqual(after.failures, []);
    if (after.calls) assert.equal(after.calls.raf, 0);
  }
  assert.equal(after.alive, 0); assert.deepEqual(errors, []);
  await context.close();
}
try {
  for (let i = 0; i < Number(rounds); i++) {
    const versions = ['original','fork'];
    if (i % 2) versions.reverse();
    const a = await test(versions[0], i), b = await test(versions[1], i);
    if (mode === 'frames') {
      const { compare } = await import('./frames.mjs');
      await compare(browser, dir, a, b);
    }
  }
} finally { await browser.close(); server.close(); }
