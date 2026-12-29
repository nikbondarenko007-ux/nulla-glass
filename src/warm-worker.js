// The worker build links the same paint and print formulas with worker-raster.
import { boxBend, boxLight, boxTurn, boxLoupe } from './paint.js';
import { printMaps } from './print-maps.js';
import { begin, end } from './worker-raster.js';

const methods = {bend:boxBend, turn:boxTurn, light:boxLight, loupe:boxLoupe, printMono:printMaps};
self.onmessage = async ({data:{id, requests, cached}}) => {
  const job = begin(cached);
  try {
    for (const [name,args] of requests) {
      if (name === 'printMono' && (args[4].length !== 1 || args[4][0] !== 0)) throw Error('Single-ray print only');
      methods[name](...args);
    }
    const pngs = await Promise.all(job.pngs);
    const resolve = value => {
      if (typeof value === 'string' && value.startsWith('png:')) return pngs[Number(value.slice(4))];
      if (Array.isArray(value)) return value.map(resolve);
      if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k,v]) => [k,resolve(v)]));
      return value;
    };
    self.postMessage({id,keys:job.keys,entries:job.entries.map(resolve)});
  } catch (error) {
    self.postMessage({id,error:String(error)});
  } finally { end(); }
};
