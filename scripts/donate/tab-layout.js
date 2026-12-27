// Nulla Glass. The resting pill, the filtered copy and the hit test all
// need the same padding-box origin. clientLeft / offsetWidth round to
// integers even when a DPR-snapped border is only 0.711111 CSS px.
export function tabLayout(host) {
  const css = getComputedStyle(host);
  const width = parseFloat(css.width), height = parseFloat(css.height);
  if (css.boxSizing !== 'border-box' || !(width > 0 && height > 0)) return null;
  const left = parseFloat(css.borderLeftWidth), top = parseFloat(css.borderTopWidth);
  const bounds = host.getBoundingClientRect();
  // The bar and its parents scale uniformly. Its CSS height is independent
  // of the fractional viewport width and includes both borders.
  const scale = bounds.height / height || 1;
  return {
    width,
    item(el) {
      const r = el.getBoundingClientRect();
      return {x:(r.left - bounds.left) / scale - left, y:(r.top - bounds.top) / scale - top,
        w:r.width / scale, h:r.height / scale};
    }
  };
}
