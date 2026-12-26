import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

export async function capture(page, dir, version, knobs) {
  const results = [];
  await page.evaluate(() => lab.counter?.reset());
  const take = async ms => {
    await page.clock.runFor(ms);
    // Let the compositor present while the simulation clock stays frozen.
    await page.waitForTimeout(350);
    const data = await page.screenshot({clip: {x:0,y:0,width:390,height:500}});
    writeFileSync(dir + '/' + version + '-' + results.length + '.png', data);
    const pose = await page.evaluate(() => [...document.querySelectorAll('main [data-glass], main .lg-drop, main .lg-pill')]
      .map(el => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return [x,y,width,height,getComputedStyle(el).transform];
      }));
    results.push({hash:createHash('sha256').update(data).digest('hex'),pose});
  };
  await take(160);
  if (!knobs) {
    await page.evaluate(() => {
      lab.pointer(lab.get('button'),'down');
      lab.pointer(document.querySelector('#loupe'),'down',.17);
    });
    for (let i = 0; i < 8; i++) {
      await page.evaluate(i => lab.pointer(document.querySelector('#loupe'),'move',.17+i*.09),i);
      await take(16);
    }
    await page.evaluate(() => {
      lab.pointer(document.querySelector('#loupe'),'up',.8);
      lab.pointer(lab.get('button'),'up');
      lab.loupe.select(2);
    });
    for (const dt of [16,16,16,32,64,128,320]) await take(dt);
    await page.evaluate(() => { lab.menu.open(); lab.get('switch').querySelector('input').click(); });
    for (const dt of [32,64,128,240]) await take(dt);
    await page.evaluate(() => { lab.menu.close(); lab.get('slider').querySelector('input').value = 80; });
    for (const dt of [32,64,128,480]) await take(dt);
  } else {
    await page.evaluate(() => {
      const input = lab.get('slider').querySelector('input');
      lab.pointer(input,'down');
      lab.pointer(lab.get('switch'),'down');
    });
    for (const dt of [16,16,16,16,32,64,96]) await take(dt);
    await page.evaluate(() => {
      const input = lab.get('slider').querySelector('input');
      input.value = 30;
      lab.pointer(input,'up');
      lab.pointer(lab.get('switch'),'up');
    });
    for (const dt of [16,48,96,240]) await take(dt);
  }
  const calls = await page.evaluate(() => lab.counter?.read());
  if (calls) {
    writeFileSync(dir + '/' + version + '-calls.json', JSON.stringify(calls));
    console.log(version,'draws',calls.draw,'uniforms',calls.uniform,'eye',calls.eyeDraw,calls.eyeUniform,'tabs',calls.tabData);
  }
  writeFileSync(dir + '/' + version + '.json', JSON.stringify(results));
  console.log(version, results.length, 'samples, distinct images', new Set(results.map(x=>x.hash)).size);
  assert.ok(new Set(results.map(x => x.hash)).size > 10);
  return results;
}

export async function compare(browser, dir, a, b) {
  const page = await browser.newPage();
  const diffs = [];
  for (const [i, sample] of a.entries()) {
    assert.deepEqual(sample.pose, b[i].pose, 'Geometry at frame ' + i);
    if (sample.hash === b[i].hash) continue;
    const images = ['original','fork'].map(k => 'data:image/png;base64,' + readFileSync(dir + '/' + k + '-' + i + '.png','base64'));
    const delta = await page.evaluate(async urls => {
      const images = await Promise.all(urls.map(async url => {
        const im = new Image(); im.src = url; await im.decode();
        const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        const ctx = c.getContext('2d'); ctx.drawImage(im,0,0);
        return ctx.getImageData(0,0,c.width,c.height).data;
      }));
      const [left,right] = images;
      if (left.length !== right.length) throw Error('Image size mismatch');
      let pixels = 0, max = 0;
      for (let j = 0; j < left.length; j += 4) {
        let diff = 0;
        for (let k = j; k < j + 4; k++) diff = Math.max(diff, Math.abs(left[k]-right[k]));
        if (diff) pixels++;
        max = Math.max(diff,max);
      }
      return {pixels, max};
    }, images);
    diffs.push({i,...delta});
  }
  await page.close();
  writeFileSync(dir + '/diff.json', JSON.stringify(diffs));
  console.log('Different PNGs:',diffs.length,'max channel:',Math.max(0,...diffs.map(x=>x.max)),'max pixels:',Math.max(0,...diffs.map(x=>x.pixels)));
  // Even the unchanged baseline showed isolated 1/255 compositor rounding differences.
  assert.deepEqual(diffs.filter(d => d.max > 1 || d.pixels > 78), []);
}
