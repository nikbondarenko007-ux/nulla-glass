// Worker backend for paint.js. No second shelf, DOM, or embedded map bundle.
export const pocket = true, fixedTabs = null;
let batch;
export function begin(cached) {
  batch = {known:new Set(cached), keys:[], entries:[], pngs:[]};
  return batch;
}
export function end() { batch = null; }
export function once(parts, make) {
  const key = parts.join();
  batch.keys.push(key);
  if (batch.known.has(key)) return null;
  const result = make();
  batch.entries.push([key,result]);
  batch.known.add(key);
  return result;
}
export function canvas(w,h) {
  const surface = new OffscreenCanvas(Math.max(1,w),Math.max(1,h));
  surface.toDataURL = () => {
    const index = batch.pngs.length;
    batch.pngs.push(surface.convertToBlob({type:'image/png'}).then(blob => new FileReaderSync().readAsDataURL(blob)));
    return 'png:' + index;
  };
  return surface;
}
