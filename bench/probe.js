// Diagnostic runs only. Count actual GL calls without asking the driver to synchronize.
export function probe() {
  const counts = {}, names = new WeakMap(), active = new WeakMap(), queries = [];
  const later = new WeakMap(), durations = [];
  const previous = new WeakMap();
  let timer = false, disjoint = false;
  const count = key => counts[key] = (counts[key] || 0) + 1;
  function wrap(proto, key, run) {
    const fn = proto[key];
    proto[key] = function (...args) { return run(this, args, () => fn.apply(this, args)); };
  }
  wrap(window, 'requestAnimationFrame', (gl, a, call) => { count('raf'); return call(); });
  wrap(Element.prototype, 'getBoundingClientRect', (gl, a, call) => { count('rect'); return call(); });
  const proto = window.WebGL2RenderingContext?.prototype;
  if (proto) {
    wrap(proto, 'getUniformLocation', (gl, [p, name], call) => {
      const loc = call();
      if (loc) names.set(loc, name);
      if (name === 'tab[0]') {
        active.set(p, true);
        const ext = gl.getExtension('EXT_disjoint_timer_query_webgl2');
        if (ext) { later.set(gl, ext); timer = true; }
      }
      return loc;
    });
    const programs = new WeakMap();
    wrap(proto, 'useProgram', (gl, [p], call) => { programs.set(gl, p); return call(); });
    for (const key of ['uniform1fv','uniform2fv','uniform3fv','uniform4fv','uniformMatrix4fv','uniform1f']) {
      wrap(proto, key, (gl, args, call) => {
        const loc = args[0], data = args.at(-1);
        const v = typeof data === 'number' ? [data] : Array.from(data);
        const saved = previous.get(loc);
        if (saved && v.every((x,i) => Object.is(x, saved[i]))) count('same');
        previous.set(loc,v);
        count('uniform');
        if (active.has(programs.get(gl))) count('eyeUniform');
        if (names.get(loc) === 'tab[0]') count('tabData');
        return call();
      });
    }
    for (const key of ['texImage2D','texSubImage2D','generateMipmap','deleteTexture','createTexture']) {
      wrap(proto, key, (gl, a, call) => { count(key); return call(); });
    }
    wrap(proto, 'drawArrays', (gl, a, call) => {
      count('draw');
      if (!active.has(programs.get(gl))) return call();
      count('eyeDraw');
      const ext = later.get(gl);
      if (!ext || queries.length >= 128) return call();
      const q = gl.createQuery();
      gl.beginQuery(ext.TIME_ELAPSED_EXT, q);
      try { return call(); } finally { gl.endQuery(ext.TIME_ELAPSED_EXT); queries.push({ gl, q, ext }); }
    });
  }
  return {
    reset() { for (const k in counts) counts[k] = 0; this.read(); durations.length = 0; disjoint = false; },
    read() {
      for (const { gl, q, ext } of queries.splice(0)) {
        disjoint ||= gl.getParameter(ext.GPU_DISJOINT_EXT);
        if (gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) durations.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6);
        gl.deleteQuery(q);
      }
      return { ...counts, eyeGpuMs: timer && !disjoint && durations.length ? durations.slice() : null };
    }
  };
}
