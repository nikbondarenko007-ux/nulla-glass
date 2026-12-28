/*! Nulla Glass v1.5.0-rc.2 | Modified from Liquid Glass 1.4.1 by the Nulla Glass project
 * https://github.com/millkivey/liquid-glass | MIT AND Apache-2.0
MIT License

Copyright (c) 2026 millkivey

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Liquid Glass for websites
Copyright (c) 2026 millkivey
MIT License, see LICENSE

One part of it is made after the work of somebody else and stays under his licence: the loupe, the second kind of
drop for tab bars (`--glass-drop-kind: loupe`), together with the clear bar it lies on.

  AndroidLiquidGlass (Backdrop)
  https://github.com/Kyant0/AndroidLiquidGlass
  Copyright 2025 Kyant
  Apache License 2.0, see licenses/Apache-2.0.txt

Taken from there: that the loupe is one lens over the page, the bar and the labels, how large it gets, and how the
colours part in seven readings, as they are in its example of bottom tabs. And the profile `dome`, which bends along a
quarter of a circle.

Changed: the original is written in Kotlin and AGSL for Jetpack Compose. Here it is written anew in JavaScript, as an
SVG filter for Chromium and as a WebGL shader for Safari, Firefox and Android telephones. The bar is clear over a
picture. The loupe looks outwards in a ring along its rim, and the labels lie still in the middle of it.

The files this is about: src/loupe.js, src/eyepiece.js, boxLoupe in src/paint.js, the profile `dome` in src/optics.js,
and the files in dist/ that are built from them.


                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   Copyright 2025 Kyant

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/

// src/optics.js
var profiles = {
  /** A quarter of a circle. Crisp, reads as a solid bead of glass. */
  round: (t) => Math.sqrt(1 - (1 - t) ** 2),
  /** A quarter of a squircle. Melts into the flat top with no visible seam. */
  soft: (t) => (1 - (1 - t) ** 4) ** 0.25,
  /** A drop of water: steep at the rim, then a long gentle dome. */
  drop: (t) => 0.55 * Math.sqrt(1 - (1 - t) ** 2) + 0.45 * Math.sin(t * Math.PI / 2),
  /**
   * A saucer: the rim stands a little higher than the middle. It slopes the other way, so it
   * bends light the other way. At the edge you see a strip of what lies around, stretched out.
   * The slope starts from nothing, is steepest half way and dies away again: so there is no seam.
   */
  lip: (t) => 1 + 0.15 * (1 + Math.cos(Math.PI * t))
};
function slopeAt(d, { bezel, depth, profile }) {
  if (d >= bezel) return 0;
  const h = profiles[profile] || profiles.soft;
  const e = 1e-3;
  const t = Math.min(1 - e, Math.max(e, d / bezel));
  return (h(t + e) - h(t - e)) / (2 * e) * (depth / bezel);
}
function bendAt(d, o) {
  if (d >= o.bezel) return 0;
  if (o.profile in answers) return o.depth * answers[o.profile](Math.max(0, d) / o.bezel);
  const h = profiles[o.profile] || profiles.soft;
  const a = Math.atan(slopeAt(d, o));
  const b = Math.asin(Math.sin(a) / o.ior);
  return (h(Math.max(0, d) / o.bezel) * o.depth + o.gap) * Math.tan(a - b);
}
var answers = {
  /** Furthest at the very rim, and from there on it dies away along a quarter of a circle. This is how Kyant's AndroidLiquidGlass bends, see NOTICE. */
  dome: (t) => 1 - Math.sqrt(1 - (1 - t) ** 2),
  /** Along a parabola: less steep at the rim, so it can look far in and still show a clear picture. */
  bowl: (t) => (1 - t) ** 2,
  /**
   * A ring. It looks out instead of in: not at all at the very rim, furthest a fifth of the way in, and then less and less.
   * So what lies beside the glass is seen once more along its edge, and the middle of it stays as it is.
   */
  ring: (t) => -(Math.sin(Math.PI / 2 * (t < 0.21 ? t / 0.21 : ((1 - t) / 0.79) ** 1.25)) ** 2)
};
function bendTable(o) {
  const fine2 = o.profile === "dome" ? 16 : 2;
  const n2 = Math.max(2, Math.ceil(o.bezel * fine2) + 1);
  const table3 = new Float32Array(n2), most = o.most || Infinity;
  let max = 0, out = 0;
  for (let i = 0; i < n2; i++) {
    table3[i] = Math.max(-most, Math.min(most, bendAt(i / fine2, o)));
    max = Math.max(max, Math.abs(table3[i]));
    out = Math.max(out, -table3[i] - i / fine2);
  }
  return { table: table3, max, out, at: (d) => lerpTable(table3, d * fine2) };
}
function lerpTable(table3, x) {
  if (x <= 0) return table3[0];
  const i = Math.floor(x);
  if (i >= table3.length - 1) return 0;
  return table3[i] + (table3[i + 1] - table3[i]) * (x - i);
}

// src/field.js
function boxField(x, y, w, h, r, out) {
  const px2 = x - w / 2, py = y - h / 2;
  const qx = Math.abs(px2) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
  const sx = px2 < 0 ? 1 : -1, sy = py < 0 ? 1 : -1;
  if (qx > 0 && qy > 0) {
    const len = Math.hypot(qx, qy) || 1e-6;
    out.x = sx * qx / len;
    out.y = sy * qy / len;
    return r - len;
  }
  if (qx > qy) {
    out.x = sx;
    out.y = 0;
    return r - qx;
  }
  out.x = 0;
  out.y = sy;
  return r - qy;
}
var FAR = 1e12;
var HALF = 127.5;
function* outlineField(a, w, h) {
  const out = new Float32Array(w * h), near = new Int32Array(w * h).fill(-1), X = [], Y = [], nx = [], ny = [];
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    if (!x && !(y & 31)) yield;
    const v2 = a[i] - HALF, r = x < w - 1 ? a[i + 1] - HALF : v2, l = x ? a[i - 1] - HALF : v2, d = y < h - 1 ? a[i + w] - HALF : v2, u = y ? a[i - w] - HALF : v2, up = v2 > 0;
    const R = r > 0 !== up, L = l > 0 !== up, D = d > 0 !== up, U = u > 0 !== up;
    if (!R && !L && !D && !U) continue;
    const g = Math.hypot(r - l, d - u) || 1, gx = (r - l) / g, gy = (d - u) / g;
    const cross = (R || L) && (Math.abs(gx) >= Math.abs(gy) || !(D || U)) ? (R ? -v2 / (v2 - r) : v2 / (v2 - l)) * gx : (D ? -v2 / (v2 - d) : v2 / (v2 - u)) * gy;
    near[i] = X.length;
    X.push(x - cross * gx);
    Y.push(y - cross * gy);
    nx.push(gx);
    ny.push(gy);
  }
  const pass = (i, from, y) => {
    const o = near[from], m = near[i];
    if (o >= 0 && (m < 0 || Math.abs(Y[o] - y) < Math.abs(Y[m] - y))) near[i] = o;
  };
  for (let y = 1, i = w; y < h; y++) for (let x = 0; x < w; x++, i++) pass(i, i - w, y);
  yield;
  for (let y = h - 2; y >= 0; y--) for (let x = 0, i = y * w; x < w; x++, i++) pass(i, i + w, y);
  const f2 = new Float64Array(w), v = new Int32Array(w), z = new Float64Array(w + 1);
  for (let y = 0, i = 0; y < h; y++) {
    if (!(y & 15)) yield;
    let k = -1;
    for (let q = 0; q < w; q++) {
      const o = near[y * w + q];
      if (o < 0) continue;
      const x = X[o], e = (Y[o] - y) ** 2;
      let s = -FAR, worse = false;
      while (k >= 0) {
        const p = X[v[k]], gap = x - p;
        if (gap < 1e-3) {
          if (e >= f2[k]) {
            worse = true;
            break;
          }
          k--;
          continue;
        }
        s = (e + x * x - f2[k] - p * p) / (2 * gap);
        if (s > z[k]) break;
        k--;
      }
      if (!worse) {
        v[++k] = o;
        f2[k] = e;
        z[k] = k ? s : -FAR;
        z[k + 1] = FAR;
      }
    }
    for (let q = 0, j = 0; q < w; q++, i++) {
      const up = a[i] > HALF ? 1 : -1;
      if (k < 0) {
        out[i] = up * (w + h);
        continue;
      }
      while (z[j + 1] < q) j++;
      const o = v[j], dx = q - X[o], dy = y - Y[o], far = Math.sqrt(dx * dx + dy * dy), t = Math.min(1, far / 2);
      out[i] = (dx * nx[o] + dy * ny[o]) * (1 - t) + up * far * t;
    }
  }
  return out;
}
function* smooth(src, w, h, radius) {
  const a = new Float32Array(src), b = new Float32Array(src.length);
  for (let pass = 0; pass < 3; pass++) {
    across(a, b, w, h, radius);
    yield;
    down(b, a, w, h, radius);
    yield;
  }
  return a;
}
function across(src, dst, w, h, radius) {
  const r = Math.floor(radius), part3 = radius - r, k = 1 / (2 * radius + 1), end = w - 1;
  for (let at = 0; at < w * h; at += w) {
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += src[at + Math.min(end, Math.max(0, i))];
    for (let i = 0; i < w; i++) {
      const next = src[at + Math.min(end, i + r + 1)];
      dst[at + i] = (sum + part3 * (next + src[at + Math.max(0, i - r - 1)])) * k;
      sum += next - src[at + Math.max(0, i - r)];
    }
  }
}
function down(src, dst, w, h, radius) {
  const r = Math.floor(radius), part3 = radius - r, k = 1 / (2 * radius + 1), row = (y) => Math.min(h - 1, Math.max(0, y)) * w, sum = new Float64Array(w);
  for (let i = -r; i <= r; i++) for (let x = 0, at = row(i); x < w; x++) sum[x] += src[at + x];
  for (let y = 0; y < h; y++) {
    const at = y * w, next = row(y + r + 1), before = row(y - r - 1), last2 = row(y - r);
    for (let x = 0; x < w; x++) {
      const n2 = src[next + x];
      dst[at + x] = (sum[x] + part3 * (n2 + src[before + x])) * k;
      sum[x] += n2 - src[last2 + x];
    }
  }
}

// src/mono-maps.js
var mono_maps_default = { "light,92,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,91.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,112,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,111.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,180,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,179.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,96,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,95.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,106,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,105.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,116,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUwAAACNCAYAAADcrUP6AAAQAElEQVR4AezdR2ybdQPHcTvxSpw4SVdIOlJ4edlTQiDggACJeQEOIEBiCITEAamsC0VQEOXCqsQBCYEYEiA4ABemBIgDIBASexT6lqYjadqmbYYTO3bi9/d96oSkM2mT1LF/6P+v/ezn/7P98f8ZDlWho/NfWJulsv1qPY+qxlVrVetUU6qNqvNU57uGnEHIGVTI54DPPJ99DMACTMAGjMAKzMAOqiKZ3cLGZ2uLNJBKoyPaaEKVQJr0uFC1VXWp6nLV41T/4xpyBiFnUKGfAwzAAkzABoxoUhaYgR0YgiWYQtWkmS+zASaNYTs0sEZN4puDxi/WcwIhmP9EIpFjVZfF4/FW1UXJZHK+alNDQ0OjqzPwe6Ay3gN85lXnY4BqKyaoHisr6DxgBWZgB4ZgCaZgC8ZgjWaducJGZmrt7DzfADFtgG+FBXqkoTT+OIXQpkCOUTiNixYtire1tRVOP/307Pnnnz9w9dVXp6+99tr+m266qf/WW291dQZ+D1TIe4DPPJ99DMACTMAGjMAKzMAOWQKeWIIpCzSMMViDOdijUdNfZgJMdpad5rxDvXZ5kWqb6mgPcsH8+fMTy5cvHyaQG264oe/BBx9MP/nkk0Nr1qwJrVmzJvrUU08lVq9eXbtq1aralStXJle6OgO/ByriPcBnns8+BmCBaggbMAIrMAM7MER4LhCey7BFFWOwBnOwB4OwSJOmr0wnmOwc6+PkLDvNztMIoDymoaEhuWTJkuGLLrqo/4477uhXCNlnn322+pFHHqm5/fbba/WNkjj33HOjJ554YnjZsmXDra2tOX2rZOfNm5dRHXSd5wzmOYMy/xxk+Mzz2ccALMAEbMAIrMAM7MAQLMEUbBGcx4hFepyYgz0YhEWYhE2afOSFlR35WkIhdgjRuaJF95gTtW1qRLMaEzvllFMy1113Xa8aPKhvjup77703ceWVVyZOPvnk0OLFi4f0bdGv7vauRCLRpdqh5TarbizW9uLj6PDkHiMRz+cM/B6YW++B8Z/1zVig2oUNGIEVmIEdGIIlmIItGIM1sqI5FAqBJgZhESZhE0Zp0pGV6QCTdXDuoEG7wtUsoKRHGT/hhBMGbrzxxt7HH3986OGHH47q3ET8v//9b0GNH6yrqwuAVAM3a7lNqhtVeb5Fj52qW1W7VLe5hpxByBlUyOeAzzyffQzAAkzAhk1YAaDYgSFYginYgjFYgzkNDQ1xzUuPEzgxCZswCqsU4+GXI1kBYiM3V6mQfKl2crHOK9QvXbo0q240PcrsAw88ELnkkksiGpdvbGzsramp2R6NRju0y4TBIxjs0PBu1T7VtOqgakY16xpyBiFnUGGfAz77GIAFmIANGIEVmLEFQ7AEU7AFY7BGPc7AHo3LYhEmKbvR3iZWYRZ2afTUy+GCyQbZcFKbpAsMlgvVdQ6fc845vStWrEhL/aqrrroqonMRufr6+l41kG8OvjWoNJ4QCIRwclrPcDgcpo7okVrQ4xypYe9n2Bn4/Tqt7wEMoA5jgypGYAVmYAeGYEkntmAM1mAO9mAQFmGS0OQWJNDEKszCLgzTaqdWDgdMNsR9T5xUbdHm6FWmWlpastdcc03Po48+mr/++uur29ra8mpEnxqzXfPQxeZxl57TYBqe1xtsFMgAHE1zcQJOwAlMSEBOBD7ocRTQvGbAECzBFGzZijWYgz0YhEWYhE3qbXLPJrcgYRZ2YRiWaVWTL1MFkw1w5YmNc26gVTuS0LmE/ttuu63v/vvvD+mqVoErebW1tTu1G3Sh+Sbo0XO62Dk1GiSDADTOxQk4AScwpQRkSOCHHul90vPEFozBmm3Yg0FYhEnYhFFYpQ0FbukRw7AM0zQ4uTIVMFkxG2BDbLRZ3d3q008/veeuu+5K33LLLaHjjjsurxOu/bFYrFubZ+dpBI0Zg1LjXY4sAS/tBJxAMQGhCZ77wIlBWIRJ2IRRWIVZWpRDcwzDMkzDNo0+dJksmKyQLixd2RadE+Cni+Gzzjpr9z333MMtQyGdPxjSzvRqk2DJOYYBPR9Sg4IepZ67OAEn4ARmJAE5MwrnkDaAPRjUjUnYdN1114WwCrM0Loxhmq9FFdOwDeM0ePAyGTBZESdJ+enRMVrdQnVtQ2efffbuu+++O3v55ZePLFiwICPR6U1yGM5VLc4vGEqF5eIEnMDsJQCc2ho9TgzCop3YhFFYhVnYhWGaj4tBmIZtGId1Gn3gMhkwmadWq+Du+YWJRCJ82mmn7b7zzjszl1566XBjY2NGG6dnCZjIzuE3J2cLWsZljifg3XcCcy0B0FQd0X5zfhOTejAKqzALuzAMyzQPaGIbxmGdRh24HGoGpie0OH+PcZE2Gj3++ON7dE5g4LLLLhtuamoCSxQHTM5VcuWbHdUiLk7ACTiBo5dAEU2uqGNTr/zqwyzswjAs07io9hAwMQ7rME+j9l8ONpHuKSvjLvlmHfMnFi5c2KvL9OkrrrgCLLkxtF+rBUxurvYhuMJwcQJOoHQSEJoc6XKIjlF9ArJfaGYxDMswDdu0x1wIwjrMwz6N2rccCEwW4JieY/tFWmG9/hu8+OKLe6+99tpca2vrkLqzaa0OMDnJaiwVhssRJuDFncAMJDAOTazqxy4MwzJMwzaM06bpaWIe9mGgRk0sBwOT7il/Lr5JG8ifeeaZu2+++eacLtPnNMx5AcBkB4zlxEw95AScQIklsBeaaQzDMkzDNg1z6M5fdMc87Js0mMzIZXbuUeLvzUWam5t7dVl+8IwzzhjixKmyAExjqSBcnIATmBsJ7IXmAJZhGrZhnHqZuMffxcA+nmPhhMZVTRjaM8A4fqSOtMmampqB8847r/eCCy7IpVIpkOQEKo/54g7sWcr/OoE5lYB3thITKJpFbxLDBjEN2zAO65QJvzXHPgzEQo36t+w9AlGRlZOfHIoXjj322J6rr756qK2tLZdMJjlxSjWW/2boZ07ACcyhBMahmcU0bMM4rNOhOReJODTHQCzExLHW7Q0mw8japO5pQivrP/fcc9Nnn3320IIFCxA5wFJLs1I9uDgBJ+AE5mQCGEZPM4ttGId1mId9ahFoYiEmanBPGT+ApIjKT4U4hh9uaWnpveyyy4aWLFnCDaBgyaNvSt+Tnf91ApNNwPOVWALFXuaIdgvTshiHdZincdyGhIFYiInYqNGh0N5g8j8PoiuaqK2tTeuE6MDxxx8/pMvurJTqK+JBbP7HCTiBuZ5AEU1w5G/25rAO87BPbeNKORZiYljDQRkPJvce8fOglLqkI7qC1HfhhRdmdemdbmuApZagG6sHFyfgBJxAWSSAaQGaWId52IeBah29TEzERg2GxnqYYQ1xhztd0JpoNJqRtukTTzwxp/8Ak+pDcYXk4gRKPQHv3+QTKPYyOTTPYx3mYR8Gai2cw8REbMTIMTDpadL15C73qng8nj7ppJOyumqU1wlRsERgJNY6XJyAE3ACZZUAtg1jHeZhHwaqhbiIidjI8wlgomlSXdHhurq6tJTl71uOYVmUWOtwcQJOwAmUTwJF2wI0dZU8j30YiIVqJfdlYuMYmHQ1uRLEsTqSZhYvXjwoZfPNzc30LOmusjIt6+IEnIATGJdA+TzFuBHMwz4MVNP4m5qYiI0YGUZNwOQYnZFVsVhscN68edlFixbRuwRLn7tUci5OwAmUbwLFXmbgHfZhIBaqxRiJjRg5BmZME7iMXqiurh6Usrn58+cHC2s88urBxQk4ASdQ1glg3Qj2YSAWqrWMw0aMDMBEUAbiOmbP6xg+s3z58nw6nQZMZtYyLk7ACTiBo53ArGy/gH0YiIWYqK1yWI6RVWBJZSCSz+dzupw+lEqlhk899dQAzGJXVcu4OAEn4ATKN4GidQXsw0AsxES1mPOXGBmAyU2ZDFRrhpwup+d6e3u52EPvkqr5XZyAE3ACFZEA5hUwEAsxUa0eM5LeJTU4oakJQ/ov39LSEiykYRcn4AScQKUlUGhpaSlgoRrOHx0avTAe9DABky5nSF3SvK4M8f/r8eG4knJxAk6gshKQgUFnsampaQQLNczdQoSAkRPADETt6+sb/v3331mImVydgBNwAhWXAAZiYbGXiYcTwKSXSSgjupTORHqbwSMjXZ2AE3AClZKAepWBfUULOdqm6RgZ9DA5Pqcy00hHR0dh1apVBeY4gupFnYATcAJzNgEMxEI1ADDxECOD+zA1bkJh4oQRHnACTsAJVGAC+1hIN7MCc3CTnYATcAJTT6AswJx6s72EE3ACTmDqCRjMqWfmJZyAE6jQBAxmhb7wbrYTcAJTT8BgTjUzz+8EnEDFJmAwK/ald8OdgBOYagIGc6qJeX4n4AQqNgGDWdIvvXfOCTiBUkrAYJbSq+F9cQJOoKQTMJgl/fJ455yAEyilBAxmKb0aR3dfvHUn4AQOkYDBPERAnuwEnIATGE3AYI4m4Ucn4AScwCESMJiHCMiTZyYBr9UJzMUEDOZcfNW8z07ACRyVBAzmUYndG3UCTmAuJmAw5+Kr5n2eWgKe2wlMUwIGc5qC9GqcgBMo/wQMZvm/xm6hE3AC05SAwZymIL0aJ7AnAf9bzgkYzHJ+dd02J+AEpjUBgzmtcXplTsAJlHMCBrOcX123rdwTcPtmOQGDOcuBe3NOwAnM3QQM5tx97bznTsAJzHICBnOWA/fmnMBcTcD7HQoZTL8LnIATcAKTTMBgTjIoz+YEnIATMJh+DzgBJ1B6CZToHhnMEn1hvFtOwAmUXgIGs/ReE++RE3ACJZqAwSzRF8a75QScwGwlMPntGMzJZ+U5nYATqPAEDGaFvwHcfCfgBCafgMGcfFae0wk4gQpPYBrArPAE3Xwn4AQqJgGDWTEvtRvqBJzAkSZgMI80QS/vBJxAxSQw18CsmBfGDXUCTqD0EjCYpfeaeI+cgBMo0QQMZom+MN4tJ+AESi8Bg3mQ18STnIATcALjEzCY49PwcyfgBJzAQRIwmAcJx5OcgBNwAuMTMJjj0ziaz71tJ+AESj4Bg1nyL5F30Ak4gVJJwGCWyivh/XACTqDkEzCYJf8SzcQOep1OwAkcTgIG83BS8zJOwAlUZAIGsyJfdjfaCTiBw0nAYB5Oal5mKgl4XidQNgkYzLJ5Kd0QJ+AEZjoBgznTCXv9TsAJlE0CBrNsXko3hARcncBMJmAwZzJdr9sJOIGySsBgltXL6cY4AScwkwkYzJlM1+su7wTcuopLwGBW3EvuBjsBJ3C4CewPzPDhrszLOQEn4ATKKIF9LATMghpIZWJVa2treNWqVTzXaBcn4ARKIwHvxWwmgIFYqG1iJB5iZIGBEY2k6iFUNTw8zMRQoVAIHhnp6gScgBOolARG7StaiJE0HSNHGOBJXmPCsVgsUl9fX33KKacYSwXi4gScQGUmgIFYiIlKAA8xcgKY9CojQ0ND1bt27QLS8Ki0WsDFCTiBykmgYltaNC+MgVio4UgxjAlg5jSSrrM/VAAACyxJREFUY3SBGot0dnYiKlWjXZyAE3ACFZVAGAOFIVjG1HJsxMighzmsEUOqw7lcLprNZqOpVKpaw4BJ1VMXJ+AEnEBFJIB5YQzEQkxUq8eM5NCbc5iAmY9EIlHNEOvt7a3+7bffmObDcqXl4gScwMwlUCpr1uF3gCX2YSAWRiKRqPaPw3GMDHqYo2Bm8/l8JJ1OJzZs2BBJJpMBmJrZxQk4ASdQKQmEsQ8DsRAT1fCs6hiYHJ8zkNHIsC6l13R1dUW7u7sBk4q6muTiBJyAEyjrBLCuCvswEAvVWsZhI0YG92ECJic0BzRxRFeGanbu3Bnftm0bJzwBs6rYVdVkFyfgBJzAHE7gALteNC7wDvswEAs1O0fg2IiRY2ByjM5Iup6JLVu21Pz5558RKcvFH1aCslrWxQk4ASdQlglgXBXmYR8GqpUJVUzERowMwNS4EIoO6klax+zV/f39yXXr1sV0DE8vEzR98UfhuDgBJ1B+CRR7l4BZjXnYh4FYqNamVbERI0P0HjUcgImk/RoY0eX0pJSN//PPP5EdO3aMoalpLk7ACTiBcksgwBLrMA/7MFCNBElMxEaej4E5eh6zTzMN6nJ6Qsom165dG9V/gEmtKvj35YrHxQk4gXJJoNi7pOMYwTrMwz4MVBvpWWJicP5Sw2Ng8pybMzlW71VXtGr37t31X331VXz9+vVgyb1IwaE5M7o6ASfgBMokgaB3qbZEsQ7zsA8DNa5XdUAVG/UQmgAmvUy6nj2akhkYGEj+/PPPtdI21tfXB5jU6qLImsXFCTgBJzB3EyhaRkcwinFYh3nYp1ZxKxEWYiI2atS+YHIliC4oslZ3dnamPv3009jmzZvBMq4leJyl24y0NRcn4AScwAwkUMSSQ3FMi2Mc1mGeNgeiGIiFmLhfMDVfcPGH4/Zd6pJmdMWo7rvvvkv+8MMPMZ0Q5UfooMkhepiZXZ2AE3ACczQBDMOyOLZhHNZhHvapTbtUsTC42KPnQUHY4EnxHyRFVLqiuzKZTFhXjRo++OCDWHt7e1QrA0xqpCh0cTE/OAEn4ATmRgJFuwIsMQ3bMA7rME+tAEsMxEJM1Kg9ZW8wGYuoyLpTA+nBwcHab7/9NvX1119He3t76WXWaDyP5YSmmuTiBJxAuScwDksMq8E0bMM4rFP7ue8S+zAQCzXq37I/MBEVWTmG36Huab6rqyv17rvv1uiEaExXkLj7vVarYIO+CKQgXJyAEyj9BIpYcn4Su2qxDNOwDeOwTq3YoYp9GIiFGvy37A9MpjIjV4mQlkPzyE8//dT4xhtvcOk9qm4rYCY1Ixs2mgrCxQk4gdJNYC8skxi2fv36KKZhm4Y5ROdQHPOwDwP3adDBwOTeI+5y3yZ5ddW9r+aLL75Ivffee9GOjo6YNgCYdVqj0VQIUyme1wk4gdlLYC8s67ALw7AM04RbDcZpj7apYh72TQlMLRdiAe5w5+Rnl1aY2b59e+r9999Pfvzxx/x/f+LZbBYw6zUzF4Lc01QQLk7ACZROAuOwxKh6zNq1a1ccw7AM07BNe9ylinWYh30a3LccqIc5OicnPemedmvENm0st27duobXX3+99tNPPwXNhMYBZkrTuRjEhaBDrVOzujgBJ+AEZjYBYYlFHGpjUwqrhGUCuzAMyzQOIOlZYhzWYd4Bd4wVHnBicQIr4OdBrHS7urOFX3/9tfGll15KfPbZZ9WcONVGAbNB83NuM8qOqnKfk0a5HNUEvHEnUGEJYI8qtnFTOiY1YBRWYRZ2YRiWKZrtqtiGcVinwQMXVnrgqXum0D3lmJ5j+60atV0bD/3www+NL7zwQvyTTz6p2rFjR2JoaAgw52k6PU6upPsQXWG4OAEnMHsJCEo6alwJxyAsmodNGIVVmIVdGKa9AktMwzaMwzqNPnCZDJgszYq4zM5PhTp1zL8tnU4Xfvzxx8bnn38+ocvyoY0bN/L3M+lpztcCjarIHlMDDKfCcHECTmDmEpAz/M1eoOQiNPZg0Hw5lcImjMIqzNK4AoZpbzpVMQ3bME6DBy+TBZO1sEKO97lHqUMjurTh4V9++aXhxRdfTOqcQEiX6SM9PT11Eh00F2geep2cP+Aw3XAqkPIubp0TmN0ExkHJ4TfWYM4CDMIiTMImjMIqzNIecoEHw7AM07BNow9dpgIma2PFbIANscEOdW0zf//9d92rr75a/8wzz4S+++678M6dO2sGBgY4PF+khfYLJw3VNBcn4AScwJQSwI5ipUc5AUqtaBH2YBAWYRI2YRRWaXrglh4xDMswTYOTK1MFk7WyAbqwdGXp0m7RjvR2dnbG33///YbHHnss8s477wy3t7dH+vr66nO53EItdIwqj0165P5Nzi9wRZ1eZ/DXjwhA01ycgBNwAhMSwIZixQqQ5Mo3hmAJpmDLMViDOdiDQViESdiEUVrpFlXMwi4MwzKNmnw5HDBZOxviJCm/u6R7u0nnBLaru1v4/vvvU2vWrEk+8cQTIx9++GFe5w/4W3MpNaZZC7YUK71OzjHQYBrOtwR4UgmFyjkJ10LBGew/A+dS3rlgABUgqRiBFZiBHRgSeIItgpJzlVHMwR4MwiJMwia5s0kVqzALuzBMo6ZWDhdMtsIG2TA/Uuf3l6BJb7Nv06ZN8Q8++CD1+OOPx59++un8559/nte4iC7rpwYHBxeqga1awWJVHkcP2wmBq1oEwrkIwuFmU9dQyBk4g0p6D/DZxwAswARsAEiswIzFGIIlmIItGIM1mIM9GscPa/qEJb1KsMQorMIs7BI/Uy9HAubo1rh3aUgD3CXP+YF27eRWnXDN/vXXX7VvvfVW6pFHHolJ/dx7772X1bmEcHd3d01/f39TJpNp1rxLtOxS1WWqPAdSvjk4jKdXSkiuoZAzcAaV8B7gM89nHwOwABOwYSlWYAZ2YAiWYAq2YAzWYA72aN6t8qRdFZOwCaOwSqMOv0wHmGwdsZGbmz+RHNGBs0s7P/T7779z6xE9zpoHH3xw+Lnnnst89NFHmT/++CO0ZcuWmBpfp65zAKgCaVVjl6guK9a24uPosB/zeWcwyxn4PTgr77nxn/UlWKDajA0YgRWYgR0YgiXqUda8++67KYzBGr1OHHYDJQZhESZhE0Zh1RHV6QKTnWCHEJwrT5xU5e55dvwfNYIeZ3rz5s3VX375Zd3LL79c99BDD8Xvu+++YTV48JVXXhlQNzqjq1q5tWvXFnTes7qjoyO6bdu2uK52JVRrXHc6g53OoMw/Bwk+83z2MQALMAEbMAIrMAM7MARLMEVQpjFGCP2jijnYg0FYhEnYpElHXqYTzNG9YecQnf95EDvNztMI4Nyoq1U7uru7Mxs2bKj+5ptvat9+++36p556KqkQYitWrAitWLEip2+OzMqVKwdWrVo1sHr16vRqV2fg90BFvAf4zPPZxwAsUA1hA0ZgBWZgB4ZgiaDcKHj2hhJ7MAiLNHn6ykyAObp37Cw7zbkDfnpE95gTsDRuvRrargZvVXd7t75Vsu3t7eFffvklTiD6Rknq3ETdm2++Wffaa6+5OoPKeg9U8OvNZ57PPgZgASZgA0ZgBWZgh5BZr4olmIItGIM1mIM9mjz9ZSbBHN1bdp5uMfc9cZWKG0b5DScN3aCZaPj/FMJoD5Sb4fnpZbcC2tXT07O7p8e1p8cZ9PQ4g56e8s6Az7xqt2Dkr6N1yIWNqsD4v6IVmIEdGIIlmIItGIM1mm3mymyAObr3NIbKNwAN5E8p8a3AXzmm8VzN4kQtgQSIakFCcg2FnIEzqLT3AAZgASZgA0ZgBWZgB4ZgCaZQxcXMl/8DAAD//9Yz1VUAAAAGSURBVAMA3HMerId2a1oAAAAASUVORK5CYII=", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,115.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,126,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,125.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,136,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,135.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,146,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,145.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,156,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,155.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,166,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,165.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,176,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,175.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }], "light,186,48,13.692444458007813,2.8125,true,0,0.26,0,1,0.27,1,0,1": { "url": "data:image/png;base64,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", "cx": 1, "cy": 1, "out": 1, "dpr": 2.8125, "whole": true }, "printMaps,185.4,47.4,13.392444458007812,10.5,4,23.5,1.5,round,13,0": [{ "m": 2, "shaped": true, "out": 0, "parts": [{ "x": 0, "y": 0, "url": "data:image/png;base64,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" }], "scale": 26 }] };

// src/base.js
function engineOf() {
  if (typeof navigator === "undefined" || typeof CSS === "undefined") return "none";
  return /Chrom(e|ium)\//.test(navigator.userAgent) && CSS.supports("backdrop-filter", "url(#a)") ? "live" : "copy";
}
var mono23 = Object.freeze({ single: true, clearLens: true, flatPane: true, flow: 23 });
var pocket = engineOf() === "live" && /Android/.test(navigator.userAgent);
var config = { engine: engineOf(), source: null, speed: 1 };
var numeric = ["bezel", "depth", "gap", "ior", "blur", "contrast", "saturate", "rainbow", "light", "shine", "glow", "rim", "scale", "shade", "back", "side", "radius", "amount", "zoom", "bright", "round", "grow", "wide", "rush", "glint", "speed", "stretch", "bar", "smear", "veil", "frost"];
function cssOptions(el, prefix = "--glass-") {
  const cs = getComputedStyle(el), out = {};
  for (const k of numeric) {
    const v = parseFloat(cs.getPropertyValue(prefix + k));
    if (!Number.isNaN(v)) out[k] = v;
  }
  for (const k of ["profile", "kind"]) {
    const v = cs.getPropertyValue(prefix + k).trim();
    if (v) out[k] = v;
  }
  return out;
}
var make = (cls, parent, tag = "lg-layer") => {
  const el = document.createElement(tag);
  el.className = cls;
  return parent ? parent.appendChild(el) : el;
};
function radiusOf(el, w, h) {
  const v = getComputedStyle(el).borderTopLeftRadius, n2 = parseFloat(v) || 0;
  return Math.min(v.includes("%") ? n2 / 100 * Math.min(w, h) : n2, w / 2, h / 2);
}
function rgba(colour) {
  const m = /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?/.exec(colour || "");
  return m ? [+m[1], +m[2], +m[3], m[4] === void 0 ? 1 : +m[4]] : [0, 0, 0, 0];
}
var isDark = (colour) => {
  const [r, g, b] = rgba(colour);
  return (0.3 * r + 0.59 * g + 0.11 * b) / 255 < 0.55;
};
var visible = (blur) => blur * (window.devicePixelRatio || 1) < 0.7 ? 0 : blur;
function filterCss(o, url) {
  return `${o.blur > 0 ? `blur(${o.blur}px) ` : ""}${url ? url + " " : ""}${(o.contrast ?? 1) !== 1 ? `contrast(${o.contrast}) ` : ""}saturate(${o.saturate})${(o.bright ?? 1) !== 1 ? ` brightness(${o.bright})` : ""}`;
}
function setBackdrop(el, value) {
  el.style.webkitBackdropFilter = value;
  el.style.backdropFilter = value;
}
function setLight(el, t) {
  el.style.inset = -t.out + "px";
  if (t.whole) {
    el.style.borderWidth = 0;
    el.style.background = `url(${t.url}) 0 0/100% 100% no-repeat`;
    return;
  }
  el.style.borderWidth = `${t.cy}px ${t.cx}px`;
  el.style.borderImage = `url(${t.url}) ${t.cy * t.dpr} ${t.cx * t.dpr} fill / ${t.cy}px ${t.cx}px / 0 stretch`;
}
function sourceOf(el, own2) {
  var _a;
  const s = own2 || (((_a = el.closest("[data-glass-source]")) == null ? void 0 : _a.dataset.glassSource) ?? config.source);
  if (typeof s !== "string") return s || null;
  for (let p = s && el.parentElement; p; p = p.parentElement) {
    const found = [...p.querySelectorAll(s)].find((e) => !isOurs(e));
    if (found) return found;
  }
  return s && [...document.querySelectorAll(s)].find((e) => !isOurs(e)) || null;
}
var panes = /* @__PURE__ */ new WeakMap();
function paneUnder(el) {
  for (let p = el.parentElement; p; p = p.parentElement) if (panes.has(p)) return panes.get(p);
  return null;
}
function rectIn(host, item) {
  const a = host.getBoundingClientRect(), b = item.getBoundingClientRect(), k = a.width / host.offsetWidth || 1;
  return { x: (b.left - a.left) / k - host.clientLeft, y: (b.top - a.top) / k - host.clientTop, w: b.width / k, h: b.height / k };
}
var isOurs = (el) => {
  var _a;
  return !!((_a = el.closest) == null ? void 0 : _a.call(el, "lg-layer"));
};
var themed = /* @__PURE__ */ new Set();
var watching = false;
function onTheme(fn) {
  var _a, _b;
  themed.add(fn);
  if (!watching) {
    watching = true;
    let scheduled = false;
    const theme = () => document.documentElement.style.cssText.replace(/--(?:tg-(?:viewport|safe-area|content-safe-area|controls)|home-controls|ios-(?:safe|content|status|obscured)|desktop-tg)[^:]*:[^;]*;?/g, "").trim();
    let previous = theme();
    const all3 = (records) => {
      if (scheduled || Array.isArray(records) && records.every((r) => r.attributeName === "style") && theme() === previous) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        previous = theme();
        themed.forEach((f2) => f2());
      });
    };
    (_b = (_a = matchMedia("(prefers-color-scheme: dark)")).addEventListener) == null ? void 0 : _b.call(_a, "change", all3);
    new MutationObserver(all3).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-mode", "data-color-scheme"] });
  }
  return () => themed.delete(fn);
}
var clean = (o) => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v !== void 0));
function nudge(el) {
  const cs = getComputedStyle(el), t = (cs.translate || "none") === "none" ? ["0px"] : cs.translate.split(" "), k = (cs.scale || "none") === "none" ? [1] : cs.scale.split(" ");
  el.dataset.lgBusy = "";
  return {
    put(x, y, sx, sy) {
      el.style.translate = `calc(${t[0]} + ${x.toFixed(2)}px) calc(${t[1] || "0px"} + ${y.toFixed(2)}px)`;
      el.style.scale = `${(k[0] * sx).toFixed(4)} ${((k[1] || k[0]) * sy).toFixed(4)}`;
    },
    end() {
      el.style.translate = el.style.scale = "";
      delete el.dataset.lgBusy;
    }
  };
}
var listener = (off) => (t, n2, f2, o) => {
  t.addEventListener(n2, f2, o);
  off.push(() => t.removeEventListener(n2, f2, o));
};
function onSet(el, prop, fn) {
  const own2 = Object.getOwnPropertyDescriptor(el, prop), d = own2 || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), prop);
  if (!(d == null ? void 0 : d.set)) return () => {
  };
  Object.defineProperty(el, prop, { configurable: true, enumerable: d.enumerable, get() {
    return d.get.call(this);
  }, set(v) {
    d.set.call(this, v);
    fn();
  } });
  return () => {
    if (own2) Object.defineProperty(el, prop, own2);
    else delete el[prop];
  };
}
var setValue = (input, v) => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, v);
function keepStyle(el, names) {
  const was = names.map((n2) => [n2, el.style.getPropertyValue(n2)]);
  return () => {
    for (const [n2, v] of was) if (v) el.style.setProperty(n2, v);
    else el.style.removeProperty(n2);
    for (const a of ["style", "class"]) if (el.getAttribute(a) === "") el.removeAttribute(a);
  };
}

// src/paint.js
function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, w);
  c.height = Math.max(1, h);
  return c;
}
var pen = (c) => c.getContext("2d", { willReadFrequently: true });
var shelf = /* @__PURE__ */ new Map();
function once(key, make2) {
  key = key.join();
  const kept = shelf.get(key) || (fixedTabs == null ? void 0 : fixedTabs[key]) || make2();
  shelf.delete(key);
  shelf.set(key, kept);
  if (shelf.size > 80) shelf.delete(shelf.keys().next().value);
  return kept;
}
function tileOf(w, h, r, edge) {
  const c = Math.ceil(Math.max(r, edge)) + 1;
  const cx = Math.min(c, Math.floor(w / 2)), cy = Math.min(c, Math.floor(h / 2));
  return { cx, cy, w: w > 2 * cx ? 2 * cx + 1 : w, h: h > 2 * cy ? 2 * cy + 1 : h };
}
function walkBox(w, h, r, edge, [x0, X, W], [y0, Y, H], fn, pixels) {
  const r2 = Math.min(Math.max(r, edge), w / 2, h / 2), c = Math.max(r, edge), n2 = { x: 0, y: 0 }, q = { x: 0, y: 0, round: 0 };
  for (let j = 0; j < H; j++) {
    const y = y0 + (j + 0.5) * Y / H, flat = y > edge && y < h - edge;
    for (let i = 0; i < W; i++) {
      const x = x0 + (i + 0.5) * X / W;
      if (flat && x > c && x < w - c) {
        i = Math.max(i, Math.floor((w - c - x0) * W / X) - 1);
        continue;
      }
      const e = boxField(x, y, w, h, r2, q), d = r2 > r ? boxField(x, y, w, h, r, n2) : e;
      if (d >= edge) continue;
      q.round = q.x && q.y ? r2 - e : 1e9;
      fn(j * W + i, d, q);
      if (pixels && !q.x && x > c + edge && x < w - c - edge) {
        const end = Math.min(W, Math.floor((w - c - edge - x0) * W / X));
        if (end > i + 1) {
          pixels.fill(pixels[j * W + i], j * W + i + 1, j * W + end);
          i = end - 1;
        }
      }
    }
  }
}
var grain = (x, y) => {
  const v = 52.9829189 * ((0.06711056 * x + 583715e-8 * y) % 1);
  return v - Math.floor(v);
};
function bendImage(W, H, max, walk, plain2) {
  const c = canvas(W, H), x = pen(c);
  x.fillStyle = "rgb(128,128,0)";
  x.fillRect(0, 0, W, H);
  const img = x.getImageData(0, 0, W, H), p = img.data;
  walk((i, bx, by, cover = 1, near = 0) => {
    const g = plain2 ? 0.5 : grain(i % W, i / W | 0), q = plain2 ? 0.5 : grain(i % W + 47, (i / W | 0) + 17);
    p[i * 4] = Math.floor(127.5 + 127.5 * bx / max + g);
    p[i * 4 + 1] = Math.floor(127.5 + 127.5 * by / max + q);
    if (near) p[i * 4 + 2] = Math.round(255 * near);
    if (cover < 1) p[i * 4 + 3] = Math.round(255 * cover);
  });
  x.putImageData(img, 0, 0);
  return { parts: [{ x: ALL, y: ALL, url: c.toDataURL() }], scale: 2 * max };
}
var ALL = 0;
var START = 1;
var MID = 2;
var END = 3;
var MIDDLE = { x: MID, y: MID };
var spanOf = (part3, size, c, m) => part3 === START ? [-m, c + m] : part3 === MID ? [c - 1, Math.max(0, size - 2 * c + 2)] : part3 === END ? [size - c, c + m] : [-m, size + m * 2];
var SMALL = 16e3;
function cutOf(w, h, r, edge, k) {
  const c = Math.ceil(Math.max(r, edge)) + 1, long = [w, h].map((v) => v > 2 * c + 8);
  return w * h * k * k > SMALL && (long[0] || long[1]) ? { c, long } : null;
}
var sizeOf = (w, h, cut2) => [(cut2 == null ? void 0 : cut2.long[0]) ? "long" : w, (cut2 == null ? void 0 : cut2.long[1]) ? "long" : h];
function drawMap(cut2, w, h, r, edge, k, m, max, at, cover = () => 1, near = () => 0) {
  const { c = 0, long = [] } = cut2 || {}, v = { x: 0, y: 0 }, parts = [];
  const span2 = (part3, size) => {
    const [from, size2] = spanOf(part3, size, c, m);
    return [from, size2, part3 === MID ? 1 : Math.max(1, Math.round(size2 * k))];
  };
  for (const y of long[1] ? [MID, START, END] : [ALL]) for (const x of long[0] ? [MID, START, END] : [ALL]) {
    if (x === MID && y === MID) continue;
    const across2 = span2(x, w), down2 = span2(y, h);
    parts.push({ x, y, url: bendImage(across2[2], down2[2], max, (put) => walkBox(w, h, r, edge, across2, down2, (i, d, q) => {
      at(d, q, v);
      put(i, v.x, v.y, cover(d), near(d));
    })).parts[0].url });
  }
  parts.sort((a, b) => (b.x === MID || b.y === MID) - (a.x === MID || a.y === MID));
  return { m, parts, c, flat: long[0] && long[1], scale: 2 * max };
}
var fine = (w, h, dpr2) => w * h * dpr2 * dpr2 < 4e5 ? dpr2 : 1;
var ZOOMED = 0.5;
function boxBend(w, h, r, o, dpr2 = 1, m = 0, light = false, aside = 0) {
  const pull = 1 - 1 / (o.zoom || 1), k = light && pull ? ZOOMED : fine(w, h, dpr2), cut2 = light && !pull ? cutOf(w, h, r, o.bezel, k) : null;
  return once(["bend", ...sizeOf(w, h, cut2), r, k, m, light, aside, o.bezel, o.depth, o.gap, o.ior, o.profile, o.most, o.near, pull], () => {
    const bend = bendTable(o), max = Math.hypot(bend.max, 2 * aside) + Math.abs(pull) * (Math.max(w, h) / 2 + m) || 1, band = bandOf(w, h, o);
    const shaped = !!(light && m), cover = shaped ? (d) => Math.max(0, Math.min(1, d * k + 0.5)) : void 0, made4 = { m, shaped, out: bend.out };
    const near = o.near && ((d) => {
      const t = Math.max(0, Math.min(1, (1 - d / o.bezel) / 0.35));
      return t * t * (3 - 2 * t);
    });
    if (!pull) return { ...made4, ...drawMap(cut2, w, h, r, o.bezel, k, m, max, (d, q, v) => {
      const s = bend.at(d), t = aside && aside * fade(d, band) * Math.max(-2, Math.min(2, 1 - s / q.round));
      v.x = q.x * s + q.y * t;
      v.y = q.y * s - q.x * t;
    }, cover, near || void 0) };
    const W = Math.round((w + m * 2) * k), H = Math.round((h + m * 2) * k), px2 = (i) => w / 2 + m - (i % W + 0.5) / k, py = (i) => h / 2 + m - ((i / W | 0) + 0.5) / k;
    return { ...made4, ...bendImage(W, H, max, (put) => {
      for (let i = 0; i < W * H; i++) put(i, px2(i) * pull, py(i) * pull);
      walkBox(w, h, r, o.bezel, [-m, w + m * 2, W], [-m, h + m * 2, H], (i, d, q) => {
        const s = bend.at(d);
        put(i, q.x * s + px2(i) * pull, q.y * s + py(i) * pull, cover == null ? void 0 : cover(d));
      });
    }) };
  });
}
var fade = (d, band) => {
  const t = Math.max(0, Math.min(1, (d / band - 0.68) / 0.32));
  return 1 - t * t * (3 - 2 * t);
};
var bandOf = (w, h, o) => Math.min(o.bezel * 0.5, w / 2, h / 2);
function boxTurn(w, h, r, o, dpr2 = 1, m = 0, light = false) {
  const b = bandOf(w, h, o), k = light ? 1 : fine(w, h, dpr2), cut2 = light ? cutOf(w, h, r, b, k) : null;
  return once(["turn", ...sizeOf(w, h, cut2), r, k, m, b], () => drawMap(cut2, w, h, r, b, k, m, 1, (d, q, v) => {
    const s = fade(d, b);
    v.x = q.y * s;
    v.y = -q.x * s;
  }));
}
function boxTwins(w, h, r, o, dpr2, m, light) {
  return { ...boxBend(w, h, r, o, dpr2, m, light, -o.rainbow), blue: boxBend(w, h, r, o, dpr2, m, light, o.rainbow) };
}
function boxLoupe(w, h, r, o, band, k, m) {
  return once(["loupe", w, h, r, k, m, band, o.bezel, o.depth, o.gap, o.ior, o.profile], () => {
    const bend = bendTable(o), W = Math.round((w + m * 2) * k), H = Math.round((h + m * 2) * k);
    const near = (d) => {
      const t = Math.max(0, Math.min(1, (1 - d / o.bezel) / 0.16));
      return t * t * (3 - 2 * t);
    };
    const map = (max, edge, at) => ({ m, c: 0, ...bendImage(W, H, max, (put) => walkBox(w, h, r, edge, [-m, w + m * 2, W], [-m, h + m * 2, H], (i, d, q) => at(put, i, d, q)), true) });
    return {
      bend: map(bend.max, o.bezel, (put, i, d, q) => {
        const s = bend.at(d);
        put(i, q.x * s, q.y * s, Math.max(0, Math.min(1, d * k + 0.5)), near(d));
      }),
      turn: map(1, band, (put, i, d, q) => {
        const s = fade(d, band);
        put(i, q.y * s, -q.x * s);
      })
    };
  });
}
function slopeOf(f2, W, H, i, n2) {
  const x = i % W, y = i / W | 0;
  const gx = f2[x < W - 1 ? i + 1 : i] - f2[x ? i - 1 : i], gy = f2[y < H - 1 ? i + W : i] - f2[y ? i - W : i], len = Math.hypot(gx, gy);
  n2.x = len > 1e-4 ? gx / len : 0;
  n2.y = len > 1e-4 ? gy / len : 0;
  return len;
}
function fieldBend(d, soft2, W, H, k, o) {
  const bend = bendTable(o), n2 = { x: 0, y: 0 }, full = 2 / k;
  return { m: 0, ...bendImage(W, H, bend.max || 1, (put) => {
    for (let i = 0; i < d.length; i++) {
      if (d[i] <= 0) continue;
      const flat = Math.min(1, slopeOf(soft2, W, H, i, n2) / full), v = bend.at(d[i]) * flat;
      put(i, n2.x * v, n2.y * v);
    }
  }) };
}
function fieldTurn(d, soft2, W, H, k, band) {
  const n2 = { x: 0, y: 0 };
  return { m: 0, ...bendImage(W, H, 1, (put) => {
    for (let i = 0; i < d.length; i++) {
      if (d[i] <= 0 || d[i] >= band) continue;
      slopeOf(soft2, W, H, i, n2);
      const v = fade(d[i], band);
      put(i, n2.y * v, -n2.x * v);
    }
  }) };
}
function fieldLight(x, d, soft2, alpha, W, H, k, o) {
  const img = x.createImageData(W, H), p = img.data, n2 = { x: 0, y: 0 }, full = 2 / k;
  for (let i = 0; i < d.length; i++) {
    if (!alpha[i]) continue;
    const flat = Math.min(1, slopeOf(soft2, W, H, i, n2) / full), at = Math.max(0.4, d[i]);
    putLight(p, i, beadAt(d[i], n2.x, n2.y, slopeAt(at, o) * flat, o), 0.5 * o.shade * Math.exp(-((d[i] / 0.8) ** 2)) + 0.32 * o.shade * Math.exp(-d[i] / (o.bezel * 0.3)));
    p[i * 4 + 3] = p[i * 4 + 3] * alpha[i] / 255;
  }
  x.putImageData(img, 0, 0);
}
function beadAt(d, nx, ny, slope, o) {
  if (d < -0.5) return 0;
  const a = o.light * Math.PI / 180, facing = ny * Math.cos(a) - nx * Math.sin(a);
  const lit = Math.max(0, facing), far = Math.max(0, -facing), cover = Math.min(1, d + 0.5);
  const line2 = Math.exp(-(((d / o.rim - 0.6) / 0.62) ** 2)) * (0.1 + 0.9 * lit ** 2.4 + 0.66 * far ** 2.6);
  const hx = 0.8192, hz = 1.5736, hl = Math.hypot(hx, hz), len = Math.hypot(slope, 1);
  const shine = (f2, p) => Math.max(0, (slope * f2 * hx + hz) / (len * hl)) ** p - (hz / hl) ** p;
  const soft2 = d < o.bezel ? 0.4 * Math.max(0, shine(facing, 26)) + 0.22 * Math.max(0, shine(-facing, 34)) : 0;
  return Math.min(1, (line2 + soft2) * o.shine * cover);
}
function lightAt(d, nx, ny, o) {
  if (d < -0.5) return 0;
  const a = o.light * Math.PI / 180, f2 = ny * Math.cos(a) - nx * Math.sin(a), e = d / (o.scale || 1);
  const lit = (f2 > 0 ? 1 : o.back) * Math.abs(f2) ** 1.6, cover = Math.min(1, d + 0.5);
  const line2 = Math.min(1, o.shine) * Math.exp(-(((e / o.rim - 0.75) / 0.62) ** 2)) * (o.side + (1 - o.side) * lit);
  const glow2 = Math.min(1, o.glow) * Math.exp(-((Math.max(0, e - 0.8) / 2.8) ** 2)) * lit;
  return (line2 + glow2 - line2 * glow2) * cover;
}
var shadeAt = (d, o) => o.shade * Math.exp(-(((d + 0.2) / 0.55) ** 2));
function putLight(p, i, white, black) {
  const a = white + black * (1 - white), v = a > 1e-4 ? Math.round(255 * white / a) : 255;
  p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = v;
  p[i * 4 + 3] = Math.round(a * 255);
}
var HAIR = 1;
var EDGE = 9;
function boxLight(w, h, r, o, dpr2, whole = false) {
  const edge = EDGE * Math.max(1, o.scale || 1), t = whole ? { w, h, cx: 0, cy: 0 } : tileOf(w, h, r, edge);
  return once(["light", t.w, t.h, r, dpr2, whole, o.light, o.shine, o.glow, o.rim, o.shade, o.back, o.side, o.scale], () => {
    const c = canvas(Math.round((t.w + HAIR * 2) * dpr2), Math.round((t.h + HAIR * 2) * dpr2)), x = pen(c), img = x.createImageData(c.width, c.height);
    walkBox(t.w, t.h, r, edge, [-HAIR, t.w + HAIR * 2, c.width], [-HAIR, t.h + HAIR * 2, c.height], (i, d, q) => putLight(img.data, i, lightAt(d, q.x, q.y, o), shadeAt(d, o)), pocket && whole ? new Uint32Array(img.data.buffer) : null);
    x.putImageData(img, 0, 0);
    return { url: c.toDataURL(), cx: t.cx + HAIR, cy: t.cy + HAIR, out: HAIR, dpr: dpr2, whole };
  });
}
var fixedTabs = pocket ? mono_maps_default : null;

// src/tiles.js
var layouts = /* @__PURE__ */ new WeakMap();
function invalidateTiles(list) {
  layouts.delete(list);
}
function groups(list, axis, size) {
  const spans = /* @__PURE__ */ new Map();
  for (const [map, part3, el] of list) {
    const [start, length] = spanOf(part3[axis], size, map.c, map.m);
    const key = start + "/" + length;
    if (!spans.has(key)) spans.set(key, { start, length, nodes: [] });
    spans.get(key).nodes.push(el);
  }
  return [...spans.values()];
}
function setLength(el, key, value, direct) {
  var _a, _b;
  if (direct && ((_b = (_a = el[key]) == null ? void 0 : _a.baseVal) == null ? void 0 : _b.unitType) === 1) el[key].baseVal.value = Number(value);
  else el.setAttribute(key, value);
}
function position(groups2, axis, extent2, offset, scale, direct) {
  for (const g of groups2) {
    const origin = (offset + g.start * scale).toFixed(3);
    const size = (g.length * scale).toFixed(3);
    if (origin !== g.origin) {
      for (const el of g.nodes) setLength(el, axis, origin, direct);
      g.origin = origin;
    }
    if (size !== g.size) {
      for (const el of g.nodes) setLength(el, extent2, size, direct);
      g.size = size;
    }
  }
}
function placeTiles(list, w, h, x, y, kx, ky, direct = false) {
  let layout2 = layouts.get(list);
  if (!layout2 || layout2.w !== w || layout2.h !== h || layout2.count !== list.length) {
    layout2 = { w, h, count: list.length, cols: groups(list, "x", w), rows: groups(list, "y", h) };
    layouts.set(list, layout2);
  }
  position(layout2.cols, "x", "width", x, kx, direct);
  position(layout2.rows, "y", "height", y, ky, direct);
}

// src/render.js
function topology(map) {
  return map ? [+!!map.flat, map.parts.length, +!!map.shaped].join("/") : "-";
}
function bind(list, maps) {
  let i = 0;
  for (const map of maps) {
    if (map.flat) list[i++][0] = map;
    for (const part3 of map.parts) {
      const row = list[i++];
      if (row[1].url !== part3.url) row[2].setAttribute("href", part3.url);
      row[0] = map;
      row[1] = part3;
    }
  }
}
function updateHole(gap, map) {
  if (topology(map) !== topology(gap.map)) return;
  bind(gap.list, [map]);
  gap.map = map;
  invalidateTiles(gap.list);
}
function attach(target, owner, key, program) {
  const pool = owner.programs ||= /* @__PURE__ */ new Map();
  const slot = pool.get(key) || { program, users: 0 };
  pool.set(key, slot);
  slot.users++;
  target.url = slot.program.url;
  target.destroy = () => {
    if (slot.active === target) slot.active = null;
    if (!--slot.users) {
      slot.program.el.remove();
      pool.delete(key);
    }
    target.destroy = () => {
    };
  };
  return slot;
}
function sharePrint(owner, print2, maps, night, melt) {
  var _a, _b;
  const key = ["ink", night, melt, ...maps.map((m) => m.scale)].join(":");
  const existing = (_b = (_a = owner.programs) == null ? void 0 : _a.get(key)) == null ? void 0 : _b.program;
  const slot = attach(print2, owner, key, print2);
  if (existing) {
    print2.el = existing.el;
    print2.bends = existing.bends;
    print2.pictures = existing.pictures;
  }
  print2.select = () => {
    if (slot.active === print2) return;
    bind(print2.pictures, maps);
    slot.active = print2;
  };
  return !!existing;
}

// src/lens.js
var NS = "http://www.w3.org/2000/svg";
var store;
var count = 0;
function node(tag, attrs, parent) {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return parent ? parent.appendChild(el) : el;
}
function shelf2() {
  if (store && store.isConnected) return store;
  store = node("svg", { width: 0, height: 0, "aria-hidden": "true", class: "lg-store" });
  store.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  return document.body.appendChild(store);
}
var PRISM = [[-1, 1, 0, 0], [0, 0, 1, 0], [1, 0, 0, 1]];
var nextId = () => "lg-" + ++count;
function pictures(m, result, kids) {
  const names = m.parts.length > 1 ? m.parts.map((p, i) => result + i) : [result], list = [];
  if (m.flat) {
    list.push([m, MIDDLE, node("feFlood", { "flood-color": "rgb(128,128,0)", result: result + "-" }, kids)]);
    names.unshift(result + "-");
  }
  m.parts.forEach((p, i) => list.push([m, p, node("feImage", { href: p.url, preserveAspectRatio: "none", result: names[i + !!m.flat] }, kids)]));
  if (names.length > 1) {
    const all3 = node("feMerge", { result }, kids);
    for (const n2 of names) node("feMergeNode", { in: n2 }, all3);
  }
  return list;
}
var CENTRE = 128 / 255;
var Lens = class {
  /** `boxed`: it is put on something with a box of its own, a copy of the page, and not on what lies behind an element. */
  constructor(boxed = config.engine === "copy") {
    this.id = nextId();
    this.url = `url(#${this.id})`;
    this.boxed = boxed;
    this.bends = [];
    this.taps = [];
    this.last = [];
    this.el = node("filter", {
      id: this.id,
      x: 0,
      y: 0,
      width: 1,
      height: 1,
      filterUnits: this.boxed ? "objectBoundingBox" : "userSpaceOnUse",
      primitiveUnits: "userSpaceOnUse",
      "color-interpolation-filters": "sRGB"
    }, shelf2());
  }
  /** A pane rarely ends exactly between two pixels, and Chromium draws the last ones as well. With a hole in it nothing may be left there. */
  size(w, h) {
    this.w = w;
    this.h = h;
    if (!this.boxed) {
      const more = this.gap ? 1 : 0;
      this.el.setAttribute("width", w + more);
      this.el.setAttribute("height", h + more);
    }
  }
  /**
   * map: { parts, scale, m }, box: w x h in CSS px, `pad` px of extra room on every side.
   * `turn`, a second map, says which way the rim runs; with it the colours part. Or the map brings its twin,
   * map.blue, and the colours are parted already.
   * `blur` puts the frost inside the filter. Safari misplaces url() when it comes after
   * a blur() in the same list, so copies are blurred here and only live glass uses blur().
   * `melt` is a last blur that hides the single pixels; glass that magnifies needs a little more.
   */
  set(map, w, h, { turn = null, pad = 0, blur = null, melt = 0.4, on = null } = {}) {
    this.map = map;
    this.turned = turn;
    this.pad = pad;
    this.on = on;
    this.pictures = [];
    this.parked = null;
    this.gap = null;
    this.size(w + pad * 2, h + pad * 2);
    if (on) this.over(on, w, h);
    const kids = document.createDocumentFragment();
    const picture = (m, result) => this.pictures.push(...pictures(m, result, kids));
    const push = (from, by, result) => node("feDisplacementMap", { in: from, in2: by, xChannelSelector: "R", yChannelSelector: "G", result }, kids);
    const only2 = (from, r, g, b, result) => node("feColorMatrix", { in: from, type: "matrix", values: `${r} 0 0 0 0 0 ${g} 0 0 0 0 0 ${b} 0 0 0 0 0 1 0`, result }, kids);
    const add = (a, b, result) => node("feComposite", { in: a, in2: b, operator: "arithmetic", k1: 0, k2: 1, k3: 1, k4: 0, result }, kids);
    picture(map, "map");
    if (turn) picture(turn, "turn");
    else if (map.blue) picture(map.blue, "blue");
    this.fog = blur === null ? null : node("feGaussianBlur", { in: "SourceGraphic", stdDeviation: blur, result: "page" }, kids);
    const page = this.fog ? "page" : "SourceGraphic";
    this.bends = [push(page, "map", "bent")];
    this.taps = [];
    if (turn) {
      PRISM.forEach(([at, ...rgb], i) => {
        if (at) this.taps.push([at, push("bent", "turn", "t" + i)]);
        only2(at ? "t" + i : "bent", ...rgb, "c" + i);
        if (i) add(i > 1 ? "s1" : "c0", "c" + i, "s" + i);
      });
    } else if (map.blue) {
      this.bends.push(push(page, "blue", "bent2"));
      only2("bent", 1, 0.5, 0, "c0");
      only2("bent2", 0, 0.5, 1, "c1");
      add("c0", "c1", "s1");
    }
    this.last = this.boxed ? [node("feGaussianBlur", { stdDeviation: melt }, kids)] : ["across", "down"].map(() => node("feGaussianBlur", {}, kids));
    this.melt(melt);
    if (map.shaped) node("feComposite", { in2: "map", operator: "in" }, kids);
    kids.lastChild.setAttribute("result", "glass");
    this.lay(w, h);
    this.el.replaceChildren(kids);
    this.strength(1);
    this.part(0);
  }
  /** The filter sits on something that lies at `on` under the glass, and covers all of the glass, not just that. */
  over(on, w, h) {
    const a = { filterUnits: "objectBoundingBox", x: -on.x / on.w, y: -on.y / on.h, width: w / on.w, height: h / on.h };
    for (const k in a) this.el.setAttribute(k, a[k]);
  }
  /** Puts the maps, or the parts they are cut into, where they belong. */
  lay(w, h) {
    const { pad, on } = this;
    for (const [m, p, el] of this.pictures) {
      const [x, W] = spanOf(p.x, w, m.c, m.m), [y, H] = spanOf(p.y, h, m.c, m.m), a = { x: pad + x - ((on == null ? void 0 : on.x) || 0), y: pad + y - ((on == null ? void 0 : on.y) || 0), width: W, height: H };
      for (const k in a) el.setAttribute(k, a[k]);
    }
  }
  /**
   * Leaves a hole in the glass, where the page is seen as it is. A hole cut with CSS would do, if Chromium did not
   * forget it as soon as one of the parents has round corners and hides what sticks out of them.
   * map: one that ends where its glass does, made for w x h. rect: where in this glass that lies now, null for no hole.
   * k: how far the hole is open, 0..1.
   */
  hole(map, w, h, rect, k, reuse) {
    var _a;
    const current = this.gap || this.parked;
    if (reuse && rect && current && map && current.map !== map) updateHole(current, map);
    if (!this.gap || !rect || this.gap.map !== map) {
      if (pocket && !rect && this.gap) this.parked = this.gap;
      (_a = this.gap) == null ? void 0 : _a.nodes.forEach((e) => e.remove());
      this.gap = null;
      if (!rect || !this.pictures) {
        if (this.pictures) this.size(this.w, this.h);
        return;
      }
      if (this.parked && this.parked.map === map) {
        this.gap = this.parked;
        this.el.append(...this.gap.nodes);
      } else {
        const kids = document.createDocumentFragment(), list = pictures(map, "hole", kids), open3 = node("feColorMatrix", { in: "hole", result: "open" }, kids);
        node("feComposite", { in: "glass", in2: "open", operator: "out" }, kids);
        this.gap = { map, list, open: open3, nodes: [...kids.children] };
        this.el.append(kids);
      }
      this.parked = null;
      this.size(this.w, this.h);
    }
    if (this.gap.k !== k) {
      this.gap.k = k;
      this.gap.open.setAttribute("values", `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${k.toFixed(3)} 0`);
    }
    const kx = rect.w / w, ky = rect.h / h;
    if (pocket) return placeTiles(this.gap.list, w, h, this.pad + rect.x, this.pad + rect.y, kx, ky, this.direct);
    for (const [m, p, el] of this.gap.list) {
      const [x, W] = spanOf(p.x, w, m.c, m.m), [y, H] = spanOf(p.y, h, m.c, m.m), a = { x: this.pad + rect.x + x * kx, y: this.pad + rect.y + y * ky, width: W * kx, height: H * ky };
      for (const k2 in a) svgWrite(el, k2, a[k2].toFixed(3));
    }
  }
  /** Fits the maps it already has to another size. */
  stretch(w, h) {
    if (!this.pictures) return;
    this.size(w + this.pad * 2, h + this.pad * 2);
    this.lay(w, h);
  }
  /** 0 = flat window, 1 = the full bend. Cheap: no map is redrawn. */
  strength(k) {
    for (const e of this.bends) e.setAttribute("scale", (this.map.scale * k).toFixed(2));
  }
  /** How far the colours part along the rim, px to each side. Just as cheap. */
  part(px2) {
    for (const [at, el] of this.taps) el.setAttribute("scale", (2 * px2 * at).toFixed(2));
  }
  frost(blur) {
    var _a;
    (_a = this.fog) == null ? void 0 : _a.setAttribute("stdDeviation", blur);
  }
  melt(blur) {
    this.last.forEach((e, i) => e.setAttribute("stdDeviation", this.boxed ? blur : i ? `0 ${blur}` : `${blur} 0`));
  }
  destroy() {
    this.el.remove();
  }
};
function svgWrite(el, k, v) {
  if (el.getAttribute(k) !== v) el.setAttribute(k, v);
}

// src/copy-print.js
var sources = /* @__PURE__ */ new WeakMap();
function copyPrint(print2, id, maps, night, melt, store2) {
  var _a;
  const key = [night, melt, ...maps.map((m) => m.scale)].join(":");
  const previous = sources.get(store2);
  if (!previous || previous.key !== key || ((_a = previous.print.el) == null ? void 0 : _a.parentNode) !== store2) {
    sources.set(store2, { key, print: print2 });
    return false;
  }
  const source = previous.print;
  const el = source.el.cloneNode(true);
  const images = el.querySelectorAll("feImage");
  const bends = el.querySelectorAll("feDisplacementMap");
  if (images.length !== maps.length || bends.length !== maps.length) return false;
  el.id = id;
  print2.el = el;
  print2.bends = source.bends.map(([value], i) => [value, bends[i]]);
  print2.pictures = maps.map((map, i) => {
    const part3 = map.parts[0];
    images[i].setAttribute("href", part3.url);
    return [map, part3, images[i]];
  });
  store2.appendChild(el);
  return true;
}

// src/print-maps.js
function printMaps(w, h, r, o, offsets) {
  if (w * h > 16e3 || cutOf(w, h, r, o.bezel, 1) || !o.near || o.zoom) return null;
  const key = ["printMaps", w, h, r, o.bezel, o.depth, o.gap, o.ior, o.profile, o.most, ...offsets];
  return once(key, () => {
    const m = 2, W = Math.round(w + 2 * m), H = Math.round(h + 2 * m);
    const bend = bendTable(o), band = bandOf(w, h, o);
    const surface = canvas(W, H), ctx = pen(surface);
    const images = offsets.map((aside) => {
      const image = ctx.createImageData(W, H);
      const p = image.data;
      for (let i = 0; i < p.length; i += 4) {
        p[i] = p[i + 1] = 128;
        p[i + 3] = 255;
      }
      return { image, p, aside, max: Math.hypot(bend.max, 2 * aside) || 1 };
    });
    walkBox(w, h, r, o.bezel, [-m, w + 2 * m, W], [-m, h + 2 * m, H], (i, d, q) => {
      const x = i % W, y = i / W | 0, a = grain(x, y), b = grain(x + 47, y + 17);
      const s = bend.at(d), falloff = fade(d, band);
      const tangent = Math.max(-2, Math.min(2, 1 - s / q.round));
      const u = Math.max(0, Math.min(1, (1 - d / o.bezel) / 0.35));
      const near = Math.round(255 * (u * u * (3 - 2 * u)));
      const alpha = Math.round(255 * Math.max(0, Math.min(1, d + 0.5)));
      for (let j = 0; j < images.length; j++) {
        const { p, aside, max } = images[j], t = aside * falloff * tangent;
        const dx = q.x * s + q.y * t, dy = q.y * s - q.x * t;
        p[i * 4] = Math.floor(127.5 + 127.5 * dx / max + a);
        p[i * 4 + 1] = Math.floor(127.5 + 127.5 * dy / max + b);
        p[i * 4 + 2] = near;
        p[i * 4 + 3] = alpha;
      }
    });
    return images.map(({ image, max }) => {
      ctx.putImageData(image, 0, 0);
      return { m, shaped: true, out: bend.out, parts: [{ x: ALL, y: ALL, url: surface.toDataURL() }], scale: 2 * max };
    });
  });
}

// src/print.js
var SPILL = 60;
var glass = (scale, most) => ({ bezel: Math.min(10.5 * scale, most), depth: 4 * scale, gap: 23.5 * scale, ior: 1.5, profile: "round", most: 13 * scale, near: true });
var INSET = 0.3;
var PART = 0.2;
var ALONG = 1.4;
var SOFT = 0.3;
var READINGS = [[-0.85, 0.6, 0, 0], [-0.3, 0.4, 0.5, 0], [0.3, 0, 0.5, 0.4], [0.85, 0, 0, 0.6]];
var PLENTY = 0.6;
var ONCE = [[0, 1, 1, 1]];
var safari = () => typeof GestureEvent !== "undefined";
var FINE = 2;
var NEGATIVE = "-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0";
var only = (blue) => `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${blue}`;
var Print = class {
  /**
   * For a drop of W x H with round corners R. `night`: the bar is dark.
   * In Chromium the filter sits on the print, which stays where it is, and what moves over it are the maps. Elsewhere it
   * sits on a window as large as the drop, which moves, and the print is kept in its place behind that. That window is
   * laid out smaller, `size` times, and drawn larger again: so it has fewer pixels.
   */
  constructor({ W, H, R, z = 1 }, scale, night, asWindow, owner, single) {
    const dpr2 = window.devicePixelRatio || 1;
    this.window = asWindow;
    const k = this.small = this.window ? Math.min(1, FINE / dpr2 / z) : 1;
    W *= k;
    H *= k;
    R *= k;
    scale *= k;
    const inset = INSET * scale, size = this.size = { W: W - inset * 2, H: H - inset * 2, inset }, o = glass(scale, Math.min(size.W, size.H) / 2);
    const id = nextId(), kids = document.createDocumentFragment(), set = (tag, a) => node(tag, a, kids), matrix = (from, values, result) => set("feColorMatrix", { in: from, values, result });
    const mix4 = (a, operator, b, result) => set("feComposite", { in: a, in2: b, operator, result, ...operator === "arithmetic" && { k1: 0, k2: 1, k3: 1, k4: 0 } });
    this.url = `url(#${id})`;
    this.pictures = [];
    this.rim = o.bezel + inset;
    const readings = single || this.window && safari() ? ONCE : READINGS, split = readings.length > 1;
    const maps = pocket && !this.window && (split || single) && printMaps(size.W, size.H, Math.max(0, R - inset), o, readings.map(([at]) => at * ALONG * scale));
    if (maps && owner && sharePrint(owner, this, maps, night, Math.max(SOFT * scale, 0.65 / dpr2).toFixed(3))) return;
    if (maps && fixedTabs && !owner && copyPrint(this, id, maps, night, Math.max(SOFT * scale, 0.65 / dpr2).toFixed(3), shelf2())) return;
    this.el = node("filter", { id, x: 0, y: 0, width: 1, height: 1, filterUnits: "objectBoundingBox", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" }, shelf2());
    if (split) {
      if (!night) matrix("SourceGraphic", NEGATIVE, "negative");
      set("feFlood", { "flood-color": "#000", result: "black" });
      mix4(night ? "SourceGraphic" : "negative", "over", "black", "print");
    }
    this.bends = readings.map(([at, ...rgb], i) => {
      const map = maps ? maps[i] : boxBend(size.W, size.H, Math.max(0, R - inset), o, 1 / k, 2, true, at * ALONG * scale);
      this.pictures.push(...pictures(map, "map" + i, kids));
      const el = set("feDisplacementMap", { in: split ? "print" : "SourceGraphic", in2: "map" + i, xChannelSelector: "R", yChannelSelector: "G", result: "b" + i });
      if (split) {
        matrix("b" + i, rgb.map((v, c) => [0, 1, 2, 3, 4].map((n2) => n2 === c ? +(v / PLENTY).toFixed(4) : 0).join(" ")).join(" ") + ` 0 0 0 0 ${PLENTY}`, "c" + i);
        if (i) mix4(i > 1 ? "s" + (i - 1) : "c0", "arithmetic", "c" + i, "s" + i);
      }
      return [map.scale * (1 + at * PART), el];
    });
    if (split) {
      for (const i of [0, 1, 2]) {
        matrix("s" + (readings.length - 1), [0, 1, 2].map((c) => `0 0 0 0 ${+(c === i)}`).join(" ") + " " + [0, 1, 2, 3, 4].map((n2) => +(n2 === i)).join(" "), "p" + i);
        if (i) set("feBlend", { in: "p" + i, in2: i > 1 ? "q1" : "p0", mode: "lighten", result: "q" + i });
      }
      if (!night) matrix("q2", NEGATIVE, "q2");
    }
    const melt = Math.max(SOFT * scale, 0.65 / dpr2).toFixed(3);
    if (this.window) {
      set("feGaussianBlur", { in: split ? "q2" : "b0", stdDeviation: melt });
      this.lay(inset, inset, 1, 1);
      this.el.replaceChildren(kids);
      return;
    }
    mix4(split ? "q2" : "b0", "in", "map0", "soft");
    for (const by of [`${melt} 0`, `0 ${melt}`]) set("feGaussianBlur", { in: "soft", stdDeviation: by, result: "soft" });
    matrix("map0", only("1 0 0"), "rim");
    mix4("soft", "in", "rim", "outer");
    matrix("map0", only("-1 1 0"), "mid");
    mix4("SourceGraphic", "in", "mid", "inner");
    mix4("outer", "arithmetic", "inner", "all");
    this.el.replaceChildren(kids);
  }
  /** Puts the maps, or the parts they are cut into, where the drop is. */
  lay(x0, y0, kx, ky) {
    const { W, H } = this.size;
    if (pocket) return placeTiles(this.pictures, W, H, x0, y0, kx, ky, this.direct);
    for (const [m, p, el] of this.pictures) {
      const [x, w] = spanOf(p.x, W, m.c, m.m), [y, h] = spanOf(p.y, H, m.c, m.m), a = { x: x0 + x * kx, y: y0 + y * ky, width: w * kx, height: h * ky };
      for (const k in a) svgWrite2(el, k, a[k].toFixed(3));
    }
  }
  /** rect: where the drop is in its host, px. `pull`: 0 is a flat window, 1 the full bend. */
  draw(rect, host, pull) {
    var _a;
    (_a = this.select) == null ? void 0 : _a.call(this);
    const { W, H, inset } = this.size, kx = rect.w / (W + inset * 2), ky = rect.h / (H + inset * 2);
    if (!this.window) {
      const w = host.clientWidth + SPILL * 2, h = host.clientHeight + SPILL * 2, x = rect.x + SPILL + inset * kx, y = rect.y + SPILL + inset * ky;
      const a = { x: (x - 2) / w, y: (y - 2) / h, width: (W * kx + 4) / w, height: (H * ky + 4) / h };
      for (const k in a) svgWrite2(this.el, k, a[k].toFixed(4));
      this.lay(x, y, kx, ky);
    }
    for (const [scale, el] of this.bends) svgWrite2(el, "scale", (scale * pull * (this.window ? 1 : (kx + ky) / 2)).toFixed(2));
  }
  destroy() {
    this.el.remove();
  }
};
function svgWrite2(el, k, v) {
  if (el.getAttribute(k) !== v) el.setAttribute(k, v);
}

// src/copy.js
var KEEP = `display position top right bottom left float box-sizing width height min-width min-height max-width max-height aspect-ratio
margin-top margin-right margin-bottom margin-left padding-top padding-right padding-bottom padding-left
border-top-width border-right-width border-bottom-width border-left-width border-top-style border-right-style border-bottom-style border-left-style
border-top-left-radius border-top-right-radius border-bottom-left-radius border-bottom-right-radius
flex-direction flex-wrap flex-grow flex-shrink flex-basis order align-items align-self align-content justify-content justify-items justify-self row-gap column-gap
grid-template-columns grid-template-rows grid-auto-flow grid-column-start grid-column-end grid-row-start grid-row-end column-count
font-family font-size font-weight font-style font-stretch font-variation-settings font-feature-settings line-height letter-spacing word-spacing
text-align text-transform text-decoration-line text-indent text-shadow white-space overflow-x overflow-y text-overflow vertical-align direction writing-mode
transform transform-origin translate rotate scale opacity visibility object-fit object-position z-index list-style-type box-shadow filter mix-blend-mode clip-path
background-image background-size background-position background-repeat background-clip background-origin mask-image mask-size mask-position mask-repeat
stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset fill-opacity stroke-opacity fill-rule`.split(/\s+/);
var COLOURS = ["color", "background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "fill", "stroke"];
var DROP = /* @__PURE__ */ new Set(["id", "name", "role", "tabindex", "for", "href", "autofocus", "autoplay"]);
function print(from, to, ink2) {
  const cs = getComputedStyle(from), s = to.style;
  if (!s) return;
  for (const p of KEEP) {
    const v = cs.getPropertyValue(p);
    if (v) s.setProperty(p, v);
  }
  if (cs.visibility === (from.parentElement ? getComputedStyle(from.parentElement).visibility : "visible")) s.removeProperty("visibility");
  for (const p of COLOURS) {
    const v = cs.getPropertyValue(p);
    if (v) s.setProperty(p, v === ink2 ? p === "color" ? "inherit" : "currentColor" : v);
  }
  s.setProperty("transition", "none");
  s.setProperty("animation", "none");
}
var strip = (el) => {
  for (const a of [...el.attributes]) if (DROP.has(a.name) && !(a.name === "href" && el instanceof SVGElement) || /^(aria-|data-|on)/.test(a.name)) el.removeAttribute(a.name);
};
var family = (el) => [el, ...el.querySelectorAll("*")];
var painted = (el) => {
  const cs = getComputedStyle(el);
  return cs.backgroundImage !== "none" || rgba(cs.backgroundColor)[3] > 0;
};
function inkOf(items) {
  const layer = make("lg-ink");
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  for (const it of items) {
    const copy2 = it.el.cloneNode(true), from = family(it.el), to = family(copy2), ink2 = getComputedStyle(it.el).color;
    const own2 = /* @__PURE__ */ new Set();
    from.forEach((el, i) => {
      if (i && (own2.has(el.parentElement) || painted(el))) own2.add(el);
      print(el, to[i], own2.has(el) ? null : ink2);
      strip(to[i]);
    });
    Object.assign(copy2.style, {
      position: "absolute",
      left: it.x + SPILL + "px",
      top: it.y + SPILL + "px",
      right: "auto",
      bottom: "auto",
      width: it.w + "px",
      height: it.h + "px",
      boxSizing: "border-box",
      margin: 0,
      transform: "none",
      background: "none",
      boxShadow: "none",
      borderColor: "transparent",
      color: "inherit",
      clipPath: "none",
      maxWidth: "none",
      minWidth: 0
    });
    layer.appendChild(copy2);
  }
  return layer;
}
function pageOf(source) {
  const copy2 = source.cloneNode(true), from = family(source), to = family(copy2), all3 = from.length <= 700, films2 = [];
  from.forEach((el, i) => {
    var _a;
    const c = to[i], tag = c.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEMPLATE") {
      c.remove();
      return;
    }
    if (!c.isConnected && i && !copy2.contains(c)) return;
    if (i && (el.hasAttribute("data-glass") || el.classList.contains("lg-host"))) {
      c.replaceChildren();
      c.removeAttribute("class");
      print(el, c);
      c.style.visibility = "hidden";
      strip(c);
      return;
    }
    if (all3 || !i) print(el, c);
    if (!i && getComputedStyle(el).visibility !== "visible") c.style.visibility = "hidden";
    if (!i && ((_a = el.getAnimations) == null ? void 0 : _a.call(el).length)) c.style.opacity = 1;
    strip(c);
    if (tag === "CANVAS") {
      try {
        c.getContext("2d").drawImage(el, 0, 0);
      } catch {
      }
    }
    if (tag === "VIDEO") {
      const still = make("lg-film", null, "canvas");
      still.style.cssText = c.style.cssText;
      c.replaceWith(still);
      films2.push(el);
    }
  });
  copy2.setAttribute("aria-hidden", "true");
  copy2.inert = true;
  return { copy: copy2, films: films2 };
}

// src/film.js
var films = /* @__PURE__ */ new WeakMap();
function open(video) {
  const users2 = /* @__PURE__ */ new Set(), all3 = (shown) => users2.forEach((draw) => draw(shown));
  const f2 = { users: users2, still: null }, frames = "requestVideoFrameCallback" in video;
  let running2 = false;
  const next = () => frames ? video.requestVideoFrameCallback(step) : requestAnimationFrame(step);
  const step = () => {
    all3(frames || video.readyState > 1);
    if (users2.size && (frames || !video.paused)) next();
    else running2 = false;
  };
  f2.run = () => {
    if (!running2 && users2.size && (frames || !video.paused)) {
      running2 = true;
      next();
    }
  };
  for (const n2 of ["loadeddata", "seeked", "playing", "resize", "emptied"]) video.addEventListener(n2, () => {
    if (users2.size) {
      all3();
      f2.run();
    }
  });
  const lend3 = () => {
    if (!video.poster) return;
    const p = new Image(), there = () => {
      f2.still = p;
      all3();
    };
    p.src = video.poster;
    p.decode().then(there, () => {
      if (p.complete && p.naturalWidth) there();
      else p.onload = there;
    });
  };
  lend3();
  new MutationObserver(lend3).observe(video, { attributes: true, attributeFilter: ["poster"] });
  films.set(video, f2);
  return f2;
}
function follow(video, draw) {
  const f2 = films.get(video) || open(video);
  f2.users.add(draw);
  f2.run();
  return () => f2.users.delete(draw);
}
var PICTURES = { IMG: (e) => [e.naturalWidth, e.naturalHeight], VIDEO: (e) => [e.videoWidth, e.videoHeight], CANVAS: (e) => [e.width, e.height] };
function fitted(el, w, h, as = el) {
  const [iw, ih] = PICTURES[as.tagName](as);
  if (!iw || !ih) return null;
  const cs = getComputedStyle(el), fit = cs.objectFit, a = w / iw, b = h / ih;
  let kx = a, ky = b;
  if (fit === "cover") kx = ky = Math.max(a, b);
  else if (fit === "contain") kx = ky = Math.min(a, b);
  else if (fit === "none") kx = ky = 1;
  else if (fit === "scale-down") kx = ky = Math.min(1, a, b);
  const at = cs.objectPosition.split(" ").map((v, i) => {
    const n2 = parseFloat(v);
    return v.includes("%") ? (i ? h - ih * ky : w - iw * kx) * n2 / 100 : n2;
  });
  return { x: at[0], y: at[1] ?? at[0], w: iw * kx, h: ih * ky };
}
var shownOf = (video) => {
  var _a;
  return video.readyState > 1 ? video : (_a = films.get(video)) == null ? void 0 : _a.still;
};
function shoot(video, pen2, x, y, w, h) {
  const what = shownOf(video), at = what && fitted(video, w, h, what);
  if (at) pen2.drawImage(what, x + at.x, y + at.y, at.w, at.h);
}

// src/moves.js
var lookers = /* @__PURE__ */ new Set();
var queued = null;
var unwire;
var until = 0;
var rounds = 0;
var LONG = 900;
var AFTER = 250;
function look() {
  queued = null;
  let moved2 = false;
  lookers.forEach((fn) => {
    if (fn()) moved2 = true;
  });
  if (moved2) stay(AFTER);
  if (performance.now() < until) lookSoon();
}
function lookSoon() {
  if (lookers.size && queued === null) queued = requestAnimationFrame(look);
}
var stay = (ms2) => {
  until = Math.max(until, performance.now() + ms2);
};
function lookOn(event) {
  if (/^(color|background-color|border-.*-color|box-shadow)$/.test(event == null ? void 0 : event.propertyName)) return;
  stay(LONG);
  lookSoon();
}
function patrol() {
  clearTimeout(rounds);
  if (lookers.size && !document.hidden) {
    lookSoon();
    rounds = setTimeout(patrol, 280);
  }
}
function onMove(fn) {
  lookers.add(fn);
  if (!unwire) {
    unwire = wire();
    patrol();
  }
  return () => {
    if (!lookers.delete(fn) || lookers.size) return;
    unwire();
    unwire = null;
    clearTimeout(rounds);
    if (queued !== null) cancelAnimationFrame(queued);
    queued = null;
    until = 0;
  };
}
function wire() {
  const off = [];
  const listen = (type, fn, options) => {
    addEventListener(type, fn, options);
    off.push(() => removeEventListener(type, fn, options));
  };
  listen("scroll", lookSoon, { capture: true, passive: true });
  listen("resize", lookSoon, { passive: true });
  listen("pointermove", (e) => {
    if (e.buttons) lookSoon();
  }, { capture: true, passive: true });
  for (const n2 of ["transitionrun", "transitionstart", "animationstart"]) listen(n2, lookOn, { capture: true, passive: true });
  for (const n2 of ["click", "keydown"]) listen(n2, lookSoon, { capture: true, passive: true });
  document.addEventListener("visibilitychange", patrol);
  return () => {
    document.removeEventListener("visibilitychange", patrol);
    off.forEach((remove) => remove());
  };
}

// src/mirror.js
var live = /* @__PURE__ */ new Set();
var stopLooking;
var afloat = /* @__PURE__ */ new Set();
function syncAll() {
  let moved2 = false;
  live.forEach((m) => {
    if (m.place(true)) moved2 = true;
  });
  afloat.forEach((it) => {
    if (moved2 && [...live].some((m) => m.source === it.source && !m.hidden)) it.draw();
  });
  return moved2;
}
var float = { add: (it) => afloat.add(it), delete: (it) => {
  afloat.delete(it);
  live.forEach((m) => m.forget(it));
} };
var spill = (it) => live.forEach((m) => {
  if (m.source === it.source) m.take(it);
});
var originals = /* @__PURE__ */ new WeakMap();
function original(source) {
  let o = originals.get(source);
  if (!o) {
    o = { copy: null, users: /* @__PURE__ */ new Set() };
    o.watch = new MutationObserver((list) => {
      if (list.every((m) => {
        var _a, _b;
        return (_b = (_a = m.target).closest) == null ? void 0 : _b.call(_a, ".lg-host,[data-glass]");
      })) return;
      lookSoon();
      clearTimeout(o.later);
      o.later = setTimeout(() => {
        o.copy = null;
        o.users.forEach((m) => m.copy());
      }, 120);
    });
    originals.set(source, o);
  }
  return o;
}
var Mirror = class {
  /**
   * find() names the source anew. A page that fades one picture into another often puts a new element in the old one's place.
   * `more`: what looks at the copy reaches this many px out of the frame. Only a film has to know that.
   */
  constructor(source, frame2, look3 = "", find = null, more = 0) {
    this.frame = frame2;
    this.look = look3;
    this.more = more;
    this.over = /* @__PURE__ */ new Map();
    this.zoom = 1;
    stopLooking ||= onMove(syncAll);
    this.size = new ResizeObserver(() => this.sync());
    this.nest = new MutationObserver(() => {
      const s = find == null ? void 0 : find();
      if (!s || s === this.source) return;
      clearTimeout(this.later);
      this.later = setTimeout(() => {
        if (live.has(this) && find() === s && s !== this.source) {
          this.leave();
          this.join(s);
        }
      }, this.source.isConnected ? 240 : 0);
    });
    live.add(this);
    this.join(source);
  }
  join(source) {
    this.source = source;
    const o = this.o = original(source);
    if (!o.users.size) o.watch.observe(source, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "src", "style", "hidden"] });
    o.users.add(this);
    this.size.observe(source);
    if (source.parentNode) this.nest.observe(source.parentNode, { childList: true });
    this.copy();
  }
  leave() {
    this.o.users.delete(this);
    if (!this.o.users.size) this.o.watch.disconnect();
    this.size.disconnect();
    this.nest.disconnect();
  }
  copy() {
    var _a;
    if (this.el && !this.source.isConnected) return;
    const film = this.source.tagName === "VIDEO", page = film ? null : this.o.copy ||= pageOf(this.source), next = film ? make("lg-film", null, "canvas") : page.copy.cloneNode(true);
    (_a = this.films) == null ? void 0 : _a.forEach((f2) => f2.end());
    this.film = film;
    this.films = film ? [{ end: follow(this.source, () => this.place()) }] : page.films.map((v, i) => {
      const c = next.querySelectorAll(".lg-film")[i], draw = () => {
        const w = v.clientWidth, h = v.clientHeight;
        if (!w || this.hidden) return;
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
        shoot(v, c.getContext("2d"), 0, 0, w, h);
      };
      draw();
      return { end: follow(v, draw) };
    });
    next.style.cssText += ";position:absolute!important;right:auto!important;bottom:auto!important;margin:0!important;transform:none!important;pointer-events:none!important;max-width:none!important;max-height:none!important;min-width:0!important;min-height:0!important";
    if (this.el) this.el.replaceWith(next);
    else this.frame.prepend(next);
    this.el = next;
    this.seen = this.was = null;
    this.sync();
  }
  sync() {
    this.place();
    afloat.forEach((it) => {
      if (it.source === this.source) it.draw();
    });
  }
  /** Nobody sees it: melted away, or off the screen. */
  get hidden() {
    const f2 = this.frame.getBoundingClientRect();
    return !f2.width || f2.bottom < -60 || f2.top > innerHeight + 60 || !!this.frame.closest("[data-lg-away]");
  }
  /** `only`: only if something has moved. Returns whether it has. */
  place(only2) {
    if (!this.source.isConnected) return false;
    const s = this.source.getBoundingClientRect(), f2 = this.frame.getBoundingClientRect();
    const k = f2.width / (this.frame.offsetWidth || f2.width || 1) || 1, z = this.zoom;
    const from = (a, size) => (size / 2 + (a - size / 2) * z) / k;
    const picture = /^(IMG|VIDEO|CANVAS)$/.test(this.source.tagName), q = picture ? z / k : 1;
    const put = { width: (picture ? s.width : this.source.offsetWidth) * q, height: (picture ? s.height : this.source.offsetHeight) * q, left: from(s.left - f2.left, f2.width), top: from(s.top - f2.top, f2.height) };
    const own2 = getComputedStyle(this.source).filter, look3 = `${own2 === "none" ? "" : own2} ${this.look}`.trim();
    if (look3 !== this.seen) this.el.style.filter = this.seen = look3;
    const key = [put.left, put.top, put.width, put.height, f2.width, f2.height, f2.top > innerHeight + 60 || f2.bottom < -60].map((v) => Math.round(v * 20)).join(), moved2 = key !== this.was;
    this.was = key;
    if (only2 && !moved2) return false;
    if (this.film) {
      if (this.hidden) return moved2;
      const c = this.el, m = this.more, d = Math.min(2, window.devicePixelRatio || 1), w = this.frame.offsetWidth + m * 2, h = this.frame.offsetHeight + m * 2, W = Math.round(w * d), H = Math.round(h * d);
      for (const [p, v] of [["left", -m], ["top", -m], ["width", w], ["height", h]]) c.style.setProperty(p, v + "px", "important");
      if (c.width !== W || c.height !== H) {
        c.width = W;
        c.height = H;
      }
      shoot(this.source, c.getContext("2d"), (put.left + m) * d, (put.top + m) * d, put.width * d, put.height * d);
      return moved2;
    }
    if (!picture) {
      this.el.style.transformOrigin = "0 0";
      this.el.style.scale = Math.abs(k - 1) < 1e-4 ? "" : 1 / k;
    }
    for (const p in put) this.el.style.setProperty(p, put[p].toFixed(2) + "px", "important");
    return moved2;
  }
  /** The part of the letters that lies in this frame. Copying a shader's canvas is not free, so only if there is any. */
  take(it) {
    const f2 = this.frame.getBoundingClientRect(), z = this.zoom;
    let c = this.over.get(it);
    if (!f2.width || !it.covers(f2)) {
      if (c) c.style.display = "none";
      return;
    }
    if (!c) {
      this.over.set(it, c = make("lg-float", null, "canvas"));
      if (this.look) c.style.filter = this.look;
    }
    if (c.previousSibling !== this.el) this.el.after(c);
    c.style.display = "";
    const a = it.canvas.getBoundingClientRect(), q = it.canvas.width / a.width, w = Math.round(f2.width * q), h = Math.round(f2.height * q), x = c.getContext("2d");
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    } else x.clearRect(0, 0, w, h);
    x.drawImage(it.canvas, (f2.width / 2 + (a.left - f2.left - f2.width / 2) * z) * q, (f2.height / 2 + (a.top - f2.top - f2.height / 2) * z) * q, a.width * q * z, a.height * q * z);
  }
  forget(it) {
    var _a;
    (_a = this.over.get(it)) == null ? void 0 : _a.remove();
    this.over.delete(it);
  }
  destroy() {
    this.over.forEach((c) => c.remove());
    this.films.forEach((f2) => f2.end());
    live.delete(this);
    clearTimeout(this.later);
    this.leave();
    this.el.remove();
    if (!live.size) {
      stopLooking == null ? void 0 : stopLooking();
      stopLooking = null;
    }
  }
};

// src/shader.js
var HEAD = `#version 300 es
precision highp float;precision highp sampler2D;
`;
var QUAD = `${HEAD}uniform vec4 view,box;out vec2 p;
void main(){p=mix(box.xy,box.zw,vec2(gl_VertexID&1,gl_VertexID>>1));gl_Position=vec4(p.x/view.x*2.-1.,1.-p.y/view.y*2.,0,1);}`;
var LENS = `struct Glass{vec4 spot,form,lens;vec2 part;};
uniform sampler2D T;       // how far glass bends, from the rim to where the flat top begins. Every kind has a row
float rim(vec2 q,vec2 h,float r,out vec2 n){
  vec2 e=abs(q)-h+r,s=vec2(q.x<0.?1.:-1.,q.y<0.?1.:-1.);
  if(min(e.x,e.y)>0.){float l=length(e);n=s*e/l;return r-l;}
  if(e.x>e.y){n=vec2(s.x,0);return r-e.x;}
  n=vec2(0,s.y);return r-e.y;
}
// How deep p is inside the glass, in px of the page. to: what is seen there, aside: how far from that blue looks; red looks as far the other way
float through(Glass g,vec2 p,out vec2 to,out vec2 aside){
  vec2 q=(p-g.spot.xy)/g.spot.zw,n,m;float e=rim(q,g.form.xy,g.form.w,n),d=e;m=n;if(g.form.w>g.form.z)d=rim(q,g.form.xy,g.form.z,m);
  float s=d<g.lens.x?textureLod(T,vec2((clamp(d/g.lens.x,0.,1.)*255.+.5)/256.,g.lens.w),0.).x:0.,t=clamp((d/g.part.y-.68)/.32,0.,1.);
  to=p+(n*s-q*g.lens.z)*g.lens.y*g.spot.zw;aside=vec2(n.y,-n.x)*g.part.x*(1.-t*t*(3.-2.*t))*g.spot.zw;
  return d*length(m*g.spot.zw);
}
`;
var ROWS = 32;
var Shader = class {
  constructor(canvas2) {
    this.gl = canvas2.getContext("webgl2", { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true });
    if (!this.gl) throw new Error("liquid-glass: no WebGL 2");
    this.canvas = canvas2;
  }
  /** At the beginning, and again when the graphics card comes back after it had been taken away. */
  start() {
    const { gl } = this;
    this.tex = {};
    this.units = 0;
    this.all = [];
    this.rows = null;
    this.most = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    this.side = gl.getExtension("KHR_parallel_shader_compile");
    this.able = false;
  }
  /** `later`: it is not needed right away, so nobody has to wait for it. */
  program(text, textures, later2) {
    const { gl } = this, p = gl.createProgram();
    [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach((type, i) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, text[i]);
      gl.compileShader(s);
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    for (const n2 of textures) if (!this.tex[n2]) this.blank(this.tex[n2] = { unit: this.units++ });
    const it = { p, textures, at: {}, saved: /* @__PURE__ */ Object.create(null), ok: false };
    if (!later2) this.all.push(it);
    return it;
  }
  /** Where a program is used for the first time, the page may stand still for a moment. So once it draws nothing at all, before it is needed. */
  dry(it) {
    const { gl } = this;
    it.dry = true;
    gl.useProgram(it.p);
    this.set(it, { view: [1, 1, 1, 0], box: [0, 0, 0, 0] });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /** An empty texture, in the place of the one that was there. */
  blank(t) {
    const { gl } = this;
    if (t.id) gl.deleteTexture(t.id);
    t.id = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + t.unit);
    gl.bindTexture(gl.TEXTURE_2D, t.id);
    for (const [k, w] of [["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"], ["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"]]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[w]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  }
  /** Shaders are compiled beside the page, and whoever asks how it went has to wait for them. So the first question is only whether they are done. */
  get ready() {
    return this.able ||= this.done(...this.all);
  }
  done(...list) {
    const { gl, side } = this;
    if (list.every((it) => it.ok)) return true;
    if (gl.isContextLost() || side && list.some(({ p }) => !gl.getProgramParameter(p, side.COMPLETION_STATUS_KHR))) return false;
    for (const it of list) {
      const { p, textures, at } = it;
      if (it.ok) continue;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join("") || gl.getProgramInfoLog(p) || "link");
      gl.useProgram(p);
      for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--; ) {
        const { name } = gl.getActiveUniform(p, i);
        at[name] = gl.getUniformLocation(p, name);
      }
      for (const n2 of textures) gl.uniform1i(at[n2], this.tex[n2].unit);
      it.ok = true;
    }
    return true;
  }
  /** Numbers, as half floats: those can be smoothed by any WebGL 2. */
  floats(name, w, h, data) {
    const { gl } = this, t = this.tex[name];
    gl.activeTexture(gl.TEXTURE0 + t.unit);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.FLOAT, data);
  }
  /** The row of this kind of glass in T, as the shader wants it. It is worked out when somebody asks for it the first time. */
  row(o) {
    const { gl } = this, key = [o.bezel, o.depth, o.gap, o.ior, o.profile].join(), rows = this.rows ||= /* @__PURE__ */ new Map();
    let at = rows.get(key);
    if (at === void 0) {
      if (!rows.size) this.floats("T", 256, ROWS, new Float32Array(1024 * ROWS));
      at = rows.size < ROWS ? rows.size : rows.get(rows.keys().next().value);
      if (rows.size === ROWS) rows.delete(rows.keys().next().value);
      const bend = bendTable(o), row = new Float32Array(1024);
      for (let i = 0; i < 256; i++) row[i * 4] = bend.at(o.bezel * i / 255);
      gl.activeTexture(gl.TEXTURE0 + this.tex.T.unit);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, at, 256, 1, gl.RGBA, gl.FLOAT, row);
    } else rows.delete(key);
    rows.set(key, at);
    return (at + 0.5) / ROWS;
  }
  /**
   * Says where a piece of glass is: name is that of a Glass in the shader.
   * g: { x, y: its middle, sx, sy, w, h, r, k, pull, hue, band, o: { bezel, depth, gap, ior, profile } }, see bed.js.
   */
  glass(program, name, g) {
    const { o } = g, wide = Math.min(Math.max(g.r, o.bezel), g.w / 2, g.h / 2);
    this.set(program, { [name + ".spot"]: [g.x, g.y, g.sx, g.sy], [name + ".form"]: [g.w / 2, g.h / 2, g.r, wide], [name + ".lens"]: [Math.max(0.01, o.bezel), g.k, g.pull, this.row(o)], [name + ".part"]: [g.hue, Math.max(0.01, g.band)] });
  }
  /** Takes a picture in. False: the browser does not hand it over, not yet or not at all. `small`: with smaller copies of it, for where it is seen from afar or blurred. */
  picture(el, moving2, t = this.tex.A, small = !moving2) {
    const { gl } = this, ask = !moving2 && config.engine !== "live";
    if (ask) gl.getError();
    gl.activeTexture(gl.TEXTURE0 + t.unit);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
    if (ask && gl.getError()) return false;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, small ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (small) gl.generateMipmap(gl.TEXTURE_2D);
    return true;
  }
  /** The same for a large photo that is unpacked already. It goes over in strips: all at once would hold up two or three pictures of an animation. */
  *strips(map, name, rows = 128) {
    const { gl } = this, { width: w, height: h } = map, on = () => gl.activeTexture(gl.TEXTURE0 + this.tex[name].unit);
    on();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (let y = 0; y < h; y += rows) {
      yield;
      on();
      gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, w, Math.min(rows, h - y), gl.RGBA, gl.UNSIGNED_BYTE, map);
      gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    }
    yield;
    on();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
  // Uniforms survive useProgram. Each linked program (also after context
  // restoration) owns its own snapshots. Callers may reuse and mutate arrays.
  set({ at, saved }, values) {
    const { gl } = this;
    for (const n2 in values) {
      const loc = at[n2];
      if (!loc) continue;
      const v = values[n2], last2 = saved[n2];
      if (typeof v === "number") {
        if (!Object.is(last2, v)) {
          gl.uniform1f(loc, v);
          saved[n2] = v;
        }
        continue;
      }
      let i = 0;
      if (last2 && last2.length === v.length) {
        while (i < v.length && Object.is(last2[i], v[i])) i++;
        if (i === v.length) continue;
      } else saved[n2] = new Array(v.length);
      for (; i < v.length; i++) saved[n2][i] = v[i];
      if (v.length === 16) gl.uniformMatrix4fv(loc, false, v);
      else gl[`uniform${v.length}fv`](loc, v);
    }
  }
};
function grid(el) {
  const d = window.devicePixelRatio || 1, on = (v, scrolled) => Math.round((v + scrolled) * d) / d - scrolled;
  let left = -scrollX, top = -scrollY;
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (cs.overflow === "visible" && cs.transform === "none") continue;
    const r = e.getBoundingClientRect();
    left = on(r.left + e.clientLeft - e.scrollLeft, scrollX);
    top = on(r.top + e.clientTop - e.scrollTop, scrollY);
    break;
  }
  return { fine: d % 1 ? d : 1, left, top };
}
var px = (v) => (v + 4e-3).toFixed(4) + "px";
var unpack = (url) => fetch(url, { mode: "same-origin", cache: "only-if-cached" }).then((r) => r.ok ? r.blob() : null).then((b) => b && createImageBitmap(b, { premultiplyAlpha: "none" })).catch(() => null);
var smaller = (el, w, h) => {
  const k = Math.min(1, 4096 / Math.max(w, h)), c = make("", null, "canvas");
  c.width = Math.ceil(w * k);
  c.height = Math.ceil(h * k);
  c.getContext("2d").drawImage(el, 0, 0, c.width, c.height);
  return c;
};

// src/spring.js
var Spring = class {
  constructor(x = 0) {
    this.x = x;
    this.to = x;
    this.v = 0;
  }
  /**
   * The exact answer for a damped spring after `dt` seconds, so the result does not
   * depend on the frame rate. `speed` is in radians per second (12 slow, 30 snappy),
   * `damp` is 1 for a spring that never overshoots and less for a bouncy one.
   */
  step(dt, speed2, damp2) {
    const z = Math.min(damp2, 0.9999), k = z * speed2, w = speed2 * Math.sqrt(1 - z * z);
    const a = this.x - this.to, b = (this.v + k * a) / w;
    const e = Math.exp(-k * dt), c = Math.cos(w * dt), s = Math.sin(w * dt);
    this.x = this.to + e * (a * c + b * s);
    this.v = e * ((b * w - a * k) * c - (a * w + b * k) * s);
    return this.x;
  }
  jump(x) {
    this.x = this.to = x;
    this.v = 0;
  }
  still(near = 0.05) {
    return Math.abs(this.x - this.to) < near && Math.abs(this.v) < near * 20;
  }
};
var running = /* @__PURE__ */ new Set();
var asked = /* @__PURE__ */ new Set();
var frame = 0;
var last = 0;
function tick(now) {
  const dt = (last ? Math.max(1e-3, Math.min(0.05, (now - last) / 1e3)) : 1 / 60) * config.speed;
  last = now;
  frame = 0;
  running.forEach((task) => {
    asked.delete(task);
    if (!task.tick(dt) && !asked.has(task)) running.delete(task);
  });
  if (!running.size) last = 0;
  else if (!frame) frame = requestAnimationFrame(tick);
}
function animate(task) {
  running.add(task);
  asked.add(task);
  if (!frame) frame = requestAnimationFrame(tick);
}
var stop = (task) => {
  running.delete(task);
  asked.delete(task);
};
var moving = () => running.size > 0;
var reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)");
var calm = () => reduced && reduced.matches;

// src/rest.js
var SIGNS = ["pointerdown", "wheel", "scroll", "touchmove", "keydown", "visibilitychange"];
var how = { capture: true, passive: true };
var jobs = [];
var timer = 0;
var wait = (ms2) => {
  clearTimeout(timer);
  timer = setTimeout(look2, ms2);
};
var again = () => wait(500);
function look2() {
  if (document.hidden) return;
  if (moving()) {
    wait(120);
    return;
  }
  SIGNS.forEach((n2) => removeEventListener(n2, again, how));
  jobs.splice(0).forEach((fn) => setTimeout(fn));
}
function atRest(fn) {
  if (jobs.push(fn) > 1) return;
  SIGNS.forEach((n2) => addEventListener(n2, again, how));
  again();
}
function piecesAtRest(step) {
  atRest(() => {
    let calm2 = true;
    const stir = () => {
      calm2 = false;
    }, end = () => SIGNS.forEach((n2) => removeEventListener(n2, stir, how));
    SIGNS.forEach((n2) => addEventListener(n2, stir, how));
    (function next() {
      if (!calm2 || moving()) {
        end();
        piecesAtRest(step);
      } else if (step()) setTimeout(next, 50);
      else end();
    })();
  });
}

// src/eyepiece.js
var ITEMS = 4;
var READINGS2 = [[1, 2 / 7, 0, 0], [2 / 3, 2 / 7, 1 / 7, 0], [1 / 3, 2 / 7, 2 / 7, 0], [0, 0, 2 / 7, 0], [-1 / 3, 0, 2 / 7, 1 / 3], [-2 / 3, 0, 0, 1 / 3], [-1, 1 / 7, 0, 1 / 3]];
var EYE = [QUAD, `${HEAD}${LENS}uniform Glass g,b; // the loupe, and the bar as it is seen in it
uniform sampler2D A,L;     // the picture behind, and the labels
uniform vec4 view,at,area; // the canvas and how fine it is, whether there is a picture; where it lies; the middle and half the size of the box it is seen in
uniform vec2 edge;         // how round that box is, and whether the picture ends before the box does
uniform mat4 dye;          // what CSS does to its colours
uniform vec4 look,tint,pill; // the bar's frost, colour and brightness, and how much there is of all this; the colour over it; the place the loupe has left
uniform vec4 lit,lamp;     // the light on its edge: line, glow, thickness, hairline; how much comes out at the far side, how much goes all round, where the lamp is
uniform vec4 ink,tab[${ITEMS}]; // where the picture of the labels lies; the middle of every label and half the room it has
uniform float even;        // the bar's contrast
uniform vec4 big;          // how much larger the labels are, how many there are, px of the bar per px, how wide the ring is in which they bend
in vec2 p;out vec4 o;
float base;
// One of the smaller copies, without the corners that come out when it is simply enlarged: sixteen of its pixels, looked up in four places
vec4 even4(vec2 u,float l){
  vec2 n=vec2(textureSize(A,int(l))),t=u*n-.5,i=floor(t),f=t-i,e=1.-f,a=e*e*e,b=4.+f*f*(3.*f-6.),d=f*f*f,s=a+b,x=(i-.5+b/s)/n,y=(i+1.5+d/(6.-s))/n;s/=6.;
  return mix(mix(textureLod(A,y,l),textureLod(A,vec2(x.x,y.y),l),s.x),mix(textureLod(A,vec2(y.x,x.y),l),textureLod(A,x,l),s.x),s.y);
}
// far: of so many halvings. fog: as frosted glass shows it
vec4 pic(vec2 q,float far,bool fog){
  if(view.w<.5)return vec4(0);
  vec2 u=(q-at.xy)/at.zw,i=step(0.,u)*step(u,vec2(1));far+=base;float l=floor(far);vec4 c=fog?mix(even4(u,l),even4(u,l+1.),far-l):textureLod(A,u,far);c.a*=mix(1.,i.x*i.y,edge.y);
  c.rgb=clamp((dye*vec4(c.rgb,1)).rgb,0.,1.);return c;
}
// What is printed at q
vec4 print(vec2 q,float wide){
  vec4 c=vec4(0);float fine=log2(max(1.,wide/big.x*float(textureSize(L,0).x)/ink.z));
  for(int i=0;i<${ITEMS};i++){
    if(float(i)>=big.y)break;
    vec2 u=(q-tab[i].xy)/big.x;if(abs(u.x)>tab[i].z||abs(u.y)>tab[i].w)continue;
    vec4 t=textureLod(L,(tab[i].xy+u-ink.xy)/ink.zw,fine);c=t+c*(1.-t.a);
  }
  return c;
}
// What lies at q, smeared over so many px. All colours are already multiplied by how much of them there is. bare: the same without the print
vec4 scene(vec2 q,float wide,bool inked,out vec4 bare){
  float soft=log2(clamp(wide*view.z,1.,16.));vec4 c=pic(q,soft,false);c.rgb*=c.a;
  vec2 n,to,aside;float e=rim((q-b.spot.xy)/b.spot.zw,b.form.xy,b.form.z,n);
  if(e>-max(1.5,wide*.6)){
    through(b,q,to,aside);float frost=look.x*1.55*view.z;vec4 f=pic(to,max(soft,log2(max(1.,frost))),frost>1.6);
    f.rgb=(f.rgb-.5)*even+.5;f.rgb=clamp(mix(vec3(dot(f.rgb,vec3(.213,.715,.072))),f.rgb,look.y),0.,1.)*look.z;f.rgb=min(f.rgb,1.)*f.a;
    f=tint+f*(1.-tint.a);c=mix(c,f,clamp(e*b.spot.w/max(wide,1./view.z)+.5,0.,1.));
    // the light on the edge, the same as in paint.js
    float d=e/big.z,s=dot(n,lamp.zw),far=(s>0.?1.:lamp.x)*pow(abs(s),1.6),fat=length(vec2(.62*lit.z*big.z,wide*.6)),a=(e-.75*lit.z*big.z)/fat,y=max(0.,d-.8)/2.8,h=(e+.2)/.55;
    float l=lit.x*(.62*lit.z*big.z/fat)*exp(-a*a)*(lamp.y+(1.-lamp.y)*far),m=lit.y*exp(-y*y)*far,w=(l+m-l*m)*clamp(e/max(wide,1.)+.5,0.,1.),k=lit.w*exp(-h*h)/max(wide*1.4,1.);
    c=vec4(w)+(1.-w)*(vec4(0,0,0,k)+c*(1.-k));
  }
  bare=pill+c*(1.-pill.a);if(!inked)return bare;
  vec4 t=print(q,wide);return t+bare*(1.-t.a);
}
const vec4 way[7]=vec4[7](${READINGS2.map((r) => `vec4(${r.map((v) => v.toFixed(5)).join()})`).join()});
void main(){
  base=view.w<.5?0.:log2(max(1.,max(float(textureSize(A,0).x)/at.z,float(textureSize(A,0).y)/at.w)/view.z));
  vec2 to,aside;float d=through(g,p,to,aside),wide=max(length(dFdx(to)),length(dFdy(to)));o=vec4(0);
  if(d*view.z<-.5)return;
  // in the ring the print bends like everything else, and further in it lies still on top
  vec2 n;float part=length(aside),still=clamp((rim((p-g.spot.xy)/g.spot.zw,g.form.xy,g.form.z,n)-big.w)*view.z+.5,0.,1.);vec4 c=vec4(0),bare=c,b1;bool inked=still<1.;
  if(part*view.z<.05)c=scene(to,length(to-p)*view.z<.05?0.:wide,inked,bare);
  else{
    // every reading is as wide as the step to the next one: so the colours run into each other
    wide=max(wide,part*.3);
    for(int i=0;i<7;i++){vec4 s=scene(to-aside*way[i].x,wide,inked,b1),w=vec4(way[i].yzw,1./7.);c+=s*w;bare+=b1*w;}
  }
  if(still>0.){vec4 t=print(p,0.);c=mix(c,t+bare*(1.-t.a),still);}
  float cover=clamp(d*view.z+.5,0.,1.)*look.w;
  if(view.w>.5)cover*=clamp(rim(p-area.xy,area.zw,edge.x,n)*view.z+.5,0.,1.);
  o=min(c,1.)*cover;
}`];
var EYE_TEXTURES = ["A", "T", "L"];
var rad = Math.PI / 180;
function drawEye(sheet2, eye, g, values) {
  const { gl } = sheet2, { sight: s } = g, l = s.light, x = g.w / 2 * g.sx + 1, y = g.h / 2 * g.sy + 1, count3 = Math.min(s.tabs.length, ITEMS);
  const list = eye.tabs ||= new Float32Array(ITEMS * 4);
  let changed = false;
  for (let i = 0; i < count3; i++) {
    const t = s.tabs[i], j = i * 4;
    const x2 = Math.fround(t.x), y2 = Math.fround(t.y), w = Math.fround(t.w / 2), h = Math.fround(t.h / 2);
    if (list[j] === x2 && list[j + 1] === y2 && list[j + 2] === w && list[j + 3] === h) continue;
    list[j] = x2;
    list[j + 1] = y2;
    list[j + 2] = w;
    list[j + 3] = h;
    changed = true;
  }
  stamped(sheet2, s.ink);
  gl.useProgram(eye.p);
  sheet2.set(eye, values);
  sheet2.glass(eye, "g", g);
  sheet2.glass(eye, "b", s.bar);
  sheet2.set(eye, {
    box: [g.x - x, g.y - y, g.x + x, g.y + y],
    look: [s.blur, s.saturate, s.bright, g.seen],
    even: s.contrast,
    tint: s.tint,
    pill: s.pill,
    lit: [Math.min(1, l.shine), Math.min(1, l.glow), l.rim, l.shade],
    lamp: [l.back, l.side, -Math.sin(l.light * rad), Math.cos(l.light * rad)],
    ink: [s.ink.x, s.ink.y, s.ink.w, s.ink.h],
    big: [s.big, s.ink.canvas ? count3 : 0, s.fine, s.ring]
  });
  if (changed) gl.uniform4fv(eye.at["tab[0]"], list);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function moved(s, x, y, sx = 1, sy = 1) {
  const at = (e) => ({ ...e, x: x + e.x * sx, y: y + e.y * sy }), box = (e) => ({ ...at(e), w: e.w * sx, h: e.h * sy });
  return { ...s, bar: { ...at(s.bar), sx: s.bar.sx * sx, sy: s.bar.sy * sy }, ink: box(s.ink), tabs: s.tabs.map(box), blur: s.blur * sx };
}
function stamped(sheet2, { canvas: canvas2 }) {
  const { gl, tex: { L } } = sheet2;
  if (!canvas2 || L.holds === canvas2) return;
  L.holds = canvas2;
  gl.activeTexture(gl.TEXTURE0 + L.unit);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas2);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
}
function unstamp(sheet2) {
  const { L } = sheet2.tex;
  if (L == null ? void 0 : L.holds) {
    L.holds = null;
    sheet2.blank(L);
  }
}
var MOST = 2;
var PLAIN = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
var idle = [];
var able = typeof WebGL2RenderingContext !== "undefined";
var made = 0;
var Sheet = class extends Shader {
  constructor() {
    const el = make("lg-eye"), c = make("", el, "canvas");
    super(c);
    this.el = el;
    el.setAttribute("aria-hidden", "true");
    made++;
    c.addEventListener("webglcontextlost", (e) => e.preventDefault());
    c.addEventListener("webglcontextrestored", () => {
      var _a;
      this.start();
      (_a = this.user) == null ? void 0 : _a.draw();
    });
    this.start();
  }
  start() {
    super.start();
    this.eye = this.program(EYE, EYE_TEXTURES);
  }
};
var Eyepiece = class {
  constructor(drop) {
    this.drop = drop;
  }
  /** Gets a canvas, if there is one to be had, and returns whether something can be drawn on it. */
  get ready() {
    try {
      const s = this.sheet ||= able ? idle.pop() || (made < MOST ? new Sheet() : null) : null;
      if (!s) return false;
      s.user = this.drop;
      if (s.ready) return true;
    } catch {
      able = false;
      this.rest();
      return false;
    }
    this.later ||= requestAnimationFrame(() => {
      this.later = 0;
      this.drop.draw();
    });
    return false;
  }
  draw(g) {
    const { sheet: s } = this, { el, canvas: c, gl } = s;
    this.lay(s);
    const { x, y, dpr: dpr2 } = this.at;
    el.style.display = "";
    gl.viewport(0, 0, c.width, c.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    drawEye(s, s.eye, { ...g, x: g.x + x, y: g.y + y, sight: moved(g.sight, x, y) }, { view: [c.width / dpr2, c.height / dpr2, dpr2, 0], at: [0, 0, 1, 1], area: [0, 0, 1, 1], edge: [0, 0], dye: PLAIN });
  }
  lay({ el, canvas: c }) {
    var _a;
    const { host, el: before } = this.drop, dpr2 = Math.min(3, window.devicePixelRatio || 1), W = host.clientWidth, H = host.clientHeight, g = this.drop.gain, room2 = Math.ceil(Math.max(g.x, g.y) * 1.8 + 6), key = [W, H, room2, dpr2].join();
    if (el.parentNode === host && ((_a = this.at) == null ? void 0 : _a.key) === key) return;
    const r = host.getBoundingClientRect(), { fine: n2, left, top } = grid(host), snap = (v) => Math.round((v - room2) * n2) / n2 - (v - room2), x = snap(r.left + host.clientLeft - left), y = snap(r.top + host.clientTop - top), w = Math.ceil((W + room2 * 2) * n2) / n2, h = Math.ceil((H + room2 * 2) * n2) / n2, cw = Math.round(w * dpr2), ch = Math.round(h * dpr2);
    this.at = { key, x: room2 - x, y: room2 - y, dpr: dpr2 };
    if (c.width !== cw || c.height !== ch) {
      c.width = cw;
      c.height = ch;
    }
    Object.assign(el.style, { left: px(x - room2), top: px(y - room2), width: px(w), height: px(h) });
    if (el.parentNode !== host) before.before(el);
  }
  hide() {
    if (this.sheet) this.sheet.el.style.display = "none";
  }
  /** Another one may have the canvas. */
  rest() {
    cancelAnimationFrame(this.later);
    this.later = 0;
    const s = this.sheet;
    this.sheet = this.at = null;
    if (!s) return;
    s.user = null;
    s.el.remove();
    unstamp(s);
    idle.push(s);
  }
};
var asked2 = false;
function eyesAhead() {
  if (asked2 || !able) return;
  asked2 = true;
  atRest(() => {
    let s = null, n2 = 0;
    try {
      s = made ? null : new Sheet();
    } catch {
      able = false;
    }
    if (!s) return;
    idle.push(s);
    (function look3() {
      try {
        if (s.ready) s.dry(s.eye);
        else if (n2++ < 90) requestAnimationFrame(look3);
      } catch {
        able = false;
      }
    })();
  });
}

// src/dye.js
var weigh = (r, g, b, k) => [r + (1 - r) * k, g - g * k, b - b * k, r - r * k, g + (1 - g) * k, b - b * k, r - r * k, g - g * k, b + (1 - b) * k];
var even = (k, add = 0) => [[k, 0, 0, 0, k, 0, 0, 0, k], add];
var KINDS = {
  brightness: (v) => even(v),
  contrast: (v) => even(v, (1 - v) / 2),
  invert: (v) => even(1 - 2 * v, v),
  saturate: (v) => [weigh(0.213, 0.715, 0.072, v), 0],
  grayscale: (v) => [weigh(0.2126, 0.7152, 0.0722, 1 - v), 0],
  sepia: (v) => [[0.393, 0.769, 0.189, 0.349, 0.686, 0.168, 0.272, 0.534, 0.131].map((m, i) => m * v + (i % 4 ? 0 : 1 - v)), 0],
  "hue-rotate": (v) => {
    const c = Math.cos(v), s = Math.sin(v);
    return [[0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928, 0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283, 0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072], 0];
  }
};
var UNITS = { "%": 0.01, deg: Math.PI / 180, turn: Math.PI * 2, grad: Math.PI / 200 };
var PLAIN2 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
function dyeOf(css2) {
  var _a;
  let m = PLAIN2, blur = 0;
  for (const [, name, value] of (css2 || "").matchAll(/([a-z-]+)\(([^()]*)\)/g)) {
    const n2 = parseFloat(value);
    if (Number.isNaN(n2)) continue;
    if (name === "blur") {
      blur = Math.hypot(blur, n2);
      continue;
    }
    if (!KINDS[name]) continue;
    const [k, add] = KINDS[name](n2 * (UNITS[(_a = /[a-z%]+$/.exec(value.trim())) == null ? void 0 : _a[0]] || 1)), was = m;
    m = PLAIN2.slice();
    for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) m[c * 4 + r] = k[r * 3] * was[c * 4] + k[r * 3 + 1] * was[c * 4 + 1] + k[r * 3 + 2] * was[c * 4 + 2] + (c === 3 ? add : 0);
  }
  return { matrix: m, blur };
}

// src/portions.js
function run(job) {
  let r;
  do
    r = job.next();
  while (!r.done);
  return r.value;
}
var bell = null;
var waiting = [];
function soon(fn) {
  if (!bell) {
    bell = new MessageChannel();
    bell.port1.onmessage = () => waiting.shift()();
  }
  waiting.push(fn);
  bell.port2.postMessage(0);
}
function inPortions(job, ms2 = 7) {
  let on = true;
  soon(function next() {
    if (!on) return;
    const until2 = performance.now() + ms2;
    let r;
    do
      r = job.next();
    while (on && !r.done && !r.value && performance.now() < until2);
    if (on && !r.done) {
      if (r.value && !document.hidden) requestAnimationFrame(() => soon(next));
      else soon(next);
    }
  });
  return () => {
    on = false;
  };
}

// src/bed.js
var TAPS = 16;
var GLASS = [QUAD, `${HEAD}${LENS}uniform Glass g;
uniform sampler2D A;       // the picture
uniform vec4 view,at,area; // the size of the canvas and how fine it is; where the picture lies; the middle and half the size of the box it is seen in
uniform vec2 edge;         // how round that box is, and whether the picture ends before the box does
uniform mat4 dye;          // what CSS does to its colours
uniform vec4 look;         // frost, colour, brightness, and how much of the glass is there
uniform vec4 mate;         // a second piece that runs into this one, see melt.js: where its middle is, and half its size
uniform vec2 neck;         // how round that is, and from how far off they reach for each other. 0: there is no such piece
uniform float even;        // contrast
in vec2 p;out vec4 o;
vec4 pic(vec2 q,float far){vec2 u=(q-at.xy)/at.zw,i=step(0.,u)*step(u,vec2(1));return texture(A,u,far)*mix(1.,i.x*i.y,edge.y);}
float both(vec2 p,out vec2 to,out vec2 aside){
  vec2 z=g.spot.zw,q=(p-g.spot.xy)/z,n,m;float a=rim(q,g.form.xy,g.form.z,n),b=rim(q-mate.xy,mate.zw,neck.x,m),t=max(0.,neck.y-abs(a-b))/neck.y,d=max(a,b)+t*t*neck.y*.25;
  n=mix(m,n,a>b?1.-t*.5:t*.5);n/=max(length(n),1e-3);
  to=p+n*(d<g.lens.x?textureLod(T,vec2((clamp(d/g.lens.x,0.,1.)*255.+.5)/256.,g.lens.w),0.).x:0.)*g.lens.y*z;aside=vec2(0);
  return d*length(n*z);
}
void main(){
  vec2 to,aside,n;float d;vec4 c;if(neck.y>0.)d=both(p,to,aside);else d=through(g,p,to,aside);
  if(look.x*view.z<.35){c=pic(to,0.);if(g.part.x>0.)c.rb=vec2(pic(to-aside,0.).r,pic(to+aside,0.).b);}
  else{
    // Frost: a round handful of places all about, and the near ones count more. Each is looked up in a smaller copy of the picture, as coarse as the places are far apart
    c=vec4(0);float all=0.,far=log2(max(1.,look.x*view.z));vec2 s=vec2(2.2*look.x,0);
    for(int i=0;i<${TAPS};i++){
      float t=(float(i)+.5)/${TAPS}.,w=exp(-2.42*t);vec2 q=to+s*sqrt(t);s=mat2(-.7374,.6755,-.6755,-.7374)*s;
      vec4 b=pic(q,far);if(g.part.x>0.)b.rb=vec2(pic(q-aside,far).r,pic(q+aside,far).b);
      c+=b*w;all+=w;
    }
    c/=all;
  }
  c.rgb=clamp((dye*vec4(c.rgb,1)).rgb,0.,1.);
  c.rgb=(c.rgb-.5)*even+.5;c.rgb=clamp(mix(vec3(dot(c.rgb,vec3(.213,.715,.072))),c.rgb,look.y),0.,1.)*look.z;
  float cover=clamp(d*view.z+.5,0.,1.)*clamp(rim(p-area.xy,area.zw,edge.x,n)*view.z+.5,0.,1.)*look.w*c.a;
  o=vec4(min(c.rgb,1.)*cover,cover);
}`];
function extent({ x, y, w, h, sx, sy, mate: m }) {
  let l = -w / 2, t = -h / 2, r = w / 2, b = h / 2;
  if (m) {
    const n2 = m.soft / 4;
    l = Math.min(l, m.x - m.w / 2) - n2;
    t = Math.min(t, m.y - m.h / 2) - n2;
    r = Math.max(r, m.x + m.w / 2) + n2;
    b = Math.max(b, m.y + m.h / 2) + n2;
  }
  return [x + l * sx, y + t * sy, x + r * sx, y + b * sy];
}
var Sheet2 = class extends Shader {
  constructor() {
    const el = make("lg-bed"), c = make("", el, "canvas");
    super(c);
    this.el = el;
    el.setAttribute("aria-hidden", "true");
    c.addEventListener("webglcontextlost", (e) => e.preventDefault());
    c.addEventListener("webglcontextrestored", () => {
      this.start();
      if (el.bed) {
        el.bed.have = el.bed.was = el.bed.coming = null;
        el.bed.soon();
      }
    });
    this.start();
  }
  start() {
    super.start();
    this.pane = this.program(GLASS, ["A", "T"]);
    this.eye = null;
    this.empty();
    if (pocket) this.blank(this.tex.N = { unit: this.units++ });
  }
  /** The program for a loupe, see eyepiece.js. Most pictures never see one. */
  get sees() {
    return this.done(this.eye ||= this.program(EYE, EYE_TEXTURES, true));
  }
  /**
   * Nobody sees it any more, so it shall not take up any room. Making a canvas smaller can hold up the page: that is done when
   * nothing moves. A telephone has only a few of them and keeps them as they are, for making one larger takes it as long.
   */
  hide() {
    const { el, canvas: c } = this;
    el.style.display = "none";
    if (!pocket) atRest(() => {
      var _a;
      if (!((_a = el.bed) == null ? void 0 : _a.area)) c.width = c.height = 1;
    });
  }
  empty() {
    this.blank(this.tex.A);
    this.goOn();
  }
  /** Looked at from its edge, a picture goes on as in a mirror. */
  goOn() {
    const { gl } = this;
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.MIRRORED_REPEAT);
  }
  /** A photo that was taken in beside the one that is seen comes in its place. */
  turn() {
    const { gl, tex: { A, N: N2 } } = this;
    [A.id, N2.id] = [N2.id, A.id];
    gl.activeTexture(gl.TEXTURE0 + A.unit);
    gl.bindTexture(gl.TEXTURE_2D, A.id);
    this.goOn();
    this.blank(N2);
  }
  /** list: all the glass, from below. */
  draw(list, values) {
    const { gl, canvas: c, pane, eye } = this;
    gl.viewport(0, 0, c.width, c.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if ((eye == null ? void 0 : eye.ok) && !eye.dry) this.dry(eye);
    gl.useProgram(pane.p);
    this.set(pane, values);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const g of list) {
      if (g.sight) {
        drawEye(this, eye, g, values);
        gl.useProgram(pane.p);
        continue;
      }
      const [l, t, r, b] = extent(g), m = g.mate;
      this.glass(pane, "g", g);
      this.set(pane, { box: [l - 1, t - 1, r + 1, b + 1], look: [g.blur, g.saturate, g.bright, g.seen], mate: m ? [m.x, m.y, m.w / 2, m.h / 2] : [0, 0, 0, 0], neck: m ? [m.r, m.soft] : [0, 0], even: g.contrast });
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }
};
var MOST2 = pocket ? 4 : 8;
var FINE2 = 32e5;
var LINGER = 800;
var beds = /* @__PURE__ */ new WeakMap();
var barred = /* @__PURE__ */ new WeakSet();
var all = /* @__PURE__ */ new Set();
var awake = /* @__PURE__ */ new Set();
var idle2 = [];
var able2 = true;
var warming = false;
function lend(bed) {
  let s = idle2.pop();
  if (!s && awake.size < MOST2) s = new Sheet2();
  if (!s) {
    const far = [...awake].find((b) => !b.near);
    if (far) {
      far.give();
      s = idle2.pop();
    }
  }
  if (s) {
    s.el.bed = bed;
    awake.add(bed);
  }
  return s;
}
var common = (a, b) => {
  let top = b.parentElement;
  while (top && !top.contains(a)) top = top.parentElement;
  return top;
};
function above(a, b, top = common(a, b)) {
  const level2 = (e) => {
    let z = 0;
    for (; e && e !== top; e = e.parentElement) {
      const v = getComputedStyle(e).zIndex;
      if (v !== "auto") z = +v;
    }
    return z;
  }, x = level2(a), y = level2(b);
  return x > y || x === y && !!(b.compareDocumentPosition(a) & 4);
}
function wayUp(el, source) {
  const top = common(el, source), path = [], apart = /fixed|sticky/;
  if (!top || el.contains(source)) return null;
  for (let e = el; e !== top; e = e.parentElement) {
    const cs = getComputedStyle(e);
    path.push(e);
    if (apart.test(cs.position) || e !== el && (cs.overflow.split(" ").some((v) => v !== "visible") || (cs.clipPath || "none") !== "none")) return null;
  }
  for (let e = source; e !== top; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (apart.test(cs.position) || e !== source && /auto|scroll/.test(cs.overflow)) return null;
  }
  return above(el, source, top) ? path : null;
}
var restsOn = (el, pic) => !!pic && (!!PICTURES[pic.tagName] || !pic.textContent.trim()) && !!wayUp(el, pic);
function wayOf(el, source) {
  if (!pocket || config.engine !== "live" || !able2 || typeof WebGL2RenderingContext === "undefined") return config.engine;
  const s = sourceOf(el, source);
  return PICTURES[s == null ? void 0 : s.tagName] && !barred.has(s) && wayUp(el, s) ? "copy" : "live";
}
function bedFor(pane, source) {
  if (!able2 || !PICTURES[source == null ? void 0 : source.tagName] || barred.has(source)) return null;
  const path = wayUp(pane.el, source);
  if (!path) return null;
  let bed = beds.get(source);
  if (!bed) beds.set(source, bed = new Bed(source));
  pane.path = path;
  return bed;
}
async function bedAhead(pic, someDay) {
  if (!able2 || !all.size || barred.has(pic)) return;
  let bed = beds.get(pic);
  if (!bed) beds.set(pic, bed = new Bed(pic));
  if (pic.tagName === "VIDEO") follow(pic, () => {
  })();
  const until2 = performance.now() + 1500;
  while (!bed.prepare(true) && performance.now() < until2) await new Promise((f2) => requestAnimationFrame(f2));
  clearTimeout(bed.spare);
  if (!someDay) bed.spare = setTimeout(() => {
    if (!bed.panes.size) bed.close();
  }, 4e3);
}
function warm() {
  if (warming) return;
  warming = true;
  piecesAtRest(() => {
    var _a;
    if (awake.size >= MOST2) return warming = false;
    const bed = [...all].find((b) => !b.sheet && b.wanted && b.source.getBoundingClientRect().width);
    if (bed) {
      bed.ahead = true;
      bed.look();
      return true;
    }
    for (const { source: s } of all) for (const n2 of ((_a = s.parentNode) == null ? void 0 : _a.children) || []) if (PICTURES[n2.tagName] && !beds.has(n2) && !barred.has(n2)) {
      const a = s.getBoundingClientRect(), b = n2.getBoundingClientRect();
      if (a.width && Math.abs(a.left - b.left) + Math.abs(a.top - b.top) + Math.abs(a.width - b.width) + Math.abs(a.height - b.height) < 2) {
        bedAhead(n2, true);
        return true;
      }
    }
    return warming = false;
  });
}
var stopLooking2;
var lookAll = () => {
  let moved2 = false;
  for (const b of all) if (b.look()) moved2 = true;
  return moved2;
};
var ease = (t) => t * t * (3 - 2 * t);
var round = (v, k) => Math.round(v * k);
var Bed = class {
  constructor(source) {
    this.source = source;
    this.panes = /* @__PURE__ */ new Set();
    this.going = /* @__PURE__ */ new Map();
    this.in = 0;
    this.tries = 0;
  }
  /** `at once`: the pane comes from another picture, where its glass was already seen. */
  join(pane, atOnce) {
    if (!all.has(this)) this.open();
    this.panes.add(pane);
    this.going.delete(pane);
    this.order = null;
    if (atOnce) this.in = 1;
    if (this.source.tagName === "CANVAS") this.fresh = true;
    this.soon();
  }
  /** `slowly`: it has gone over to another picture, which may still be fading in. Until then its glass is seen here as well. */
  leave(pane, slowly) {
    this.panes.delete(pane);
    this.going.delete(pane);
    this.order = null;
    if (slowly && this.was) {
      this.going.set(pane, {});
      lookOn();
    }
    this.soon();
  }
  /** Is there any glass that shows something of the picture? */
  get wanted() {
    return [...this.panes].some((p) => p.now);
  }
  open() {
    const { source: s } = this;
    all.add(this);
    stopLooking2 ||= onMove(lookAll);
    clearTimeout(this.spare);
    this.off = [];
    const on = (o, ...a) => {
      o.observe(...a);
      this.off.push(() => o.disconnect());
    }, hear = (n2, fn) => {
      s.addEventListener(n2, fn);
      this.off.push(() => s.removeEventListener(n2, fn));
    };
    on(new ResizeObserver(() => this.soon()), s);
    on(new MutationObserver(() => this.soon()), s, { attributes: true, attributeFilter: ["class", "style", "src", "srcset", "hidden"] });
    hear("load", () => this.soon());
    this.nest = new MutationObserver(() => {
      for (const p of [...this.panes]) {
        const now = sourceOf(p.el, p.o.source);
        if (now && now !== s) p.refresh();
      }
    });
    this.off.push(() => this.nest.disconnect());
    this.home = null;
    if (s.tagName === "VIDEO") this.off.push(follow(s, () => {
      this.fresh = true;
      this.later ||= requestAnimationFrame(() => {
        this.later = 0;
        this.look();
      });
    }));
  }
  close() {
    var _a;
    stop(this);
    cancelAnimationFrame(this.later);
    clearTimeout(this.echo);
    this.later = 0;
    (_a = this.off) == null ? void 0 : _a.forEach((f2) => f2());
    this.off = null;
    this.give();
    all.delete(this);
    beds.delete(this.source);
    this.going.clear();
    cancelAnimationFrame(this.wait);
    this.wait = 0;
    clearTimeout(this.retry);
    clearTimeout(this.spare);
    if (!all.size) {
      stopLooking2 == null ? void 0 : stopLooking2();
      stopLooking2 = null;
    }
  }
  /** No graphics card, none to spare, or a picture from another site, which no shader may look at. Then the glass has to do with a copy. */
  fail() {
    barred.add(this.source);
    const list = [...this.panes];
    this.panes.clear();
    this.close();
    list.forEach((p) => p.refresh(true));
  }
  /** Can it draw a loupe as well? Asked for the first time, it begins to get ready for that. */
  get sees() {
    const { sheet: sheet2 } = this;
    if (!sheet2 || !this.area) return false;
    let ok = false;
    try {
      ok = sheet2.ready && sheet2.sees;
    } catch (e) {
      console.warn(e);
      barred.add(this.source);
    }
    if (!ok) this.wait ||= requestAnimationFrame(() => {
      var _a;
      this.wait = 0;
      for (const p of this.panes) (_a = p.drop) == null ? void 0 : _a.draw();
    });
    return ok;
  }
  /** Somebody may take hold of a loupe here. Its program is built and tried before that, while nothing moves. */
  foresee(n2 = 0) {
    if (!this.sheet || n2 > 99) this.asked = false;
    else if (this.sees) {
      this.asked = false;
      this.drawn = true;
      this.soon();
    } else this.retry = setTimeout(() => this.foresee(n2 + 1), 50);
  }
  /** Somebody has moved or changed. Everything that happens now is drawn together, and still in this frame. */
  soon() {
    if (!this.due) {
      this.due = true;
      queueMicrotask(() => {
        this.due = false;
        if (all.has(this)) this.look();
      });
    }
  }
  /** Where is everything? Draws it, if it is not where it was. Returns whether something has moved. */
  look() {
    var _a, _b;
    const { source, panes: panes2, going } = this, now = performance.now();
    if (!panes2.size && !going.size) {
      this.close();
      return false;
    }
    if (!source.isConnected) {
      if (this.sheet) this.give();
      going.clear();
      return false;
    }
    if (this.home !== source.parentNode) {
      this.nest.disconnect();
      this.nest.observe(this.home = source.parentNode, { childList: true });
    }
    const s = source.getBoundingClientRect(), fast = this.flies(s.top, now), high = innerHeight, far = s.width ? Math.max(s.top - high, -s.bottom) : Infinity;
    this.near = far < high * (this.area ? 1.5 : 1);
    if (far === Infinity || !this.wanted && !going.size) {
      this.sleep();
      return false;
    }
    if (!this.sheet && far > high * 0.35 && !this.ahead) {
      warm();
      return false;
    }
    if (!this.near && !this.ahead) {
      this.sleep();
      return false;
    }
    if (fast > high / 400 && !this.area && !this.ahead) return true;
    const cs = getComputedStyle(source), shown = cs.visibility === "visible" ? +cs.opacity : 0, fades = this.dim != null && this.dim !== shown;
    for (const [p, it] of going) {
      const now2 = shown + "/" + (p.bed ? getComputedStyle(p.bed.source).opacity : "");
      if (now2 !== it.seen) {
        it.seen = now2;
        it.until = now + LINGER;
      }
      if (now > it.until || shown < 0.01) {
        going.delete(p);
        this.order = null;
      }
    }
    const list = this.places(s), q = Math.min(3, window.devicePixelRatio || 1);
    this.small = list.some((g) => g.blur * q > 1.2) || (this.texels || 0) / (s.width * q) > 1.5;
    if (!this.prepare()) return false;
    this.ahead = false;
    if (!this.near) {
      this.sleep();
      return false;
    }
    const { sheet: sheet2 } = this, { el } = sheet2;
    if (el.parentNode !== source.parentNode) this.attach();
    if (this.dim !== shown) el.style.opacity = this.dim = shown;
    if (this.level !== cs.zIndex) el.style.zIndex = this.level = cs.zIndex;
    const laid = this.lay(s, list, q), seen = list.filter((g) => g.seen > 0.01 && (g.k > 3e-3 || g.blur || g.contrast !== 1 || g.saturate !== 1 || g.bright !== 1));
    const ink2 = ((_a = seen.find((g) => g.sight)) == null ? void 0 : _a.sight.ink) || ((_b = [...panes2].find((p) => {
      var _a2;
      return (_a2 = p.drop) == null ? void 0 : _a2.stamp;
    })) == null ? void 0 : _b.drop.stamp);
    if (ink2 && sheet2.eye) stamped(sheet2, ink2);
    const key = seen.map((g) => {
      var _a2;
      return [round(g.x, 50), round(g.y, 50), round(g.sx, 4e3), round(g.sy, 4e3), g.w, g.h, round(g.r, 20), round(g.k, 1e3), round(g.hue, 100), round(g.blur, 50), round(g.contrast, 500), round(g.saturate, 500), round(g.bright, 500), round(g.seen, 250), g.mate && [g.mate.x, g.mate.y, g.mate.w, g.mate.r, g.mate.soft].map((v) => round(v, 50)), g.pull, g.o.bezel, g.o.depth, g.o.gap, g.o.ior, g.o.profile, (_a2 = g.sight) == null ? void 0 : _a2.key].join();
    }).join(";") + cs.filter + cs.objectPosition + cs.objectFit;
    for (const it of afloat) if (it.source === source) it.under(seen, s.left, s.top);
    const moved2 = key !== this.was, first = this.was == null;
    if (!moved2 && !laid && !this.again && !this.drawn) return fades;
    if (far > 60 && !first) return false;
    if (first) {
      warm();
      if (far > 0) this.in = 1;
      else if (this.in < 1) animate(this);
    }
    this.was = key;
    this.drawn = false;
    this.paint(s, seen, cs);
    if (!sheet2.eye && !this.asked && [...panes2].some((p) => {
      var _a2;
      return (_a2 = p.drop) == null ? void 0 : _a2.piece;
    })) {
      this.asked = true;
      atRest(() => this.foresee());
    }
    if (this.again) {
      this.again--;
      this.later ||= requestAnimationFrame(() => {
        this.later = 0;
        this.look();
      });
    } else {
      clearTimeout(this.echo);
      this.echo = setTimeout(() => {
        if (this.was) {
          this.again = 2;
          this.look();
        }
      }, 120);
    }
    return fades || moved2 && !first;
  }
  /** How fast it goes up or down the window, px in a millisecond. */
  flies(top, now) {
    const a = this.seen ||= { top, now, v: 0 }, t = now - a.now;
    if (t > 6) Object.assign(a, { top, now, v: t < 100 ? Math.abs(top - a.top) / t : 0 });
    return a.v;
  }
  /** The bend comes in quickly, but not in a flash, when somebody is already looking. */
  tick(dt) {
    this.in = Math.min(1, this.in + dt / 0.28);
    this.was = "";
    this.soon();
    return this.in < 1;
  }
  /** All the glass on this picture, from below, in px of the window counted from the corner of the picture. */
  places(s) {
    const out = [];
    this.order ||= [...this.panes, ...this.going.keys()].sort((a, b) => a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1);
    for (const p of this.order) {
      const { now, b, o, drop, melt } = p, r = p.pane.getBoundingClientRect();
      if (!now || !b || r.width < 1 || r.height < 1) continue;
      let seen = getComputedStyle(p.el).visibility === "visible" ? 1 : 0;
      for (const e of p.path) seen *= +getComputedStyle(e).opacity;
      if (melt) {
        const k = r.width / p.pane.offsetWidth, { a, b: m, soft: soft2 } = melt, x2 = r.left - s.left - p.area.x * k, y2 = r.top - s.top - p.area.y * k;
        out.push({ x: x2 + a.x * k, y: y2 + a.y * k, sx: k, sy: k, w: a.w, h: a.h, r: Math.min(a.r, a.w / 2, a.h / 2), mate: m && { ...m, x: m.x - a.x, y: m.y - a.y, soft: Math.max(0.01, soft2) }, k: now.k, pull: 0, hue: 0, band: 1, blur: now.blur * k, contrast: now.contrast, saturate: now.saturate, bright: now.bright, seen, o, room: p.room.map((v, i) => (i % 2 ? y2 : x2) + v * k), el: p.el });
        continue;
      }
      const w = p.pane.offsetWidth, h = p.pane.offsetHeight, sx = r.width / w, sy = r.height / h, x = r.left - s.left, y = r.top - s.top, half = Math.min(w, h) / 2;
      const bezel = Math.min(o.bezel, half), gain = drop == null ? void 0 : drop.gain, more = { x: Math.max(12, w * 0.09) + (gain ? gain.x * 1.6 : 0), y: Math.max(12, h * 0.09) + (gain ? gain.y * 1.6 : 0) };
      out.push({ x: x + r.width / 2, y: y + r.height / 2, sx, sy, w, h, r: b.r > Math.min(b.w, b.h) / 2 - 0.5 ? half : Math.min(b.r, half), k: now.k, pull: 1 - 1 / o.zoom, hue: now.hue, band: bezel / 2, blur: now.blur * sx, contrast: now.contrast, saturate: now.saturate, bright: now.bright, seen, o: { ...o, bezel }, more, el: p.el });
      const d = drop == null ? void 0 : drop.spot;
      if (!d) continue;
      const { box, shape: f2 } = d, sight = d.sight && moved(d.sight, x, y, sx, sy);
      out.push({ sight, x: x + (box.x + box.w / 2) * sx, y: y + (box.y + box.h / 2) * sy, sx: box.w / f2.W * sx, sy: box.h / f2.H * sy, w: f2.W, h: f2.H, r: f2.R, k: d.k, pull: 0, hue: d.hue, band: f2.band, blur: d.blur * sx, contrast: d.contrast ?? 1, saturate: d.saturate, bright: d.bright, seen: seen * d.there, o: f2.o });
    }
    return out;
  }
  /** The program is compiled and the picture is here. */
  prepare(small) {
    if (small) this.small = true;
    if (!this.sheet) {
      try {
        this.sheet = lend(this);
      } catch {
        able2 = false;
      }
      if (!this.sheet) {
        this.fail();
        return false;
      }
      this.have = null;
    }
    let ok;
    try {
      ok = this.sheet.ready;
    } catch {
      able2 = false;
      this.fail();
      return false;
    }
    if (!ok) {
      if (all.has(this)) this.later ||= requestAnimationFrame(() => {
        this.later = 0;
        this.look();
      });
      return false;
    }
    return this.take();
  }
  /** Takes the picture in, if it is another one. Returns whether there is any. */
  take() {
    const { source, sheet: sheet2, small } = this, pic = source.tagName === "VIDEO" ? shownOf(source) : source, [w, h] = pic ? PICTURES[pic.tagName](pic) : [];
    if (!w || !h || pic.complete === false) return !!this.have;
    const film = pic.tagName === "VIDEO", alive = film || pic.tagName === "CANVAS", key = alive ? pic.tagName : pic.currentSrc || pic.src, { A } = sheet2.tex;
    if (key === this.have && !(alive && (this.fresh || small && !this.mips))) return true;
    const it = !alive && this.bring(key, Math.max(w, h));
    if (it && it.ok === void 0) return !!this.have;
    if (!(it == null ? void 0 : it.ok) && !alive && pic.decode && !this.unpacked(pic, key)) return !!this.have;
    let ok = !!(it == null ? void 0 : it.ok);
    if (ok) {
      sheet2.turn();
      this.coming = null;
    } else
      try {
        ok = Math.max(w, h) <= sheet2.most && sheet2.picture(pic, film, A, !film || small);
        if (!ok && pic.decode && this.tries++ < 7) {
          pic.decode().catch(() => {
          }).then(() => setTimeout(() => this.soon(), 40 * this.tries));
          return !!this.have;
        }
        ok ||= sheet2.picture(smaller(pic, w, h), film, A);
      } catch {
      }
    if (!ok) {
      this.fail();
      return false;
    }
    this.have = key;
    this.pic = pic;
    this.texels = w;
    this.mips = !film || small;
    this.fresh = false;
    this.tries = 0;
    this.drawn = true;
    return true;
  }
  /** A telephone with Chromium: see unpack in shader.js. { ok }: undefined until the photo is there, false if it has to go another way. */
  bring(key, most) {
    var _a, _b;
    if (!pocket || !window.createImageBitmap || most > this.sheet.most) return null;
    if (((_a = this.coming) == null ? void 0 : _a.key) === key) return this.coming;
    (_b = this.coming) == null ? void 0 : _b.off();
    const { sheet: sheet2 } = this, it = this.coming = { key, off() {
      var _a2;
      it.gone = true;
      (_a2 = it.halt) == null ? void 0 : _a2.call(it);
    } }, done2 = (ok) => {
      it.ok = ok;
      this.soon();
    };
    unpack(key).then((map) => {
      if (it.gone) return map == null ? void 0 : map.close();
      if (!map) return done2(false);
      it.halt = inPortions((function* () {
        yield* sheet2.strips(map, "N");
        map.close();
        done2(true);
      })(), 3);
    });
    return it;
  }
  /**
   * Unpacking a large photo makes the page stand still for a tenth of a second, unless the browser is told to do that beside
   * it. And then the picture has to be handed over soon, because nobody keeps it like that for long.
   */
  unpacked(pic, key) {
    const was = this.loose, same = (was == null ? void 0 : was.key) === key;
    if (same) {
      if (!was.at) return false;
      if (was.n > 2 || performance.now() - was.at < 300) return true;
    }
    const it = this.loose = { key, at: 0, n: same ? was.n + 1 : 1 };
    pic.decode().catch(() => {
    }).then(() => {
      it.at = performance.now();
      if (this.loose === it) this.soon();
    });
    return false;
  }
  /**
   * Right on the picture, and on all the other pictures that follow it: one that fades in there must not cover the glass.
   * The canvases lie in the order of their pictures.
   */
  attach() {
    const { source, sheet: { el } } = this;
    let at = source;
    for (let n2 = at.nextElementSibling; n2 && (PICTURES[n2.tagName] || n2.bed); n2 = n2.nextElementSibling) {
      if (n2.bed && source.compareDocumentPosition(n2.bed.source) & 4) break;
      at = n2;
    }
    at.after(el);
    this.dim = this.level = null;
  }
  /** The canvas is as large as the glass needs, with some room to move, and no larger than the picture. Returns whether it has become another. */
  lay(s, list, dpr2) {
    const { sheet: { el, canvas: c } } = this, out = (g, m) => {
      const [l, t, r2, b] = m ? g.room || extent(g) : extent(g), { x, y } = !g.room && m || none;
      return [Math.max(0, l - x), Math.max(0, t - y), Math.min(s.width, r2 + x), Math.min(s.height, b + y)];
    }, none = { x: 0, y: 0 };
    let a = this.area, fits = a && Math.abs(a.W - s.width) < 0.02 && Math.abs(a.H - s.height) < 0.02 && a.dpr === dpr2;
    if (fits && !a.whole && !list.every((g) => {
      const [l, t, r2, d] = out(g);
      return l >= r2 || t >= d || l > a.x - 0.5 && t > a.y - 0.5 && r2 < a.x + a.w + 0.5 && d < a.y + a.h + 0.5;
    })) {
      fits = false;
      this.roams = true;
    }
    if (!fits) {
      const whole = this.roams || !list.length, box = whole ? [0, 0, s.width, s.height] : list.filter((g) => g.more || g.room).map((g) => out(g, g.more || none)).filter(([l, t, r2, d]) => l < r2 && t < d).reduce((p, n3) => [Math.min(p[0], n3[0]), Math.min(p[1], n3[1]), Math.max(p[2], n3[2]), Math.max(p[3], n3[3])], [1e9, 1e9, 0, 0]);
      if (box[0] >= box[2]) return false;
      const { fine: n2, left, top } = grid(this.source.parentElement), X = s.left - left, Y = s.top - top, low = (v, from) => Math.floor((v + from) * n2 + 0.02) / n2 - from, up = (v, from) => Math.ceil((v + from) * n2 - 0.02) / n2 - from, x = low(box[0], X), y = low(box[1], Y), w = up(box[2], X) - x, h = up(box[3], Y) - y;
      const q = Math.min(dpr2, Math.sqrt(FINE2 / (w * h)));
      a = this.area = { x, y, w, h, W: s.width, H: s.height, dpr: dpr2, whole };
      const cw = Math.round(w * q), ch = Math.round(h * q);
      if (c.width !== cw || c.height !== ch) {
        c.width = cw;
        c.height = ch;
      }
      Object.assign(el.style, { display: "", left: "0px", top: "0px", width: px(w), height: px(h) });
      const k = el.getBoundingClientRect().width / w || 1;
      this.k = k;
      this.at = { x: 0, y: 0 };
      if (Math.abs(k - 1) > 1e-4) Object.assign(el.style, { width: px(w / k), height: px(h / k) });
    }
    const r = el.getBoundingClientRect(), dx = s.left + a.x - r.left, dy = s.top + a.y - r.top;
    if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
      this.at.x += dx / this.k;
      this.at.y += dy / this.k;
      el.style.left = px(this.at.x);
      el.style.top = px(this.at.y);
    }
    return !fits;
  }
  paint(s, list, cs) {
    const { source, sheet: sheet2, area: a } = this, w = source.offsetWidth || s.width, h = source.offsetHeight || s.height, kx = s.width / w, ky = s.height / h, f2 = fitted(source, w, h, this.pic);
    if (!f2) return;
    const { matrix, blur } = dyeOf(cs.filter), i = ease(this.in), part3 = (v) => 1 + (v - 1) * i;
    sheet2.draw(list.map((g) => ({ ...g, sight: g.sight && moved(g.sight, -a.x, -a.y), x: g.x - a.x, y: g.y - a.y, k: g.k * i, hue: g.hue * i, blur: Math.hypot(g.blur * i, blur), contrast: part3(g.contrast), saturate: part3(g.saturate), bright: part3(g.bright) })), {
      view: [a.w, a.h, sheet2.canvas.width / a.w, 1],
      at: [f2.x * kx - a.x, f2.y * ky - a.y, f2.w * kx, f2.h * ky],
      area: [s.width / 2 - a.x, s.height / 2 - a.y, s.width / 2, s.height / 2],
      edge: [radiusOf(source, w, h) * kx, /cover|fill/.test(cs.objectFit) ? 0 : 1],
      dye: matrix
    });
  }
  /** Far away it needs no canvas, only what is in it. */
  sleep() {
    if (!this.area) return;
    this.sheet.hide();
    this.area = this.was = null;
    this.roams = false;
  }
  /** Somebody else needs it more. */
  give() {
    var _a, _b;
    const { sheet: sheet2 } = this;
    this.sleep();
    (_a = this.coming) == null ? void 0 : _a.off();
    this.sheet = this.have = this.was = this.coming = null;
    awake.delete(this);
    if (!sheet2) return;
    sheet2.el.remove();
    sheet2.el.bed = null;
    if (idle2.length < 2) {
      unstamp(sheet2);
      sheet2.empty();
      idle2.push(sheet2);
    } else (_b = sheet2.gl.getExtension("WEBGL_lose_context")) == null ? void 0 : _b.loseContext();
  }
};

// src/style.js
var css = `
:where(.lg-host){position:relative;box-shadow:0 6px 24px rgba(0,0,0,.08)}
.lg-host{isolation:isolate}
.lg-host[data-lg-bare]{background-color:transparent!important}
.lg-host[data-lg-cast]{box-shadow:none!important}
.lg-host[data-lg-away]{visibility:hidden!important}
.lg-host[data-lg-coming]>:not(lg-layer){opacity:var(--lg-ink-o)!important;filter:var(--lg-ink-f)!important;scale:var(--lg-ink-s)!important;transition:none!important}
.lg-host[data-lg-coming=text]{color:var(--lg-ink-c)!important}
.lg-host[data-lg-busy]{transition-property:color,background-color,border-color,box-shadow,opacity!important}
lg-layer{display:block;box-sizing:border-box;margin:0!important;padding:0!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;float:none!important}
lg-layer,.lg-ink *,.lg-bent *,.lg-glint{pointer-events:none!important}
.lg-pane,.lg-pane>*,.lg-drop>*,.lg-top>*{position:absolute;inset:0;border-radius:inherit}
.lg-pane{z-index:-1}
.lg-view{overflow:hidden}
.lg-shaped{overflow:visible}
.lg-tint::after,.lg-wash::after{content:"";position:absolute;inset:0;border-radius:inherit;background:#fff;opacity:calc(var(--lg-more,0)*var(--lg-held,0))}
.lg-light{border-style:solid;border-color:transparent;border-radius:0!important}
.lg-bent{position:absolute;inset:0;transform:translate(0,0)}
.lg-room{position:absolute;left:0;top:0;transform-origin:0 0}
.lg-space{position:absolute;left:80px;top:80px}
.lg-wash,.lg-ghost{position:absolute;left:0;top:0}
.lg-flood{inset:-80px}
.lg-ghost.lg-ghost{z-index:auto;box-shadow:none}

.lg-bed,.lg-groove,.lg-eye{position:absolute}
.lg-groove{z-index:2}.lg-eye{z-index:-1}
.lg-bed>canvas,.lg-groove>canvas,.lg-eye>canvas{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;opacity:1!important;transform:none!important;filter:none!important;background:none!important;transition:none!important}

.lg-stage{position:fixed;left:0;top:0;width:200px;height:60px;z-index:2147483647;opacity:.004}
.lg-drop,.lg-top,.lg-rest{position:absolute;left:0;top:0;transform-origin:50% 50%}
.lg-drop,.lg-top,.lg-veil{z-index:2;display:none}
.lg-veil{position:absolute;inset:-60px;border:60px solid transparent}
.lg-top>.lg-glint{width:100%;height:100%}
.lg-drop::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 1px 8px rgba(0,0,0,.15);opacity:var(--lg-up,0)}
.lg-ink{position:absolute;inset:-60px;color:var(--lg-accent);border-radius:0}
.lg-sheet{overflow:hidden;transform:translate(0,0)}
.lg-skin,.lg-skin>.lg-wash{position:absolute;inset:0}
.lg-ink>*{scale:var(--lg-big,1)!important}

.lg-tabs{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
.lg-tabs>.lg-drop,.lg-tabs>.lg-veil,.lg-tabs>.lg-ink,.lg-tabs>.lg-top,.lg-tabs>.lg-pill{z-index:-1}
.lg-tabs [data-lg-item]{background:none!important;box-shadow:none!important}
.lg-tabs[data-lg-accent] [data-lg-on]{color:var(--lg-accent)!important}
.lg-tabs[data-lg-live] [data-lg-item]{color:var(--lg-idle)!important;transition:none!important}
.lg-tabs[data-lg-live] [data-lg-item] *{transition:none!important}
.lg-tabs[data-lg-live=done] [data-lg-on]{color:var(--lg-accent)!important}
.lg-pill{background:var(--glass-pill,var(--lg-pill))}
:where([data-lg-strip-scroll]){
  position:relative;
  --lg-strip-fade:23px;
  --lg-strip-mask:linear-gradient(90deg,transparent,#000 var(--lg-strip-fade),#000 calc(100% - var(--lg-strip-fade)),transparent);
  -webkit-mask-image:var(--lg-strip-mask);mask-image:var(--lg-strip-mask);
  padding-inline:var(--lg-strip-fade);scroll-padding-inline:var(--lg-strip-fade);scrollbar-width:none
}
:where([data-lg-strip-scroll])::-webkit-scrollbar{display:none}
:where(.lg-tabs[data-lg-strip]){box-shadow:none;overflow:clip;overflow-clip-margin:12px}
:where(.lg-tabs[data-lg-strip] [data-lg-item]){position:relative}
.lg-tabs[data-lg-strip] [data-lg-item]::after{content:"";position:absolute;inset:var(--lg-rim-inset);pointer-events:none;border:solid transparent;border-width:var(--lg-rim-width);border-image:var(--lg-rim-image)}
.lg-host[data-lg-coming]>.lg-pill{opacity:var(--lg-ink-o)!important}

:where(.lg-switch,.lg-slider,.lg-scrubber){box-shadow:none;vertical-align:middle;-webkit-tap-highlight-color:transparent;--lg-on:var(--glass-accent,#34c759)}
:where(.lg-switch){display:inline-block;width:calc(64px*var(--glass-scale,1));height:calc(28px*var(--glass-scale,1));border-radius:99px;cursor:pointer}
:where(.lg-slider){display:block;height:calc(28px*var(--glass-scale,1));--lg-on:var(--glass-accent,#0a84ff)}
:where(.lg-scrubber){display:block;height:calc(28px*var(--glass-scale,1));cursor:pointer;--lg-on:var(--glass-accent,currentColor)}
.lg-switch{touch-action:pan-y;-webkit-user-select:none;user-select:none}
.lg-scrubber{touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.lg-scrubber input{pointer-events:none!important}
.lg-switch input,.lg-slider input,.lg-scrubber input{position:absolute;inset:0;z-index:3;width:100%;height:100%;margin:0;padding:0;border:0;opacity:0;cursor:inherit;-webkit-appearance:none;appearance:none}
.lg-switch input{outline-color:transparent;transition:outline-color 1ms}
.lg-switch input:checked{outline-color:#0001}
.lg-slider input{touch-action:pan-y;cursor:pointer}
.lg-slider input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(38px*var(--glass-scale,1));height:calc(28px*var(--glass-scale,1))}
.lg-slider input::-moz-range-thumb{width:calc(38px*var(--glass-scale,1));height:calc(28px*var(--glass-scale,1));border:0}
.lg-switch:has(:focus-visible),.lg-slider:has(:focus-visible),.lg-scrubber:not([data-lg-hand]):has(:focus-visible){outline:2px solid var(--lg-on);outline-offset:3px;border-radius:99px}
.lg-track{position:absolute;border-radius:99px;background:var(--glass-track,rgba(120,120,128,.3))}
.lg-switch .lg-track{inset:0}
.lg-slider .lg-track{left:0;right:0;top:calc(50% - 3px*var(--glass-scale,1));height:calc(6px*var(--glass-scale,1))}
.lg-scrubber .lg-track{overflow:hidden;isolation:isolate;background:var(--glass-track,color-mix(in srgb,currentColor 24%,transparent))}
.lg-fill{position:absolute;inset:0;border-radius:inherit;background:var(--lg-on)}
.lg-knob{z-index:1;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.16),0 0 1px rgba(0,0,0,.2)}
.lg-switch:has(:disabled),.lg-slider:has(:disabled),.lg-scrubber:has(:disabled){opacity:.45;cursor:default}

:where(.lg-button){cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;box-shadow:0 2px 8px rgba(0,0,0,.08)}
.lg-button{-webkit-user-select:none;user-select:none}
.lg-glow{opacity:0;background:radial-gradient(circle farthest-side at var(--lg-x,50%) var(--lg-y,50%),rgba(255,255,255,.24),rgba(255,255,255,.12) 80%)}

:where(.lg-menu){display:inline-grid;box-sizing:border-box;min-width:calc(44px*var(--glass-scale,1));height:calc(44px*var(--glass-scale,1));border-radius:calc(22px*var(--glass-scale,1));background:#fff;color:#111;box-shadow:none;z-index:20}
:where(.lg-key){display:grid;place-items:center;width:100%;height:100%;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
:where(.lg-list){position:absolute;top:calc(-9px*var(--glass-scale,1));right:0;box-sizing:border-box;min-width:calc(166px*var(--glass-scale,1));margin:0;padding:calc(8px*var(--glass-scale,1));border-radius:calc(24px*var(--glass-scale,1));font-size:calc(15.5px*var(--glass-scale,1));line-height:1.2;text-align:left;list-style:none}
:where(.lg-item){display:flex;align-items:center;gap:calc(12px*var(--glass-scale,1));box-sizing:border-box;width:100%;height:calc(44px*var(--glass-scale,1));margin:0;padding:0 calc(14px*var(--glass-scale,1)) 0 calc(12px*var(--glass-scale,1));border:0;border-radius:calc(16px*var(--glass-scale,1));background:none;color:inherit;font:inherit;text-align:inherit;text-decoration:none;white-space:nowrap;cursor:pointer}
:where(.lg-item) :where(svg){flex:none;width:calc(21px*var(--glass-scale,1));height:calc(21px*var(--glass-scale,1))}
.lg-key,.lg-item{-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:none}
.lg-menu>.lg-pane{inset:auto;border-radius:0}
.lg-menu .lg-skin>.lg-tint{position:absolute;inset:0}
.lg-cast{position:absolute;box-shadow:0 calc(2px + 4px*var(--lg-far,0)) calc(8px + 18px*var(--lg-far,0)) rgba(0,0,0,.1)}
.lg-list{position:absolute;background:none!important;box-shadow:none!important;transform-origin:50% 50%}
.lg-menu:not([data-lg-list])>.lg-list{display:none!important}
.lg-menu[data-lg-open]>.lg-key{pointer-events:none}
.lg-menu[data-lg-up]>.lg-list{top:auto;bottom:calc(-9px*var(--glass-scale,1))}
.lg-menu[data-lg-side=start]>.lg-list{left:0;right:auto}
.lg-menu[data-lg-side=end]>.lg-list{left:auto;right:0}
.lg-item{transition:background-color .16s}
@media (hover:hover){.lg-item:hover{background-color:color-mix(in srgb,currentColor 5%,transparent)}}
.lg-item[data-lg-over],.lg-item:focus-visible{background-color:color-mix(in srgb,currentColor 14%,transparent);outline:none}
.lg-item:disabled,.lg-item[aria-disabled=true]{opacity:.4;cursor:default}

:where(.lg-letters){box-shadow:none}
.lg-letters,.lg-letters *{color:transparent!important;-webkit-text-fill-color:transparent!important}
.lg-letters::selection,.lg-letters ::selection{color:transparent;-webkit-text-fill-color:transparent;background:rgba(255,255,255,.35)}
.lg-letters>.lg-pane,.lg-letters>.lg-pane>*{border-radius:0}
.lg-pic{width:100%;height:100%}
.lg-liquid{touch-action:pan-y;cursor:default;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
.lg-liquid[data-lg-held]{-webkit-user-select:none;user-select:none}
@media (pointer:coarse){.lg-liquid{-webkit-user-select:none;user-select:none}}
.lg-liquid .lg-wet{inset:auto}
.lg-float{position:absolute;inset:0;width:100%;height:100%}

@media (prefers-reduced-transparency:reduce){.lg-tint,.lg-skin>.lg-wash{background:var(--glass-solid,Canvas)!important}.lg-skin>.lg-wash{opacity:1!important}}
@media (forced-colors:active){.lg-pane,.lg-drop,.lg-veil{display:none!important}.lg-host{border:1px solid CanvasText}.lg-letters,.lg-letters *{color:CanvasText!important;-webkit-text-fill-color:CanvasText!important}}
`;
var done = false;
function addStyle() {
  if (done || typeof document === "undefined") return;
  done = true;
  const s = document.createElement("style");
  s.dataset.liquidGlass = "";
  s.textContent = css;
  document.head.prepend(s);
}

// src/appear.js
var part = (v) => Math.max(0, Math.min(1, v));
var LARGER = 0.16;
var NEAR = 1.75;
var Appear = class {
  constructor(pane) {
    this.pane = pane;
    this.to = 1;
    this.far = 0;
    this.glass = new Spring(1);
    this.size = new Spring(1);
    this.ink = new Spring(1);
  }
  go(to, now) {
    const { el } = this.pane, all3 = [this.glass, this.size, this.ink];
    if (to === this.to && !now) return;
    this.to = to;
    el.inert = !to;
    delete el.dataset.lgAway;
    if (now || calm()) {
      all3.forEach((s) => s.jump(to));
      this.draw();
      if (now && !to) (window.requestIdleCallback || setTimeout)(() => this.pane.dead || this.grind());
      return this.end();
    }
    if (to && this.ink.x < 0.03) this.far = 1;
    else if (!to && this.ink.x > 0.97) this.far = 0.12;
    this.wait = to ? 0.04 : 0.02;
    this.look();
    this.draw();
    animate(this);
  }
  /**
   * One thing alone in the middle, like the sign on a button, goes through a lens of the same shape as the glass. Safari
   * and Firefox work such a lens out on the processor: there it only comes closer and gets sharp, as CSS can do it.
   */
  grind() {
    var _a;
    const { el } = this.pane, kids = [...el.children].filter((e) => e.localName !== "lg-layer" && getComputedStyle(e).position !== "absolute"), one = this.one = kids.length === 1 && !kids[0].querySelector("input") && kids[0];
    if (this.pane.way !== "live") return;
    const b = one && this.pane.box(), at = one && rectIn(el, one), key = one && [b.w, b.h, at.x, at.y, at.w, at.h].map(Math.round).join();
    if (!one || b.w < 4) {
      (_a = this.lens) == null ? void 0 : _a.destroy();
      this.lens = this.key = null;
      return;
    }
    if (this.key !== key) {
      const side = Math.min(b.w, b.h) / 2, map = boxBend(b.w, b.h, b.r, { bezel: side, depth: side * 0.9, gap: side * 0.1, ior: 1.5, profile: "drop", zoom: NEAR }, Math.min(2, window.devicePixelRatio || 1));
      this.key = key;
      this.lens ||= new Lens();
      this.lens.set(map, b.w, b.h, { melt: 0, on: at });
    }
  }
  look() {
    const { el } = this.pane;
    this.grind();
    this.text = [...el.childNodes].some((n2) => n2.nodeType === 3 && n2.data.trim()) && rgba(getComputedStyle(el).color);
    el.dataset.lgComing = this.text ? "text" : "";
  }
  tick(dt) {
    const { glass: glass3, size, ink: ink2, to } = this, gone = (this.wait -= dt) <= 0;
    if (to) {
      glass3.to = size.to = 1;
      if (gone) ink2.to = 1;
    } else {
      ink2.to = 0;
      if (gone) glass3.to = size.to = 0;
    }
    glass3.step(dt, to ? 34 : 26, 1);
    size.step(dt, to ? 23 : 17, to ? 0.76 : 1);
    ink2.step(dt, to ? 26 : 44, 1);
    const done2 = (to ? [glass3, size, ink2] : [glass3, ink2]).every((s) => s.to === to && s.still(4e-3));
    if (done2) [glass3, size, ink2].forEach((s) => s.jump(to));
    this.draw();
    if (done2) this.end();
    return !done2;
  }
  draw() {
    var _a, _b;
    const { pane, lens, one } = this, i = part(this.ink.x), away2 = (1 - i) * this.far, s = pane.el.style, soft2 = Math.min(((_a = pane.b) == null ? void 0 : _a.w) || 60, ((_b = pane.b) == null ? void 0 : _b.h) || 60) * 0.1;
    pane.seen = part(this.glass.x);
    pane.larger = 1 + LARGER * (1 - this.size.x);
    pane.apply(pane.o);
    pane.pose();
    const clear = part(i * 1.3 - 0.06), blur = visible(this.to ? soft2 * (1 - i) ** 1.6 : soft2 * 0.9 * (1 - i)).toFixed(2);
    if (lens) {
      lens.strength(away2);
      lens.melt(blur);
    }
    s.setProperty("--lg-ink-o", clear.toFixed(3));
    s.setProperty("--lg-ink-f", lens ? lens.url : +blur || pane.way === "live" ? `blur(${blur}px)` : "none");
    s.setProperty("--lg-ink-s", lens ? 1 : (one ? 1 / (1 - (1 - 1 / NEAR) * away2) : 1 + 0.1 * away2).toFixed(4));
    if (this.text) {
      const [r, g, b, a] = this.text;
      s.setProperty("--lg-ink-c", `rgba(${r},${g},${b},${(a * clear).toFixed(3)})`);
    }
  }
  end() {
    const { el } = this.pane;
    delete el.dataset.lgComing;
    for (const n2 of ["o", "f", "s", "c"]) el.style.removeProperty("--lg-ink-" + n2);
    if (!this.to) el.dataset.lgAway = "";
    el.dispatchEvent(new CustomEvent(this.to ? "glass:shown" : "glass:hidden", { bubbles: true }));
  }
  destroy() {
    var _a;
    stop(this);
    this.to = 1;
    const { el } = this.pane;
    delete el.dataset.lgComing;
    delete el.dataset.lgAway;
    el.inert = false;
    (_a = this.lens) == null ? void 0 : _a.destroy();
  }
};

// src/pane.js
var defaults = {
  bezel: 21,
  // width of the curved edge, px
  depth: 24,
  // how thick the glass is, px
  gap: 10,
  // how far it floats above the page, px: more = stronger bend at the rim
  ior: 1.5,
  // refractive index: 1 air, 1.33 water, 1.5 glass, 2.4 diamond
  profile: "soft",
  // round | soft | drop | lip, and the ones that are not surfaces, see optics.js
  blur: 1,
  // frost, px. This little takes the crumbs out of a busy picture; 0 is perfectly clear
  saturate: 1.5,
  contrast: 1,
  // below 1 dark and light come nearer to each other: then letters on the glass can be read on anything
  bright: 1,
  // above 1 the page looks brighter through the glass
  rainbow: 0,
  // how far the colours part along the rim, px
  zoom: 1,
  // above 1 the glass also magnifies
  scale: 1,
  // everything above that is in px, times this: for things that are drawn large
  light: 0,
  // where the lamp is, degrees clockwise from the top
  shine: 0.2,
  // the thin bright line on the edge
  glow: 0,
  // the soft light behind it
  rim: 1,
  // thickness of the line, px
  shade: 0.08,
  // the dark hairline around the glass
  back: 1,
  side: 0,
  // how much light comes out at the far side, how much goes all round
  radius: null,
  // px; by default the element's own border-radius
  tint: null,
  // any CSS colour; by default the element's own background, thinned
  tone: null,
  // light | dark; by default the glass is light where the text is dark
  source: null,
  // element or selector to bend in Safari and Firefox
  amount: 1
  // 0..1, fades the whole effect in and out
};
var THIN = 0.5;
var needsMap = ["bezel", "depth", "gap", "ior", "profile", "radius", "zoom", "source"];
var twins = (o) => o.rainbow > 0 && o.rainbow <= o.blur && o.zoom === 1;
var frosted = (o) => o.blur >= 1;
var kind = (o) => [twins(o) && o.rainbow, !o.rainbow, frosted(o)].join();
var needsLight = ["light", "shine", "glow", "rim", "scale", "shade", "back", "side", "radius"];
var Pane = class {
  /** `suit`: what this one begins with, if that is something else than usual. `suit.plain` goes over that where it does not lie on a picture. */
  constructor(el, options = {}, suit = null) {
    addStyle();
    this.el = el;
    this.own = clean(options);
    this.suit = suit;
    this.way = this.simple && this.own.canvas !== false ? wayOf(el, this.own.source) : config.engine;
    this.restore = keepStyle(el, this.touches());
    el.classList.add("lg-host");
    panes.set(el, this);
    this.build();
    this.size = new ResizeObserver(() => this.resized());
    this.size.observe(el);
    this.keep = new MutationObserver(() => {
      if (!this.dead && this.pane.parentNode !== el) el.appendChild(this.pane);
    });
    this.keep.observe(el, { childList: true });
    this.offTheme = onTheme(() => this.refresh());
    this.refresh();
  }
  /** Inline styles this kind of glass will write to the element. */
  touches() {
    return ["scale", "translate"];
  }
  resolve() {
    const o = { ...defaults, ...this.look, ...cssOptions(this.el), ...this.own };
    for (const n2 of this.grows) o[n2] *= o.scale;
    return o;
  }
  /** What `scale` makes larger. The light looks after itself. */
  get grows() {
    return ["bezel", "depth", "gap", "blur", "rainbow"];
  }
  build() {
    this.pane = make("lg-pane", this.el);
    this.pane.setAttribute("aria-hidden", "true");
    this.view = make("lg-view", this.pane);
    this.tint = make("lg-tint", this.pane);
    this.light = make("lg-light", this.pane);
    this.lens = this.way === "live" && !this.measureButton ? new Lens() : null;
  }
  // An opaque background would hide the page from the glass, so the element's own
  // background is taken off and laid over the glass as a thin tint of the same colour.
  paint() {
    const { el, suit } = this, was = el.style.transition;
    this.wear = suit && { ...suit, ...suit.plain && restsOn(el, sourceOf(el, this.own.source)) ? null : suit.plain };
    el.style.transition = "none";
    delete el.dataset.lgBare;
    const cs = getComputedStyle(el), bg = rgba(cs.backgroundColor), tint = (c) => c.getPropertyValue("--glass-tint").trim();
    const own2 = this.own.tint || (bg[3] > 0 && el.parentElement && tint(cs) === tint(getComputedStyle(el.parentElement)) ? "" : tint(cs));
    this.tone = this.own.tone || cs.getPropertyValue("--glass-tone").trim() || (isDark(cs.color) ? "light" : "dark");
    this.tint.style.background = own2 || (bg[3] > 0 ? this.thin(bg) : "");
    if (bg[3] > 0) el.dataset.lgBare = "";
    if (this.drop) this.shadow();
    this.full = rgba(getComputedStyle(this.tint).backgroundColor)[3];
    this.look = { ...this.looks(this.tone, this.full), ...this.wear };
    void cs.backgroundColor;
    el.style.transition = was;
  }
  /**
   * Safari and Firefox. There the glass is drawn on the picture, and the shadow of a bar lies above that. A drop that sticks
   * out of its bar would have the shadow on it, with a line where it ends. So it becomes a layer, and the drop is cut out of it.
   */
  shadow() {
    var _a;
    const { el } = this;
    if (this.way !== "copy") return;
    delete el.dataset.lgCast;
    const css2 = getComputedStyle(el).boxShadow;
    if (css2 === "none") {
      (_a = this.cast) == null ? void 0 : _a.remove();
      this.cast = null;
      return;
    }
    if (!this.cast) {
      this.cast = make("lg-shadow");
      this.pane.prepend(this.cast);
    }
    this.cast.style.boxShadow = css2;
    el.dataset.lgCast = "";
  }
  thin([r, g, b, a]) {
    var _a;
    return `rgba(${r},${g},${b},${Math.min(a, ((_a = this.wear) == null ? void 0 : _a.thin) ?? THIN)})`;
  }
  /** White glass collects light in its edge and glows there. Clear and dark glass only catches a thin line. */
  looks(tone, tint) {
    var _a;
    const milk = tone === "light" ? Math.min(1, tint / THIN) : 0;
    this.tint.style.setProperty("--lg-more", (tone === "light" ? 0.12 + 0.28 * milk : 0.045) * (((_a = this.wear) == null ? void 0 : _a.calm) ?? 1));
    return { glow: 0.95 * milk, shine: 0.2 * (1 - milk), shade: tone === "light" ? 0.11 : 0.06 };
  }
  box() {
    const w = this.pane.offsetWidth, h = this.pane.offsetHeight;
    return { w, h, r: Math.min(Math.max(0, this.o.radius ?? radiusOf(this.el, w, h)), w / 2, h / 2) };
  }
  // While a box is being resized the old pictures are stretched; new ones are drawn
  // when it stops. Drawing on every step would be the only slow thing in here.
  resized() {
    var _a, _b, _c;
    (_a = this.measureButton) == null ? void 0 : _a.call(this);
    const b = this.box();
    if (!this.b) return this.refresh();
    if (b.w === this.b.w && b.h === this.b.h) return;
    (_b = this.lens) == null ? void 0 : _b.stretch(b.w, b.h);
    (_c = this.bed) == null ? void 0 : _c.soon();
    clearTimeout(this.later);
    this.later = setTimeout(() => this.refresh(), 90);
  }
  /** Re-reads colours, size and options. Only what has changed is drawn again. */
  refresh(force) {
    if (this.dead) return this;
    this.paint();
    const was = this.o || {}, o = this.o = this.resolve(), b = this.box();
    if (b.w < 4 || b.h < 4) return this;
    const opt = { ...o, bezel: Math.min(o.bezel, b.w / 2, b.h / 2) }, dpr2 = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    const back = this.lie();
    const fresh = force || back || !this.b || this.b.w !== b.w || this.b.h !== b.h || this.b.r !== b.r || dpr2 !== this.dpr;
    const changed = (list) => fresh || list.some((k) => was[k] !== o[k]);
    if (changed(needsMap) || kind(was) !== kind(o)) this.bend(b, opt, dpr2);
    if (changed(needsLight)) this.shine(b, opt, dpr2);
    this.b = b;
    this.dpr = dpr2;
    this.apply(o);
    return this;
  }
  /** Is it a box? For a box a shader has a formula, for anything else it has none. */
  get simple() {
    return true;
  }
  /** Does its colour hide everything behind it? */
  get covers() {
    return false;
  }
  /**
   * Safari and Firefox. Where there is a picture under it, the glass is drawn on that, see bed.js: then no maps are
   * needed, no filter and no copy. Returns true if it has to go back to those. `canvas: false` keeps it there.
   */
  lie() {
    var _a, _b, _c;
    const was = this.bed, bed = this.bed = this.way === "copy" && this.simple && !this.covers && this.o.canvas !== false ? bedFor(this, sourceOf(this.el, this.o.source)) : null;
    if (was === bed || !was && !bed) return false;
    was == null ? void 0 : was.leave(this, !!bed);
    if (bed) {
      (_a = this.mirror) == null ? void 0 : _a.destroy();
      (_b = this.bent) == null ? void 0 : _b.remove();
      this.mirror = this.bent = null;
      setBackdrop(this.view, "");
      bed.join(this, !!was);
    } else this.now = null;
    (_c = this.drop) == null ? void 0 : _c.arrange();
    return !bed;
  }
  bend(b, o, dpr2) {
    if (this.bed || this.way === "none") return;
    this.glass = [b, o, dpr2];
    this.pendingBend = this.covers && this.full === 1;
    if (this.pendingBend) return;
    this.grind(this.lens ||= new Lens(this.way === "copy"));
  }
  /** Makes a lens into this piece of glass. */
  grind(lens) {
    const [b, o, dpr2] = this.glass, copy2 = this.way === "copy", k = !copy2 && frosted(o) ? 1 : Math.min(2, dpr2), s = copy2 && o.zoom !== 1 && sourceOf(this.el, o.source);
    this.pad = copy2 ? Math.ceil(o.blur * 3) : 0;
    this.near = s && /^(IMG|VIDEO|CANVAS)$/.test(s.tagName) && /cover|contain|fill/.test(getComputedStyle(s).objectFit) ? o.zoom : 1;
    const size = [b.w, b.h, b.r], rest2 = [k, 0, !copy2], two = twins(o), p = { ...o, zoom: this.near === 1 ? o.zoom : 1 }, map = (two ? boxTwins : boxBend)(...size, p, ...rest2);
    lens.set(map, b.w, b.h, { turn: o.rainbow && !two ? boxTurn(...size, o, ...rest2) : null, pad: this.pad, blur: copy2 ? o.blur : null, melt: this.near === 1 ? 0.4 + 0.6 * Math.min(1, Math.abs(o.zoom - 1)) : 0.4 });
  }
  shine(b, o, dpr2) {
    const t = boxLight(b.w, b.h, b.r, o, dpr2);
    this.halo = t.out;
    setLight(this.light, t);
  }
  apply(o) {
    var _a, _b, _c, _d;
    if (!this.b) return;
    const k = Math.max(0, Math.min(1, o.amount)) * (this.seen ?? 1), z = this.zoom = 1 / (1 - (1 - 1 / (this.near || 1)) * k);
    if (this.pendingBend && (k !== 1 || !this.covers)) {
      this.pendingBend = false;
      this.grind(this.lens ||= new Lens(this.way === "copy"));
    }
    (_a = this.lens) == null ? void 0 : _a.strength(k * z);
    (_b = this.lens) == null ? void 0 : _b.part(o.rainbow * k);
    for (const e of [this.light, this.tint, this.cast]) if (e) e.style.opacity = k < 1 ? k : "";
    const f2 = { ...o, blur: k < 1 ? visible(o.blur * k) : o.blur, contrast: 1 + (o.contrast - 1) * k, saturate: 1 + (o.saturate - 1) * k, bright: 1 + (o.bright - 1) * k };
    if (this.bed) {
      this.now = { k, hue: o.rainbow * k, blur: f2.blur, contrast: f2.contrast, saturate: f2.saturate, bright: f2.bright };
      return this.bed.soon();
    }
    if (this.covers && (k === 1 || this.way === "copy" && this.solid)) {
      (_c = this.mirror) == null ? void 0 : _c.destroy();
      (_d = this.bent) == null ? void 0 : _d.remove();
      this.mirror = this.bent = null;
      return setBackdrop(this.view, "none");
    }
    const source = this.way === "copy" && sourceOf(this.el, o.source);
    if (source) return this.reflect(source, f2);
    setBackdrop(this.view, k === 0 ? "none" : filterCss(this.frost(f2), this.way === "live" && this.lens ? this.lens.url : ""));
  }
  // With nothing to bend, clear glass would be an empty frame. Frost takes its place.
  frost(f2) {
    return this.way === "live" ? f2 : { ...f2, blur: Math.max(f2.blur, 8 * f2.amount) };
  }
  reflect(source, f2) {
    var _a, _b;
    if (!this.bent) this.bent = make("lg-bent", this.view);
    this.bent.style.inset = -this.pad + "px";
    if (((_a = this.mirror) == null ? void 0 : _a.source) !== source) {
      (_b = this.mirror) == null ? void 0 : _b.destroy();
      this.mirror = new Mirror(source, this.bent, "", () => sourceOf(this.el, this.o.source));
    }
    this.mirror.zoom = this.zoom;
    this.mirror.sync();
    this.lens.frost(f2.blur);
    this.bent.style.filter = filterCss({ ...f2, blur: 0 }, this.lens.url);
  }
  set(options) {
    Object.assign(this.own, clean(options));
    return this.refresh();
  }
  /** Lets the glass form out of the light, or melt away. Nothing moves in the layout. `now` skips the show. */
  show(now) {
    (this.come ||= new Appear(this)).go(1, now);
    return this;
  }
  hide(now) {
    (this.come ||= new Appear(this)).go(0, now);
    return this;
  }
  get shown() {
    var _a;
    return ((_a = this.come) == null ? void 0 : _a.to) !== 0;
  }
  /** Moves and stretches the element the way its springs want it, on top of what the page does with it. */
  pose() {
    var _a, _b;
    const [x, y, sx, sy] = this.push || [0, 0, 1, 1], k = this.larger ?? 1;
    if (!this.push && k === 1) {
      (_a = this.poseHandle) == null ? void 0 : _a.end();
      this.poseHandle = null;
    } else (this.poseHandle ||= nudge(this.el)).put(x, y, sx * k, sy * k);
    if (this.bed) this.bed.soon();
    else if (this.way === "copy") (_b = this.mirror) == null ? void 0 : _b.sync();
  }
  destroy() {
    var _a, _b, _c, _d, _e;
    this.dead = true;
    (_a = this.come) == null ? void 0 : _a.destroy();
    (_b = this.poseHandle) == null ? void 0 : _b.end();
    this.size.disconnect();
    this.keep.disconnect();
    this.offTheme();
    clearTimeout(this.later);
    (_c = this.bed) == null ? void 0 : _c.leave(this);
    (_d = this.mirror) == null ? void 0 : _d.destroy();
    (_e = this.lens) == null ? void 0 : _e.destroy();
    this.pane.remove();
    this.el.classList.remove("lg-host");
    delete this.el.dataset.lgBare;
    delete this.el.dataset.lgCast;
    panes.delete(this.el);
    this.restore();
  }
};

// src/glint.js
function rimAt(x, y, w, h, r) {
  const a = w - 2 * r, b = h - 2 * r, q = Math.PI / 2 * r, all3 = 2 * (a + b + 2 * q);
  const left = x < r, right = x > w - r, top = y < r, low = y > h - r, dx = left ? r - x : x - w + r, dy = top ? r - y : y - h + r;
  if (right && top) return (a + r * Math.atan2(dx, dy)) / all3;
  if (right && low) return (a + q + b + r * Math.atan2(dy, dx)) / all3;
  if (left && low) return (2 * a + 2 * q + b + r * Math.atan2(dx, dy)) / all3;
  if (left && top) return (2 * a + 3 * q + 2 * b + r * Math.atan2(dy, dx)) / all3;
  const near = Math.min(x, y, w - x, h - y);
  return (near === y ? x - r : near === w - x ? a + q + y - r : near === h - y ? a + 2 * q + b + w - r - x : 2 * a + 3 * q + b + h - r - y) / all3;
}
var rimOf = (w, h, r) => 2 * (w + h) - (8 - 2 * Math.PI) * r;
var bow = [[255, 72, 132], [255, 138, 76], [255, 208, 70], [96, 222, 148], [58, 186, 255], [112, 118, 255], [196, 104, 255]];
var LONG2 = 0.62;
var N = 256;
var ink = new Uint8ClampedArray(N * 3);
var glow = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const u = i / (N - 1), p = u * (bow.length - 1), j = Math.min(bow.length - 2, Math.floor(p));
  for (let c = 0; c < 3; c++) ink[i * 3 + c] = bow[j][c] + (bow[j + 1][c] - bow[j][c]) * (p - j);
  glow[i] = Math.sin(Math.PI * u) ** 1.3;
}
var Glint = class {
  constructor(parent) {
    this.el = make("lg-glint", parent, "canvas");
    this.el.style.display = "none";
  }
  /** Gets ready for a drop of this size: which pixels lie on the rim, how far along it, and how much light each one gets. */
  fit(w, h, r, scale, dpr2) {
    const W = Math.round(w * dpr2), H = Math.round(h * dpr2), key = [W, H, r, scale].join();
    if (key === this.key) return;
    this.key = key;
    this.rim = rimOf(w, h, r);
    this.seen = 0;
    const c = this.el;
    c.width = W;
    c.height = H;
    this.pen = c.getContext("2d", { willReadFrequently: true });
    this.img = this.pen.createImageData(W, H);
    const n2 = { x: 0, y: 0 }, list = [], deep = 8 * scale;
    for (let i = 0; i < W * H; i++) {
      const x = (i % W + 0.5) / dpr2, y = ((i / W | 0) + 0.5) / dpr2, d = boxField(x, y, w, h, r, n2);
      if (d < -0.5 || d > deep) continue;
      const e = d / scale, light = (0.92 * Math.exp(-(((e - 1) / 0.95) ** 2)) + 0.3 * Math.exp(-Math.max(0, e - 0.6) / 2.2)) * Math.min(1, d + 0.5);
      if (light > 0.01) list.push(i * 4, rimAt(x, y, w, h, r) * 2 % 1, light * 255);
    }
    this.list = new Float32Array(list);
  }
  /** `at`: how far round the rim they have come, 1 is once round. `light`: 0..1. */
  draw(at, light) {
    const on = light > 0.01;
    if (!on && !this.seen) return;
    if (on !== !!this.seen) this.el.style.display = on ? "" : "none";
    this.seen = on;
    if (!on) return;
    const { list, img } = this, p = img.data, from = (at * 2 % 1 + 1) % 1;
    for (let k = 0; k < list.length; k += 3) {
      const i = list[k], u = (list[k + 1] - from + 1) % 1 / LONG2;
      if (u >= 1) {
        p[i + 3] = 0;
        continue;
      }
      const j = u * N | 0;
      p[i] = ink[j * 3];
      p[i + 1] = ink[j * 3 + 1];
      p[i + 2] = ink[j * 3 + 2];
      p[i + 3] = glow[j] * list[k + 2] * light;
    }
    this.pen.putImageData(img, 0, 0);
  }
};

// src/edge.js
var STEP = 3;
var NEAR2 = 6;
var DEEP = 16;
var smooth2 = (t) => {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
};
var ROUND = [5.8, 4.9, 4.2, 3.7, 3.3, 2.9, 2.4, 1.9, 1.1];
function sheet(parent) {
  const el = node("svg", { "aria-hidden": "true" }, parent);
  el.style.cssText = "position:absolute;inset:0;width:100%;height:100%;max-width:none;margin:0;padding:0;overflow:visible;display:block;transform:none;transition:none;animation:none";
  return el;
}
function line(parent, style) {
  const el = node("path", {}, parent);
  el.style.cssText = "fill:none;stroke:none;stroke-linejoin:round;stroke-dasharray:none;transition:none;animation:none;" + style;
  return el;
}
function pullOf(o) {
  const { at } = bendTable(o), list = [];
  let D = 0;
  for (let d = 0; D < o.bezel; d += 0.25) {
    while (D < o.bezel && D + at(D) < d) D += 0.05;
    list.push(D - d);
  }
  return (d) => {
    const i = Math.floor(d * 4), a = list[i];
    return d < 0 || i >= list.length - 1 ? 0 : a + (list[i + 1] - a) * (d * 4 - i);
  };
}
var Edge = class {
  /** veil: a layer of the bar that is cut to the outline of the drop. */
  constructor(veil) {
    this.skin = make("lg-skin", veil);
    this.wash = make("lg-wash", this.skin);
    this.id = nextId();
    this.soft = sheet(this.skin);
    this.lines = sheet(veil);
    this.X = [];
    this.Y = [];
    this.N = [];
    this.M = [];
  }
  /** Takes its look from the pane: the same colour, the same light. */
  fit({ o, b, tint }) {
    const S = o.scale || 1, { h, r } = b, key = [b.w, h, r, S, o.rim, o.shine, o.glow, o.shade, o.back, o.side].join();
    const bg = tint.style.background, more = tint.style.getPropertyValue("--lg-more");
    if (!this.quiet || this.washBg !== bg) this.wash.style.background = this.washBg = bg;
    if (!this.quiet || this.washMore !== more) this.wash.style.setProperty("--lg-more", this.washMore = more);
    if (this.key === key) return;
    this.key = key;
    this.S = S;
    this.soft.replaceChildren();
    this.lines.replaceChildren();
    const g = node("linearGradient", { id: this.id, gradientUnits: "userSpaceOnUse", x1: 0, x2: 0, y1: 0, y2: h }, node("defs", {}, this.lines));
    const stop2 = (y, v) => node("stop", { offset: y / h, "stop-color": "#fff", "stop-opacity": v.toFixed(3) }, g), steps = [0, 0.1, 0.22, 0.36, 0.52, 0.72, 1], lit = (t) => o.side + (1 - o.side) * (1 - t) ** 1.6;
    for (const t of steps) stop2(t * r, lit(t));
    for (const t of [...steps].reverse()) stop2(h - t * r, lit(t) * o.back);
    const light = `stroke:url(#${this.id});`, glow2 = Math.min(1, o.glow), shine = Math.min(1, o.shine);
    let all3 = 0;
    this.strokes = [];
    if (glow2) for (const e of ROUND) {
      const want = glow2 * Math.exp(-((Math.max(0, e - 1.1) / 2.8) ** 2)), a2 = 1 - (1 - want) / (1 - all3);
      all3 = want;
      this.strokes.push(line(this.soft, `${light}stroke-opacity:${a2.toFixed(3)};stroke-width:${(e * 2 * S).toFixed(2)}px`));
    }
    this.hair = line(this.lines, `stroke:#000;stroke-opacity:${o.shade};stroke-width:${(1.1 * S).toFixed(2)}px`);
    const a = glow2 ? 0.55 : 0.4;
    this.hues = ["255,84,70", "96,226,255", "84,120,255", "255,208,72"].map((c) => line(this.lines, `fill:rgb(${c});fill-opacity:${a}`));
    this.thin = shine ? line(this.lines, `${light}stroke-opacity:${Math.min(1, shine * 1.6).toFixed(3)};stroke-width:${(1.15 * o.rim * S).toFixed(2)}px`) : null;
    this.at = 0.75 * o.rim * S;
  }
  /** The outline of the bar as points, with the way in at each of them. Far from the drop only as many as will do. */
  walk({ w, h, r }, d, step) {
    const { X, Y, N: N2, M } = this, m = step + 1, L = d.x - m, R = d.x + d.w + m, T = d.y - m, B = d.y + d.h + m;
    let n2 = 0;
    const put = (x, y, nx, ny) => {
      X[n2] = x;
      Y[n2] = y;
      N2[n2] = nx;
      M[n2++] = ny;
    };
    const run2 = (from, to, lo, hi, round4, near, at) => {
      at(from);
      const s = Math.sign(to - from);
      if (near) for (const [a, b] of [[lo, lo + m + round4], [hi - m - round4, hi]].slice(0, 2).sort((p, q) => s * (p[0] - q[0]))) {
        const k = Math.max(1, Math.ceil((b - a) / step));
        for (let i = 0; i <= k; i++) {
          const v = s > 0 ? a + (b - a) * i / k : b - (b - a) * i / k;
          if ((v - from) * s > 0 && (to - v) * s > 0) at(v);
        }
      }
      at(to);
    };
    const arcs = this.arcs ||= [];
    let corner = 0;
    const bow2 = (cx, cy, a) => {
      const near = cx + r > L && cx - r < R && cy + r > T && cy - r < B, k = near ? Math.max(2, Math.ceil(r * 1.571 / step)) : 3;
      const slot = 2 * corner++ + Number(near);
      let arc = arcs[slot];
      if (!arc || arc.cx !== cx || arc.cy !== cy || arc.r !== r || arc.k !== k) {
        const points = [];
        for (let i = 1; i < k; i++) {
          const q = a + Math.PI / 2 * (i / k), c = Math.cos(q), s = Math.sin(q);
          points.push(cx + c * r, cy + s * r, -c, -s);
        }
        arc = arcs[slot] = { cx, cy, r, k, points };
      }
      const p = arc.points;
      for (let i = 0; i < p.length; i += 4) put(p[i], p[i + 1], p[i + 2], p[i + 3]);
    };
    run2(r, w - r, L, R, d.rx, T < 0 && B > 0, (x) => put(x, 0, 0, 1));
    bow2(w - r, r, -Math.PI / 2);
    run2(r, h - r, T, B, d.ry, L < w && R > w, (y) => put(w, y, -1, 0));
    bow2(w - r, h - r, 0);
    run2(w - r, r, L, R, d.rx, T < h && B > h, (x) => put(x, h, 0, -1));
    bow2(r, h - r, Math.PI / 2);
    run2(h - r, r, T, B, d.ry, L < 0 && R > 0, (y) => put(0, y, 1, 0));
    bow2(r, r, Math.PI);
    return n2;
  }
  /** drop: where it is in the bar, s: its lens, k: how far it is up, hue: px its colours part. */
  draw(pane, drop, s, scale, k, hue) {
    var _a;
    this.fit(pane);
    const { X, Y, N: N2, M, skin } = this, n2 = this.walk(pane.b, drop, STEP * Math.sqrt(scale)), z = scale * s.z, sx = drop.w / s.W, sy = drop.h / s.H, cx = drop.x, cy = drop.y, q = { x: 0, y: 0 };
    const f2 = (v) => v.toFixed(2), out = { x: 0, y: 0, d: 0 };
    const seen = (i, e, aside) => {
      const x = X[i] + N2[i] * e, y = Y[i] + M[i] * e, d = boxField((x - cx) / sx, (y - cy) / sy, s.W, s.H, s.R, q), c = s.pull(d) * k;
      out.x = x + (q.x * c + q.y * aside) * sx;
      out.y = y + (q.y * c - q.x * aside) * sy;
      out.d = d;
      out.pull = c;
      return out;
    };
    const inset = this.thin ? Math.abs(this.at) : 0;
    const marginX = 1 + inset + 2 * STEP * sx, marginY = 1 + inset + 2 * STEP * sy;
    this.fixed ||= [];
    let edge = "", thin = "";
    if (!this.depths || this.depths.length < n2) {
      const capacity = Math.ceil(n2 / 64) * 64;
      this.points = new Float64Array(capacity * 2);
      this.depths = new Float64Array(capacity);
      this.rays = new Float64Array(capacity * 3);
      this.labels = new Array(capacity);
    }
    const P = this.points, D = this.depths, rays = this.rays, labels = this.labels;
    for (let i = 0; i < n2; i++) {
      if (s.zeroOutside && (X[i] < cx - marginX || X[i] > cx + drop.w + marginX || Y[i] < cy - marginY || Y[i] > cy + drop.h + marginY)) {
        D[i] = -Infinity;
        const last2 = this.fixed[i];
        if (!last2 || last2.x !== X[i] || last2.y !== Y[i] || last2.nx !== N2[i] || last2.ny !== M[i] || last2.at !== this.at || last2.thin !== !!this.thin) {
          const text = f2(X[i]) + " " + f2(Y[i]);
          const inner = this.thin ? f2(X[i] + N2[i] * this.at) + " " + f2(Y[i] + M[i] * this.at) : "";
          this.fixed[i] = { x: X[i], y: Y[i], nx: N2[i], ny: M[i], at: this.at, thin: !!this.thin, text, inner };
        }
        edge += (i ? "L" : "M") + this.fixed[i].text;
        if (this.thin) thin += (i ? "L" : "M") + this.fixed[i].inner;
        continue;
      }
      const p = seen(i, 0, 0);
      P[i * 2] = p.x;
      P[i * 2 + 1] = p.y;
      D[i] = p.d;
      rays[3 * i] = q.x;
      rays[3 * i + 1] = q.y;
      rays[3 * i + 2] = p.pull;
      labels[i] = f2(p.x) + " " + f2(p.y);
      edge += (i ? "L" : "M") + labels[i];
      if (this.thin) {
        seen(i, this.at, 0);
        thin += (i ? "L" : "M") + f2(out.x) + " " + f2(out.y);
      }
    }
    edge += "z";
    skin.style.clipPath = `path("${edge}")`;
    for (const e of this.strokes) e.setAttribute("d", edge);
    this.hair.setAttribute("d", edge);
    (_a = this.thin) == null ? void 0 : _a.setAttribute("d", thin + "z");
    const paths = ["", "", "", ""], a = hue * z;
    if (a > 0.05) for (const [way, o] of [[1, 0], [-1, 2]]) {
      let there = [], back = [], kind2 = -1;
      const end = () => {
        if (there.length > 1) paths[o + kind2] += `M${there.join("L")}L${back.reverse().join("L")}z`;
        there = [];
        back = [];
      };
      for (let i = 0; i < n2; i++) {
        if (D[i] < -STEP * 2 || D[i] > DEEP * z) {
          end();
          continue;
        }
        const aside = way * a * (1 - smooth2((D[i] / z - NEAR2) / (DEEP - NEAR2)));
        const nx = rays[3 * i], ny = rays[3 * i + 1], c = rays[3 * i + 2];
        out.x = X[i] + (nx * c + ny * aside) * sx;
        out.y = Y[i] + (ny * c - nx * aside) * sy;
        const p = out, x = P[i * 2], y = P[i * 2 + 1], now = (p.x - x) * N2[i] + (p.y - y) * M[i] > 0 ? 1 : 0;
        const here = labels[i], off = f2(p.x) + " " + f2(p.y);
        if (now !== kind2 && there.length) {
          there.push(here);
          back.push(off);
          end();
        }
        kind2 = now;
        there.push(here);
        back.push(off);
      }
      end();
    }
    this.hues.forEach((e, i) => {
      if (e.getAttribute("d") !== paths[i]) e.setAttribute("d", paths[i]);
    });
  }
};

// src/water.js
var water = {
  lag: 0.039,
  // s, how long ago "a moment ago" is
  pull: 107,
  // px/s of difference that already pull it quite hard
  long: 0.21,
  flat: 0.35,
  // speeding up: at most this much longer, and this much flatter
  short: 0.26,
  tall: 0.24,
  // braking: at most this much shorter, and this much taller
  skin: 14.9,
  calm: 0.89,
  // the spring of its skin: how quickly it gives, how little it wobbles after
  tail: 1.2,
  // its front stays with the hand and its tail trails: 1 for exactly that
  land: 0.875,
  // on its own it overshoots a little: 1 for not at all
  keep: 0.5,
  // how much of the hand's speed it has when it is thrown
  size: 130
  // px; a larger drop gives no more than one of this size
};
var ease2 = (dt, time) => 1 - Math.exp(-dt / time);
var Water = class {
  constructor() {
    this.x = new Spring();
    this.y = new Spring();
    this.ex = new Spring();
    this.ey = new Spring();
    this.calm();
  }
  /** Round, still, and with no memory of having moved. */
  calm() {
    this.ex.jump(0);
    this.ey.jump(0);
    this.was = { x: this.x.x, y: this.y.x };
    this.hand = null;
    this.v = this.v1 = this.v2 = this.wx = this.wy = 0;
  }
  jump(x, y) {
    this.x.jump(x);
    this.y.jump(y);
    this.calm();
  }
  /** Sends it to (x, y). In a hand it goes along at once, on its own it flies there. */
  aim(x, y, inHand) {
    if (inHand) {
      this.hand ||= { x: 0, y: 0 };
      this.x.x += x - this.x.to;
      this.y.x += y - this.y.to;
    } else if (this.hand) {
      this.x.v += this.hand.x * water.keep;
      this.y.v += this.hand.y * water.keep;
      this.hand = null;
    }
    this.x.to = x;
    this.y.to = y;
  }
  /** `speed` is how quickly it flies, `stretch` how much it gives: 0 for a stone, 1 for water. `scale`: how much larger than usual everything is. */
  step(dt, speed2, stretch = 1, scale = 1, damping = water.land) {
    const { x, y, ex, ey, was, hand } = this, c = water;
    x.step(dt, speed2, damping);
    y.step(dt, speed2, damping);
    const vx = (x.x - was.x) / dt, vy = (y.x - was.y) / dt, v = this.v = Math.hypot(vx, vy);
    was.x = x.x;
    was.y = y.x;
    if (hand) {
      const f2 = ease2(dt, 0.03);
      hand.x += (vx - hand.x) * f2;
      hand.y += (vy - hand.y) * f2;
    }
    if (v > 30 * scale) {
      const f2 = ease2(dt, 0.024);
      this.wx += (vx / v - this.wx) * f2;
      this.wy += (vy / v - this.wy) * f2;
    }
    this.v1 += (v - this.v1) * ease2(dt, c.lag);
    this.v2 += (this.v1 - this.v2) * ease2(dt, c.lag);
    const k = Math.tanh((this.v1 - this.v2) / (c.pull * scale)) * stretch, along = k * (k > 0 ? c.long : c.short), across2 = -k * (k > 0 ? c.flat : c.tall);
    const n2 = this.wx ** 2 + this.wy ** 2, p = n2 ? this.wx ** 2 / n2 : 1;
    ex.to = along * p + across2 * (1 - p);
    ey.to = along * (1 - p) + across2 * p;
    ex.step(dt, c.skin, c.calm);
    ey.step(dt, c.skin, c.calm);
  }
  /** What it fills now if it is w x h at rest. x and y are its middle. */
  box(w, h, scale = 1) {
    const size = water.size * scale, W = w + this.ex.x * Math.min(w, size), H = h + this.ey.x * Math.min(h, size), d = water.tail / 2;
    return { x: this.x.x - this.wx * (W - w) * d, y: this.y.x - this.wy * (H - h) * d, w: W, h: H };
  }
  still() {
    return this.x.still() && this.y.still() && this.ex.still(2e-3) && this.ey.still(2e-3) && this.v2 < 12;
  }
};

// src/drop.js
var dropDefaults = {
  // A narrow rim that is turned up a little. It draws in what lies around it, and the rest of the drop is as flat as a window.
  bezel: 14,
  depth: 9,
  gap: 22,
  ior: 1.5,
  profile: "lip",
  zoom: 1.13,
  // how much larger the label under it gets
  smear: 1,
  // how far the rim draws out a label or a badge it passes over
  veil: 1,
  // how much of its bar's colour stays in it
  frost: 1,
  // and how much of the bar's frost. Both 0: as clear as water
  blur: 0,
  saturate: 1,
  rainbow: 1.1,
  // px the colours part along the rim while it is still
  rush: 2.4,
  // times more than that at full speed
  glint: 0,
  // how bright the pieces of a rainbow are that run along the rim while it travels
  light: 0,
  shine: 0.26,
  glow: 0,
  rim: 1,
  shade: 0.27,
  back: 1,
  side: 0,
  grow: 0.16,
  // how much it gains on every side when it lifts, as a part of its height
  wide: 1.33,
  // and this many times more at its ends
  speed: 16.6,
  // how quickly it flies to another place
  stretch: 1,
  // how much it gives on the way: 0 for a stone, 1 for water
  fine: 0,
  melt: 0,
  // px of map per px of glass, and the last blur in px of the screen: a rim that bends hard needs more of both
  scale: 1
  // makes everything above that is in px larger
};
var BLEED = 4;
var STEP2 = 10;
var ROOM = 80;
var CLEAR = 0.4;
var VIVID = 0.4;
var STRIP = 22;
var SPARE = 1.24;
var dpr = () => Math.min(3, Math.max(1, window.devicePixelRatio || 1));
var flown = /* @__PURE__ */ new Set();
function rehearse(drop, ink2, night) {
  if (drop.way !== "live" || calm() || pocket) return;
  const { o, host, pane } = drop, w = ink2 ? drop.w.to : 56, h = ink2 ? drop.h.to : 40, W = ink2 ? host.clientWidth : 200, H = ink2 ? host.clientHeight : 60;
  const kind2 = [o.rainbow > 0, o.glint > 0, o.blur > 0, !!ink2, !!night, w * h > 9e3, pane && [pane.o.blur * o.frost > 0, pane.o.rainbow > 0, pane.o.zoom !== 1]].join();
  if (flown.has(kind2)) return;
  flown.add(kind2);
  atRest(() => {
    const stage = make("lg-stage", document.documentElement), d = new drop.constructor(stage, { ...o, scale: ink2 ? o.scale : 1 }), at = { x: ink2 ? drop.m.x.to - w / 2 : 24, y: ink2 ? drop.m.y.to - h / 2 : 10, w, h };
    stage.setAttribute("aria-hidden", "true");
    Object.assign(stage.style, { width: W + "px", height: H + "px" });
    const bar = pane && new pane.constructor(stage, { ...pane.o, radius: pane.b.r });
    if (bar) d.lie(bar);
    if (ink2) {
      const p = ink2.cloneNode(true);
      p.style.display = "";
      d.print(p, night);
    }
    d.aim(at, drop.radius ?? 20);
    d.lift(true);
    setTimeout(() => d.aim({ ...at, x: at.x + (at.x + w * 2 < W ? w : -w) }, drop.radius ?? 20), 120);
    setTimeout(() => {
      d.onrest = () => {
        d.destroy();
        bar == null ? void 0 : bar.destroy();
        stage.remove();
      };
      d.lift(false);
    }, 380);
  });
}
var Room = class {
  constructor(window2) {
    this.el = make("lg-room", window2);
    this.space = make("lg-space", this.el);
  }
  fit(host) {
    const w = host.clientWidth, h = host.clientHeight;
    Object.assign(this.space.style, { width: w + "px", height: h + "px" });
    Object.assign(this.el.style, { width: w + ROOM * 2 + "px", height: h + ROOM * 2 + "px" });
  }
  /** The window has its middle at (cx, cy), and (x, y) from its own corner. It is stretched by sx and sy. */
  stay(cx, cy, sx, sy, x, y) {
    const left = x - (cx + ROOM) / sx, top = y - (cy + ROOM) / sy, l = Math.round(left), t = Math.round(top);
    Object.assign(this.el.style, { left: l + "px", top: t + "px", transform: `translate(${(left - l).toFixed(3)}px,${(top - t).toFixed(3)}px) scale(${(1 / sx).toFixed(5)},${(1 / sy).toFixed(5)})` });
  }
};
var Drop = class {
  static defaults = dropDefaults;
  static pills = ["rgba(0,0,0,.1)", "rgba(0,0,0,.28)"];
  // what it looks like lying down, on a light bar and on a dark one
  /** onframe(rect, lift) is called whenever the drop is drawn. rect: { x, y, w, h, rx, ry }, in host px. `way`: how it is drawn, the same as its pane, see bed.js. */
  constructor(host, options, onframe, way = config.engine) {
    this.host = host;
    this.way = way;
    this.o = { ...this.constructor.defaults, ...options };
    this.onframe = onframe;
    this.optics = pocket && this.way === "live" && this.o.mono23 ? mono23 : null;
    this.rest = make("lg-rest", host);
    this.el = make("lg-drop", host);
    this.view = make("lg-view", this.el);
    this.top = make("lg-top", host);
    this.light = make("lg-light", this.top);
    this.bent = make("lg-bent", this.view);
    [this.rest, this.el, this.top].forEach((e) => e.setAttribute("aria-hidden", "true"));
    if (way === "copy") {
      this.room = new Room(this.bent);
      this.space = this.room.space;
      this.ghost = make("lg-ghost");
      this.fit();
    }
    this.shapes = /* @__PURE__ */ new Map();
    this.inks = [];
    this.rush = this.gleam = 0;
    this.m = new Water();
    this.w = new Spring();
    this.h = new Spring();
    this.up = new Spring();
    this.draw();
  }
  /**
   * The pane of glass it lies in. Seen through one lens, the page and the edge of the pane would be bent alike, and the
   * edge would cut what is bent in two. So each gets its own. The drop lies under the pane, and the pane opens above it:
   * the drop bends the page itself, as frosted as the pane is. Above that comes the veil, the pane's colour with its
   * edge, see edge.js. Where the drop has a copy of the page, it simply covers the pane.
   */
  lie(pane) {
    this.pane = pane;
    pane.drop = this;
    pane.paint();
    this.veil = make("lg-veil");
    this.edge = new Edge(this.veil);
    this.arrange();
  }
  /** Is its glass drawn by a shader, together with that of its pane, see bed.js, or by itself, see groove.js? */
  get drawn() {
    var _a;
    return !!this.lent || !!((_a = this.pane) == null ? void 0 : _a.bed);
  }
  lend(on) {
    var _a;
    if (!!this.lent === on) return;
    this.lent = on;
    this.bent.style.display = on ? "none" : "";
    if (on) {
      (_a = this.mirror) == null ? void 0 : _a.destroy();
      this.mirror = null;
    }
    this.forget();
    this.draw();
  }
  /** Does it lie under its pane? In Chromium, and where the glass is drawn on the picture, see bed.js. */
  get deep() {
    var _a;
    return this.way === "live" || !!((_a = this.pane) == null ? void 0 : _a.bed);
  }
  /** The pane may go from one way to the other. */
  arrange() {
    var _a;
    if (!this.veil) return;
    const { deep } = this;
    this.el.style.zIndex = deep ? -2 : "";
    if (deep) this.rest.before(this.veil);
    else this.el.after(this.veil);
    if (this.way === "live") return;
    this.bent.style.display = deep ? "none" : "";
    (_a = this.mirror) == null ? void 0 : _a.destroy();
    this.mirror = null;
    this.spot = null;
    this.forget();
    this.draw();
  }
  /** What stays in it of the glass of its pane. */
  get glass() {
    const { o, pane } = this, p = (pane == null ? void 0 : pane.o) ?? o.surface;
    return { blur: visible(o.blur * o.scale + (p ? p.blur * o.frost : 0)), contrast: (p == null ? void 0 : p.contrast) ?? 1, saturate: o.saturate * (1 + (((p == null ? void 0 : p.saturate) ?? 1) - 1) * VIVID), bright: (p == null ? void 0 : p.bright) ?? 1 };
  }
  /** Lying down it looks like the rest of the pane. It has its own look before it has grown over the edge of it. */
  open(k, rect, hue) {
    var _a;
    const { pane, now: s, veil, o } = this, t = Math.min(1, k / CLEAR), h = t * t * (3 - 2 * t);
    veil.style.clipPath = rect ? `path("${boxPath({ ...rect, x: rect.x + SPILL, y: rect.y + SPILL })}")` : "";
    if (rect) {
      const alpha = pane.tint.style.opacity, wash = (1 - (1 - o.veil) * h).toFixed(3);
      if (!this.edge.quiet || this.veilAlpha !== alpha) veil.style.opacity = this.veilAlpha = alpha;
      if (!this.edge.quiet || this.washAlpha !== wash) this.edge.wash.style.opacity = this.washAlpha = wash;
      this.edge.draw(pane, rect, s, o.scale, k, hue);
    }
    if (!this.deep) return;
    const { lens, tint, light, halo, b: { w, h: H } } = pane;
    if (pane.bed) {
      if (this.spot) this.spot.there = h;
    } else lens == null ? void 0 : lens.hole((_a = s.lens) == null ? void 0 : _a.map, s.W, s.H, rect, h);
    cut(tint, rect, 0, 0, w, H);
    cut(light, rect, -halo, -halo, w + halo * 2, H + halo * 2);
    if (pane.cast) cut(pane.cast, rect, 0, 0, w, H, 400);
  }
  /**
   * A layer of the host with something printed on it. It is seen only through the drop, and it lies right under the
   * glass, so it bends in a way of its own, see print.js. `night`: the host is dark.
   */
  print(ink2, night) {
    var _a;
    this.inks.forEach((e) => e.remove());
    this.inks = [ink2];
    if (this.room) {
      this.sheets ||= [0, 1].map(() => make("lg-sheet"));
      this.desks ||= this.sheets.map((e) => new Room(e));
      this.top.prepend(...this.sheets);
      this.inks.push(ink2.cloneNode(true));
      this.desks.forEach((d, i) => d.space.append(this.inks[i]));
      this.fit();
    } else {
      this.host.insertBefore(ink2, this.top);
      if (this.placed) rehearse(this, ink2, night);
    }
    const other = this.night !== night;
    this.night = night;
    for (const s of this.shapes.values()) {
      if (other) {
        (_a = s.print) == null ? void 0 : _a.destroy();
        s.print = null;
      }
      this.paper(s);
    }
    if (this.now) {
      this.wear(this.now);
      if (this.seen) this.draw();
    }
  }
  /** Puts the print behind the lens for this shape. */
  wear({ W, H, R, print: p }) {
    const { sheets, inks } = this;
    if (!inks.length || !p) return;
    if (!sheets) {
      inks[0].style.filter = p.url;
      return;
    }
    const k = p.small, deep = p.rim / k, box = (by) => boxPath({ x: by * k, y: by * k, w: (W - by * 2) * k, h: (H - by * 2) * k, rx: Math.max(0, R - by) * k, ry: Math.max(0, R - by) * k });
    sheets[0].style.clipPath = `inset(${(deep - 1).toFixed(2)}px round ${Math.max(0, R - deep + 1).toFixed(2)}px)`;
    Object.assign(sheets[1].style, { right: "auto", bottom: "auto", width: W * k + "px", height: H * k + "px", borderRadius: 0, transformOrigin: "0 0", transform: `scale(${1 / k})`, clipPath: `path(evenodd,"${box(INSET * this.o.scale)}${box(deep)}")`, filter: p.url });
  }
  /** Shows what is printed, or hides it: then the labels themselves are back. */
  printed(on) {
    this.inks.forEach((e) => {
      e.style.display = on ? "" : "none";
    });
    this.inked = on;
    if (!on && !this.seen) {
      this.wide = false;
      this.top.style.display = "none";
    }
  }
  /** The lens for what is printed. */
  paper(s) {
    var _a, _b;
    if (s.print || !this.inks.length || this.way === "none") return;
    s.print = new Print(s, this.o.scale * s.z, this.night, !!this.room, ((_a = this.optics) == null ? void 0 : _a.flow) & 4 ? this : null, (_b = this.optics) == null ? void 0 : _b.single);
  }
  fit() {
    var _a, _b;
    (_a = this.room) == null ? void 0 : _a.fit(this.host);
    (_b = this.desks) == null ? void 0 : _b.forEach((d) => d.fit(this.host));
  }
  /** Where it should lie, in px from the host's top left corner. `inHand`: something carries it, so it goes along at once. */
  aim({ x, y, w, h }, radius, inHand) {
    if (!inHand && this.o.interrupt === "stop") this.m.x.v = this.m.y.v = 0;
    this.m.aim(x + w / 2, y + h / 2, inHand);
    this.w.to = w;
    this.h.to = h;
    if (radius !== void 0) this.radius = radius;
    if (!this.placed || calm()) return this.jump();
    animate(this);
  }
  jump() {
    this.placed = true;
    this.m.jump(this.m.x.to, this.m.y.to);
    this.w.jump(this.w.to);
    this.h.jump(this.h.to);
    if (calm()) this.up.jump(0);
    this.busy = false;
    this.draw();
  }
  lift(on) {
    this.up.to = on && !calm() ? 1 : 0;
    animate(this);
  }
  get lifted() {
    return this.up.to === 1;
  }
  /** The left edge of the place it is meant for. */
  get goal() {
    return this.m.x.to - this.w.to / 2;
  }
  /** How far it still has to go, px. */
  get left() {
    const { x, y } = this.m;
    return Math.hypot(x.x - x.to, y.x - y.to);
  }
  tick(dt) {
    var _a;
    const { m, w, h, up, o } = this;
    m.step(dt, o.speed, o.stretch, o.scale, o.damping);
    w.step(dt, o.speed, 1);
    h.step(dt, o.speed, 1);
    up.step(dt, o.liftSpeed ?? 24, 1);
    const v = Math.min(1, m.v / (700 * o.scale));
    this.rush += (v - this.rush) * (1 - Math.exp(-dt * (v > this.rush ? 22 : 7)));
    const go = o.glint ? 1 - Math.exp(-(m.v + Math.abs(up.v) * 24 * o.scale) / (170 * o.scale)) : 0;
    this.gleam += (go - this.gleam) * (1 - Math.exp(-dt * (go > this.gleam ? 20 : 5)));
    const rest2 = m.still() && w.still() && h.still() && up.still(2e-3) && (this.rush < 0.02 && this.gleam < 0.01 || !up.to);
    if (rest2) {
      m.jump(m.x.to, m.y.to);
      for (const s of [w, h, up]) s.jump(s.to);
      this.rush = this.gleam = 0;
    }
    this.busy = !rest2;
    this.draw();
    if (rest2 && !up.still(2e-3)) this.busy = true;
    else if (rest2) (_a = this.onrest) == null ? void 0 : _a.call(this);
    return this.busy;
  }
  /** What it gains on each side when it is up, px. */
  get gain() {
    return this.gainOf(this.h.to);
  }
  gainOf(h) {
    const y = h * this.o.grow;
    return { x: y * this.o.wide, y };
  }
  /** Layers that get brighter together with the bar when it is held. */
  get washes() {
    return this.edge ? [this.edge.wash] : [];
  }
  /**
   * Makes the lens for a drop that is w x h when it is up, or takes it from the shelf.
   * Stretching is done by scaling, as water does it: the rim gets thinner where the drop is
   * flat. Items of different widths get a lens for every STEP px between them.
   */
  shape(w, h, radius) {
    var _a, _b;
    const copy2 = this.way === "copy", z = copy2 ? SPARE : 1;
    const W = Math.ceil(w * z / 2) * 2, H = Math.ceil(h * z / 2) * 2, R = Math.min(radius * z, W / 2, H / 2), key = W + "x" + H + "x" + R.toFixed(1);
    let s = this.shapes.get(key);
    if (!s) {
      const a = this.o, q = a.scale * z, o = { ...a, bezel: Math.min(a.bezel * q, W / 2, H / 2), depth: a.depth * q, gap: a.gap * q }, strip2 = { bezel: Math.min(o.bezel, STRIP * q) };
      const lens = this.way === "none" || this.drawn || ((_a = this.optics) == null ? void 0 : _a.flatPane) ? null : new Lens(copy2), k = a.fine || Math.min(2, dpr());
      let pad = BLEED, shaped = false;
      if (lens) {
        const turn = o.rainbow && !(copy2 && !this.mirror) ? boxTurn(W, H, R, strip2, k, BLEED, !copy2) : null, map = boxBend(W, H, R, { ...o, zoom: 1 }, k, BLEED, !copy2);
        pad += Math.ceil(map.out);
        shaped = map.shaped;
        lens.set(map, W, H, { turn, pad, blur: copy2 && this.glass.blur ? this.glass.blur * z : null, melt: Math.max(0.4, a.melt / dpr()) });
      }
      s = { W, H, R, o, lens, pad, band: bandOf(W, H, strip2), pull: fixedTabs ? matchingPull(this, o) : pullOf(o), zeroOutside: pocket, shaped, light: boxLight(W / z, H / z, R / z, a, dpr(), true), z, key };
      this.shapes.set(key, s);
      this.paper(s);
      if (this.shapes.size > 40) {
        const [old] = this.shapes.keys();
        if (old !== ((_b = this.now) == null ? void 0 : _b.key)) {
          this.drown(this.shapes.get(old));
          this.shapes.delete(old);
        }
      }
    }
    return s;
  }
  /** The lens for an item. `now` is the width the drop has while it comes from a wider or a narrower one. */
  lensFor(w, h, r, now = w) {
    const { x, y } = this.gainOf(h);
    return this.shape(this.step(w, now) + x * 2, h + y * 2, r + y);
  }
  step(w, now) {
    return Math.abs(now - w) < 1 ? w : Math.ceil(now / STEP2) * STEP2;
  }
  /** Makes the lenses a flight will need before it starts. */
  warm(sizes) {
    if (fixedTabs && this.o.mono23) {
      this.widest = Math.max(...sizes.map((s) => s.w));
      return;
    }
    const list = sizes.map((s) => [s.w, s.h, s.r]), all3 = sizes.map((s) => s.w), least = Math.min(...all3), most = this.widest = Math.max(...all3);
    if (most - least > 1) for (let k = Math.ceil(least / STEP2) * STEP2; k < most + STEP2 - 1; k += STEP2) list.push([sizes[0].w, sizes[0].h, sizes[0].r, k]);
    this.pendingShapes = list;
    piecesAtRest(() => {
      if (this.pendingShapes !== list || !list.length) return false;
      const start = performance.now();
      do {
        this.lensFor(...list.shift());
      } while (list.length && performance.now() - start < 6);
      return list.length > 0;
    });
  }
  use(s) {
    var _a, _b, _c, _d, _e, _f;
    const g = this.glass, look3 = [g.blur, g.contrast, g.saturate, g.bright].join(" ");
    if (this.now === s && this.look === look3) return;
    this.now = s;
    this.look = look3;
    (_b = (_a = s.lens) == null ? void 0 : _a.select) == null ? void 0 : _b.call(_a);
    for (const e of [this.el, this.top]) Object.assign(e.style, { width: s.W + "px", height: s.H + "px", borderRadius: s.R + "px" });
    this.wear(s);
    this.bent.style.inset = -s.pad + "px";
    this.view.classList.toggle("lg-shaped", !!(s.lens && s.shaped));
    setLight(this.light, s.light);
    if (s.z !== 1) {
      const { out } = s.light;
      Object.assign(this.light.style, { right: "auto", bottom: "auto", left: -out * s.z + "px", top: -out * s.z + "px", width: s.W / s.z + out * 2 + "px", height: s.H / s.z + out * 2 + "px", transformOrigin: "0 0", transform: `scale(${s.z})` });
    }
    if (this.o.glint) (this.glint ||= new Glint(this.top)).fit(s.W / s.z, s.H / s.z, s.R / s.z, this.o.scale, dpr());
    this.k = -1;
    this.hue = -1;
    if (this.drawn) return;
    if (this.room) {
      (_c = s.lens) == null ? void 0 : _c.frost(g.blur * s.z);
      this.bent.style.filter = filterCss({ blur: 0, saturate: this.o.saturate }, ((_d = s.lens) == null ? void 0 : _d.url) || "");
    } else if (!((_e = this.optics) == null ? void 0 : _e.clearLens)) setBackdrop(this.bent, filterCss(g, ((_f = s.lens) == null ? void 0 : _f.url) || ""));
  }
  /** Puts everything where it belongs now, and tells where that is: cx and cy are its middle, sx and sy how far it is stretched, k is how far it is up. */
  put() {
    const { m, w, h, o } = this, up = Math.max(0, this.up.x), k = Math.min(1, up), g = this.gain;
    const { x: cx, y: cy, w: ww, h: hh } = m.box(w.x + g.x * 2 * up, h.x + g.y * 2 * up, o.scale);
    this.use(this.lensFor(w.to, h.to, this.radius ?? 1e3, w.x));
    const s = this.now, sx = ww / s.W, sy = hh / s.H;
    const put = (e, W, H) => {
      e.style.transform = `translate(${(cx - W / 2).toFixed(2)}px,${(cy - H / 2).toFixed(2)}px) scale(${(ww / W).toFixed(4)},${(hh / H).toFixed(4)})`;
    };
    put(this.el, s.W, s.H);
    put(this.top, s.W, s.H);
    put(this.rest, w.to, h.to);
    if (this.lying !== s.key + this.radius) {
      this.lying = s.key + this.radius;
      Object.assign(this.rest.style, { width: w.to + "px", height: h.to + "px", borderRadius: (this.radius ?? 1e3) + "px" });
    }
    return { s, up, k, cx, cy, sx, sy, box: { x: cx - ww / 2, y: cy - hh / 2, w: ww, h: hh, rx: s.R * sx, ry: s.R * sy } };
  }
  draw() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    if (!this.placed) return;
    const { s, up, k, cx, cy, sx, sy, box } = this.put(), { m, o } = this, { w: ww, h: hh } = box;
    const seen = k > 4e-3;
    const woke = seen && !this.seen;
    const pane = !((_a = this.optics) == null ? void 0 : _a.flatPane) && (this.mirror || this.deep) && this.pane, bed = pane == null ? void 0 : pane.bed;
    if (seen !== this.seen) {
      this.seen = seen;
      this.el.style.display = seen ? "block" : "none";
      if (this.veil) Object.assign(this.veil.style, { display: seen && pane ? "block" : "none" });
      if (!seen) {
        if (pane) this.open(0, null);
        this.light.style.opacity = 0;
        (_b = this.glint) == null ? void 0 : _b.draw(0, 0);
      }
    }
    const open3 = seen || !!(this.desks && this.inked);
    if (open3 !== this.wide) {
      this.wide = open3;
      this.top.style.display = open3 ? "block" : "none";
    }
    const hue = o.rainbow * k * (1 + (o.rush - 1) * this.rush);
    if (bed) {
      this.spot = seen ? { ...this.glass, box, shape: s, k, hue: hue * o.scale * s.z, there: 0 } : null;
      bed.soon();
    }
    (_c = s.print) == null ? void 0 : _c.draw(box, this.layoutBox || this.host, o.smear * k);
    this.rest.style.opacity = (1 - k).toFixed(3);
    if (seen) {
      this.light.style.opacity = k.toFixed(3);
      this.el.style.setProperty("--lg-up", k.toFixed(3));
      if (pane) this.open(k, box, hue * 2);
      if (Math.abs(k - this.k) > 4e-3 || k === 1 && this.k !== 1) {
        this.k = k;
        (_d = s.lens) == null ? void 0 : _d.strength(k);
      }
      if (Math.abs(hue - this.hue) * o.scale > 0.04) {
        this.hue = hue;
        (_e = s.lens) == null ? void 0 : _e.part(hue * o.scale * s.z);
      }
      (_f = this.glint) == null ? void 0 : _f.draw((m.x.x + m.y.x) * 0.4 / this.glint.rim + up * 0.12, o.glint * k * this.gleam);
      if (this.room && !this.drawn) {
        this.room.stay(cx, cy, sx, sy, s.pad + s.W / 2, s.pad + s.H / 2);
        if (woke) (_g = this.mirror) == null ? void 0 : _g.sync();
        if (this.mirror) Object.assign(this.ghost.style, { left: cx - ww / 2 + "px", top: cy - hh / 2 + "px", width: ww + "px", height: hh + "px", borderRadius: `${s.R * sx}px/${s.R * sy}px`, opacity: 1 - k });
      }
    }
    if (open3) (_h = this.desks) == null ? void 0 : _h.forEach((d, i) => {
      const q = i ? s.print.small : 1;
      d.stay(cx, cy, sx / q, sy / q, s.W / 2 * q, s.H / 2 * q);
    });
    (_i = this.onframe) == null ? void 0 : _i.call(this, box, k, s.pad);
  }
  /** Safari and Firefox: a copy of the page under the drop, so it has something to bend. `own`: the source it was given, if any. */
  reflect(source, look3, own2) {
    var _a, _b, _c;
    this.fit();
    if (this.bent) this.bent.style.display = source || !this.inks.length ? "" : "none";
    if (!this.space || (((_a = this.mirror) == null ? void 0 : _a.source) || null) === source && (!source || this.mirror.look === (look3 || ""))) return;
    (_b = this.mirror) == null ? void 0 : _b.destroy();
    this.mirror = source ? new Mirror(source, this.space, look3, () => sourceOf(this.host, own2), ROOM / 2) : null;
    this.ghost.style.display = source ? "" : "none";
    this.forget();
    this.draw();
    (_c = this.mirror) == null ? void 0 : _c.sync();
  }
  drown(s) {
    var _a, _b;
    (_a = s.lens) == null ? void 0 : _a.destroy();
    (_b = s.print) == null ? void 0 : _b.destroy();
  }
  forget() {
    this.shapes.forEach((s) => this.drown(s));
    this.shapes.clear();
    this.now = null;
  }
  set(o) {
    Object.assign(this.o, o);
    this.forget();
    this.draw();
  }
  destroy() {
    var _a;
    stop(this);
    this.pendingShapes = null;
    clearTimeout(this.later);
    this.forget();
    (_a = this.mirror) == null ? void 0 : _a.destroy();
    for (const e of [this.el, this.top, this.rest, ...this.inks, this.veil]) e == null ? void 0 : e.remove();
  }
};
var lastOutline;
function boxPath(rect) {
  if (!pocket) return originalOutline(rect);
  const { x, y, w, h, rx, ry } = rect, old = lastOutline;
  if (old && w === old.w && h === old.h && rx === old.rx && ry === old.ry)
    return "M" + (x + rx).toFixed(2) + " " + y.toFixed(2) + old.relative;
  const path = originalOutline(rect);
  lastOutline = { w, h, rx, ry, relative: path.slice(path.indexOf("h")) };
  return path;
}
function originalOutline({ x, y, w, h, rx, ry }) {
  const n2 = (v) => v.toFixed(2), a = `a${n2(rx)} ${n2(ry)} 0 0 1 `;
  return `M${n2(x + rx)} ${n2(y)}h${n2(w - 2 * rx)}${a}${n2(rx)} ${n2(ry)}v${n2(h - 2 * ry)}${a}${n2(-rx)} ${n2(ry)}h${n2(2 * rx - w)}${a}${n2(-rx)} ${n2(-ry)}v${n2(2 * ry - h)}${a}${n2(rx)} ${n2(-ry)}z`;
}
function cut(el, rect, x = 0, y = 0, w = 0, h = 0, far = 99) {
  el.style.clipPath = rect ? `path(evenodd,"M${-far}${-far}h${(w + far * 2).toFixed(0)}v${(h + far * 2).toFixed(0)}h${(-w - far * 2).toFixed(0)}z${boxPath({ ...rect, x: rect.x - x, y: rect.y - y })}")` : "";
}
function matchingPull(drop, o) {
  const last2 = drop.pullOptions;
  if (!last2 || last2.bezel !== o.bezel || last2.depth !== o.depth || last2.gap !== o.gap || last2.ior !== o.ior || last2.profile !== o.profile || last2.most !== o.most) {
    drop.pullOptions = o;
    drop.rimPull = pullOf(o);
  }
  return drop.rimPull;
}

// src/stamp.js
var LOOK = ["fill", "stroke", "fill-opacity", "stroke-opacity", "fill-rule", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-dashoffset", "opacity", "visibility", "display"];
var NS2 = "http://www.w3.org/2000/svg";
var Odd = class extends Error {
};
var odd = () => {
  throw new Odd();
};
var files = /* @__PURE__ */ new Map();
var fileOf = (url) => {
  if (!files.has(url)) files.set(url, fetch(url).then((r) => r.text()).then((t) => new DOMParser().parseFromString(t, "image/svg+xml")));
  return files.get(url);
};
var load = (src) => new Promise((ok, no) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = no;
  i.src = src;
});
async function iconOf(svg, w, h, dye) {
  const copy2 = svg.cloneNode(true), from = [svg, ...svg.querySelectorAll("*")], to = [copy2, ...copy2.querySelectorAll("*")], need = [], box = svg.getAttribute("viewBox") || `0 0 ${svg.clientWidth || w} ${svg.clientHeight || h}`;
  from.forEach((e, i) => {
    const cs = getComputedStyle(e), t = to[i];
    t.removeAttribute("class");
    t.removeAttribute("style");
    for (const p of LOOK) if (i || p !== "opacity") t.style.setProperty(p, p === "fill" || p === "stroke" ? dye(cs.getPropertyValue(p)) : cs.getPropertyValue(p));
    t.style.color = dye(cs.color);
    if (e.localName === "use") {
      const [file, id] = (e.getAttribute("href") || e.getAttributeNS("http://www.w3.org/1999/xlink", "href") || "").split("#");
      if (!id) odd();
      t.setAttribute("href", "#" + id);
      need.push([file ? fileOf(new URL(file, document.baseURI).href) : document, id]);
    }
    for (const m of (t.getAttribute("style") || "").matchAll(/url\("?#([^")]+)/g)) need.push([document, m[1]]);
  });
  const defs = copy2.insertBefore(document.createElementNS(NS2, "defs"), copy2.firstChild), have = /* @__PURE__ */ new Set();
  for (let i = 0; i < need.length; i++) {
    const [doc, id] = need[i];
    if (have.has(id)) continue;
    have.add(id);
    const d = await doc, e = d.getElementById(id);
    if (!e) odd();
    const text = new XMLSerializer().serializeToString(defs.appendChild(document.importNode(e, true)));
    for (const m of text.matchAll(/(?:href="|url\(["']?(?:&quot;)?)#([\w.-]+)/g)) need.push([d, m[1]]);
  }
  for (const [k, v] of [["xmlns", NS2], ["viewBox", box], ["width", Math.max(1, Math.ceil(w))], ["height", Math.max(1, Math.ceil(h))]]) copy2.setAttribute(k, v);
  for (const k of ["data-lg-item", "aria-hidden", "role"]) copy2.removeAttribute(k);
  return load("data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copy2)));
}
var round2 = (pen2, x, y, w, h, r) => {
  const q = Math.max(0, Math.min(r, w / 2, h / 2));
  pen2.beginPath();
  pen2.moveTo(x + q, y);
  pen2.arcTo(x + w, y, x + w, y + h, q);
  pen2.arcTo(x + w, y + h, x, y + h, q);
  pen2.arcTo(x, y + h, x, y, q);
  pen2.arcTo(x, y, x + w, y, q);
  pen2.closePath();
};
var cased = (text, how2) => how2 === "uppercase" ? text.toUpperCase() : how2 === "lowercase" ? text.toLowerCase() : how2 === "capitalize" ? text.replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : text;
async function stampOf(host, items, colour, k, room2) {
  const W = host.clientWidth + room2 * 2, H = host.clientHeight + room2 * 2, canvas2 = make("", null, "canvas"), pen2 = canvas2.getContext("2d"), jobs2 = [];
  canvas2.width = Math.ceil(W * k);
  canvas2.height = Math.ceil(H * k);
  const boxOf = (r) => ({ x: r.x + room2, y: r.y + room2, w: r.w, h: r.h }), part3 = document.createRange();
  const walk = (el, ink2, own2, alpha, top) => {
    const cs = getComputedStyle(el), solo = cs.visibility === "visible";
    if (cs.display === "none" || +cs.opacity === 0) return;
    const a = alpha * +cs.opacity, r = boxOf(rectIn(host, el)), dye = (c) => !own2 && c === ink2 ? colour : c, radius = cs.borderTopLeftRadius.includes("%") ? parseFloat(cs.borderTopLeftRadius) / 100 * Math.min(r.w, r.h) : parseFloat(cs.borderTopLeftRadius) || 0;
    const put = (f2) => jobs2.push(() => {
      pen2.globalAlpha = a;
      f2();
    });
    if (!top && solo) {
      if (cs.backgroundImage !== "none" || (cs.maskImage || cs.webkitMaskImage || "none") !== "none" || (cs.clipPath || "none") !== "none") odd();
      const bg = rgba(cs.backgroundColor)[3] > 0, line2 = cs.borderTopStyle !== "none" ? parseFloat(cs.borderTopWidth) || 0 : 0;
      if (bg) own2 = true;
      const back = cs.backgroundColor, edge = dye(cs.borderTopColor);
      if (bg) put(() => {
        pen2.fillStyle = back;
        round2(pen2, r.x, r.y, r.w, r.h, radius);
        pen2.fill();
      });
      if (line2) put(() => {
        pen2.strokeStyle = edge;
        pen2.lineWidth = line2;
        round2(pen2, r.x + line2 / 2, r.y + line2 / 2, r.w - line2, r.h - line2, radius - line2 / 2);
        pen2.stroke();
      });
    }
    for (const side of ["::before", "::after"]) {
      const { content: c, display: d, backgroundColor: b, backgroundImage: i } = getComputedStyle(el, side);
      if (c && c !== "none" && c !== "normal" && d !== "none" && (!/^(""|'')$/.test(c) || rgba(b)[3] > 0 || i !== "none")) odd();
    }
    if (el.localName === "svg") {
      if (solo) {
        jobs2.push(iconOf(el, r.w * k, r.h * k, dye).then((i) => () => {
          pen2.globalAlpha = a;
          pen2.drawImage(i, r.x, r.y, r.w, r.h);
        }));
      }
      return;
    }
    if (PICTURES[el.tagName]) {
      const f2 = solo && fitted(el, r.w, r.h);
      if (f2) put(() => {
        pen2.save();
        round2(pen2, r.x, r.y, r.w, r.h, radius);
        pen2.clip();
        pen2.drawImage(el, r.x + f2.x, r.y + f2.y, f2.w, f2.h);
        pen2.restore();
      });
      return;
    }
    for (const n2 of el.childNodes) {
      if (n2.nodeType === 1) {
        if (!/^(SCRIPT|STYLE|TEMPLATE|LG-LAYER)$/.test(n2.tagName)) walk(n2, ink2, own2, a);
        continue;
      }
      if (n2.nodeType !== 3 || !n2.data.trim() || !solo) continue;
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, fill = !own2 && cs.color === ink2 ? colour : cs.color, space = parseFloat(cs.letterSpacing) || 0;
      const say = (text, at2) => {
        const q = boxOf(at2);
        put(() => {
          pen2.font = font;
          pen2.fillStyle = fill;
          pen2.textBaseline = "alphabetic";
          pen2.textAlign = "left";
          pen2.direction = cs.direction;
          if ("fontKerning" in pen2) pen2.fontKerning = "normal";
          const m = pen2.measureText(text), up = m.fontBoundingBoxAscent ?? q.h * 0.8, down2 = m.fontBoundingBoxDescent ?? q.h * 0.2;
          pen2.fillText(text, q.x, q.y + q.h * up / (up + down2));
        });
      };
      const seen = (from, to) => {
        part3.setStart(n2, from);
        part3.setEnd(n2, to);
        return rectIn(host, part3);
      };
      part3.selectNodeContents(n2);
      const lines = new Set([...part3.getClientRects()].filter((q) => q.width).map((q) => Math.round(q.top))).size;
      if (lines < 2 && !space) {
        say(cased(/pre/.test(cs.whiteSpace) ? n2.data : n2.data.replace(/\s+/g, " ").trim(), cs.textTransform), seen(0, n2.length));
        continue;
      }
      let run2 = "", at = null, i = 0;
      const end = () => {
        if (run2.trim()) say(run2, at);
        run2 = "";
        at = null;
      };
      for (const c of n2.data) {
        const q = seen(i, i + c.length);
        i += c.length;
        if (!q.w || /\s/.test(c)) {
          end();
          continue;
        }
        if (at && (space || Math.abs(q.y - at.y) > 1)) end();
        at ||= q;
        run2 += cased(c, cs.textTransform);
      }
      end();
    }
  };
  try {
    for (const t of items) walk(t.el, getComputedStyle(t.el).color, false, 1, true);
    const list = await Promise.all(jobs2);
    pen2.setTransform(k, 0, 0, k, 0, 0);
    list.forEach((draw) => draw());
    pen2.getImageData(0, 0, 1, 1);
  } catch (e) {
    if (!(e instanceof Odd) && (e == null ? void 0 : e.name) !== "SecurityError") console.warn("liquid-glass: the labels could not be drawn", e);
    return null;
  }
  return { canvas: canvas2, x: -room2, y: -room2, w: canvas2.width / k, h: canvas2.height / k };
}

// src/loupe.js
var ITEM = 56;
var loupeDefaults = {
  ...dropDefaults,
  bezel: 26,
  depth: 4.4,
  gap: 0,
  profile: "ring",
  grow: 0.196,
  wide: 1.1
};
var BAND = 0.46;
var RING = 0.38;
var Eye = class {
  /** maps: see boxLoupe. melt: a last blur that hides the single pixels. */
  constructor({ W, H }, maps, melt) {
    const id = nextId(), kids = document.createDocumentFragment(), all3 = { x: 0, y: 0, width: W + BLEED * 2, height: H + BLEED * 2 };
    const set = (tag, a) => node(tag, a, kids), matrix = (from, values, result) => set("feColorMatrix", { in: from, values, result }), alpha = (blue) => `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${blue}`;
    const mix4 = (a, operator, b, result) => set("feComposite", { in: a, in2: b, operator, result, ...operator === "arithmetic" && { k1: 0, k2: 1, k3: 1, k4: 0 } });
    const push = (from, by, result) => set("feDisplacementMap", { in: from, in2: by, xChannelSelector: "R", yChannelSelector: "G", result });
    this.url = `url(#${id})`;
    this.scale = maps.bend.scale;
    this.el = node("filter", { id, ...all3, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" }, shelf2());
    for (const name of ["bend", "turn"]) for (const [, , el] of pictures(maps[name], name, kids)) for (const n2 in all3) el.setAttribute(n2, all3[n2]);
    this.bent = push("SourceGraphic", "bend", "bent");
    this.taps = [];
    READINGS2.forEach(([at, ...rgb], i) => {
      if (at) this.taps.push([at, push("bent", "turn", "b" + i)]);
      matrix(at ? "b" + i : "bent", rgb.map((v, c) => [0, 1, 2, 3, 4].map((n2) => n2 === c ? +v.toFixed(4) : 0).join(" ")).join(" ") + " 0 0 0 1 0", "c" + i);
      if (i) mix4(i > 1 ? "s" + (i - 1) : "c0", "arithmetic", "c" + i, "s" + i);
    });
    mix4("s" + (READINGS2.length - 1), "in", "bend", "soft");
    for (const by of [`${melt} 0`, `0 ${melt}`]) set("feGaussianBlur", { in: "soft", stdDeviation: by, result: "soft" });
    matrix("bend", alpha("1 0 0"), "rim");
    mix4("soft", "in", "rim", "outer");
    matrix("bend", alpha("-1 1 0"), "mid");
    mix4("SourceGraphic", "in", "mid", "inner");
    mix4("outer", "arithmetic", "inner", "all");
    this.el.replaceChildren(kids);
  }
  strength(k) {
    this.bent.setAttribute("scale", (this.scale * k).toFixed(2));
  }
  /** How far the colours part along the rim, px to each side: red one way, blue the other. */
  part(px2) {
    for (const [at, el] of this.taps) el.setAttribute("scale", (-2 * px2 * at).toFixed(2));
  }
  destroy() {
    this.el.remove();
  }
};
var within = ({ x, y, w, h }, s, px2) => {
  const kx = w / s.W, ky = h / s.H, r = Math.max(0, s.R - px2);
  return boxPath({ x: x + SPILL + px2 * kx, y: y + SPILL + px2 * ky, w: w - px2 * kx * 2, h: h - px2 * ky * 2, rx: r * kx, ry: r * ky });
};
var over = ([r, g, b, a], k = 1) => {
  const q = a * k;
  return [r / 255 * q, g / 255 * q, b / 255 * q, q];
};
var stamps = 0;
var Loupe = class extends Drop {
  static defaults = loupeDefaults;
  static pills = ["rgba(255,255,255,.42)", "rgba(0,0,0,.28)"];
  /** The bar it goes with: clear, so that there is something to look at. It stays as it is when it is held, so that one sees what the loupe does. */
  static bar = {
    bezel: 16,
    depth: 16,
    gap: 0,
    profile: "bowl",
    blur: 0.4,
    glow: 0,
    shine: 0.5,
    thin: 0.2,
    calm: 0.2,
    // Anything may lie under it there, words as well. So it is as frosted as the bar this one is taken from
    plain: { blur: 8, thin: 0.4, pills: ["rgba(0,0,0,.1)", "rgba(255,255,255,.12)"] }
  };
  constructor(...a) {
    super(...a);
    if (this.way === "copy") {
      this.bent.style.display = "none";
      this.piece = new Eyepiece(this);
    }
  }
  get drawn() {
    return this.way !== "live";
  }
  get deep() {
    return true;
  }
  lie(pane) {
    this.pane = pane;
    pane.drop = this;
    pane.paint();
    this.arrange();
  }
  arrange() {
    var _a, _b;
    if ((_a = this.pane) == null ? void 0 : _a.bed) (_b = this.piece) == null ? void 0 : _b.rest();
    else if (this.piece) eyesAhead();
    this.spot = null;
    this.forget();
    this.draw();
  }
  /** items: what is printed, see tabs.js. A shader wants that as a picture, and until it has one the print lies over the loupe as it is. */
  print(ink2, night, items) {
    this.inks.forEach((e) => e.remove());
    this.inks = [ink2];
    this.night = night;
    if (this.piece) {
      this.top.before(ink2);
      this.stampIt(items);
    } else {
      if (this.way === "live") {
        this.inks.push(ink2.cloneNode(true));
        this.top.before(this.inks[1]);
      }
      this.el.before(ink2);
      if (this.placed) rehearse(this, ink2, night);
    }
    if (this.now && this.seen) this.draw();
  }
  async stampIt(items) {
    var _a, _b;
    const { host, o } = this, ask = this.asked = {}, room2 = Math.ceil(8 * o.scale), colour = getComputedStyle(host).getPropertyValue("--lg-accent").trim();
    this.stamp = null;
    if (!items) return;
    const it = await stampOf(host, items, colour, Math.min(4, Math.max(2, dpr() * o.zoom)), room2);
    if (this.asked !== ask || !it) return;
    const W = host.clientWidth, H = host.clientHeight, a = this.axis, half = (t, p, s, all3) => {
      const before = items.filter((n2) => n2 !== t && n2[p] + n2[s] <= t[p] + 1).map((n2) => n2[p] + n2[s]), after = items.filter((n2) => n2 !== t && n2[p] >= t[p] + t[s] - 1).map((n2) => n2[p]);
      return 2 * Math.min(before.length ? t[p] - Math.max(...before) : 1e4, after.length ? Math.min(...after) - t[p] - t[s] : 1e4, a === p ? room2 : Math.min(t[p], all3 - t[p] - t[s]) + room2) / 2 + t[s];
    };
    this.stamp = { ...it, id: ++stamps, tabs: items.map((t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2, w: half(t, "x", "w", W), h: half(t, "y", "h", H) })) };
    (_b = (_a = this.pane) == null ? void 0 : _a.bed) == null ? void 0 : _b.soon();
    if (this.seen) this.draw();
  }
  printed(on) {
    this.inked = on;
    if (this.piece) return this.draw();
    this.inks.forEach((e) => {
      e.style.display = on ? "" : "none";
    });
  }
  fit() {
  }
  reflect() {
  }
  shape(w, h, radius, z = 1) {
    var _a;
    const W = Math.ceil(w / 2) * 2, H = Math.ceil(h / 2) * 2, R = Math.min(radius, W / 2, H / 2), key = W + "x" + H + "x" + R.toFixed(1);
    let s = this.shapes.get(key);
    if (!s) {
      const a = this.o, o = { ...a, bezel: Math.min(a.bezel * z, W / 2, H / 2), depth: a.depth * z, gap: a.gap * z, rainbow: a.rainbow * z }, band = o.bezel * BAND, ring = o.bezel * RING;
      const k = a.fine || Math.max(0.75, Math.min(2, dpr()) / 2);
      s = { W, H, R, o, z: 1, key, pad: BLEED, band, ring, out: -bendTable(o).at(ring), lens: this.way === "live" ? new Eye({ W, H }, boxLoupe(W, H, R, o, band, k, BLEED), Math.max(0.4, a.melt / dpr())) : null, light: boxLight(W, H, R, a, dpr(), true) };
      this.shapes.set(key, s);
      if (this.shapes.size > 40) {
        const [old] = this.shapes.keys();
        if (old !== ((_a = this.now) == null ? void 0 : _a.key)) {
          this.drown(this.shapes.get(old));
          this.shapes.delete(old);
        }
      }
    }
    return s;
  }
  lensFor(w, h, r, now = w) {
    const { x, y } = this.gainOf(h);
    return this.shape(this.step(w, now) + x * 2, h + y * 2, r + y, h / ITEM);
  }
  use(s) {
    if (this.now === s) return;
    this.now = s;
    this.k = this.hue = -1;
    for (const e of [this.el, this.top]) Object.assign(e.style, { width: s.W + "px", height: s.H + "px", borderRadius: s.R + "px" });
    setLight(this.light, s.light);
    if (s.lens) {
      this.bent.style.inset = -BLEED + "px";
      this.view.classList.add("lg-shaped");
      setBackdrop(this.bent, s.lens.url);
    }
  }
  draw() {
    var _a, _b, _c, _d, _e;
    if (!this.placed) return;
    const { box, k, s } = this.put(), { piece, inks } = this, up = k > 4e-3, hue = s.o.rainbow * k * (1 + (this.o.rush - 1) * this.rush);
    const drawn = !!piece && (up || !!this.inked) && (((_a = this.pane) == null ? void 0 : _a.bed) ? this.pane.bed.sees : piece.ready), seen = up || drawn;
    if (seen !== this.seen || drawn !== this.lit) {
      if (seen && !this.seen) this.paints = null;
      this.seen = seen;
      this.lit = drawn;
      for (const e of [this.el, this.top]) e.style.display = seen ? "block" : "none";
      if (!drawn) {
        this.spot = null;
        piece == null ? void 0 : piece.hide();
        this.open(null);
      }
    }
    this.rest.style.opacity = drawn ? 0 : (1 - k).toFixed(3);
    if (seen) {
      this.top.style.opacity = k.toFixed(3);
      this.el.style.setProperty("--lg-up", k.toFixed(3));
      if (s.lens && (Math.abs(k - this.k) > 4e-3 || k === 1 && this.k !== 1)) {
        this.k = k;
        s.lens.strength(k);
      }
      if (s.lens && Math.abs(hue - this.hue) > 0.04) {
        this.hue = hue;
        s.lens.part(hue);
      }
    }
    if (drawn) {
      this.open(box);
      const g = { box, shape: s, k, hue, blur: 0, saturate: 1, bright: 1, there: 1, sight: this.sight(box, k) };
      if ((_b = this.pane) == null ? void 0 : _b.bed) this.spot = g;
      else {
        this.spot = null;
        piece.draw({ x: box.x + box.w / 2, y: box.y + box.h / 2, sx: box.w / s.W, sy: box.h / s.H, w: s.W, h: s.H, r: s.R, k, pull: 0, hue, band: s.band, seen: 1, o: s.o, sight: g.sight });
      }
    }
    (_d = (_c = this.pane) == null ? void 0 : _c.bed) == null ? void 0 : _d.soon();
    const [ink2, still] = inks, plain2 = !!this.inked && !(drawn && this.stamp);
    if (ink2 && piece) ink2.style.display = plain2 ? "" : "none";
    if (ink2 && plain2) {
      const all3 = within(box, s, still ? -0.4 / dpr() : 0);
      ink2.style.clipPath = still ? `path(evenodd,"${all3}${within(box, s, s.ring - s.out * k + 1)}")` : `path("${all3}")`;
      if (still) still.style.clipPath = `path("${within(box, s, s.ring)}")`;
    }
    (_e = this.onframe) == null ? void 0 : _e.call(this, box, k, s.pad);
  }
  /** What a shader has to know, see eyepiece.js. In px of the bar. */
  sight(box, k) {
    const { pane, o, stamp, now } = this, p = pane == null ? void 0 : pane.o, b = pane == null ? void 0 : pane.b, n2 = pane == null ? void 0 : pane.now;
    const c = this.paints ||= { tint: pane ? rgba(getComputedStyle(pane.tint).backgroundColor) : [0, 0, 0, 0], more: pane ? parseFloat(pane.tint.style.getPropertyValue("--lg-more")) || 0 : 0, pill: rgba(getComputedStyle(this.rest).backgroundColor) };
    const { w, h, r } = b || { w: 1, h: 1, r: 0 }, there = pane && pane.tint.style.opacity !== "" ? +pane.tint.style.opacity : 1, hold = c.more * (this.held || 0) * there, tint = over(c.tint, there).map((v) => hold + v * (1 - hold)), pill = over(c.pill, 1 - k);
    const reach = (now.o.depth + now.o.rainbow * o.rush) * k, big = 1 + (o.zoom - 1) * k, cx = box.x + box.w / 2, cy = box.y + box.h / 2;
    const tabs2 = stamp ? stamp.tabs.filter((t) => Math.abs(t.x - cx) < (box.w + t.w * big) / 2 + reach && Math.abs(t.y - cy) < (box.h + t.h * big) / 2 + reach).sort((m, q) => Math.hypot(m.x - cx, m.y - cy) - Math.hypot(q.x - cx, q.y - cy)) : [];
    const light = p ? { ...p, shine: p.shine * there, glow: p.glow * there, shade: p.shade * there } : { shine: 0, glow: 0, rim: 1, shade: 0, back: 0, side: 0, light: 0 };
    return {
      bar: b ? { x: w / 2, y: h / 2, sx: 1, sy: 1, w, h, r, k: (n2 == null ? void 0 : n2.k) ?? 0, pull: 1 - 1 / p.zoom, hue: 0, band: 1, o: { ...p, bezel: Math.min(p.bezel, w / 2, h / 2) } } : { x: -1e5, y: -1e5, sx: 1, sy: 1, w, h, r, k: 0, pull: 0, hue: 0, band: 1, o: now.o },
      blur: (n2 == null ? void 0 : n2.blur) ?? 0,
      contrast: (n2 == null ? void 0 : n2.contrast) ?? 1,
      saturate: (n2 == null ? void 0 : n2.saturate) ?? 1,
      bright: (n2 == null ? void 0 : n2.bright) ?? 1,
      tint,
      pill,
      light,
      big,
      fine: (p == null ? void 0 : p.scale) || 1,
      ring: now.ring,
      tabs: tabs2,
      ink: stamp || { x: 0, y: 0, w: 1, h: 1, canvas: null },
      key: [big, ...tint, ...pill, light.shine, light.glow].map((v) => v.toFixed(3)).join() + ((stamp == null ? void 0 : stamp.id) || 0)
    };
  }
  /** Chromium lets it look at the bar itself. A shader draws the bar once more, as it is seen in the loupe, so there the bar opens. */
  open(rect) {
    const { pane } = this;
    if (!this.piece || !(pane == null ? void 0 : pane.b)) return;
    const { tint, light, halo, b: { w, h } } = pane;
    cut(tint, rect, 0, 0, w, h);
    cut(light, rect, -halo, -halo, w + halo * 2, h + halo * 2);
    if (pane.cast) cut(pane.cast, rect, 0, 0, w, h, 400);
  }
  destroy() {
    var _a;
    this.asked = null;
    (_a = this.piece) == null ? void 0 : _a.rest();
    super.destroy();
  }
};

// src/sound.js
var fade2 = (hz) => 1 / (0.043 * hz + 14e-4 * hz ** 1.5);
var bubble = (at, hz, jump, soon2, loud, side = 0) => ({ at, hz, jump, soon: soon2, loud, side });
var SOUNDS = {
  // one drop: it comes loose, it comes home, it lands under another tab. First it touches the water, then it pulls a bubble under
  drop: (any3) => {
    const all3 = [bubble(0, any3(3400, 4200), 0, 0.01, 0.05), bubble(0.011, any3(570, 690), any3(0.45, 0.65), 0.012, 1)];
    if (any3(0, 1) < 0.65) all3.push(bubble(any3(0.08, 0.16), any3(1500, 2300), any3(0.4, 0.8), 6e-3, any3(0.1, 0.24), any3(-0.5, 0.5)));
    return all3;
  },
  // the letters are struck and fly apart
  splash: (any3) => {
    const all3 = [bubble(0, any3(330, 380), 0.35, 0.03, 1), bubble(any3(0.04, 0.065), any3(470, 550), 0.35, 0.018, 0.6, any3(-0.3, 0)), bubble(any3(0.085, 0.12), any3(640, 740), 0.4, 0.013, 0.42, any3(0, 0.3))];
    for (let i = 0, t = 0.015; i < 9; i++) {
      t += any3(0.018, 0.055);
      all3.push(bubble(t, 950 * any3(1, 1.7) ** 2, any3(0.4, 0.9), 6e-3, any3(0.2, 0.5) * 0.9 ** i, any3(-0.8, 0.8)));
    }
    return all3;
  },
  // water on its way: one small bubble, and it takes many of them
  trickle: (any3) => [bubble(0, 820 * any3(1, 1.75) ** 2, any3(0.3, 0.8), 7e-3, any3(0.35, 1) ** 2)]
};
function pour(deck2, to, list, when, { loud = 1, pitch = 1, pan = 0 } = {}, gone = () => {
}) {
  var _a;
  for (const b of list) {
    const at = when + b.at, hz = b.hz * pitch, dies = fade2(hz), o = deck2.createOscillator(), g = deck2.createGain(), p = (_a = deck2.createStereoPanner) == null ? void 0 : _a.call(deck2), end = p ? g.connect(p) : g;
    o.frequency.setValueAtTime(hz, at);
    o.frequency.setTargetAtTime(hz * (1 + b.jump), at, b.soon);
    o.detune.setValueAtTime(0, at);
    o.detune.linearRampToValueAtTime(3e3, at + dies * 8);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(b.loud * loud, at + 1e-3);
    g.gain.setTargetAtTime(0, at + 1e-3, dies);
    if (p) p.pan.value = Math.max(-1, Math.min(1, pan + b.side));
    o.connect(g);
    end.connect(to);
    o.onended = () => {
      end.disconnect();
      gone();
    };
    o.start(at);
    o.stop(at + dies * 8);
  }
  return list.length;
}
var echoes = /* @__PURE__ */ new Map();
function echo(rate, ear) {
  const key = rate + "/" + ear, n2 = Math.round(rate * 0.55);
  let x = echoes.get(key), soft2 = 0;
  if (x) return x;
  echoes.set(key, x = new Float32Array(n2));
  for (let i = Math.round(rate * 4e-3); i < n2; i++) {
    const t = i / n2;
    soft2 += (Math.random() * 2 - 1 - soft2) * (0.05 + 0.5 * (1 - t) ** 3);
    x[i] = soft2 * Math.exp(-7 * t);
  }
  for (const [ms2, much] of ear ? [[9, 0.5], [17, -0.34], [31, 0.2]] : [[6, 0.5], [21, -0.34], [27, 0.2]]) x[Math.round(ms2 / 1e3 * rate)] += much * 4;
  return x;
}
function tiles(deck2) {
  const rate = deck2.sampleRate, b = deck2.createBuffer(2, echo(rate, 0).length, rate);
  for (const ear of [0, 1]) b.getChannelData(ear).set(echo(rate, ear));
  return b;
}
function room(deck2, out, echo2 = 0.5) {
  const tub2 = deck2.createGain(), walls = deck2.createConvolver(), far = deck2.createGain();
  walls.buffer = tiles(deck2);
  far.gain.value = echo2;
  tub2.connect(out);
  tub2.connect(walls).connect(far).connect(out);
  return tub2;
}
var USUAL = 48e3;
var TOP = 0.75;
var LATE = 300;
var MANY = 48;
var level = 0;
var deck = null;
var master = null;
var tub = null;
var voices = 0;
var rest = 0;
var wired = false;
var early = [];
Object.defineProperty(config, "sound", { enumerable: true, get: () => level, set(v) {
  level = Math.max(0, Math.min(1, +v || 0));
  master == null ? void 0 : master.gain.setTargetAtTime(level * TOP, deck.currentTime, 0.03);
  if (!level || wired || typeof window === "undefined") return;
  wired = true;
  for (const n2 of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(n2, wake, { capture: true, passive: true });
  if (config.engine === "live") atRest(() => {
    if (level) open2(true);
  });
  else {
    let ear = 0;
    piecesAtRest(() => {
      echo(USUAL, ear);
      return ++ear < 2;
    });
  }
} });
var touched = () => {
  var _a;
  return ((_a = navigator.userActivation) == null ? void 0 : _a.hasBeenActive) ?? true;
};
function open2(ahead) {
  const Deck = window.AudioContext || window.webkitAudioContext;
  if (!deck && Deck && (ahead || touched())) {
    deck = new Deck();
    master = deck.createGain();
    master.gain.value = level * TOP;
    master.connect(deck.destination);
    tub = room(deck, master);
  }
  clearTimeout(rest);
  if (deck) rest = setTimeout(() => deck.suspend(), 2e4);
  return touched() ? deck : null;
}
function wake() {
  if (!level || !open2()) return;
  if (deck.state !== "running") deck.resume().catch(() => {
  });
  early.splice(0).forEach(sound);
}
var any = (a, b) => a + (b - a) * Math.random();
function sound({ name, after, asked: asked4, ...how2 }) {
  const go = () => {
    if (level && voices < MANY && performance.now() - asked4 < LATE) voices += pour(deck, tub, SOUNDS[name](any), deck.currentTime + after, how2, () => {
      voices--;
    });
  };
  if (deck.state === "running") go();
  else deck.resume().then(go, () => {
  });
}
function play(name, { loud = 1, pitch = 1, pan = 0, after = 0 } = {}) {
  if (!level || !SOUNDS[name] || document.hidden) return;
  const it = { name, loud, pitch, pan, after, asked: performance.now() };
  if (open2()) sound(it);
  else if (early.push(it) > 6) early.shift();
}

// src/tab-layout.js
function tabLayout(host) {
  const css2 = getComputedStyle(host);
  const width = parseFloat(css2.width), height = parseFloat(css2.height);
  if (css2.boxSizing !== "border-box" || !(width > 0 && height > 0)) return null;
  const left = parseFloat(css2.borderLeftWidth), top = parseFloat(css2.borderTopWidth);
  const bounds = host.getBoundingClientRect();
  const scale = bounds.height / height || 1;
  return {
    width,
    item(el) {
      const r = el.getBoundingClientRect();
      return {
        x: (r.left - bounds.left) / scale - left,
        y: (r.top - bounds.top) / scale - top,
        w: r.width / scale,
        h: r.height / scale
      };
    }
  };
}

// src/tabs.js
var ITEMS2 = "[data-glass-item],[role=tab],[role=radio],a,button,label";
var MARKS = ["[aria-selected=true]", "[aria-checked=true]", "[aria-current]:not([aria-current=false])", "[aria-pressed=true]", ":has(input:checked)", "[data-state=active]", "[data-active=true]", ".active", ".is-active", ".selected", ".current"];
var matches = (el, sel) => {
  try {
    return el.matches(sel);
  } catch {
    return false;
  }
};
var mid = (i) => ({ x: i.x + i.w / 2, y: i.y + i.h / 2 });
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var mix = (a, b, f2) => a + (b - a) * f2;
var kindOf = (look3) => look3.kind === "loupe" ? Loupe : Drop;
var Give = class {
  constructor(tabs2) {
    this.tabs = tabs2;
    this.up = new Spring();
  }
  to(on, hard) {
    if (calm() || this.up.to === +on) return;
    this.up.to = +on;
    if (hard) this.up.v -= 16;
    animate(this);
  }
  tick(dt) {
    const { up } = this, { el, bar } = this.tabs;
    if (up.to) up.step(dt, 45, 1);
    else up.step(dt, 14.4, 0.355);
    const done2 = up.still(2e-3);
    if (done2) up.jump(up.to);
    const { drop } = this.tabs;
    if (bar && !drop.o.mono23) {
      drop.held = Math.max(0, up.x);
      for (const e of [bar.tint, ...drop.washes]) e.style.setProperty("--lg-held", drop.held.toFixed(3));
    }
    if (this.tabs.way === "live") {
      const k = 1 + Math.min(10 * this.tabs.drop.o.scale, this.tabs.layoutWidth * 0.026) * up.x / this.tabs.layoutWidth;
      (this.hand ||= nudge(el)).put(0, 0, k, k);
      if (done2 && !up.to) {
        this.hand.end();
        this.hand = null;
      }
    }
    return !done2;
  }
  destroy() {
    var _a;
    stop(this);
    (_a = this.hand) == null ? void 0 : _a.end();
  }
};
var Tabs = class {
  constructor(el, options = {}) {
    var _a;
    const { drop, bar, ...rest2 } = options;
    this.el = el;
    this.on = -1;
    this.items = [];
    this.own = clean(drop);
    this.restore = keepStyle(el, ["touch-action", "translate", "scale", "--lg-idle", "--lg-accent", "--lg-pill"]);
    const look3 = this.dropLook(rest2);
    this.bar = bar === false ? null : new Pane(el, rest2, kindOf(look3).bar);
    this.way = ((_a = this.bar) == null ? void 0 : _a.way) ?? (look3.mono23 && rest2.canvas !== false ? wayOf(el, rest2.source) : config.engine);
    if (!this.bar) {
      addStyle();
      el.classList.add("lg-host");
    }
    el.classList.add("lg-tabs");
    this.give = this.bar || look3.mono23 ? new Give(this) : null;
    this.pour(look3);
    this.wire();
    this.read();
    this.go(this.marked(), true);
  }
  pour(look3) {
    var _a;
    const { el } = this, d = this.drop = new (kindOf(look3))(el, look3, (rect, k) => this.frame(rect, k), this.way);
    if (this.bar) d.lie(this.bar);
    d.rest.classList.add("lg-pill");
    (_a = d.ghost) == null ? void 0 : _a.classList.add("lg-pill");
    d.onrest = () => {
      var _a2;
      if (!((_a2 = this.p) == null ? void 0 : _a2.on) && !d.lifted) this.settle();
    };
  }
  /* ---- what is on the page ---- */
  read() {
    var _a, _b;
    const layout2 = ((_a = this.drop.optics) == null ? void 0 : _a.flow) === 23 && tabLayout(this.el);
    this.trackWidth = layout2 == null ? void 0 : layout2.width;
    this.layoutWidth = this.el.offsetWidth;
    this.drop.layoutBox = { clientWidth: this.el.clientWidth, clientHeight: this.el.clientHeight };
    const { el } = this;
    this.items = [...el.querySelectorAll(ITEMS2)].filter((i) => {
      const up = i.parentElement.closest(ITEMS2);
      return !isOurs(i) && i.offsetWidth && !(up && up !== el && el.contains(up));
    }).map((i) => {
      i.dataset.lgItem = "";
      const r = layout2 ? layout2.item(i) : rectIn(el, i);
      return { el: i, ...r, r: radiusOf(i, r.w, r.h) };
    });
    const c = this.items.map(mid), same = (k) => c.every((p) => Math.abs(p[k] - c[0][k]) < 4);
    this.axis = same("y") ? "x" : same("x") ? "y" : "";
    el.style.touchAction = ((_b = el.parentElement) == null ? void 0 : _b.hasAttribute("data-glass-scroll")) ? "pan-x pan-y" : this.axis === "y" ? "pan-x" : "pan-y";
    this.sorted = this.axis ? [...this.items].sort((a, b) => a[this.axis] - b[this.axis]) : this.items;
    this.drop.axis = this.axis;
    this.colours();
    this.stale = true;
    clearTimeout(this.early);
    this.early = setTimeout(() => {
      if (!this.dead && this.stale !== "all" && this.el.dataset.lgLive !== "") this.print();
    }, 160);
    this.drop.warm(this.items.map((t) => ({ w: t.w, h: t.h, r: this.roundness(t) })));
  }
  /** The item's own radius, or the one that runs parallel to the bar's corner. */
  roundness(t) {
    var _a, _b;
    if (((_a = this.drop.optics) == null ? void 0 : _a.flow) & 1 && t.r) return Math.min(t.r, t.w / 2, t.h / 2);
    const bar = ((_b = this.bar) == null ? void 0 : _b.box().r) ?? radiusOf(this.el, 1e4, 1e4);
    return Math.min(t.r || (bar ? Math.max(6, bar - Math.min(t.x, t.y)) : 1e3), t.w / 2, t.h / 2);
  }
  /** Both colours are read while nothing moves: later they may be half way through a transition. */
  colours() {
    var _a, _b, _c, _d;
    if (this.el.dataset.lgLive !== void 0 || !this.items.length) return;
    const on = (_a = this.items[this.on]) == null ? void 0 : _a.el, colour = (e) => e && getComputedStyle(e).color, cs = getComputedStyle(this.el);
    const idle4 = colour(((_b = this.items.find((i) => i.el !== on && !i.el.matches(":hover"))) == null ? void 0 : _b.el) || on);
    const own2 = cs.getPropertyValue("--glass-accent").trim(), s = this.el.style;
    s.setProperty("--lg-idle", idle4);
    s.setProperty("--lg-accent", own2 || colour(on) || idle4);
    this.el.toggleAttribute("data-lg-accent", !!own2);
    this.night = !isDark(idle4);
    s.setProperty("--lg-pill", (((_d = (_c = this.bar) == null ? void 0 : _c.wear) == null ? void 0 : _d.pills) || this.drop.constructor.pills)[+this.night]);
  }
  marked() {
    for (const m of MARKS) {
      const i = this.items.findIndex((t) => matches(t.el, m));
      if (i >= 0) return i;
    }
    return -1;
  }
  /** Nobody else keeps track of the selection, so it is done here. */
  mark(i) {
    const now = this.items[i].el, all3 = this.items.map((t) => t.el), was = all3.find((e) => e !== now && MARKS.some((m) => matches(e, m)));
    const sel = was && MARKS.find((m) => matches(was, m));
    if (sel == null ? void 0 : sel.startsWith(".")) {
      const c = sel.slice(1);
      all3.forEach((e) => e.classList.toggle(c, e === now));
      return;
    }
    const [, name, value] = (sel == null ? void 0 : sel.match(/^\[([\w-]+)(?:=(\w+))?/)) || [, now.getAttribute("role") === "tab" ? "aria-selected" : "aria-current", "true"];
    if (name) all3.forEach((e) => {
      if (e === now) e.setAttribute(name, value || "true");
      else if (name === "aria-current") e.removeAttribute(name);
      else e.setAttribute(name, name === "data-state" ? "inactive" : "false");
    });
  }
  /* ---- moving ---- */
  go(i, instant) {
    if (i < 0 || !this.items[i]) {
      this.drop.rest.style.display = "none";
      return;
    }
    const it = this.items[i], far = i !== this.on;
    this.drop.rest.style.display = "";
    this.on = i;
    this.items.forEach((t, n2) => t.el.toggleAttribute("data-lg-on", n2 === i));
    const r = this.roundness(it);
    if (instant || calm()) {
      this.drop.aim(it, r);
      this.drop.jump();
      this.settle();
      this.heard();
      return;
    }
    this.live();
    this.drop.aim(it, r);
    if (this.thrown) {
      this.landing = 0;
      this.land();
    } else {
      if (far) this.drop.lift(true);
      this.landing = Math.max(1.5, this.drop.left * 0.13);
    }
  }
  /** The labels once more, in the selected colour. Done ahead of time: an icon in them may have to be loaded first. */
  print() {
    if (this.ink && !this.stale) return;
    const d = this.el.dataset, coming = d.lgComing;
    this.stale = false;
    delete d.lgComing;
    this.ink = inkOf(this.items);
    this.drop.print(this.ink, this.night, this.items);
    if (coming !== void 0) d.lgComing = coming;
    this.drop.printed(false);
  }
  /** From here until settle() the print is seen under the drop, and follows it. */
  live() {
    var _a, _b;
    if (this.el.dataset.lgLive === "") return;
    this.print();
    if (this.drop.space && !this.drop.deep) {
      this.drop.reflect(sourceOf(this.el, (_a = this.bar) == null ? void 0 : _a.o.source), this.bar ? filterCss({ ...this.drop.glass, blur: 0 }) : "", (_b = this.bar) == null ? void 0 : _b.o.source);
      this.drop.space.append(this.drop.ghost);
    }
    this.drop.printed(true);
    this.el.dataset.lgLive = "";
  }
  settle() {
    if (this.el.dataset.lgLive !== "") return;
    this.items.forEach((t) => {
      cut(t.el, null);
      t.was = false;
    });
    this.el.dataset.lgLive = "done";
    this.drop.printed(false);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (this.el.dataset.lgLive !== "done") return;
      delete this.el.dataset.lgLive;
      clearTimeout(this.later);
      this.later = setTimeout(() => this.colours(), 400);
    }));
  }
  frame(rect, k) {
    var _a, _b;
    if (this.el.dataset.lgLive !== "") return;
    const zoom = (1 + (this.drop.o.zoom - 1) * k).toFixed(3);
    for (const e of this.drop.inks) {
      if (((_a = this.drop.optics) == null ? void 0 : _a.flow) & 2) {
        if (e._zoom !== zoom) {
          e._zoom = zoom;
          for (let c = e.firstElementChild; c; c = c.nextElementSibling) c.style.setProperty("scale", zoom, "important");
        }
      } else e.style.setProperty("--lg-big", zoom);
    }
    for (const t of this.items) {
      const hit = t.x < rect.x + rect.w && t.x + t.w > rect.x && t.y < rect.y + rect.h && t.y + t.h > rect.y;
      if (hit) cut(t.el, rect, t.x, t.y, t.w, t.h);
      else if (t.was) cut(t.el, null);
      t.was = hit;
    }
    if (this.landing && !((_b = this.p) == null ? void 0 : _b.on) && this.drop.left <= this.landing) {
      this.landing = 0;
      this.land();
    }
  }
  land() {
    this.drop.lift(false);
    this.heard();
  }
  /** It has reached another tab. If somebody has sent it there, and not the page itself, that can be heard. */
  heard() {
    if (this.sent) {
      this.sent = false;
      play("drop", { loud: 0.3 });
    }
  }
  /* ---- hands ---- */
  point(e) {
    const r = this.el.getBoundingClientRect(), k = r.width / (this.trackWidth || this.el.offsetWidth) || 1;
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  }
  nearest(p) {
    let best = -1, far = Infinity;
    this.items.forEach((t, i) => {
      if (t.el.disabled || t.el.getAttribute("aria-disabled") === "true") return;
      const dx = Math.max(t.x - p.x, 0, p.x - t.x - t.w), dy = Math.max(t.y - p.y, 0, p.y - t.y - t.h), c = mid(t);
      const d = dx * dx + dy * dy + 1e-4 * ((c.x - p.x) ** 2 + (c.y - p.y) ** 2);
      if (d < far) {
        far = d;
        best = i;
      }
    });
    return best;
  }
  /** Where the drop should be for a finger at p: on the line of items, a little further at its ends. */
  follow(p) {
    const { axis, sorted: s } = this;
    if (!axis) {
      const t = this.items[this.nearest(p)];
      return { w: t.w, h: t.h, x: p.x - t.w / 2, y: p.y - t.h / 2 };
    }
    const c = (t) => mid(t)[axis], q = clamp(p[axis], c(s[0]), c(s[s.length - 1])), over2 = p[axis] - q;
    let n2 = 0;
    while (n2 < s.length - 2 && q > c(s[n2 + 1])) n2++;
    const a = s[n2], b = s[n2 + 1] || a, f2 = clamp((q - c(a)) / (c(b) - c(a) || 1), 0, 1);
    const w = mix(a.w, b.w, f2), h = mix(a.h, b.h, f2), m = { x: mix(mid(a).x, mid(b).x, f2), y: mix(mid(a).y, mid(b).y, f2) };
    const z = this.drop.o.scale;
    m[axis] = q + 3 * z * Math.tanh(over2 / (40 * z));
    return { w, h, x: m.x - w / 2, y: m.y - h / 2 };
  }
  grab() {
    var _a, _b;
    const p = this.p;
    if (calm()) return;
    clearTimeout(this.lost);
    p.on = true;
    const c = mid(this.items[p.i]);
    p.dx = p.at.x - c.x;
    p.dy = p.at.y - c.y;
    if (((_a = this.drop.optics) == null ? void 0 : _a.flow) & 1 && this.give) this.give.hand ||= nudge(this.el);
    this.live();
    (_b = this.give) == null ? void 0 : _b.to(true);
    this.drop.lift(true);
    this.landing = 0;
    this.drag(false);
  }
  drag(inHand) {
    const p = this.p;
    this.drop.aim(this.follow({ x: p.at.x - p.dx, y: p.at.y - p.dy }), void 0, inHand);
  }
  /** Let go over item i. */
  release(i, p) {
    this.thrown = p.moved;
    if (i === this.on) this.go(i);
    else {
      if (p.moved) this.items[i].el.click();
      this.lost = setTimeout(() => {
        if (!this.p && !this.landing && this.drop.lifted) this.go(this.on);
      }, 400);
    }
    this.thrown = false;
  }
  cancel() {
    var _a;
    const p = this.p;
    clearTimeout(p == null ? void 0 : p.timer);
    this.p = null;
    (_a = this.give) == null ? void 0 : _a.to(false);
    if (p == null ? void 0 : p.on) this.on < 0 ? this.clear() : this.go(this.on);
  }
  clear() {
    this.on = -1;
    this.landing = 0;
    this.drop.rest.style.display = "none";
    this.items.forEach((item) => item.el.removeAttribute("data-lg-on"));
    if (this.drop.lifted) this.drop.lift(false);
    else if (!this.drop.busy) this.settle();
  }
  wire() {
    var _a;
    const { el } = this, on = (t, n2, f2, o) => {
      t.addEventListener(n2, f2, o);
      (this.off ||= []).push(() => t.removeEventListener(n2, f2, o));
    };
    on(el, "pointerdown", (e) => {
      if (e.button || this.p || !this.items.length) return;
      const at = this.point(e), i = this.nearest(at);
      if (i < 0) return;
      this.p = { id: e.pointerId, i, at, from: at, trail: [[performance.now(), at]] };
      this.mine = e.isTrusted;
      const strip2 = el.parentElement, press2 = this.p;
      if (e.pointerType !== "touch" || !(strip2 == null ? void 0 : strip2.hasAttribute("data-glass-scroll")) || strip2.scrollWidth <= strip2.clientWidth) return this.grab();
      press2.timer = setTimeout(() => {
        if (!this.dead && this.p === press2 && !press2.moved) this.grab();
      }, this.drop.o.holdDelay ?? 100);
    });
    on(window, "pointermove", (e) => {
      const p = this.p;
      if (!p || e.pointerId !== p.id) return;
      p.at = this.point(e);
      p.trail.push([performance.now(), p.at]);
      if (Math.hypot(p.at.x - p.from.x, p.at.y - p.from.y) > 5) p.moved = true;
      if (p.on) this.drag(true);
    }, { passive: true });
    on(window, "pointerup", (e) => {
      var _a2;
      const p = this.p;
      if (!p || e.pointerId !== p.id) return;
      if (p.timer) {
        clearTimeout(p.timer);
        if (!p.on && !p.moved) this.grab();
      }
      this.p = null;
      (_a2 = this.give) == null ? void 0 : _a2.to(false, p.moved);
      if (!p.on) return;
      const q = { x: p.at.x - p.dx, y: p.at.y - p.dy };
      let i = p.moved ? this.nearest(q) : p.i;
      if (p.moved && i === this.on) {
        const now = performance.now(), trail = p.trail.filter(([t2]) => now - t2 < 80), [t0, a] = trail[0] || [now, p.at], t = this.items[i], k = 90 / Math.max(16, now - t0);
        i = this.nearest({ x: q.x + clamp((p.at.x - a.x) * k, -t.w * 0.7, t.w * 0.7), y: q.y + clamp((p.at.y - a.y) * k, -t.h * 0.7, t.h * 0.7) });
      }
      if (p.moved) this.eat = performance.now();
      this.release(i, p);
    });
    on(window, "pointercancel", (e) => {
      var _a2;
      if (((_a2 = this.p) == null ? void 0 : _a2.id) === e.pointerId) this.cancel();
    });
    on(el, "click", (e) => {
      if (!e.isTrusted) return;
      if (this.eat && performance.now() - this.eat < 80) {
        e.stopPropagation();
        e.preventDefault();
      } else this.mine = true;
      this.eat = 0;
    }, true);
    on(el, "click", (e) => {
      const i = this.items.findIndex((t) => t.el.contains(e.target));
      if (i >= 0) this.pick(i);
      else if (e.isTrusted) {
        const n2 = this.nearest(this.point(e));
        if (n2 >= 0) this.items[n2].el.click();
      }
    });
    on(el, "change", () => this.sync());
    on(el, "dragstart", (e) => e.preventDefault());
    on(el, "keydown", (e) => {
      if (e.defaultPrevented || el.getAttribute("role") !== "tablist") return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], n2 = this.items.length;
      const at = this.items.findIndex((t) => t.el === document.activeElement);
      const to = e.key === "Home" ? 0 : e.key === "End" ? n2 - 1 : step && at >= 0 ? (at + step + n2) % n2 : -1;
      if (to >= 0) {
        e.preventDefault();
        this.mine = e.isTrusted;
        this.items[to].el.focus({ preventScroll: !!this.reveal });
        this.items[to].el.click();
      }
    });
    this.seen = new MutationObserver((list) => {
      if (list.every((m) => isOurs(m.target) || m.type === "childList" && [...m.addedNodes, ...m.removedNodes].every((n2) => n2.localName === "lg-layer"))) return;
      if (list.some((m) => m.type !== "attributes")) this.stale = "all";
      cancelAnimationFrame(this.soon);
      this.soon = requestAnimationFrame(() => this.sync());
    });
    this.seen.observe(el, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-selected", "aria-checked", "aria-current", "aria-pressed", "class", "data-state", "data-active"] });
    this.size = new ResizeObserver(() => {
      cancelAnimationFrame(this.soon2);
      this.soon2 = requestAnimationFrame(() => this.refresh());
    });
    this.size.observe(el);
    this.offTheme = onTheme(() => this.refresh());
    (_a = document.fonts) == null ? void 0 : _a.ready.then(() => this.refresh());
  }
  pick(i) {
    var _a;
    const was = this.on;
    this.sent = i !== was && !!this.mine;
    this.mine = false;
    (_a = this.reveal) == null ? void 0 : _a.call(this, this.items[i]);
    this.go(i);
    requestAnimationFrame(() => {
      if (!this.dead && this.on === i && this.items[i] && this.marked() !== i) this.mark(i);
    });
    if (i !== was) this.el.dispatchEvent(new CustomEvent("glass:change", { bubbles: true, detail: { index: i, item: this.items[i].el } }));
  }
  /** The page changed the selection by itself. */
  sync() {
    var _a;
    if (this.stale === "all") {
      this.refresh();
    }
    const i = this.marked();
    if (i >= 0 && i !== this.on && !((_a = this.p) == null ? void 0 : _a.on)) this.go(i);
  }
  refresh() {
    var _a, _b;
    if (this.dead || ((_a = this.p) == null ? void 0 : _a.on)) return this;
    (_b = this.bar) == null ? void 0 : _b.refresh();
    this.look();
    this.read();
    if (this.on >= this.items.length || this.on < 0) this.on = this.marked();
    this.go(this.on, true);
    return this;
  }
  /** Options of the drop: from CSS, and over them the ones given in code. It is as large as its bar. */
  dropLook(bar = ((_a) => (_a = this.bar) == null ? void 0 : _a.own)()) {
    return { scale: (bar == null ? void 0 : bar.scale) ?? cssOptions(this.el).scale ?? 1, ...cssOptions(this.el, "--glass-drop-"), ...this.own };
  }
  look() {
    const o = this.dropLook(), key = JSON.stringify(o);
    if (this.key !== void 0 && this.key !== key) {
      if (this.drop.constructor !== kindOf(o)) {
        this.drop.destroy();
        if (this.bar) {
          this.bar.suit = kindOf(o).bar;
          this.bar.refresh();
        }
        this.pour(o);
        this.ink = null;
      } else this.drop.set({ ...this.drop.constructor.defaults, ...o });
    }
    this.key = key;
  }
  select(i) {
    if (this.items[i]) this.items[i].el.click();
    return this;
  }
  /** The bar forms out of the light, or melts away, with everything on it. */
  show(now) {
    var _a;
    (_a = this.bar) == null ? void 0 : _a.show(now);
    return this;
  }
  hide(now) {
    var _a;
    (_a = this.bar) == null ? void 0 : _a.hide(now);
    return this;
  }
  get shown() {
    var _a;
    return ((_a = this.bar) == null ? void 0 : _a.shown) ?? true;
  }
  set({ drop, bar, ...rest2 } = {}) {
    var _a;
    Object.assign(this.own, clean(drop));
    (_a = this.bar) == null ? void 0 : _a.set(rest2);
    return this.refresh();
  }
  destroy() {
    var _a, _b, _c;
    this.dead = true;
    cancelAnimationFrame(this.soon);
    cancelAnimationFrame(this.soon2);
    clearTimeout((_a = this.p) == null ? void 0 : _a.timer);
    this.off.forEach((f2) => f2());
    this.seen.disconnect();
    this.size.disconnect();
    this.offTheme();
    clearTimeout(this.later);
    clearTimeout(this.early);
    clearTimeout(this.lost);
    this.items.forEach((t) => {
      cut(t.el, null);
      if (!t.el.getAttribute("style")) t.el.removeAttribute("style");
      delete t.el.dataset.lgItem;
      delete t.el.dataset.lgOn;
    });
    (_b = this.give) == null ? void 0 : _b.destroy();
    this.drop.destroy();
    (_c = this.bar) == null ? void 0 : _c.destroy();
    this.el.classList.remove("lg-host", "lg-tabs");
    for (const k of ["lgLive", "lgAccent"]) delete this.el.dataset[k];
    this.restore();
  }
};

// src/groove.js
var KNOB = [QUAD, `${HEAD}${LENS}uniform Glass g;
uniform vec4 view,bar,base,on; // the canvas, and how fine it is; the track: its middle and half its size; its two colours
uniform vec2 end;          // where the second colour ends, and on which side of that it is
in vec2 p;out vec4 o;
vec4 track(vec2 q){vec2 n;if(rim(q-bar.xy,bar.zw,min(bar.z,bar.w),n)<0.)return vec4(0);return (end.x-q.x)*end.y>0.?on+base*(1.-on.a):base;}
// Along the rim the track is drawn out into a thread. So every pixel looks in eight places, a little further apart than it is wide
const vec2 at[8]=vec2[8](vec2(1,-3),vec2(-1,3),vec2(5,1),vec2(-3,-5),vec2(-5,5),vec2(-7,-1),vec2(3,7),vec2(7,-7));
void main(){
  vec4 c=vec4(0);vec2 to,aside;for(int i=0;i<8;i++)if(through(g,p+at[i]/(8.*view.z),to,aside)>0.)c+=track(to);
  o=c/8.;
}`];
var MOST3 = pocket ? 1 : 3;
var idle3 = [];
var able3 = typeof WebGL2RenderingContext !== "undefined";
var made2 = 0;
var Sheet3 = class extends Shader {
  constructor() {
    const el = make("lg-groove"), c = make("", el, "canvas");
    super(c);
    this.el = el;
    el.setAttribute("aria-hidden", "true");
    made2++;
    c.addEventListener("webglcontextlost", (e) => e.preventDefault());
    c.addEventListener("webglcontextrestored", () => {
      var _a;
      this.start();
      (_a = this.user) == null ? void 0 : _a.drop.draw();
    });
    this.start();
  }
  start() {
    super.start();
    this.knob = this.program(KNOB, ["T"]);
  }
};
var fails = () => {
  able3 = false;
  return null;
};
function lend2() {
  try {
    return idle3.pop() || (made2 < MOST3 ? new Sheet3() : null);
  } catch {
    return fails();
  }
}
var asked3 = false;
function groovesAhead() {
  if (asked3 || !able3) return;
  asked3 = true;
  atRest(() => {
    const s = made2 ? null : lend2();
    let n2 = 0;
    if (s) {
      idle3.push(s);
      (function look3() {
        try {
          if (!s.ready && n2++ < 60) requestAnimationFrame(look3);
        } catch {
          fails();
        }
      })();
    }
  });
}
var plain = (e) => getComputedStyle(e).backgroundImage === "none";
var Groove = class {
  constructor(drop, track, fill) {
    this.drop = drop;
    this.track = track;
    this.fill = fill;
  }
  /** Can it be drawn at all? A track may have more in it than colours. */
  get able() {
    return able3 && plain(this.track) && plain(this.fill);
  }
  /**
   * box: where the knob is, k: how far it is up. much: how much there is of the second colour, end: where that ends, px, and
   * on which side of it it lies. Returns whether it is drawn: as long as it is not, the track itself has to be seen.
   */
  draw(box, k, { much, end, side }) {
    if (k <= 4e-3) {
      this.rest();
      return false;
    }
    const { drop, track: t } = this, s = this.sheet ||= lend2(), { now } = drop;
    if (!s) return false;
    s.user = this;
    let ok = false;
    try {
      ok = s.ready;
    } catch {
      fails();
    }
    if (!ok) {
      if (able3) this.later ||= requestAnimationFrame(() => {
        this.later = 0;
        drop.draw();
      });
      return false;
    }
    this.lay(s);
    const over2 = rgba(getComputedStyle(drop.rest).backgroundColor), ink2 = (e, m) => {
      const c2 = rgba(getComputedStyle(e).backgroundColor), a = c2[3] * m;
      return [0, 1, 2].map((i) => (c2[i] * k + over2[i] * (1 - k)) / 255 * a).concat(a);
    };
    const { gl, canvas: c, knob: knob3 } = s, { x: X, y: Y, dpr: dpr2 } = this.at, w = c.width / dpr2, h = c.height / dpr2, x = box.x + box.w / 2 + X, y = box.y + box.h / 2 + Y;
    gl.viewport(0, 0, c.width, c.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(knob3.p);
    s.glass(knob3, "g", { x, y, sx: box.w / now.W, sy: box.h / now.H, w: now.W, h: now.H, r: now.R, k, pull: 0, hue: 0, band: now.band, o: now.o });
    s.set(knob3, {
      view: [w, h, dpr2, 0],
      box: [x - box.w / 2 - 1, y - box.h / 2 - 1, x + box.w / 2 + 1, y + box.h / 2 + 1],
      base: ink2(t, 1),
      on: ink2(this.fill, much),
      end: [end + X, side],
      bar: [t.offsetLeft + t.offsetWidth / 2 + X, t.offsetTop + t.offsetHeight / 2 + Y, t.offsetWidth / 2, t.offsetHeight / 2]
    });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return true;
  }
  /** The canvas covers the whole control, with room for a knob that reaches over it. */
  lay({ el, canvas: c }) {
    var _a;
    const { host, el: before, h: { to: room2 } } = this.drop, dpr2 = Math.min(3, window.devicePixelRatio || 1), r = host.getBoundingClientRect(), W = host.clientWidth, H = host.clientHeight;
    if (el.parentNode === host && ((_a = this.at) == null ? void 0 : _a.key) === [W, H, room2, dpr2].join()) return;
    const { fine: n2, left, top } = grid(host), snap = (v) => Math.round((v - room2) * n2) / n2 - (v - room2), x = snap(r.left + host.clientLeft - left), y = snap(r.top + host.clientTop - top), w = Math.ceil((W + room2 * 2) * n2) / n2, h = Math.ceil((H + room2 * 2) * n2) / n2, cw = Math.round(w * dpr2), ch = Math.round(h * dpr2);
    this.at = { key: [W, H, room2, dpr2].join(), x: room2 - x, y: room2 - y, dpr: dpr2 };
    if (c.width !== cw || c.height !== ch) {
      c.width = cw;
      c.height = ch;
    }
    Object.assign(el.style, { left: px(x - room2), top: px(y - room2), width: px(w), height: px(h) });
    if (el.parentNode !== host) before.before(el);
  }
  /** The knob is back. Another one may have the canvas. */
  rest() {
    cancelAnimationFrame(this.later);
    this.later = 0;
    const s = this.sheet;
    if (!s) return;
    this.sheet = s.user = null;
    s.el.remove();
    idle3.push(s);
  }
};

// src/controls.js
var clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));
var JUMP = 12;
var knob = { profile: "soft", bezel: 6, depth: 16, gap: 13, zoom: 1, grow: 0.38, wide: 1, rainbow: 0, glint: 1, fine: 3, melt: 0.85 };
var Control = class {
  constructor(el, options, drop, cls) {
    var _a, _b;
    addStyle();
    this.el = el;
    this.o = clean(options);
    this.input = el.querySelector("input");
    if (!this.input) throw new Error(`liquid-glass: ${cls} needs an <input> inside`);
    el.classList.add("lg-host", cls);
    this.track = make("lg-track", el);
    this.fill = make("lg-fill", this.track);
    this.track.setAttribute("aria-hidden", "true");
    this.drop = new Drop(el, { ...drop, ...cssOptions(el, "--glass-drop-"), ...clean(this.o.drop) }, (rect, k) => this.frame(rect, k), (_a = paneUnder(el)) == null ? void 0 : _a.way);
    this.drop.rest.classList.add("lg-knob");
    (_b = this.drop.ghost) == null ? void 0 : _b.classList.add("lg-knob");
    if (this.drop.space) {
      this.groove = new Groove(this.drop, this.track, this.fill);
      this.look();
      groovesAhead();
    }
    this.off = [];
    this.listen = listener(this.off);
    this.size = new ResizeObserver(() => this.sync(true));
    this.size.observe(el);
    this.wire();
    this.sync(true);
    rehearse(this.drop);
    this.listen(document, "reset", (e) => {
      if (e.target === this.input.form) setTimeout(() => this.sync());
    });
  }
  /** 0..1, where the knob is right now. */
  show(f2) {
    this.paint(this.fill, f2);
    if (this.copy) this.paint(this.copy.firstChild, f2);
  }
  frame(rect, k) {
    var _a, _b;
    const { x0, x1, w } = this.g, f2 = clamp2((this.drop.m.x.x - w / 2 - x0) / (x1 - x0 || 1), 0, 1);
    if (this.groove) {
      const up = k > 4e-3, t = this.track, { drop } = this;
      if (up && !this.up) {
        this.up = up;
        this.look();
      }
      this.up = up;
      let bent = up;
      if (drop.lent) bent = this.groove.draw(rect, k, this.inked(f2));
      else if (up) {
        if (!this.copy) {
          this.copy = drop.space.appendChild(t.cloneNode(true));
          drop.space.appendChild(drop.ghost);
        }
        Object.assign(this.copy.style, { inset: "auto", clipPath: "", left: t.offsetLeft + "px", top: t.offsetTop + "px", width: t.offsetWidth + "px", height: t.offsetHeight + "px" });
      }
      cut(t, bent ? rect : null, t.offsetLeft, t.offsetTop, t.offsetWidth, t.offsetHeight);
    }
    this.show(f2);
    (_a = this.onshow) == null ? void 0 : _a.call(this, f2);
    if (this.landing && this.drop.left < w * 0.12) {
      this.landing = false;
      if (!this.held) this.drop.lift(false);
      (_b = this.landed) == null ? void 0 : _b.call(this);
    }
  }
  /**
   * What is there to bend? Asked at every lift, because the page may have got another picture or another theme since. On a
   * plain page, and on a panel of glass, the track is all there is to see. But a picture is bent as well, and that takes a copy of it.
   */
  look() {
    const source = sourceOf(this.el, this.o.source), p = source && paneUnder(this.el), { rainbow, blur } = this.drop.o, alone = (!source || !!p) && !rainbow && !blur && this.groove.able;
    this.drop.room.el.style.overflow = source && !rainbow && !blur ? "hidden" : "";
    if (!alone) this.groove.rest();
    this.drop.lend(alone);
    if (!alone) this.soak(source, p);
  }
  /** On a panel of glass the copy is tinted like the panel. */
  soak(source, p) {
    const { space } = this.drop;
    this.drop.reflect(source, p ? `saturate(${p.o.saturate})` : "", this.o.source);
    if (p && !this.wash) {
      this.wash = make("lg-wash lg-flood");
      space.insertBefore(this.wash, this.copy || null);
    }
    if (this.wash) Object.assign(this.wash.style, { display: p ? "" : "none", background: p ? getComputedStyle(p.tint).backgroundColor : "", opacity: (p == null ? void 0 : p.tint.style.opacity) || "" });
  }
  sync(now) {
    if (this.dead) return this;
    const W = this.el.clientWidth, H = this.el.clientHeight;
    if (!W) return this;
    this.g = this.measure(W, H, cssOptions(this.el).scale || 1);
    const { x0, x1, y, w, h } = this.g, x = x0 + (x1 - x0) * this.value();
    if (Math.abs(h / 24 - this.drop.o.scale) > 0.02) this.drop.set({ scale: h / 24 });
    this.drop.aim({ x, y, w, h }, h / 2, !!this.held && Math.abs(x - this.drop.goal) < JUMP);
    if (now) this.drop.jump();
    return this;
  }
  cancel() {
    this.held = null;
    this.landing = false;
    this.drop.lift(false);
    this.sync();
  }
  refresh() {
    return this.sync();
  }
  set({ drop, ...o } = {}) {
    Object.assign(this.o, clean(o));
    if (drop) this.drop.set(drop);
    return this.sync(true);
  }
  destroy() {
    var _a;
    this.dead = true;
    this.off.forEach((f2) => f2());
    this.size.disconnect();
    (_a = this.groove) == null ? void 0 : _a.rest();
    this.drop.destroy();
    this.track.remove();
    this.el.classList.remove("lg-host", "lg-switch", "lg-slider");
  }
};
var Switch = class extends Control {
  constructor(el, options = {}) {
    super(el, options, { ...knob, speed: 21 }, "lg-switch");
  }
  measure(W, H) {
    const a = H / 14, h = H - a * 2, w = Math.round(h * 1.6);
    return { x0: a, x1: W - a - w, y: a, w, h };
  }
  value() {
    const on = this.input.checked ? 1 : 0;
    return getComputedStyle(this.el).direction === "rtl" ? 1 - on : on;
  }
  paint(fill, f2) {
    fill.style.opacity = getComputedStyle(this.el).direction === "rtl" ? 1 - f2 : f2;
  }
  /** The same, for the shader: how much there is of the second colour, where that ends, and on which side of it it lies. */
  inked(f2) {
    return { much: getComputedStyle(this.el).direction === "rtl" ? 1 - f2 : f2, end: 1e5, side: 1 };
  }
  wire() {
    const { el, input } = this, at = (e) => {
      const r = el.getBoundingClientRect();
      return (e.clientX - r.left) / r.width * el.offsetWidth;
    };
    this.listen(el, "pointerdown", (e) => {
      if (e.button || input.disabled) return;
      this.mine = e.isTrusted;
      this.held = { id: e.pointerId, from: at(e), x: this.drop.goal, was: this.drop.goal };
      this.drop.lift(true);
    });
    this.listen(window, "pointermove", (e) => {
      const p = this.held;
      if (!p || p.id !== e.pointerId) return;
      const d = at(e) - p.from;
      if (Math.abs(d) > 4) p.moved = true;
      if (!p.moved) return;
      const { x0, x1, y, w, h } = this.g, q = clamp2(p.was + d, x0, x1), over2 = p.was + d - q;
      p.x = q;
      this.drop.aim({ x: q + over2 / (1 + Math.abs(over2) / 6), y, w, h }, void 0, true);
    }, { passive: true });
    const let_go = (e) => {
      const p = this.held;
      if (!p || p.id !== e.pointerId) return;
      this.held = null;
      this.landing = true;
      if (e.type === "pointercancel") this.sync();
      else if (p.moved) {
        this.eat = performance.now();
        const { x0, x1 } = this.g, right = p.x > (x0 + x1) / 2 ? 1 : 0;
        if (right !== this.value()) input.click();
        else this.sync();
      } else setTimeout(() => {
        if (!this.dead && this.landing) this.sync();
      }, 30);
    };
    this.listen(window, "pointerup", let_go);
    this.listen(window, "pointercancel", let_go);
    this.listen(el, "click", (e) => {
      if (!e.isTrusted) return;
      if (this.eat && performance.now() - this.eat < 80) {
        e.preventDefault();
        e.stopPropagation();
      } else this.mine = true;
      this.eat = 0;
    }, true);
    this.listen(input, "change", () => {
      this.sent = !!this.mine;
      this.mine = false;
      if (!this.held) this.hop();
    });
    this.listen(input, "transitionrun", () => {
      if (!this.held) this.hop();
    });
  }
  /** If somebody has turned it, and not the page itself, that can be heard. On is a little higher than off. */
  landed() {
    if (this.sent) {
      this.sent = false;
      play("drop", { loud: 0.26, pitch: this.input.checked ? 1 : 0.84 });
    }
  }
  hop() {
    if (this.drop.goal !== this.g.x0 + (this.g.x1 - this.g.x0) * this.value()) {
      this.drop.lift(true);
      this.landing = true;
    }
    this.sync();
  }
};
var Slider = class extends Control {
  constructor(el, options = {}) {
    super(el, options, { ...knob, bezel: 8, depth: 18, gap: 14, speed: 30 }, "lg-slider");
  }
  measure(W, H, scale) {
    const h = Math.min(24 * scale, H), w = Math.round(h * 1.6);
    return { x0: 0, x1: W - w, y: (H - h) / 2, w, h };
  }
  value() {
    const i = this.input, a = +(i.min || 0), b = +(i.max || 100), f2 = b > a ? (i.value - a) / (b - a) : 0;
    return getComputedStyle(this.el).direction === "rtl" ? 1 - f2 : f2;
  }
  paint(fill, f2) {
    const { w, x1 } = this.g, p = (w / 2 + f2 * x1).toFixed(2) + "px", rtl = getComputedStyle(this.el).direction === "rtl";
    fill.style.clipPath = rtl ? `inset(0 0 0 ${p})` : `inset(0 calc(100% - ${p}) 0 0)`;
  }
  inked(f2) {
    const { w, x1 } = this.g;
    return { much: 1, end: this.track.offsetLeft + w / 2 + f2 * x1, side: getComputedStyle(this.el).direction === "rtl" ? -1 : 1 };
  }
  wire() {
    this.listen(this.input, "pointerdown", (e) => {
      if (!e.button && !this.input.disabled) {
        this.held = { id: e.pointerId };
        this.drop.lift(true);
      }
    });
    const let_go = (e) => {
      var _a;
      if (((_a = this.held) == null ? void 0 : _a.id) === e.pointerId) {
        this.held = null;
        this.landing = true;
        this.sync();
      }
    };
    this.listen(window, "pointerup", let_go);
    this.listen(window, "pointercancel", let_go);
    this.listen(this.input, "input", () => this.sync());
    this.listen(this.input, "change", () => this.sync());
    this.seen = new MutationObserver(() => this.sync());
    this.seen.observe(this.input, { attributes: true, attributeFilter: ["min", "max", "value", "step"] });
    this.off.push(() => this.seen.disconnect(), onSet(this.input, "value", () => this.sync()));
  }
};

// src/scrubber.js
var clamp3 = (v) => Math.max(0, Math.min(1, v));
var SLOP = 3;
var GIVE = 9;
var Scrubber = class {
  constructor(el, options = {}) {
    addStyle();
    this.el = el;
    this.own = clean(options);
    const input = this.input = el.querySelector("input");
    if (!input) throw new Error("liquid-glass: lg-scrubber needs an <input> inside");
    el.classList.add("lg-host", "lg-scrubber");
    this.track = make("lg-track", el);
    this.fill = make("lg-fill", this.track);
    this.track.setAttribute("aria-hidden", "true");
    this.at = new Spring();
    this.grip = new Spring();
    this.pull = new Spring();
    this.off = [];
    this.wire(listener(this.off));
    this.size = new ResizeObserver(() => this.sync(true));
    this.size.observe(el);
    this.refresh();
  }
  get flip() {
    return getComputedStyle(this.el).direction === "rtl";
  }
  range() {
    const a = +(this.input.min || 0), b = +(this.input.max || 100);
    return [a, Math.max(b, a)];
  }
  value() {
    const [a, b] = this.range(), f2 = b > a ? clamp3((this.input.value - a) / (b - a)) : 0;
    return this.flip ? 1 - f2 : f2;
  }
  wire(on) {
    const { el, input } = this, where = (e) => {
      const r = el.getBoundingClientRect();
      return (e.clientX - r.left) / (r.width || 1);
    };
    on(el, "pointerdown", (e) => {
      if (e.button || input.disabled || this.held) return;
      const touch = e.pointerType === "touch", x = where(e);
      this.held = { id: e.pointerId, x, from: clamp3(this.at.x), touch, since: e.timeStamp, was: input.value, w: el.getBoundingClientRect().width || 1 };
      el.dataset.lgHeld = el.dataset.lgHand = "";
      this.grip.to = 1;
      input.focus({ preventScroll: true });
      if (!touch) this.put(x);
      animate(this);
    });
    on(el, "mousedown", (e) => e.preventDefault());
    on(window, "pointermove", (e) => {
      const p = this.held;
      if ((p == null ? void 0 : p.id) !== e.pointerId) return;
      let d = where(e) - p.x;
      if (p.touch) {
        if (!p.moved) {
          if (Math.abs(d) * p.w < SLOP) return;
          p.moved = true;
          p.x += Math.sign(d) * (SLOP / p.w);
          d = where(e) - p.x;
        }
        this.put(p.from + d);
      } else this.put(where(e));
    }, { passive: true });
    const let_go = (e) => {
      const p = this.held;
      if ((p == null ? void 0 : p.id) !== e.pointerId) return;
      if (p.touch && !p.moved && e.type === "pointerup" && e.timeStamp - p.since < 350) this.put(p.x);
      this.held = null;
      delete el.dataset.lgHeld;
      this.grip.to = this.pull.to = 0;
      animate(this);
      if (input.value !== p.was) input.dispatchEvent(new Event("change", { bubbles: true }));
      this.sync();
    };
    on(window, "pointerup", let_go);
    on(window, "pointercancel", let_go);
    for (const n2 of ["keydown", "blur"]) on(input, n2, () => {
      if (!this.held) delete el.dataset.lgHand;
    });
    on(input, "input", () => this.sync());
    on(input, "change", () => this.sync());
    on(document, "reset", (e) => {
      if (e.target === input.form) setTimeout(() => this.sync());
    });
    this.off.push(onSet(input, "value", () => this.sync()));
    const seen = new MutationObserver(() => this.sync());
    seen.observe(input, { attributes: true, attributeFilter: ["min", "max", "value", "step"] });
    this.off.push(() => seen.disconnect());
  }
  /** The finger is at `f` (0 left, 1 right; it may be outside). The bar follows it, the input gets the nearest step. */
  put(f2) {
    var _a;
    const { input, at, pull, el } = this, [a, b] = this.range(), q = clamp3(f2), was = input.value;
    at.to = q;
    if (((_a = this.held) == null ? void 0 : _a.touch) && this.held.moved) at.jump(q);
    pull.to = GIVE * Math.tanh((f2 - q) * el.offsetWidth / 110);
    setValue(input, a + (this.flip ? 1 - q : q) * (b - a));
    if (input.value !== was) input.dispatchEvent(new Event("input", { bubbles: true }));
    animate(this);
  }
  sync(now) {
    if (this.held || this.dead) return this;
    const f2 = this.value(), far = Math.abs(f2 - this.at.x) * this.el.offsetWidth;
    if (now || calm() || far < 2 && this.at.still(0.02)) {
      this.at.jump(f2);
      this.draw();
    } else {
      this.at.to = f2;
      animate(this);
    }
    return this;
  }
  tick(dt) {
    const { at, grip: grip2, pull, held } = this;
    if (calm()) {
      at.jump(at.to);
      grip2.jump(grip2.to);
      pull.jump(0);
    } else {
      at.step(dt, held ? 55 : 32, 1);
      grip2.step(dt, held ? 34 : 28, held ? 0.72 : 0.9);
      pull.step(dt, held ? 40 : 17, held ? 1 : 0.42);
    }
    const done2 = at.still(4e-4) && grip2.still(4e-3) && pull.still(0.05);
    if (done2) [at, grip2, pull].forEach((s) => s.jump(s.to));
    this.draw();
    return !done2;
  }
  draw() {
    const { track, fill, at, o } = this, g = this.grip.x, p = this.pull.x, H = this.el.clientHeight, h = Math.min(H, o.bar * (1 + 0.85 * g) * (1 - Math.abs(p) * 0.011)), wide = 4 * g;
    Object.assign(track.style, { height: h.toFixed(2) + "px", top: ((H - h) / 2).toFixed(2) + "px", left: (-wide + (p < 0 ? p : p * 0.3)).toFixed(2) + "px", right: (-wide - (p > 0 ? p : p * 0.3)).toFixed(2) + "px" });
    const f2 = clamp3(at.x);
    fill.style.transform = `translateX(${((this.flip ? f2 : f2 - 1) * 100).toFixed(3)}%)`;
  }
  refresh() {
    this.o = { bar: 8, ...cssOptions(this.el), ...this.own };
    return this.sync(true);
  }
  set(options) {
    Object.assign(this.own, clean(options));
    return this.refresh();
  }
  destroy() {
    this.dead = true;
    stop(this);
    this.off.forEach((f2) => f2());
    this.size.disconnect();
    this.track.remove();
    delete this.el.dataset.lgHeld;
    delete this.el.dataset.lgHand;
    this.el.classList.remove("lg-host", "lg-scrubber");
  }
};

// src/motion.js
var copy = (axes) => axes.map((axis) => Object.assign(new Spring(), axis));
function sample(button2, [press2, x, y], dt) {
  const model = {
    press: press2,
    x,
    y,
    motion: button2.motion,
    el: button2.el,
    layoutW: button2.layoutW,
    layoutH: button2.layoutH,
    glow: { style: {} },
    pose() {
    },
    push: null
  };
  const more = button2.tick.call(model, dt);
  return { more, pose: model.push || [0, 0, 1, 1], opacity: model.glow.style.opacity };
}
function sequence(button2, axes) {
  const model = copy(axes), frames = [], lights = [];
  const limit = button2.motion ? 900 : 120;
  for (let i = 0; i < limit; i++) {
    const { pose: [x, y, sx, sy], opacity, more } = sample(button2, model, i ? 1 / 60 : 0);
    frames.push({ transform: "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px) scale(" + sx.toFixed(4) + "," + sy.toFixed(4) + ")" });
    lights.push({ opacity });
    if (!more) break;
  }
  return { frames, lights };
}
var cache = /* @__PURE__ */ new Map();
function prepared(button2) {
  const key = button2.layoutW + "/" + button2.layoutH + "/" + button2.motionKey;
  if (!cache.has(key)) {
    const press2 = new Spring();
    press2.to = 1;
    if (cache.size >= 32) cache.delete(cache.keys().next().value);
    cache.set(key, sequence(button2, [press2, new Spring(), new Spring()]));
  }
  return cache.get(key);
}
var queued2 = /* @__PURE__ */ new WeakSet();
var motion = {
  measureButton() {
    this.layoutW = this.el.offsetWidth;
    this.layoutH = this.el.offsetHeight;
    if (!pocket || !this.el.animate || queued2.has(this) || !this.layoutW || !this.layoutH) return;
    queued2.add(this);
    atRest(() => {
      queued2.delete(this);
      if (!this.dead && this.el.isConnected && this.way === "live" && !this.larger && !calm() && this.layoutW && this.layoutH) prepared(this);
    });
  },
  stopButton() {
    const active = this.buttonMotion;
    if (!active) return;
    const time = Math.max(active.face.currentTime ?? 0, active.axes[0].to ? 1e3 / 60 : 0);
    sample(this, active.axes, time * active.rate / 1e3);
    [this.press, this.x, this.y].forEach((axis, i) => {
      axis.x = active.axes[i].x;
      axis.v = active.axes[i].v;
    });
    this.buttonMotion = null;
    active.face.cancel();
    active.light.cancel();
    delete this.el.dataset.lgBusy;
  },
  runButton(event, autoplay) {
    const active = this.buttonMotion;
    if (!autoplay && active && event.pointerType === "touch" && active.rate === config.speed && active.width === this.layoutW && active.height === this.layoutH && !calm() && this.way === "live" && !this.larger && this.press.to === active.axes[0].to && this.x.to === active.axes[1].to && this.y.to === active.axes[2].to) return;
    this.stopButton();
    if (!pocket || event.pointerType !== "touch" || !autoplay || calm() || !this.el.animate || !this.layoutW || !this.layoutH || this.way !== "live" || this.larger || config.speed <= 0) return animate(this);
    stop(this);
    if (this.poseHandle) {
      this.poseHandle.end();
      this.poseHandle = null;
      this.push = null;
    }
    const axes = copy([this.press, this.x, this.y]), rate = config.speed;
    const centered = this.press.to === 1 && !this.x.to && !this.y.to && axes.every((a) => a.x === 0 && a.v === 0);
    const { frames, lights } = centered ? prepared(this) : sequence(this, axes);
    const options = { duration: (frames.length - 1) * 1e3 / (60 * rate), fill: "both" };
    this.el.dataset.lgBusy = "";
    const face = this.el.animate(frames, options), light = this.glow.animate(lights, options);
    this.buttonMotion = { axes, face, light, rate, width: this.layoutW, height: this.layoutH };
    if (!this.press.to) face.onfinish = () => {
      var _a;
      if (((_a = this.buttonMotion) == null ? void 0 : _a.face) !== face) return;
      this.stopButton();
      this.glow.style.opacity = 0;
    };
  }
};

// src/button.js
var soft = (d, most) => most * Math.tanh(d / (most * 6));
var looks = {
  light: { shine: 0.96, side: 0.28, back: 1, glow: 0.2, shade: 0.12 },
  dark: { shine: 0.27, side: 0.4, back: 0.4, glow: 0, shade: 0.04 },
  solid: { shine: 0.5, side: 0.36, back: 0.72, glow: 0.07, shade: 0.05 }
};
var Button = class extends Pane {
  get monoProfile() {
    return pocket && this.way === "live" ? mono23 : null;
  }
  box() {
    if (!this.monoProfile) return super.box();
    const style = getComputedStyle(this.pane);
    const w = parseFloat(style.width), h = parseFloat(style.height);
    if (!(w > 0 && h > 0)) return super.box();
    return { w, h, r: Math.min(Math.max(0, this.o.radius ?? radiusOf(this.el, w, h)), w / 2, h / 2) };
  }
  grind(lens) {
    var _a;
    if (!((_a = this.monoProfile) == null ? void 0 : _a.single)) return super.grind(lens);
    const [box, settings, dpr2] = this.glass;
    this.glass = [box, { ...settings, rainbow: 0 }, dpr2];
    try {
      super.grind(lens);
    } finally {
      this.glass = [box, settings, dpr2];
    }
  }
  constructor(el, options = {}) {
    super(el, options);
    el.classList.add("lg-button");
    this.glow = make("lg-glow", this.pane);
    this.press = new Spring();
    this.x = new Spring();
    this.y = new Spring();
    this.motion = options.motion;
    const m = this.motion;
    this.motionKey = m && [m.gain, m.pressSpeed, m.pressDamping].join("/");
    this.measureButton();
    this.down = (e) => {
      if (e.button || el.disabled || this.quiet) return;
      this.id = e.pointerId;
      this.box0 = el.getBoundingClientRect();
      this.press.to = 1;
      this.move(e);
      addEventListener("pointermove", this.move, { passive: true });
      addEventListener("pointerup", this.lift);
      addEventListener("pointercancel", this.lift);
    };
    this.move = (e) => {
      var _a;
      if (e.pointerId !== this.id) return;
      const b = this.box0, dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2;
      this.glow.style.setProperty("--lg-x", (e.clientX - b.left) / b.width * 100 + "%");
      this.glow.style.setProperty("--lg-y", (e.clientY - b.top) / b.height * 100 + "%");
      const out = (d, half) => Math.sign(d) * Math.max(0, Math.abs(d) - half * 0.4);
      const shift = ((_a = this.motion) == null ? void 0 : _a.offset) ?? 1;
      this.x.to = soft(out(dx, b.width / 2), 10) * shift;
      this.y.to = soft(out(dy, b.height / 2), 10) * shift;
      this.runButton(e, e.type === "pointerdown");
    };
    this.lift = (e) => {
      if (e.pointerId !== this.id) return;
      this.press.to = this.x.to = this.y.to = 0;
      this.unhook();
      this.runButton(e, true);
    };
    el.addEventListener("pointerdown", this.down);
  }
  // A coloured button is a colour first and glass second: it keeps its background whole.
  thin([r, g, b, a]) {
    this.solid = a > 0.5 && Math.max(r, g, b) - Math.min(r, g, b) > 45;
    return this.solid ? `rgba(${r},${g},${b},${a})` : super.thin([r, g, b, a]);
  }
  get covers() {
    return this.full === 1 || this.solid && this.full > 0.99;
  }
  paint() {
    this.solid = false;
    super.paint();
    if (!this.tint.style.background && this.tone === "dark") this.tint.style.background = "linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,.08))";
  }
  looks(tone, tint) {
    return { bezel: 12, depth: 14, gap: 6, ...looks[this.solid || tint > 0.75 && tone === "dark" ? "solid" : tone] };
  }
  unhook() {
    removeEventListener("pointermove", this.move);
    removeEventListener("pointerup", this.lift);
    removeEventListener("pointercancel", this.lift);
  }
  tick(dt) {
    const { press: press2, x, y, el } = this, held = press2.to;
    const m = this.motion;
    press2.step(dt, held ? (m == null ? void 0 : m.pressSpeed) ?? 26 : (m == null ? void 0 : m.releaseSpeed) ?? 17, held ? (m == null ? void 0 : m.pressDamping) ?? 0.7 : (m == null ? void 0 : m.releaseDamping) ?? 0.5);
    x.step(dt, 20, held ? 0.9 : 0.5);
    y.step(dt, 20, held ? 0.9 : 0.5);
    const done2 = press2.still(2e-3) && x.still() && y.still();
    if (done2) [press2, x, y].forEach((s) => s.jump(s.to));
    this.glow.style.opacity = Math.max(0, Math.min(1, press2.x)).toFixed(3);
    if (!calm()) {
      const w = this.layoutW || el.offsetWidth, h = this.layoutH || el.offsetHeight, swell = 1 + Math.min(0.2, 20 / w) * ((m == null ? void 0 : m.gain) ?? 1) * press2.x;
      const sx = swell + (Math.abs(x.x) * 0.9 - Math.abs(y.x) * 0.35) / w, sy = swell + (Math.abs(y.x) * 0.9 - Math.abs(x.x) * 0.35) / h;
      this.push = done2 && !held ? null : [x.x, y.x, sx, sy];
      this.pose();
    }
    return !done2;
  }
  destroy() {
    this.stopButton();
    stop(this);
    this.unhook();
    this.el.removeEventListener("pointerdown", this.down);
    this.el.classList.remove("lg-button");
    super.destroy();
  }
};
Object.assign(Button.prototype, motion);

// src/clear.js
var Clear = class extends Button {
  constructor(el, options = {}) {
    super(el, options);
    el.classList.add("lg-clear");
  }
  /** Only what can be pressed behaves like a button; around other things it is just glass. */
  get quiet() {
    return !this.el.matches("button,a,label,summary,[role=button],[tabindex]");
  }
  thin([r, g, b, a]) {
    return `rgba(${r},${g},${b},${Math.min(a, 0.06)})`;
  }
  paint() {
    this.solid = false;
    Pane.prototype.paint.call(this);
  }
  // Everything follows from its size, so `scale` has nothing left to do here.
  get grows() {
    return [];
  }
  looks() {
    const s = Math.min(this.pane.offsetWidth, this.pane.offsetHeight) || 60;
    return { profile: "soft", bezel: s * 0.24, depth: s * 0.3, gap: s * 0.08, blur: Math.max(1, s * 0.015), saturate: 1.1, bright: 1.25, rainbow: 0.7, shine: 0.42, side: 0.3, back: 1, light: 325, rim: 0.9, shade: 0.1, glow: 0 };
  }
  destroy() {
    this.el.classList.remove("lg-clear");
    super.destroy();
  }
};

// src/letters.js
var bead = { blur: 0.8, bezel: 0, depth: 26, gap: 8, profile: "drop", saturate: 1.3, rainbow: 1.6, light: 340, shade: 0.3, shine: 1.15, rim: 1.4 };
var JOINED = /[֐-ࣿऀ-෿฀-໿က-႟יִ-﻿]/;
function drawText(el, x, left, top, k) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
  const put = (s, px2, py) => {
    x.save();
    x.translate(px2, py);
    x.transform(1, 5e-4, 0, 1, 0, 0);
    x.fillText(s, 0, 0);
    x.restore();
  };
  for (let n2; n2 = walk.nextNode(); ) {
    const host = n2.parentElement;
    if (!n2.data.trim() || host.closest(".lg-pane")) continue;
    const cs = getComputedStyle(host);
    if (cs.visibility === "hidden") continue;
    x.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * k}px ${cs.fontFamily}`;
    x.textBaseline = "alphabetic";
    x.textAlign = "left";
    x.direction = "ltr";
    const text = cs.textTransform === "uppercase" ? n2.data.toUpperCase() : cs.textTransform === "lowercase" ? n2.data.toLowerCase() : n2.data;
    const m = x.measureText("Hg"), up = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent * 1.2, down2 = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent * 1.2;
    const parts = JOINED.test(text) ? /\S+/g : /\S/gu;
    for (let p; p = parts.exec(text); ) {
      range.setStart(n2, p.index);
      range.setEnd(n2, p.index + p[0].length);
      const r = range.getBoundingClientRect();
      if (!r.width) continue;
      const mid2 = (r.top + r.height / 2 - top) * k;
      if (parts.source === "\\S+" && cs.direction === "rtl") {
        x.direction = "rtl";
        x.textAlign = "right";
        put(p[0], (r.right - left) * k, mid2 + (up - down2) / 2);
      } else put(p[0], (r.left - left) * k, mid2 + (up - down2) / 2);
    }
  }
}
var Letters = class extends Pane {
  constructor(el, options = {}) {
    var _a;
    super(el, options);
    const again2 = (ms2) => {
      clearTimeout(this.soon);
      this.soon = setTimeout(() => !this.dead && this.refresh(true), ms2);
    }, fonts = document.fonts;
    const here = new Set(fonts && [...fonts].filter((f2) => f2.status === "loaded"));
    this.font = (e) => {
      const own2 = getComputedStyle(el).fontFamily;
      if ((e.fontfaces || []).some((f2) => !here.has(f2) && own2.includes(f2.family.replace(/["']/g, "")))) again2(0);
    };
    (_a = fonts == null ? void 0 : fonts.addEventListener) == null ? void 0 : _a.call(fonts, "loadingdone", this.font);
    if (fonts && fonts.status !== "loaded") fonts.ready.then(() => again2(0));
    this.words = new MutationObserver((l) => {
      if (l.some((m) => !this.pane.contains(m.target))) again2(60);
    });
    this.words.observe(el, { subtree: true, characterData: true, childList: true });
  }
  get simple() {
    return false;
  }
  build() {
    super.build();
    this.el.classList.add("lg-letters");
    this.light.remove();
    this.light = this.pic = make("lg-pic", this.pane, "canvas");
    this.cast = make("lg-pic", null, "canvas");
    this.pane.prepend(this.cast);
  }
  paint() {
    this.look = bead;
    this.tint.style.background = this.own.tint || getComputedStyle(this.el).getPropertyValue("--glass-tint").trim() || "";
  }
  box() {
    const size = parseFloat(getComputedStyle(this.el).fontSize), out = Math.ceil(size * 0.3);
    this.pane.style.inset = -out + "px";
    return { w: this.pane.offsetWidth, h: this.pane.offsetHeight, r: 0, size };
  }
  resized() {
    clearTimeout(this.later);
    this.later = setTimeout(() => this.refresh(), 60);
  }
  /** The text as a picture, and for every pixel of it the distance to the nearest edge. In portions, see portions.js. */
  *outline(b, o, k) {
    const W = Math.round(b.w * k), H = Math.round(b.h * k);
    const c = canvas(W, H), x = c.getContext("2d", { willReadFrequently: true }), r = this.pane.getBoundingClientRect(), s = r.width / b.w || 1;
    x.fillStyle = "#000";
    if (s === 1) drawText(this.el, x, r.left, r.top, k);
    else {
      x.save();
      x.scale(1 / s, 1 / s);
      drawText(this.el, x, r.left, r.top, k);
      x.restore();
    }
    yield;
    const img = x.getImageData(0, 0, W, H), px2 = img.data, alpha = new Uint8ClampedArray(W * H);
    for (let i = 0; i < alpha.length; i++) alpha[i] = px2[i * 4 + 3];
    const wide = (o.round ?? b.size * 0.0235) * k, round4 = Math.sqrt(wide * wide + 0.25) - 0.5;
    let a = alpha;
    if (round4 >= 0.4) {
      a = yield* smooth(alpha, W, H, round4);
      const hard = Math.max(1, round4 * 0.9);
      for (let i = 0; i < a.length; i++) {
        alpha[i] = (a[i] - 127.5) * hard + 127.5;
        px2[i * 4 + 3] = alpha[i];
      }
      x.putImageData(img, 0, 0);
    }
    yield;
    const far = yield* outlineField(a, W, H), d = new Float32Array(far.length);
    let deep = 0;
    for (let i = 0; i < d.length; i++) {
      const v = far[i] /= k;
      if (v > 0) {
        d[i] = v;
        if (v > deep) deep = v;
      }
    }
    const opt = { ...o, bezel: o.bezel > 0 ? Math.min(o.bezel, deep) : Math.max(2, deep) };
    const soft2 = yield* smooth(d, W, H, Math.max(1, opt.bezel * 0.16 * k));
    return { c, far, d, soft: soft2, alpha, W, H, k, opt };
  }
  bend(b, o, dpr2) {
    const { c, d, soft: soft2, W, H, k, opt } = this.shapeOf = run(this.outline(b, o, Math.min(2, dpr2, Math.sqrt(24e5 / (b.w * b.h)))));
    this.opt = opt;
    this.throwShadow(c, b, k);
    const mask = `url(${c.toDataURL()}) 0 0/100% 100% no-repeat`;
    for (const e of [this.view, this.tint]) {
      e.style.webkitMask = mask;
      e.style.mask = mask;
    }
    if (config.engine === "none") return;
    this.lens ||= new Lens();
    this.pad = 0;
    this.lens.set(fieldBend(d, soft2, W, H, k, opt), b.w, b.h, { turn: o.rainbow ? fieldTurn(d, soft2, W, H, k, opt.bezel * 0.5) : null, blur: config.engine === "copy" ? o.blur : null });
  }
  /** A soft shadow around the letters only: under them it would dirty the glass. */
  throwShadow(letters, b, k) {
    const s = this.cast, x = s.getContext("2d"), W = s.width = letters.width, H = s.height = letters.height;
    x.shadowColor = "rgba(0,0,0,.42)";
    x.shadowBlur = b.size * 0.085 * k;
    x.shadowOffsetX = W + 99;
    x.shadowOffsetY = b.size * 0.028 * k;
    x.drawImage(letters, -W - 99, 0);
    x.shadowColor = "transparent";
    x.globalCompositeOperation = "destination-out";
    x.drawImage(letters, 0, 0);
  }
  shine() {
    const { d, soft: soft2, alpha, W, H, k } = this.shapeOf;
    this.pic.width = W;
    this.pic.height = H;
    fieldLight(this.pic.getContext("2d"), d, soft2, alpha, W, H, k, this.opt);
  }
  refresh(force) {
    const b = this.box();
    if (!force && this.b && this.b.w === b.w && this.b.h === b.h && this.b.size === b.size && !this.touched) {
      this.o = this.resolve();
      this.apply(this.o);
      return this;
    }
    this.touched = false;
    return super.refresh(true);
  }
  set(o) {
    this.touched = Object.keys(o || {}).some((k) => k !== "amount");
    return super.set(o);
  }
  frost(f2) {
    return config.engine === "live" ? f2 : { ...f2, blur: 5 };
  }
  destroy() {
    var _a, _b;
    this.words.disconnect();
    (_b = (_a = document.fonts) == null ? void 0 : _a.removeEventListener) == null ? void 0 : _b.call(_a, "loadingdone", this.font);
    clearTimeout(this.soon);
    this.el.classList.remove("lg-letters");
    super.destroy();
  }
};

// src/beads.js
var TICK = 1 / 120;
var clamp4 = (v, a, b) => Math.max(a, Math.min(b, v));
function* cutUp(depth, w, h, deep) {
  const gap = deep * 1.95, soft2 = 10 / (gap * gap), step = Math.max(1, deep / 7), edge = gap * 2, across2 = Math.ceil(w / edge) + 2, cells = /* @__PURE__ */ new Map(), seeds = [];
  const near = (x, y, fn) => {
    var _a;
    const c = Math.floor(x / edge), r = Math.floor(y / edge);
    for (let j = r - 1; j <= r + 1; j++) for (let i = c - 1; i <= c + 1; i++) (_a = cells.get(j * across2 + i)) == null ? void 0 : _a.forEach(fn);
  };
  const spots = [], noise = random(7);
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
    const d = depth(x, y);
    if (d > deep * 0.22) spots.push([x, y, Math.round(d / deep * 5) + noise()]);
  }
  yield;
  spots.sort((a, b) => b[2] - a[2]);
  yield;
  for (const [x, y] of spots) {
    const own2 = gap * (0.5 + 0.95 * noise());
    let free = true;
    near(x, y, (s2) => {
      if ((s2.x - x) ** 2 + (s2.y - y) ** 2 < own2 * own2) free = false;
    });
    if (!free) continue;
    const s = { x, y, r: 0, reach: 0 }, key = Math.floor(y / edge) * across2 + Math.floor(x / edge);
    seeds.push(s);
    if (cells.has(key)) cells.get(key).push(s);
    else cells.set(key, [s]);
  }
  const every = Math.max(1, deep / 9), W = Math.max(2, Math.ceil(w / every)), H = Math.max(2, Math.ceil(h / every)), sx = w / W, sy = h / H, sum = new Float32Array(W * H), far = new Float64Array(seeds.length);
  const hoods = /* @__PURE__ */ new Map(), hood = (x, y) => {
    const key = Math.floor(y / edge) * across2 + Math.floor(x / edge);
    let l = hoods.get(key);
    if (!l) {
      l = [];
      near(x, y, (s) => l.push(s));
      hoods.set(key, l);
    }
    return l;
  };
  for (let j = 0, n2 = 0; j < H; j++) {
    if (!(j & 7)) yield;
    const y = (j + 0.5) * sy;
    let list = null, until2 = -1;
    for (let i = 0; i < W; i++, n2++) {
      const x = (i + 0.5) * sx, d = depth(x, y);
      if (d < -deep * 2.6) continue;
      if (x >= until2) {
        list = hood(x, y);
        until2 = (Math.floor(x / edge) + 1) * edge;
      }
      const m = list.length;
      if (!m) continue;
      const c = Math.min(1, Math.max(0, d / deep)), own2 = soft2 * Math.max(0.3, Math.sqrt(c / (2 - c)));
      let best = Infinity, all3 = 0;
      for (let k = 0; k < m; k++) {
        const s = list[k], q = (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y);
        far[k] = q;
        if (q < best) best = q;
      }
      for (let k = 0; k < m; k++) {
        const a = own2 * (far[k] - best);
        all3 += far[k] = a > 40 ? 0 : Math.exp(-a);
      }
      sum[n2] = Math.log(all3) - own2 * best;
      if (d > 0) for (let k = 0; k < m; k++) {
        const share = far[k] / all3;
        if (share < 1e-6) continue;
        const s = list[k];
        s.r += share * sx * sy;
        if (share > 0.03) s.reach = Math.max(s.reach, Math.hypot(s.x - x, s.y - y));
      }
    }
  }
  for (const [n2, s] of seeds.entries()) {
    if (!(n2 & 31)) yield;
    s.r = Math.sqrt(s.r / Math.PI);
    s.next = seeds.flatMap((o, i) => o !== s && Math.hypot(o.x - s.x, o.y - s.y) < gap * 1.7 && [0.3, 0.5, 0.7].every((t) => depth(s.x + (o.x - s.x) * t, s.y + (o.y - s.y) * t) > deep * 0.3) ? [i] : []);
  }
  return { seeds, soft: soft2, sum, W, H };
}
function random(a) {
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var Beads = class {
  /** `size` is the height of the letters, every speed is measured in it. `room`: { x, y, w, h }, where they may roll. */
  constructor(seeds, size, room2) {
    this.size = size;
    this.room = room2;
    this.dice = random(99);
    this.loose = [];
    this.home = [];
    this.list = seeds.map((s) => ({ ...s, hx: s.x, hy: s.y, vx: 0, vy: 0, m: 0, mv: 0, a: 0, av: 0, b: 0, bv: 0, out: false, still: true, age: 0, wait: 0, call: 1, turn: this.dice() * 1.4 - 0.7 }));
  }
  loosen(b, wait2) {
    if (!b.out) this.loose.push(b);
    b.out = true;
    b.still = false;
    b.age = 0;
    b.call = 0;
    b.wait = wait2 ?? 0.65 + 0.8 * this.dice();
  }
  /** Something sweeps from (x0, y0) to (x1, y1), at (vx, vy) px/s, and takes along what it meets. */
  sweep(x0, y0, x1, y1, vx, vy, reach) {
    const { size, dice } = this, dx = x1 - x0, dy = y1 - y0, long = dx * dx + dy * dy || 1e-6, speed2 = Math.hypot(vx, vy);
    if (speed2 < size * 0.3) return;
    for (const b of this.list) {
      const t = clamp4(((b.x - x0) * dx + (b.y - y0) * dy) / long, 0, 1), nx = b.x - x0 - dx * t, ny = b.y - y0 - dy * t, d = Math.hypot(nx, ny) || 1e-6, lim = reach + b.r * 0.6;
      if (d > lim * 2) continue;
      if (d > lim) {
        if (!b.out) {
          b.mv += 0.5 * (2 - d / lim);
          b.still = false;
        }
        continue;
      }
      const push = Math.min(size * 4.6, speed2 * 0.6 + size * 0.7) * (1.1 - 0.6 * d / lim) * (0.7 + 0.6 * dice()), side = dice() - 0.5;
      const ux = vx / speed2 * 0.9 + nx / d * 0.75 - vy / speed2 * side, uy = vy / speed2 * 0.9 + ny / d * 0.75 + vx / speed2 * side, u = Math.hypot(ux, uy) || 1;
      b.vx += (ux / u * push - b.vx) * 0.65;
      b.vy += (uy / u * push - b.vy) * 0.65;
      this.loosen(b);
    }
  }
  /** A tap: everything within `reach` flies apart. */
  burst(x, y, reach, speed2) {
    for (const b of this.list) {
      const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy) || 1e-6;
      if (d > reach) continue;
      const v = speed2 * (1 - d / reach) ** 0.6 * (0.45 + 0.9 * this.dice()), t = Math.atan2(dy, dx) + (this.dice() - 0.5) * 0.9;
      b.vx += Math.cos(t) * v;
      b.vy += Math.sin(t) * v;
      this.loosen(b);
    }
  }
  /** Starts with everything spread out, on its way home. */
  scatter() {
    const { room: room2, size, dice } = this, w = Math.max(...this.list.map((b) => b.hx));
    for (const b of this.list) {
      const t = dice() * Math.PI * 2, far = size * (0.5 + 0.9 * dice());
      b.x = clamp4(b.hx + Math.cos(t) * far, room2.x + b.r, room2.x + room2.w - b.r);
      b.y = clamp4(b.hy + Math.sin(t) * far, room2.y + b.r, room2.y + room2.h - b.r);
      b.vx = b.vy = 0;
      b.m = 1;
      b.mv = 0;
      this.loosen(b, b.hx / w * 0.35 + 0.2 * dice());
    }
  }
  /** Moves everything on by dt seconds. Returns false once every bead is back in its place. */
  step(dt) {
    const n2 = Math.max(1, Math.ceil(dt / TICK - 1e-6));
    let busy = false;
    for (let i = 0; i < n2; i++) busy = this.tick(dt / n2);
    return busy;
  }
  tick(dt) {
    const { size, room: room2 } = this, loose = this.list.filter((b) => b.out && b.call < 1);
    let busy = false;
    for (let i = 0; i < loose.length; i++) for (let j = i + 1; j < loose.length; j++) this.meet(loose[i], loose[j], dt);
    for (const b of this.list) {
      let gone = 0;
      if (!b.out) {
        for (const i of b.next) if (this.list[i].out) gone++;
        if (gone) b.still = false;
      }
      if (b.still) continue;
      busy = true;
      const dx = b.hx - b.x, dy = b.hy - b.y, far = Math.hypot(dx, dy);
      if (b.out) {
        b.age += dt;
        const c = clamp4((b.age - b.wait) / 0.6, 0, 1);
        b.call = c * c * (3 - 2 * c);
        const roll = Math.exp(-1.7 * (1 - b.call) * dt);
        b.vx *= roll;
        b.vy *= roll;
        const v = Math.min(size * 4.2, far * 7.5), t = b.turn * Math.min(1, far / size), x = (dx * Math.cos(t) - dy * Math.sin(t)) / (far || 1), y = (dx * Math.sin(t) + dy * Math.cos(t)) / (far || 1), k = 1 - Math.exp(-11 * b.call * dt);
        b.vx += (x * v - b.vx) * k;
        b.vy += (y * v - b.vy) * k;
        if (b.call === 1 && far < b.r * 0.9) {
          b.out = false;
          this.home.push(b);
        }
        if (b.x < room2.x + b.r && b.vx < 0 || b.x > room2.x + room2.w - b.r && b.vx > 0) b.vx *= -0.5;
        if (b.y < room2.y + b.r && b.vy < 0 || b.y > room2.y + room2.h - b.r && b.vy > 0) b.vy *= -0.5;
      } else {
        b.vx += (dx * 190 - b.vx * 25) * dt;
        b.vy += (dy * 190 - b.vy * 25) * dt;
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      const to = b.out ? 1 : gone ? 0.72 * gone / b.next.length : 0, w = b.out ? 17 : 13;
      b.mv += ((to - b.m) * w * w - b.mv * w * (b.out ? 1 : 0.85)) * dt;
      b.m += b.mv * dt;
      const s = Math.hypot(b.vx, b.vy), e = Math.min(0.3, s / (size * 13)) * clamp4(b.m, 0, 1) / (s * s || 1);
      b.av += ((e * (b.vx * b.vx - b.vy * b.vy) - b.a) * 520 - b.av * 13) * dt;
      b.bv += ((e * 2 * b.vx * b.vy - b.b) * 520 - b.bv * 13) * dt;
      b.a = clamp4(b.a + b.av * dt, -0.45, 0.45);
      b.b = clamp4(b.b + b.bv * dt, -0.45, 0.45);
      if (!b.out && !gone && far < 0.04 && s < 1.5 && Math.abs(b.m) < 3e-3 && Math.abs(b.mv) < 0.05 && Math.abs(b.a) + Math.abs(b.b) < 3e-3) {
        b.still = true;
        b.x = b.hx;
        b.y = b.hy;
        b.vx = b.vy = b.m = b.mv = b.a = b.av = b.b = b.bv = 0;
      }
    }
    return busy;
  }
  /** Two drops side by side: they cling to each other, but there is no room for both in one place. */
  meet(p, q, dt) {
    const dx = q.x - p.x, dy = q.y - p.y, both = p.r + q.r, d = Math.hypot(dx, dy) || 1e-6, gap = d / both;
    if (gap > 1.3) return;
    const nx = dx / d, ny = dy / d, P = p.r * p.r, Q = q.r * q.r, free = (1 - p.call) * (1 - q.call), meet = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
    const f2 = (this.size * (gap < 0.92 ? (0.92 - gap) * 90 : (0.92 - gap) * 15) - meet * (gap < 1.05 ? 7 : 2)) * free * dt, a = f2 * Q / (P + Q), b = f2 * P / (P + Q);
    p.vx -= nx * a;
    p.vy -= ny * a;
    q.vx += nx * b;
    q.vy += ny * b;
    if (meet < 0 && gap < 1) {
      const s = meet / this.size * 14 * free * dt * 10, c2 = nx * nx - ny * ny, s2 = 2 * nx * ny;
      for (const o of [p, q]) {
        o.av += c2 * s;
        o.bv += s2 * s;
      }
    }
  }
};

// src/voice.js
var clamp5 = (v, a, b) => Math.max(a, Math.min(b, v));
var any2 = (a, b) => a + (b - a) * Math.random();
var Voice = class {
  constructor(word) {
    this.word = word;
    this.next = 0;
  }
  /** What has been scrolled out of sight is not heard either. */
  get near() {
    if (!(config.sound > 0)) return false;
    const p = this.at = this.word.pane.getBoundingClientRect();
    return p.width > 0 && p.bottom > 0 && p.top < innerHeight;
  }
  /** From the left of the window to the right. */
  side(x) {
    const p = this.at, { b0 } = this.word;
    return 0.7 * clamp5((p.left + x * p.width / b0.w) / innerWidth * 2 - 1, -1, 1);
  }
  drop(b, loud) {
    const { list } = this.word.beads, usual = list.reduce((n2, o) => n2 + o.r, 0) / list.length;
    play("drop", { loud: loud * any2(0.6, 1.1), pitch: clamp5(usual / b.r, 0.78, 1.5), pan: this.side(b.x) });
  }
  /** Somebody has struck the word. */
  struck() {
    const { beads } = this.word, { loose } = beads;
    beads.loose = [];
    if (!loose.length || !this.near) return;
    play("splash", { loud: 0.3 + 0.25 * Math.min(1, loose.length / 14), pitch: any2(0.92, 1.08), pan: this.side(loose.reduce((n2, b) => n2 + b.x, 0) / loose.length) });
    this.next = performance.now() + 420;
  }
  /** After every step. Drops are heard when they leave and, more softly, when they come home; in between the water trickles, the more the faster it moves. */
  step(dt) {
    const { beads, b0 } = this.word, { loose, home, list } = beads, some = loose.length ? loose : home, now = performance.now();
    beads.loose = [];
    beads.home = [];
    const drop = some.length > 0 && now > this.next, out = drop ? [] : list.filter((b) => b.out), haste = out.reduce((n2, b) => n2 + Math.min(1, Math.hypot(b.vx, b.vy) / b0.size), 0), trickle = Math.random() < Math.min(26, haste * 1.6) * dt;
    if (!(drop || trickle) || !this.near) return;
    if (drop) {
      this.drop(some[some.length >> 1], some === loose ? 0.3 : 0.2);
      this.next = now + (some === loose ? 80 : 125) * any2(0.7, 1.5);
    } else play("trickle", { loud: any2(0.05, 0.16), pan: this.side(out[Math.floor(Math.random() * out.length)].x) });
  }
};

// src/liquid.js
var MELT = [
  `${HEAD}layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in float c;
uniform vec4 area;out vec2 p;flat out vec4 va,vb;
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;p=a.zw+q*c;va=a;vb=b;gl_Position=vec4((p-area.xy)/area.zw*2.-1.,0,1);}`,
  `${HEAD}uniform sampler2D F,S;uniform vec2 size;uniform vec3 melt;in vec2 p;flat in vec4 va,vb;out vec4 o;
void main(){
  float k=melt.x,r=vb.x,m=vb.y;vec2 q=p-va.zw,x=(va.xy+q)/size;vec3 f=texture(F,x).xyz;
  float c=clamp(f.x/melt.z,0.,1.),l=f.x-(melt.y*max(.3,sqrt(c/(2.-c)))*dot(q,q)+texture(S,x).x)/k;if(m>1.)l=max(l,-1.5*r);
  vec2 u=q-vec2(vb.z*q.x+vb.w*q.y,vb.w*q.x-vb.z*q.y);float n=length(u);
  vec2 g=-u/max(r,n);
  o=vec4(mix(f.yz,g,m),1,clamp(m,0.,1.))*exp(k*clamp(mix(l,r-n,m),-70.,50.));
}`
];
var GLASS2 = [
  `${HEAD}void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`,
  `${HEAD}${LENS}uniform Glass lid;uniform vec4 wear;   // glass that lies over the letters, if there is any, its colour, its brightness, its frost
uniform sampler2D M,L,A,B;   // all beads together, the profile of the edge, the picture now and the one before
uniform vec4 view,area,pa,pb,lens,look,lamp,tint,torch;uniform vec3 rest,melt;uniform vec2 has;uniform float fade;
out vec4 o;
vec4 at(vec2 p){return texture(M,(p-area.xy)/area.zw);}
float deep(vec4 m){return log(max(m.z,1e-7))/melt.x;}
vec4 pic(vec2 p){
  vec4 a=texture(A,(p-pa.xy)/pa.zw,look.x)*has.x;
  return fade<1.?mix(texture(B,(p-pb.xy)/pb.zw,look.x)*has.y,a,fade):a;
}
float sq(float x){return x*x;}
void main(){
  float px=view.z,bezel=lens.x;vec2 p=view.xy+vec2(gl_FragCoord.x,view.w-gl_FragCoord.y)*px,to,aside;
  bool under=wear.x>0.&&through(lid,p,to,aside)>0.;if(under){p=to;px=max(px,wear.w);}
  // sky: where the light comes from. Near the hand it turns towards the hand, so every gleam slides along as the hand moves
  vec2 hand=torch.xy-p;float wide=rest.z*38.,near=torch.z*exp(-dot(hand,hand)/(wide*wide));
  vec2 sky=normalize(mix(vec2(lamp.y,-lamp.x),hand/(length(hand)+wide*.12),near)+1e-5);
  vec4 f=at(p);float d=deep(f),dark=rest.y/(1.+exp(-1.75*deep(at(p-vec2(0,rest.z*.66)))/rest.z));
  // behind a drop lies the light that it has gathered
  vec4 th=at(p+sky*bezel*.95);float own=clamp(th.w/max(th.z,1e-7),0.,1.),spot=smoothstep(.1,.95,deep(th)/bezel)*own*.6;
  vec3 gold=spot>.003?(pic(p).rgb*1.15+.22)*spot:vec3(0);
  if(d<-px){o=vec4(gold,dark*(1.-spot))*look.w;return;}
  float cover=clamp(d/px+.5,0.,1.),m=clamp(f.w/f.z,0.,1.);vec2 g=f.xy/f.z;float len=min(1.,length(g));vec2 n=len>1e-4?normalize(g):vec2(0);
  // how steep it is here, k: a letter has the profile of the edge, a drop is a dome
  vec2 h=texture(L,vec2(clamp(d/bezel,0.,1.)*(255./256.)+.5/256.,.5)).xy;
  float top_=sqrt(1.-len*len*.97),k=mix((d<bezel?h.y*lens.y/bezel:0.)*len,len/top_,m),v=sqrt(k*k+1.);
  // Snell's law, as in optics.js. Through a drop the page is seen small and upside down
  float a=atan(k),b=asin(sin(a)/lens.w),bend=mix(h.x*lens.y+lens.z,bezel*(.8*top_+3.2),m)*tan(a-b);
  float t=clamp((d/(bezel*.5)-.68)/.32,0.,1.);vec2 q=p+n*bend,r=vec2(n.y,-n.x)*look.z*(1.-t*t*(3.-2.*t));
  vec4 c=pic(q);if(look.z>.05)c.rb=vec2(pic(q-r).r,pic(q+r).b);
  c.rgb=mix(vec3(dot(c.rgb,vec3(.213,.715,.072))),c.rgb,look.y);
  c=mix(c,vec4(tint.rgb,1),tint.a);
  // what the surface mirrors: e to the lamp, s across
  float lit=-dot(n,sky),tip=2.*k/(v*v),e=tip*lit,s=tip*dot(n,vec2(sky.y,-sky.x)),side=lit*mix(tip,len,m);
  // a drop is dark towards the lamp and glows on the other side, where the light leaves it
  c.rgb*=1.-.5*m*smoothstep(0.,1.,side);
  c.rgb+=c.rgb*(1.6-c.rgb)*.9*mix(.22,1.,m)*smoothstep(.05,.95,-side);
  // thin as a soap bubble: the colours follow the slope. They travel with a drop, and on a letter they come and go with the hand
  vec3 film=cos(6.2832*(vec3(0,.33,.67)+.9*len+.2*lit+dot(p,vec2(.8,.5))*.035/rest.z));
  c.rgb+=film*(.1*m+.18*near*torch.w*(1.-m))*len*len;
  // the lamp: a line on the edge and a gleam on the slope
  float far=max(0.,-lit),top=max(0.,lit),mm=1.7741,z=1.5736/mm;
  float line=exp(-sq((d/lamp.w-.6)/.62))*(.1+.9*pow(top,2.4)+.66*pow(far,2.6));
  float soft=.4*max(0.,pow(max(0.,(k*lit*.8192+1.5736)/(v*mm)),26.)-pow(z,26.))+.22*max(0.,pow(max(0.,(-k*lit*.8192+1.5736)/(v*mm)),34.)-pow(z,34.));
  // the lamp itself, mirrored small and sharp
  float pane=smoothstep(0.,.06,.15-abs(e-.66))*smoothstep(0.,.1,.24-abs(s))*step(k,1.);
  float white=min(1.,(line+(d<bezel?soft:0.))*lamp.z*(1.+.8*near)+pane*mix(.25,.95,m)),black=.5*rest.x*exp(-sq(max(d,0.)/.8))+.32*rest.x*exp(-max(d,0.)/(bezel*.3));
  float w=white+black*(1.-white);
  c=vec4(c.rgb*(1.-w)+white,c.a*(1.-w)+w)*cover;
  o=vec4(c.rgb+gold*(1.-cover),c.a+dark*(1.-cover))*look.w;
  if(under)o.rgb=min(max(mix(vec3(dot(o.rgb,vec3(.213,.715,.072))),o.rgb,wear.y),0.)*wear.z,o.a);
}`
];
var Wet = class extends Shader {
  constructor(canvas2) {
    super(canvas2);
    this.start();
  }
  start() {
    super.start();
    const { gl } = this;
    if (!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) throw new Error("liquid-glass: no float targets");
    this.melt = this.program(MELT, ["F", "S"]);
    this.word = this.program(GLASS2, ["M", "L", "A", "B", "T"]);
    this.blank(this.tex.C = { unit: this.units++ });
    this.target = gl.createFramebuffer();
    this.sized = "";
    this.vao = gl.createVertexArray();
    gl.bindVertexArray(this.vao);
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    [[4, 0], [4, 16], [1, 32]].forEach(([n2, at], i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n2, gl.FLOAT, false, 36, at);
      gl.vertexAttribDivisor(i, 1);
    });
  }
  /** The picture in use becomes the previous one, the one that was taken in beside them is used, and the oldest is thrown away. */
  turn() {
    const { gl, tex: { A, B, C } } = this;
    [A.id, B.id, C.id] = [C.id, A.id, B.id];
    for (const t of [A, B]) {
      gl.activeTexture(gl.TEXTURE0 + t.unit);
      gl.bindTexture(gl.TEXTURE_2D, t.id);
    }
    this.blank(C);
  }
  /** rows: 9 numbers for every bead. W, H: how finely the beads are added up. lid: the glass that lies over them. */
  draw(rows, values, W, H, lid) {
    const { gl, canvas: c, melt, word, tex: { M } } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.target);
    if (this.sized !== W + "x" + H) {
      this.sized = W + "x" + H;
      this.floats("M", W, H, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, M.id, 0);
    }
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(melt.p);
    this.set(melt, values);
    gl.bufferData(gl.ARRAY_BUFFER, rows, gl.DYNAMIC_DRAW);
    gl.activeTexture(gl.TEXTURE0 + M.unit);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, rows.length / 9);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, M.id);
    gl.viewport(0, 0, c.width, c.height);
    gl.useProgram(word.p);
    this.set(word, values);
    if (lid) this.glass(word, "lid", lid);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
};
var Liquid = class extends Letters {
  build() {
    super.build();
    const c = this.canvas = make("lg-wet", null, "canvas");
    this.off = [];
    this.voice = new Voice(this);
    this.torch = { x: 0, y: 0, near: 0, fast: 0, at: null, here: 0, run: -1, due: false };
    this.fade = 1;
    this.sharp = 1;
    this.late = 0;
    try {
      this.wet = new Wet(c);
    } catch {
      this.wet = null;
      return;
    }
    this.pane.appendChild(c);
    this.on(c, "webglcontextlost", (e) => e.preventDefault());
    this.on(c, "webglcontextrestored", () => {
      var _a;
      (_a = this.coming) == null ? void 0 : _a.off();
      this.wet.start();
      this.taken = this.asked = this.coming = this.beads = null;
      float.delete(this);
      this.refresh(true);
    });
    this.wire();
  }
  on(t, n2, f2, o) {
    t.addEventListener(n2, f2, o);
    this.off.push(() => t.removeEventListener(n2, f2, o));
  }
  /** The picture behind the letters, if there is one a shader can read. */
  get picture() {
    const s = this.wet && !this.blind && sourceOf(this.el, this.own.source);
    return s && PICTURES[s.tagName] ? s : null;
  }
  bend(b, o, dpr2) {
    var _a;
    const source = this.picture, wet = this.wet && !!source;
    (_a = this.halt) == null ? void 0 : _a.call(this);
    this.halt = null;
    this.flows = wet;
    for (const e of [this.view, this.tint, this.pic, this.cast]) e.style.display = wet ? "none" : "";
    this.canvas.style.display = wet ? "" : "none";
    this.el.classList.toggle("lg-liquid", wet);
    this.el.classList.toggle("lg-letters", !wet || !!this.beads || !!this.due);
    if (wet) {
      this.halt = inPortions(this.cutting(b, o, dpr2));
      return;
    }
    this.beads = this.due = null;
    float.delete(this);
    super.bend(b, o, dpr2);
  }
  /** Cuts the word into beads. What is on the screen stays as it is until the new ones are ready: first the plain text, later the old word. */
  *cutting(b, o, dpr2) {
    var _a, _b;
    if (config.engine === "copy") (_b = (_a = this.picture) == null ? void 0 : _a.decode) == null ? void 0 : _b.call(_a).catch(() => {
    });
    const k = Math.min(2, dpr2, 140 / b.size, Math.sqrt(9e5 / (b.w * b.h))), { W, H, far, soft: soft2, opt: { bezel } } = yield* this.outline(b, o, k), data = new Float32Array(W * H * 4);
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
      if (!x && !(y & 31)) yield;
      data[i * 4] = far[i];
      data[i * 4 + 1] = (soft2[x < W - 1 ? i + 1 : i] - soft2[x ? i - 1 : i]) * k / 2;
      data[i * 4 + 2] = (soft2[y < H - 1 ? i + W : i] - soft2[y ? i - W : i]) * k / 2;
    }
    const cut2 = yield* cutUp((x, y) => far[Math.min(H - 1, Math.floor(y * k)) * W + Math.min(W - 1, Math.floor(x * k))], b.w, b.h, bezel);
    const sum = new Float32Array(cut2.sum.length * 4);
    cut2.sum.forEach((v, i) => {
      sum[i * 4] = v;
    });
    const h = profiles[o.profile] || profiles.drop, table3 = new Float32Array(1024), e = 1e-3;
    for (let i = 0; i < 256; i++) {
      const t = Math.min(1 - e, Math.max(e, i / 255));
      table3[i * 4] = h(i / 255);
      table3[i * 4 + 1] = (h(t + e) - h(t - e)) / (2 * e);
    }
    yield;
    const { wet } = this, give2 = () => {
      wet.floats("F", W, H, data);
      wet.floats("S", cut2.W, cut2.H, sum);
      wet.floats("L", 256, 1, table3);
    };
    const beads = new Beads(cut2.seeds, b.size, { x: 0, y: 0, w: b.w, h: b.h }), fresh = !this.beads;
    if (fresh) {
      give2();
      yield true;
      if (config.engine === "copy") {
        this.hand(this.picture);
        yield true;
      }
      this.b0 = b;
      this.place(true, beads);
      yield true;
    }
    const source = this.picture;
    if (!source) {
      this.refresh(true);
      return;
    }
    this.halt = null;
    this.opt = { ...this.o, bezel };
    this.b0 = b;
    this.cut = cut2;
    this.beads = beads;
    const xs = this.beads.list.map((o2) => o2.hx), ys = this.beads.list.map((o2) => o2.hy);
    this.ink = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
    if (!fresh) give2();
    this.place(true);
    this.take(source);
    if (this.blind) return;
    this.el.classList.add("lg-letters");
    float.add(this);
    const then = this.due;
    this.due = null;
    if (then) then();
    else this.draw();
  }
  shine(...a) {
    if (!this.flows) super.shine(...a);
  }
  paint() {
    super.paint();
    this.dye = null;
  }
  apply(o) {
    if (!this.flows) return super.apply(o);
    if (this.beads) {
      this.opt = { ...o, bezel: this.opt.bezel };
      this.swap();
      this.draw();
    }
  }
  /** Has another picture taken the place of the one behind the letters? */
  swap() {
    const s = this.picture;
    if (s && s !== this.source) {
      this.take(s);
      this.place(true);
    }
  }
  /** The canvas is larger than the text, so there is room to roll about, but no larger than the picture. */
  place(force, beads = this.beads) {
    const s = this.picture;
    if (!s || !beads) return;
    const b = this.b0, p = this.pane.getBoundingClientRect(), r = s.getBoundingClientRect(), k = p.width / b.w || 1, room2 = b.size * 2.4;
    const box = { x: (r.left - p.left) / k, y: (r.top - p.top) / k, w: r.width / k, h: r.height / k }, was = this.over;
    if (!force && was && ["x", "y", "w", "h"].every((n2) => Math.abs(was[n2] - box[n2]) < 0.3)) return;
    this.over = box;
    const x = Math.floor(Math.max(-room2, Math.min(0, box.x))), y = Math.floor(Math.max(-room2, Math.min(0, box.y)));
    const w = Math.ceil(Math.min(b.w + room2, Math.max(b.w, box.x + box.w)) - x), h = Math.ceil(Math.min(b.h + room2, Math.max(b.h, box.y + box.h)) - y), was2 = this.area;
    if (force || !was2 || was2.x !== x || was2.y !== y || was2.w !== w || was2.h !== h) {
      const q = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(5e6 / (w * h))) * this.sharp, c = this.canvas, W = Math.round(w * q), H = Math.round(h * q);
      if (c.width !== W) c.width = W;
      if (c.height !== H) c.height = H;
      this.area = { x, y, w, h, q: c.width / w, m: Math.min(q, Math.sqrt(14e5 / (w * h))) };
      Object.assign(c.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
      Object.assign(beads.room, { x: Math.max(x, box.x), y: Math.max(y, box.y), w: Math.min(w, box.w), h: Math.min(h, box.h) });
    }
    if (!force) this.draw();
  }
  /** Takes the picture in; if another one was there, the new one fades in over it. */
  take(source) {
    var _a, _b, _c, _d, _e, _f, _g;
    if (this.source !== source) {
      (_a = this.source) == null ? void 0 : _a.removeEventListener("load", this.fresh);
      (_b = this.source) == null ? void 0 : _b.removeEventListener("loadeddata", this.fresh);
      (_c = this.reel) == null ? void 0 : _c.call(this);
      this.reel = this.lent = null;
      this.source = source;
      this.taken = null;
      this.fresh = () => {
        if (!this.dead) {
          this.take(this.source);
          this.draw();
        }
      };
      source.addEventListener("load", this.fresh);
      source.addEventListener("loadeddata", this.fresh);
      (_d = this.box2) == null ? void 0 : _d.disconnect();
      this.box2 = new ResizeObserver(() => this.place());
      this.box2.observe(source);
      (_e = this.nest) == null ? void 0 : _e.disconnect();
      this.nest = new MutationObserver(() => {
        if (!this.dead && this.beads) {
          this.swap();
          this.draw();
        }
      });
      if (source.parentNode) this.nest.observe(source.parentNode, { childList: true });
    }
    if (source.tagName === "VIDEO") {
      this.reel ||= follow(source, () => {
        if (this.dead || !this.beads) return;
        if (this.lent || !this.taken || source.readyState < 2) this.take(source);
        else this.wet.picture(source, true);
        if (!this.busy) this.draw();
      });
      const still = shownOf(source);
      if (!still || still !== source && this.lent === still) return;
      this.lent = still === source ? null : still;
    }
    const pic = this.lent || source, key = pic.currentSrc || pic.src || "canvas", [w, h] = PICTURES[pic.tagName](pic), film = pic.tagName === "VIDEO";
    let ok;
    if (!w || key === this.taken && pic.tagName === "IMG") return;
    if (pic.complete === false) return;
    const large = Math.max(w, h) > this.wet.most, it = ((_f = this.coming) == null ? void 0 : _f.key) === key ? this.coming : this.beside(pic) || this.taken && config.engine === "copy" && pic.decode ? this.bring(key, pic) : null;
    if (it && it.ok === void 0) {
      it.wanted = true;
      return;
    }
    try {
      ok = !!(it == null ? void 0 : it.ok) || !large && this.wet.picture(pic, film, this.wet.tex.C);
      if (!ok && !large && pic.decode) {
        this.tries = this.asked === key ? this.tries + 1 : 1;
        this.asked = key;
        if (this.tries < 7) {
          pic.decode().catch(() => {
          }).then(() => setTimeout(this.fresh, 40 * this.tries));
          return;
        }
      }
      ok ||= this.wet.picture(smaller(pic, w, h), film, this.wet.tex.C);
    } catch {
    }
    if (!ok) {
      this.blind = true;
      this.refresh(true);
      return;
    }
    (_g = this.coming) == null ? void 0 : _g.off();
    this.coming = null;
    this.wet.turn();
    if (this.taken || this.bare) {
      this.before = this.now;
      this.fade = 0;
      animate(this);
    }
    this.taken = key;
    this.asked = null;
    this.now = {};
    this.bare = false;
  }
  /**
   * Unpacking a large photo takes fifty milliseconds, and the page stands still meanwhile. Chromium does it beside the
   * page if it gets the file itself, which is in its cache by now. Safari and Firefox do it when they are asked to, and
   * hand the picture over quickly after that.
   */
  beside(pic) {
    return config.engine === "live" && !!window.createImageBitmap && pic.tagName === "IMG" && Math.max(...PICTURES.IMG(pic)) <= this.wet.most;
  }
  /** { ok }: undefined until it is there, false where that is not possible. */
  bring(key, pic) {
    var _a, _b;
    if (((_a = this.coming) == null ? void 0 : _a.key) === key) return this.coming;
    (_b = this.coming) == null ? void 0 : _b.off();
    const it = this.coming = { key };
    it.done = new Promise((end) => {
      it.off = () => {
        var _a2;
        (_a2 = it.halt) == null ? void 0 : _a2.call(it);
        end(false);
      };
      if (!this.beside(pic)) {
        pic.decode().catch(() => {
        }).then(() => end(false));
        return;
      }
      unpack(key).then((map) => {
        if (!map || this.coming !== it || this.dead) {
          map == null ? void 0 : map.close();
          end(false);
          return;
        }
        const { wet } = this;
        it.halt = inPortions((function* () {
          yield* wet.strips(map, "C");
          map.close();
          end(true);
        })(), 3);
      });
    }).then((ok) => {
      it.ok = ok;
      if (it.wanted && this.coming === it && !this.dead) this.fresh();
    });
    return it;
  }
  /** Gets the picture ready that will be behind the letters next, so that nothing has to wait once it is there. */
  async ahead(pic) {
    var _a;
    await ((_a = pic.decode) == null ? void 0 : _a.call(pic).catch(() => {
    }));
    if (!this.wet || this.dead || !pic.naturalWidth) return;
    const key = pic.currentSrc || pic.src;
    if (this.beside(pic)) {
      await this.bring(key, pic).done;
      return;
    }
    if (config.engine !== "copy") return;
    await bedAhead(pic);
    await new Promise((f2) => requestAnimationFrame(f2));
    this.hand(pic);
  }
  /** Hands it over now, for take() to find. */
  hand(pic) {
    var _a;
    if ((pic == null ? void 0 : pic.tagName) !== "IMG" || !pic.complete || !pic.naturalWidth || this.dead || this.blind) return;
    const key = pic.currentSrc || pic.src;
    if (((_a = this.coming) == null ? void 0 : _a.key) === key || this.taken === key || Math.max(...PICTURES.IMG(pic)) > this.wet.most) return;
    try {
      if (this.wet.picture(pic, false, this.wet.tex.C)) this.coming = { key, ok: true, off() {
      } };
    } catch {
    }
  }
  /** Is there anything to draw with yet? If not, it is asked again in the next frame. */
  get compiled() {
    let ok;
    try {
      ok = this.wet.ready;
    } catch {
      this.blind = true;
      this.refresh(true);
      return false;
    }
    if (!ok) this.wait ||= requestAnimationFrame(() => {
      this.wait = 0;
      this.draw();
    });
    return ok;
  }
  draw() {
    var _a, _b, _c, _d, _e;
    const { beads, wet, area: a, opt: o, over: over2, source: s } = this;
    if (!beads || this.dead || !this.compiled) return;
    if (config.engine === "copy") this.where = this.pane.getBoundingClientRect();
    this.bare ||= !this.now;
    const at = s && fitted(s, over2.w, over2.h, this.lent || s);
    if (this.now && at) this.now.box = [over2.x + at.x, over2.y + at.y, at.w, at.h];
    const { size } = this.b0, { list } = beads, { torch } = this, blur = size * 0.045, rows = ((_a = this.rows) == null ? void 0 : _a.length) === list.length * 9 ? this.rows : this.rows = new Float32Array(list.length * 9);
    list.forEach((b, i) => rows.set([b.hx, b.hy, b.x, b.y, b.r, b.m, b.a, b.b, Math.max(b.reach, b.r * 1.6) + blur * 3.4], i * 9));
    const r = o.light * Math.PI / 180, t = this.dye ||= rgba(getComputedStyle(this.tint).backgroundColor);
    wet.draw(rows, {
      area: [a.x, a.y, a.w, a.h],
      view: [a.x, a.y, 1 / a.q, this.canvas.height],
      size: [this.b0.w, this.b0.h],
      melt: [30 / size, this.cut.soft, o.bezel],
      pa: ((_b = this.now) == null ? void 0 : _b.box) || [0, 0, 1, 1],
      pb: ((_c = this.before) == null ? void 0 : _c.box) || [0, 0, 1, 1],
      has: [((_d = this.now) == null ? void 0 : _d.box) ? 1 : 0, ((_e = this.before) == null ? void 0 : _e.box) ? 1 : 0],
      fade: this.fade,
      lens: [o.bezel, o.depth, o.gap, o.ior],
      look: [Math.log2(1 + o.blur), o.saturate, o.rainbow, Math.max(0, Math.min(1, o.amount * (this.seen ?? 1)))],
      lamp: [Math.cos(r), Math.sin(r), o.shine, o.rim],
      tint: [t[0] / 255, t[1] / 255, t[2] / 255, t[3]],
      rest: [o.shade, 0.42, blur],
      torch: [torch.x, torch.y, torch.near, torch.fast],
      wear: this.lid ? [1, this.lid.saturate, this.lid.bright, this.lid.blur] : [0, 1, 1, 0]
    }, Math.round(a.w * a.m), Math.round(a.h * a.m), this.lid);
    spill(this);
  }
  /**
   * Safari and Firefox: other glass may pass over the letters, and what it shows of them they have to draw themselves.
   * list: all the glass on the same picture, see places() in bed.js, whose corner is at (left, top) in the window.
   * One piece has to do: the one that covers most of the word.
   */
  under(list, left, top) {
    if (!this.beads || !this.area) return;
    const p = this.pane.getBoundingClientRect(), k = p.width / this.b0.w || 1, { ink: i, area: a } = this;
    let lid = null, most = 0;
    for (const g of list) {
      if (!g.el) continue;
      const x = (g.x + left - p.left) / k, y = (g.y + top - p.top) / k, w = g.w * g.sx / k / 2, h = g.h * g.sy / k / 2;
      const on = (x0, y0, x1, y1) => Math.max(0, Math.min(x + w, x1) - Math.max(x - w, x0)) * Math.max(0, Math.min(y + h, y1) - Math.max(y - h, y0)), much = on(i.x0, i.y0, i.x1, i.y1) * 1e3 + on(a.x, a.y, a.x + a.w, a.y + a.h);
      if (much > most && above(g.el, this.el)) {
        most = much;
        lid = { ...g, x, y, sx: g.sx / k, sy: g.sy / k, blur: g.blur / k };
      }
    }
    const key = lid && [lid.x, lid.y, lid.sx * lid.w, lid.sy * lid.h, lid.k * 50, lid.saturate * 50, lid.bright * 50, lid.blur * 5].map((v) => Math.round(v * 20)).join();
    if (key === this.lying) return;
    this.lying = key;
    this.lid = lid;
    if (!this.busy) this.draw();
  }
  /** Is there any of this glass in that part of the window? */
  covers(f2) {
    const { where: p, b0: { w, size } } = this, k = p.width / w || 1;
    return this.beads.list.some((b) => {
      const r = (Math.max(b.reach, b.r * 1.6) + size * 0.12) * k, x = p.left + b.x * k, y = p.top + b.y * k;
      return x + r > f2.left && x - r < f2.right && y + r > f2.top && y - r < f2.bottom;
    });
  }
  /** Where drawing takes too long it gets coarser, and where that does not help the letters lie still. */
  keepUp() {
    const now = performance.now(), gap = now - this.then;
    this.then = now;
    this.late = Math.max(0, this.late + (gap > 150 ? 2 : gap > 45 ? 1 : -1));
    if (this.late < 16) return true;
    this.late = 0;
    if (gap < 150 && this.sharp > 0.55) {
      this.sharp *= 0.72;
      this.place(true);
      return true;
    }
    this.blind = true;
    this.refresh(true);
    return false;
  }
  /* ---- hands ---- */
  /** From the window to px of the text box. */
  point(e) {
    var _a;
    const p = this.pane.getBoundingClientRect(), k = p.width / (((_a = this.b0) == null ? void 0 : _a.w) || p.width) || 1;
    return { x: (e.clientX - p.left) / k, y: (e.clientY - p.top) / k };
  }
  wire() {
    const { el } = this, mine = ({ target: t }) => t instanceof Node && (t === this.source || el.contains(t) || t.contains(el));
    this.on(el, "pointerdown", (e) => {
      if (e.button || this.grip || !this.beads || calm()) return;
      this.grip = { id: e.pointerId, at: this.point(e), from: this.point(e), slow: e.pointerType === "touch" };
      if (this.grip.slow) this.grip.timer = setTimeout(() => {
        if (this.grip) {
          this.grip.slow = false;
          this.tap(this.grip.at);
        }
      }, 160);
      else {
        e.preventDefault();
        this.tap(this.grip.at);
      }
      el.dataset.lgHeld = "";
    });
    this.on(window, "pointermove", (e) => {
      var _a;
      const g = this.grip;
      if (!this.beads || calm() || (g ? e.pointerId !== g.id : e.pointerType === "touch")) return;
      const p = this.point(e);
      if (g) {
        g.at = p;
        if (Math.abs(p.x - g.from.x) > 6 && Math.abs(p.x - g.from.x) > Math.abs(p.y - g.from.y)) g.slow = false;
        if (g.slow) return;
      }
      if (!g && !mine(e)) {
        this.last = null;
        this.beckon(null);
        return;
      }
      this.beckon(p);
      if (this.last) {
        this.pass = { x: p.x, y: p.y, from: ((_a = this.pass) == null ? void 0 : _a.from) || this.last };
        animate(this);
      }
      this.last = p;
    }, { passive: true });
    const up = (e) => {
      const g = this.grip;
      if (!g || e.pointerId !== g.id) return;
      clearTimeout(g.timer);
      this.grip = null;
      delete el.dataset.lgHeld;
      if (e.pointerType === "touch") {
        this.last = null;
        this.beckon(null);
      }
      if (g.slow && e.type === "pointerup") this.tap(g.at);
    };
    this.on(window, "pointerup", up);
    this.on(window, "pointercancel", up);
    this.on(document, "pointerleave", () => {
      if (!this.grip) {
        this.last = null;
        this.beckon(null);
      }
    });
    this.on(el, "touchmove", (e) => {
      if (this.grip && !this.grip.slow && e.cancelable) e.preventDefault();
    }, { passive: false });
    this.on(window, "scroll", () => this.place(), { passive: true, capture: true });
  }
  tap({ x, y }) {
    this.splash(x, y);
  }
  /** The light turns towards the hand, and back to where it was once the hand has gone. */
  beckon(at) {
    const h = this.torch, { x0, x1, y0, y1 } = this.ink, far = this.b0.size * 2.2;
    if (at && (at.x < x0 - far || at.y < y0 - far || at.x > x1 + far || at.y > y1 + far)) at = null;
    if (!at && (!h.here || h.run >= 0)) return;
    if (at && h.near < 0.02) {
      h.x = at.x;
      h.y = at.y;
    }
    h.run = -1;
    h.here = at ? 1 : 0;
    if (at) h.at = at;
    animate(this);
  }
  /** Is it still on its way? */
  turning(dt) {
    const h = this.torch, { size } = this.b0, { x0, x1, y0, y1 } = this.ink, from = x0 - size * 0.6, way = x1 - x0 + size * 1.2;
    if (h.due && !this.beads.list.some((b) => b.out)) {
      h.due = false;
      if (!h.here) {
        h.run = 0;
        h.here = 1;
        h.near = 0;
        h.x = from;
        h.y = y0;
      }
    }
    if (h.run >= 0) {
      const t = h.run = Math.min(1, h.run + dt / 1.5);
      h.at = { x: from + way * t * t * (3 - 2 * t), y: y0 + (y1 - y0) * t };
      if (t === 1) {
        h.run = -1;
        h.here = 0;
      }
    }
    if (!h.at) return h.due;
    const dx = h.at.x - h.x, dy = h.at.y - h.y, k = 1 - Math.exp(-dt / 0.08);
    h.x += dx * k;
    h.y += dy * k;
    h.near += (h.here - h.near) * (1 - Math.exp(-dt / (h.here ? 0.12 : 0.22)));
    h.fast += (Math.min(1, Math.hypot(dx, dy) / size * 2.5) - h.fast) * (1 - Math.exp(-dt / 0.14));
    if (h.run >= 0 || Math.abs(h.here - h.near) > 0.01 || h.fast > 0.01 || Math.hypot(dx, dy) > 0.3) return true;
    h.near = h.here;
    h.fast = 0;
    h.at = null;
    return h.due;
  }
  /** Now, or as soon as the letters are ready for it. Where nothing can flow, or nobody wants it to, nothing happens. */
  when(fn) {
    if (this.flows && !calm()) {
      if (this.beads) fn();
      else this.due = fn;
    }
    return this;
  }
  /** The letters around (x, y), in px from the top left corner of the text, fly apart into drops. */
  splash(x, y, reach = 1.1, power = 5.2) {
    return this.when(() => {
      const s = this.b0.size;
      this.beads.burst(x, y, s * reach, s * power);
      this.torch.due = true;
      this.voice.struck();
      animate(this);
    });
  }
  /** The word starts as scattered drops and comes together. */
  gather() {
    this.el.classList.add("lg-letters");
    return this.when(() => {
      this.beads.scatter();
      this.torch.due = true;
      this.beads.loose = [];
      this.draw();
      animate(this);
    });
  }
  tick(dt) {
    const { beads, pass } = this;
    if (!beads || this.dead) return false;
    if (!this.compiled) return !!this.beads;
    if (!this.keepUp()) return false;
    if (pass) beads.sweep(pass.from.x, pass.from.y, pass.x, pass.y, (pass.x - pass.from.x) / dt, (pass.y - pass.from.y) / dt, this.b0.size * (this.grip ? 0.2 : 0.1));
    this.pass = null;
    if (this.fade < 1 && (this.fade = Math.min(1, this.fade + dt / 0.5)) === 1) this.wet.blank(this.wet.tex.B);
    if (beads.loose.length) this.torch.due = true;
    const more = [beads.step(dt), this.turning(dt)].includes(true);
    this.voice.step(dt);
    this.draw();
    this.busy = more || this.fade < 1;
    if (!this.busy) this.then = void 0;
    return this.busy;
  }
  destroy() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    stop(this);
    (_a = this.halt) == null ? void 0 : _a.call(this);
    float.delete(this);
    this.off.forEach((f2) => f2());
    (_b = this.box2) == null ? void 0 : _b.disconnect();
    (_c = this.nest) == null ? void 0 : _c.disconnect();
    (_d = this.coming) == null ? void 0 : _d.off();
    clearTimeout((_e = this.grip) == null ? void 0 : _e.timer);
    cancelAnimationFrame(this.wait);
    (_f = this.reel) == null ? void 0 : _f.call(this);
    (_g = this.source) == null ? void 0 : _g.removeEventListener("load", this.fresh);
    (_h = this.source) == null ? void 0 : _h.removeEventListener("loadeddata", this.fresh);
    (_j = (_i = this.wet) == null ? void 0 : _i.gl.getExtension("WEBGL_lose_context")) == null ? void 0 : _j.loseContext();
    this.el.classList.remove("lg-liquid");
    delete this.el.dataset.lgHeld;
    super.destroy();
  }
};

// src/melt.js
var mix2 = (a, b, t) => a + (b - a) * t;
var upto = (v) => Math.max(0, Math.min(1, v));
function away(px2, py, g, n2) {
  const hw = g.w / 2, hh = g.h / 2, r = Math.min(g.r, hw, hh), dx = px2 - g.x, dy = py - g.y, sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1, ex = Math.abs(dx) - hw + r, ey = Math.abs(dy) - hh + r;
  if (ex > 0 && ey > 0) {
    const l = Math.hypot(ex, ey) || 1;
    n2.x = sx * ex / l;
    n2.y = sy * ey / l;
    return l - r;
  }
  if (ex > ey) {
    n2.x = sx;
    n2.y = 0;
    return ex - r;
  }
  n2.x = 0;
  n2.y = sy;
  return ey - r;
}
var na = { x: 0, y: 0 };
var nb = { x: 0, y: 0 };
function joined(px2, py, a, b, soft2, n2) {
  const da = away(px2, py, a, na), db = away(px2, py, b, nb), t = soft2 > 0 ? Math.max(0, soft2 - Math.abs(da - db)) / soft2 : 0, part3 = da < db ? 1 - t / 2 : t / 2;
  n2.x = na.x * part3 + nb.x * (1 - part3);
  n2.y = na.y * part3 + nb.y * (1 - part3);
  return Math.min(da, db) - t * t * soft2 / 4;
}
function between(p, sag, lift, full, a, b) {
  const t = Math.max(0, p), q = Math.min(1, t), R = Math.min(a.w, a.h) / 2, down2 = b.y < a.y ? -1 : 1, left = 1 - 0.34 * q, small = 0.85 * R;
  const w = mix2(small, b.w, t), h = mix2(small, b.h, t), y = mix2(a.y, b.y, t), from = mix2(a.y, b.y, 0.37 * q);
  const hang = Math.min(sag * Math.abs(b.y - a.y), Math.max(0, h / 2 - (y - from) * down2));
  return [
    { x: mix2(a.x, b.x, t), y: y + hang * down2, w, h, r: b.r + full * Math.abs(hang) },
    { x: mix2(a.x, b.x, 0.37 * q), y: from + lift * R * down2, w: a.w * left, h: a.h * left, r: a.r * left },
    upto(t / 0.05) * R * mix2(1.2, 0.89, upto(t / 0.6))
  ];
}
var RAYS = 72;
var n = { x: 0, y: 0 };
function outline(a, b, soft2) {
  const far = Math.hypot(a.w, a.h) / 2 + Math.hypot(a.x - b.x, a.y - b.y) + Math.hypot(b.w, b.h) / 2 + soft2, list = [];
  for (let i = 0; i < RAYS; i++) {
    const t = i / RAYS * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    let d = far, x = a.x, y = a.y;
    for (let j = 0; j < 40; j++) {
      x = a.x + c * d;
      y = a.y + s * d;
      const e = joined(x, y, a, b, soft2, n);
      d -= Math.max(e, 0);
      if (e < 0.02 || d <= 0) break;
    }
    const l = Math.hypot(n.x, n.y) || 1;
    list.push([x, y, -n.y / l, n.x / l]);
  }
  return list;
}
var f = (v) => v.toFixed(2);
function trace(list, ox = 0, oy = 0, wide = 0) {
  if (wide) list = list.map(([x, y, tx, ty]) => [x + wide * ty, y, tx, ty]);
  let path = `M${f(list[0][0] + ox)} ${f(list[0][1] + oy)}`;
  for (let i = 0; i < list.length; i++) {
    const [x, y, tx, ty] = list[i], [X, Y, TX, TY] = list[(i + 1) % list.length], l = Math.hypot(X - x, Y - y), turn = Math.max(-0.95, Math.min(1, tx * TX + ty * TY)), k = l * 2 / (3 * (1 + Math.sqrt((1 + turn) / 2)));
    path += `C${f(x + tx * k + ox)} ${f(y + ty * k + oy)} ${f(X - TX * k + ox)} ${f(Y - TY * k + oy)} ${f(X + ox)} ${f(Y + oy)}`;
  }
  return path + "Z";
}
function round3(g, ox = 0, oy = 0) {
  const r = Math.min(g.r, g.w / 2, g.h / 2), x = g.x - g.w / 2 + ox, y = g.y - g.h / 2 + oy, w = f(g.w - 2 * r), h = f(g.h - 2 * r), R = f(r), arc = (dx, dy) => `a${R} ${R} 0 0 1 ${f(dx * r)} ${f(dy * r)}`;
  return `M${f(x + r)} ${f(y)}h${w}${arc(1, 1)}v${h}${arc(-1, 1)}h-${w}${arc(-1, -1)}v-${h}${arc(1, -1)}Z`;
}

// src/menu.js
var OUT = { speed: 21.6, damp: 0.8, hang: 0.088, after: 45 };
var BACK = { speed: 12.75, damp: 0.83, hang: 0.07, after: 76 };
var ROOM2 = 30;
var FOG = 8;
var part2 = (v) => Math.max(0, Math.min(1, v));
var mix3 = (a, b, t) => a + (b - a) * t;
var give = (over2) => 26 * Math.tanh(over2 / 75);
var span = (list, o) => [Math.min, Math.max].flatMap((f2) => [f2(...list.map((p) => p[0])) - o.x, f2(...list.map((p) => p[1])) - o.y]);
var Soft = class {
  constructor() {
    this.id = nextId();
    this.url = `url(#${this.id})`;
    const el = this.el = node("filter", { id: this.id, x: 0, y: 0, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" }, shelf2()), set = (tag, a) => node(tag, a, el);
    this.steep = set("feImage", { x: 0, y: 0, preserveAspectRatio: "none", result: "steep" });
    this.hill = set("feGaussianBlur", { in: "steep", result: "hill" });
    set("feColorMatrix", { in: "hill", values: `2 0 0 0 ${-CENTRE} 0 2 0 0 ${-CENTRE} 0 0 0 0 0 0 0 0 0 1`, result: "map" });
    this.bend = set("feDisplacementMap", { in: "SourceGraphic", in2: "map", xChannelSelector: "R", yChannelSelector: "G", result: "bent" });
    for (const by of ["0.4 0", "0 0.4"]) set("feGaussianBlur", { in: "bent", stdDeviation: by, result: "bent" });
    this.shape = set("feImage", { preserveAspectRatio: "none", result: "shape" });
    set("feComposite", { in: "bent", in2: "shape", operator: "in" });
    [this.hills, this.mask] = [0, 1].map(() => document.createElement("canvas").getContext("2d", { willReadFrequently: true }));
  }
  grind({ bezel, depth }) {
    this.step = bezel * 0.1875;
    this.depth = depth;
    this.hill.setAttribute("stdDeviation", bezel * 0.31);
  }
  strength(k) {
    this.bend.setAttribute("scale", (1.72 * this.depth * k).toFixed(2));
  }
  size(w, h) {
    this.w = w;
    this.h = h;
    for (const e of [this.el, this.steep]) {
      e.setAttribute("width", w);
      e.setAttribute("height", h);
    }
    const { canvas: canvas2 } = this.hills;
    canvas2.width = Math.ceil(w / 2);
    canvas2.height = Math.ceil(h / 2);
  }
  /** The outline, and the box that it fills: left, top, right, bottom. */
  cut(path, [l, t, r, b]) {
    const { w: W, h: H, hills: c, mask: m, step: s } = this, { width, height } = c.canvas, kx = width / W, ky = height / H, shape = new Path2D(path);
    const lay = (dx, dy, fill, how2) => {
      c.setTransform(kx, 0, 0, ky, dx * kx, dy * ky);
      c.globalCompositeOperation = how2;
      c.fillStyle = fill;
      c.fill(shape);
    };
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = "source-over";
    c.fillStyle = "#808000";
    c.fillRect(0, 0, width, height);
    lay(-s, 0, "#7f0000", "lighter");
    lay(0, -s, "#007f00", "lighter");
    lay(s, 0, "#7f0000", "difference");
    lay(0, s, "#007f00", "difference");
    this.steep.setAttribute("href", c.canvas.toDataURL());
    const X = Math.max(0, Math.floor(l) - 1), Y = Math.max(0, Math.floor(t) - 1), at = { x: X, y: Y, width: Math.max(1, Math.min(W, Math.ceil(r) + 1) - X), height: Math.max(1, Math.min(H, Math.ceil(b) + 1) - Y) };
    m.canvas.width = at.width;
    m.canvas.height = at.height;
    m.translate(-X, -Y);
    m.fill(shape);
    for (const n2 in at) this.shape.setAttribute(n2, at[n2]);
    this.shape.setAttribute("href", m.canvas.toDataURL());
  }
  destroy() {
    this.el.remove();
  }
};
var Menu = class extends Pane {
  constructor(el, options = {}) {
    super(el, options);
    const { key, list } = this, on = listener(this.off = []);
    const open3 = () => this.opened;
    on(key, "pointerdown", (e) => {
      if (e.button || key.disabled || open3()) return;
      this.open();
      this.grab(e, true);
    });
    on(list, "pointerdown", (e) => {
      if (e.button || !open3()) return;
      this.grab(e, false);
      this.follow(e);
    });
    on(el, "click", (e) => {
      if (this.done) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }, true);
    on(key, "click", () => {
      this.toggle();
      if (open3()) this.go(0);
    });
    on(list, "click", (e) => {
      if (this.itemOf(e.target) && !e.defaultPrevented) this.close();
    });
    on(el, "keydown", (e) => this.keyed(e));
    on(el, "focusout", (e) => {
      if (open3() && e.relatedTarget && !el.contains(e.relatedTarget)) this.close();
    });
    this.beside = (e) => {
      var _a;
      if (el.contains(e.target)) return;
      this.close();
      (_a = this.clearOutside) == null ? void 0 : _a.call(this);
      const eat = (c) => {
        c.stopPropagation();
        c.preventDefault();
      };
      const end = () => {
        detach();
        this.outsideTimer = setTimeout(clean2, 60);
      };
      const detach = () => {
        removeEventListener("pointerup", end);
        removeEventListener("pointercancel", end);
      };
      const clean2 = this.clearOutside = () => {
        clearTimeout(this.outsideTimer);
        detach();
        removeEventListener("click", eat, true);
        this.clearOutside = null;
      };
      addEventListener("click", eat, true);
      addEventListener("pointerup", end);
      addEventListener("pointercancel", end);
    };
    this.move = (e) => {
      if (e.pointerId === this.id) this.follow(e);
    };
    this.lift = (e) => {
      if (e.pointerId === this.id) this.letGo(e);
    };
  }
  build() {
    const { el } = this, [key, list] = [...el.children].filter((e) => e.localName !== "lg-layer");
    if (!key || !list) throw new Error("liquid-glass: a menu is a button and, after it, what it turns into");
    this.key = key;
    this.list = list;
    this.hid = list.hidden;
    list.hidden = false;
    el.classList.add("lg-menu");
    key.classList.add("lg-key");
    list.classList.add("lg-list");
    const items = this.items;
    items.forEach((e) => {
      e.classList.add("lg-item");
      this.say(e, "role", "menuitem");
      this.say(e, "tabindex", -1);
    });
    this.say(list, "role", items.length ? "menu" : "dialog");
    this.say(key, "aria-haspopup", list.getAttribute("role"));
    key.setAttribute("aria-expanded", false);
    this.pane = make("lg-pane", el);
    this.pane.setAttribute("aria-hidden", "true");
    this.outside = make("lg-out", this.pane);
    this.cast = make("lg-cast", this.outside);
    this.view = make("lg-view", this.pane);
    this.skin = make("lg-skin", this.pane);
    this.tint = make("lg-tint", this.skin);
    const shine = sheet(this.skin);
    this.hair = line(sheet(this.outside), "stroke:#000");
    this.lines = [1, 2.2].map(() => line(shine, "fill:#fff;fill-rule:evenodd"));
    this.lens = this.way === "live" ? new Soft() : null;
    this.p = new Spring();
    this.hang = new Spring();
    this.up = new Spring();
    this.turned = new Spring();
    this.hold = new Spring();
    this.x = new Spring();
    this.y = new Spring();
  }
  /** An attribute, unless the page has its own word on that. It is taken off again in the end. */
  say(e, name, value) {
    if (e.hasAttribute(name)) return;
    e.setAttribute(name, value);
    (this.said ||= []).push([e, name]);
  }
  get items() {
    return [...this.list.querySelectorAll("button,a[href],[role^=menuitem]")];
  }
  itemOf(e) {
    var _a;
    const it = (_a = e == null ? void 0 : e.closest) == null ? void 0 : _a.call(e, ".lg-item");
    return it && this.list.contains(it) && !it.disabled && it.getAttribute("aria-disabled") !== "true" ? it : null;
  }
  get opened() {
    return this.p.to === 1;
  }
  thin([r, g, b, a]) {
    return `rgba(${r},${g},${b},${Math.min(a, this.tone === "light" ? 0.3 : 0.42)})`;
  }
  // On a picture it is as clear as a window, and that is seen in it. But white glass makes that a little paler and more colourful, or dark letters could not be read on a dark photo
  looks(tone) {
    const light = tone === "light";
    return { bezel: 16, depth: 36, gap: 0, profile: "bowl", blur: 0, contrast: light ? 0.76 : 0.8, saturate: light ? 1.6 : 1.4, bright: light ? 1.2 : 0.95, shine: light ? 0.5 : 0.28, shade: light ? 0.24 : 0.32 };
  }
  resolve() {
    const o = super.resolve();
    this.fog = "blur" in this.own || "blur" in cssOptions(this.el) ? 0 : FOG * o.scale;
    this.apart = !restsOn(this.el, sourceOf(this.el, this.own.source));
    return o;
  }
  /** How much larger the page shows it than it is. A button may be 42.5 px wide and says 43 if it is asked; the layer is as large as it says. */
  get large() {
    const { pane } = this;
    return (pane == null ? void 0 : pane.offsetWidth) ? pane.getBoundingClientRect().width / pane.offsetWidth : 1;
  }
  box() {
    const { el, large: k } = this, b = el.getBoundingClientRect(), w = b.width / k || el.offsetWidth, h = b.height / k || el.offsetHeight;
    return { w, h, r: Math.min(this.o.radius ?? radiusOf(el, w, h), w / 2, h / 2) };
  }
  resized() {
    const b = this.box();
    if (!this.b || Math.abs(b.w - this.b.w) > 0.1 || Math.abs(b.h - this.b.h) > 0.1) this.refresh();
  }
  bend(b, o) {
    if (this.lens) this.lens.grind(o);
    this.measure();
  }
  shine(b, o) {
    this.rims = [o.rim * o.scale * 0.7, o.rim * o.scale * 2];
    this.hair.style.strokeWidth = 1.7 * o.scale + "px";
    this.hair.style.strokeOpacity = o.shade;
    this.lines.forEach((e, i) => {
      e.style.fillOpacity = (o.shine * (i ? 0.25 : 0.75)).toFixed(3);
    });
  }
  apply(o) {
    var _a;
    if (!this.A) return;
    const k = part2(o.amount) * (this.seen ?? 1), f2 = this.f = { ...o, k, contrast: 1 + (o.contrast - 1) * k, saturate: 1 + (o.saturate - 1) * k, bright: 1 + (o.bright - 1) * k };
    for (const e of [this.skin, this.outside]) e.style.opacity = k < 1 ? k : "";
    (_a = this.lens) == null ? void 0 : _a.strength(k);
    if (this.bed) this.now = { k, hue: 0, blur: k < 1 ? visible(o.blur * k) : o.blur, contrast: f2.contrast, saturate: f2.saturate, bright: f2.bright };
    this.veil();
    this.draw();
  }
  /**
   * What the browser itself does with the page behind the glass. Where it does not lie on a picture it is frosted, because
   * letters on letters cannot be read, and if something is written on the picture it frosts over while it opens. Apart from
   * that a canvas does all the rest.
   */
  veil() {
    var _a;
    const { f: f2, bed } = this, { k } = f2, clear = bed ? 0 : f2.blur, fog = this.over || this.apart ? Math.max(clear, this.fog) : clear, at = mix3(this.apart ? fog : clear, fog, part2(this.p.x)) * k, blur = k < 1 || fog !== clear ? visible(+at.toFixed(2)) : at;
    const css2 = k === 0 ? "none" : bed ? blur ? `blur(${blur}px)` : "" : filterCss(this.frost({ ...f2, blur }), (_a = this.lens) == null ? void 0 : _a.url);
    if (css2 !== this.css) setBackdrop(this.view, this.css = css2);
  }
  /** Where the button and the menu are, in px from the corner of the element. */
  measure() {
    const { el, list, o } = this, { w, h, r } = this.box(), shut = !("lgList" in el.dataset);
    if (shut) el.dataset.lgList = "";
    this.place();
    const W = list.offsetWidth, H = list.offsetHeight;
    this.A = { x: w / 2 - el.clientLeft, y: h / 2 - el.clientTop, w, h, r };
    this.B = { x: list.offsetLeft + W / 2, y: list.offsetTop + H / 2, w: W, h: H, r: radiusOf(list, W, H) };
    if (shut) delete el.dataset.lgList;
    const { A, B } = this, m = ROOM2 * Math.max(1, o.scale), side = (f2, s) => f2(A.x + s * A.w / 2, B.x + s * B.w / 2) + s * m, end = (f2, s) => f2(A.y + s * A.h / 2, B.y + s * B.h / 2) + s * m;
    this.room = [side(Math.min, -1), end(Math.min, -1), side(Math.max, 1), end(Math.max, 1)].map(Math.round);
    this.frame();
  }
  /** Up or to the other side, if there is no room for it where the page has put it. */
  place() {
    const { el, list } = this, d = el.dataset;
    delete d.lgUp;
    delete d.lgSide;
    let [l, t, r, b] = [0, 0, document.documentElement.clientWidth, innerHeight];
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) if (getComputedStyle(e).overflow !== "visible") {
      const c = e.getBoundingClientRect();
      l = Math.max(l, c.left);
      t = Math.max(t, c.top);
      r = Math.min(r, c.right);
      b = Math.min(b, c.bottom);
    }
    const a = el.getBoundingClientRect(), k = this.large, x = a.left + list.offsetLeft * k, y = a.top + list.offsetTop * k, w = list.offsetWidth * k, h = list.offsetHeight * k;
    if (y + h > b && a.bottom - h > t) d.lgUp = "";
    if (x < l && a.left + w < r) d.lgSide = "start";
    else if (x + w > r && a.right - w > l) d.lgSide = "end";
  }
  /** The layer is only as large as it has to be: what is behind it is worked out again whenever the page changes. */
  frame() {
    var _a;
    const { A, room: room2, pane } = this, m = 12, big = "lgList" in this.el.dataset, [l, t, r, b] = big ? room2 : [A.x - A.w / 2 - m, A.y - A.h / 2 - m, A.x + A.w / 2 + m, A.y + A.h / 2 + m].map(Math.round), key = [l, t, r, b].join();
    if (this.framed === key) return;
    this.framed = key;
    this.area = { x: l, y: t };
    Object.assign(pane.style, { left: l + "px", top: t + "px", width: r - l + "px", height: b - t + "px" });
    (_a = this.lens) == null ? void 0 : _a.size(r - l, b - t);
  }
  open() {
    return this.turn(1);
  }
  close() {
    return this.turn(0);
  }
  toggle() {
    return this.opened ? this.close() : this.open();
  }
  turn(to) {
    var _a;
    const { el, key, list, p } = this;
    if (p.to === to || this.dead) return this;
    if ("lgComing" in el.dataset) this.show(true);
    if (((_a = this.o.motion) == null ? void 0 : _a.interrupt) === "stop") p.v = 0;
    p.to = to;
    key.setAttribute("aria-expanded", !!to);
    list.inert = !to;
    if (to) {
      el.dataset.lgList = el.dataset.lgOpen = "";
      this.measure();
      this.peep();
      addEventListener("pointerdown", this.beside, true);
    } else {
      delete el.dataset.lgOpen;
      removeEventListener("pointerdown", this.beside, true);
      this.mark(null);
      if (list.contains(document.activeElement)) key.focus({ preventScroll: true });
    }
    if (this.way === "copy") key.style.willChange = list.style.willChange = "transform,filter,opacity";
    el.dispatchEvent(new CustomEvent(to ? "glass:open" : "glass:close", { bubbles: true }));
    if (calm()) for (const s of [p, this.turned]) s.jump(to);
    animate(this);
    return this;
  }
  /** Is anything written where the menu is going to lie? If the glass is drawn on a picture, anything else on that counts as well: the canvas knows nothing of it. */
  peep() {
    var _a;
    const { el, B, large: k } = this, a = el.getBoundingClientRect(), source = (_a = this.bed) == null ? void 0 : _a.source, known = /* @__PURE__ */ new Map();
    const what = (e) => {
      const cs = getComputedStyle(e), pic = /^(img|video|canvas)$/.test(e.localName) || cs.backgroundImage !== "none", full = rgba(cs.backgroundColor)[3];
      return { solid: pic || full > 0.9, written: /^(svg|input|textarea|select)$/.test(e.localName) || !!source && (pic || full > 0) || [...e.childNodes].some((n2) => n2.nodeType === 3 && n2.data.trim()) };
    };
    const written = (x, y) => {
      for (const e of document.elementsFromPoint(x, y)) {
        if (e === source) return false;
        if (el.contains(e) || source && e.contains(source)) continue;
        if (!known.has(e)) known.set(e, what(e));
        const it = known.get(e);
        if (it.written) return true;
        if (it.solid) return false;
      }
      return false;
    };
    this.over = false;
    for (let i = 0; i < 25 && !this.over; i++) this.over = written(a.left + (B.x + B.w * (i % 5 / 4 - 0.5) * 0.96) * k, a.top + (B.y + B.h * (Math.floor(i / 5) / 4 - 0.5) * 0.96) * k);
    this.apply(this.o);
  }
  tick(dt) {
    const { p, hang, up, turned, hold, x, y } = this, out = p.to === 1, m = out ? OUT : BACK;
    const motion2 = this.o.motion, speed2 = (out ? motion2 == null ? void 0 : motion2.openSpeed : motion2 == null ? void 0 : motion2.closeSpeed) ?? m.speed;
    const damping = (out ? motion2 == null ? void 0 : motion2.openDamping : motion2 == null ? void 0 : motion2.closeDamping) ?? m.damp;
    for (let left = dt, h; left > 1e-5; left -= h) {
      h = Math.min(left, 9e-3);
      p.step(h, speed2, damping);
      turned.to = p.to;
      turned.step(h, 42, 1);
      hang.to = out ? m.hang * p.v : m.hang * Math.max(0, -p.v) * Math.max(0, p.x) ** 1.64;
      hang.step(h, m.after, 1);
      up.to = out ? 0 : 0.121 * p.v;
      up.step(h, 25.6, 0.82);
    }
    hold.step(dt, 24, 0.72);
    for (const s of [x, y]) s.step(dt, 22, hold.to ? 0.9 : 0.55);
    const still = p.still(12e-4) && hang.still(3e-3) && up.still(4e-3) && turned.still(0.01) && hold.still(2e-3) && x.still() && y.still();
    if (still) {
      for (const s of [p, turned, hold, x, y]) s.jump(s.to);
      hang.jump(0);
      up.jump(0);
    }
    this.draw(still);
    if (still && !hold.to) this.rest();
    return !still;
  }
  rest() {
    const { el, key, list } = this;
    if (!this.opened) {
      delete el.dataset.lgList;
      this.frame();
      this.draw(true);
    }
    key.style.willChange = list.style.willChange = "";
  }
  /** Everything in its place for this moment. */
  draw(still = !this.p.v && !this.hold.x) {
    var _a, _b;
    const { p, hang, up, turned, hold, x, y, A, B, area, key, list } = this;
    if (!A || !area) return;
    let a = p.x === 0 && still ? A : B, b = null, soft2 = 0;
    if (!still || p.x && p.x !== 1) [a, b, soft2] = between(p.x, hang.x, up.x, 1.67 * turned.x, A, B);
    const big = 1 + Math.min(0.095, 16 / B.w) * hold.x;
    if (hold.x || x.x || y.x) {
      a = { ...a, x: a.x + x.x, y: a.y + y.x, w: a.w * big + Math.abs(x.x) * 0.55, h: a.h * big + Math.abs(y.x) * 0.55, r: a.r * big };
      if (b) b = { ...b, x: b.x + x.x, y: b.y + y.x };
    }
    this.melt = { a, b, soft: soft2 };
    if (this.over) this.veil();
    const list2 = b && outline(a, b, soft2), path = (down2, wide) => b ? trace(list2, -area.x, down2 - area.y, wide) : round3({ ...a, w: a.w + wide * 2, r: a.r + wide }, -area.x, down2 - area.y), d = path(0, 0);
    if (d !== this.drawn) {
      this.drawn = d;
      (_a = this.lens) == null ? void 0 : _a.cut(d, list2 ? span(list2, area) : [a.x - a.w / 2 - area.x, a.y - a.h / 2 - area.y, a.x + a.w / 2 - area.x, a.y + a.h / 2 - area.y]);
      this.skin.style.clipPath = `path("${d}")`;
      this.lines.forEach((e, i) => e.setAttribute("d", d + path(this.rims[i], this.rims[i] * 0.8) + d + path(-this.rims[i], this.rims[i] * 0.8)));
      this.hair.setAttribute("d", d);
      this.outside.style.clipPath = `path(evenodd,"M-99-99H4999V4999H-99Z${d}")`;
      const box = { left: a.x - a.w / 2 - area.x + "px", top: a.y - a.h / 2 - area.y + "px", width: a.w + "px", height: a.h + "px", borderRadius: Math.min(a.r, a.w / 2, a.h / 2) + "px" };
      const c2 = b && p.x < 0.35 ? b : a;
      Object.assign(this.cast.style, box, c2 === a ? null : { left: c2.x - c2.w / 2 - area.x + "px", top: c2.y - c2.h / 2 - area.y + "px", width: c2.w + "px", height: c2.h + "px", borderRadius: c2.r + "px" });
      this.cast.style.setProperty("--lg-far", part2(p.x).toFixed(3));
      if (!this.lens) Object.assign(this.view.style, box);
      (_b = this.bed) == null ? void 0 : _b.soon();
    }
    const t = p.x, w = turned.x, put = (e, dx, dy, sx, sy, seen, blur) => {
      const s = e.style, f2 = visible(blur);
      s.transform = dx || dy || sx !== 1 || sy !== 1 ? `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})` : "";
      s.opacity = seen < 1 ? part2(seen).toFixed(3) : "";
      s.filter = f2 > 0 ? `blur(${f2.toFixed(2)}px)` : "";
    };
    if ("lgList" in this.el.dataset) put(list, a.x - B.x, a.y - B.y, a.w / B.w, a.h / B.h, mix3(part2((t - 0.77) / 0.2), part2((t - 0.2) / 0.8) ** 1.3, w), mix3(Math.min(8, 60 * Math.max(0, 1 - t)), 10 * part2(1 - t), w));
    const q = part2(t), c = b || A;
    put(key, q ? c.x - A.x : 0, q ? c.y - A.y : 0, q ? mix3(1 - 0.65 * q, 1, w) : 1, q ? mix3(1 - 0.65 * q, 1, w) : 1, mix3((1 - q) ** 0.6, 1 - q / 0.2, w), q < 1 ? w * Math.min(6, 30 * q) : 0);
  }
  // ---- the hand
  /** `fresh`: this finger has just opened it, and has not chosen anything yet. */
  grab(e, fresh) {
    this.unhook();
    this.id = e.pointerId;
    this.from = fresh ? [e.clientX, e.clientY] : null;
    this.done = false;
    addEventListener("pointermove", this.move, { passive: true });
    addEventListener("pointerup", this.lift);
    addEventListener("pointercancel", this.lift);
  }
  follow(e) {
    if (!this.opened) return;
    if (this.from) {
      if (Math.hypot(e.clientX - this.from[0], e.clientY - this.from[1]) < 9) return;
      this.from = null;
    }
    this.hold.to = 1;
    const { el, B, large: k } = this, a = el.getBoundingClientRect(), over2 = (v, at, half) => {
      const d = v / k - at;
      return Math.sign(d) * give(Math.max(0, Math.abs(d) - half));
    };
    this.x.to = over2(e.clientX - a.left, B.x, B.w / 2);
    this.y.to = over2(e.clientY - a.top, B.y, B.h / 2);
    this.mark(this.itemOf(document.elementFromPoint(e.clientX, e.clientY)));
    animate(this);
  }
  /** It lets go: over an item that is a choice. */
  letGo(e) {
    const it = e.type === "pointerup" && this.at;
    this.unhook();
    this.hold.to = this.x.to = this.y.to = 0;
    animate(this);
    if (it) it.click();
    this.mark(null);
    this.done = true;
    clearTimeout(this.clickTimer);
    this.clickTimer = setTimeout(() => {
      this.done = false;
    }, 400);
  }
  mark(it) {
    if (it === this.at) return;
    if (this.at) delete this.at.dataset.lgOver;
    if (this.at = it) it.dataset.lgOver = "";
  }
  unhook() {
    removeEventListener("pointermove", this.move);
    removeEventListener("pointerup", this.lift);
    removeEventListener("pointercancel", this.lift);
  }
  // ---- the keyboard
  go(i) {
    var _a;
    const all3 = this.items.filter((e) => this.itemOf(e));
    (_a = all3[(i + all3.length) % all3.length]) == null ? void 0 : _a.focus({ preventScroll: true });
  }
  keyed(e) {
    this.done = false;
    if (!this.opened) {
      if (e.key === "ArrowDown" && e.target === this.key) {
        e.preventDefault();
        this.open();
        this.go(0);
      }
      return;
    }
    const all3 = this.items.filter((i) => this.itemOf(i)), at = all3.indexOf(document.activeElement), to = { ArrowDown: at + 1, ArrowUp: at < 0 ? -1 : at - 1, Home: 0, End: -1 }[e.key];
    if (to !== void 0 && all3.length) {
      e.preventDefault();
      this.go(to);
    } else if (e.key === "Escape") {
      e.stopPropagation();
      this.close();
      this.key.focus({ preventScroll: true });
    } else if (e.key === "Tab" && all3.length) this.close();
  }
  destroy() {
    var _a, _b;
    (_a = this.clearOutside) == null ? void 0 : _a.call(this);
    clearTimeout(this.clickTimer);
    stop(this);
    this.unhook();
    removeEventListener("pointerdown", this.beside, true);
    this.off.forEach((f2) => f2());
    const { el, key, list } = this;
    for (const e of [key, list]) {
      for (const n2 of ["transform", "opacity", "filter", "willChange"]) e.style[n2] = "";
      if (!e.getAttribute("style")) e.removeAttribute("style");
    }
    const bare = (e, name) => {
      e.classList.remove(name);
      if (!e.classList.length) e.removeAttribute("class");
    };
    this.mark(null);
    this.items.forEach((e) => bare(e, "lg-item"));
    (_b = this.said) == null ? void 0 : _b.forEach(([e, n2]) => e.removeAttribute(n2));
    key.removeAttribute("aria-expanded");
    bare(key, "lg-key");
    bare(list, "lg-list");
    list.inert = false;
    list.hidden = this.hid;
    for (const n2 of ["lgOpen", "lgList", "lgUp", "lgSide"]) delete el.dataset[n2];
    el.classList.remove("lg-menu");
    super.destroy();
  }
};

// src/motion-presets.js
var curves = Object.freeze({
  out: "cubic-bezier(.22,.8,.25,1)",
  travel: "cubic-bezier(.32,.04,.18,1)",
  glide: "cubic-bezier(.2,.8,.22,1)",
  tilt: "cubic-bezier(.2,.7,.25,1)",
  typing: "cubic-bezier(.45,0,.8,.55)",
  reply: "cubic-bezier(.3,0,.2,1)",
  exit: "cubic-bezier(.4,0,.55,1)",
  state: "cubic-bezier(.25,.75,.25,1)",
  switch: "cubic-bezier(.2,.8,.2,1)"
});
var press = {
  holdMs: 170,
  travel: 8,
  stiffness: 780,
  gain: 1,
  zoomRate: 1,
  holdDamping: 34,
  releaseDamping: 30,
  pressDamping: 35,
  lightDamping: 48,
  spotDamping: 50,
  pullDistance: 90
};
var tilt = { enterMs: 300, returnMs: 470 };
var rail = { dragMs: 20, wheelMs: 105, coastMs: 120, tabMs: 48, fadeWidth: 23 };
var menu = { openMs: 170, closeMs: 0, offsetY: -4 };
var table = {
  page: { duration: 360, sectionMs: 290, underPercent: 12, underOpacity: 0.8, productScale: 0.98 },
  content: { duration: 300, x: 16, y: 9, delay: 0 },
  productEntry: { duration: 340, y: 32 },
  searchEntry: { duration: 300, maxOffset: 72, fallbackOffset: 12, scale: 0.97, opacity: 0.2 },
  tabContent: { duration: 300, x: 16, delay: 24, exitMs: 112, exitX: 10 },
  panelSwap: { duration: 260, maxOffset: 64, travelRatio: 0.18, angle: 12 },
  resize: { duration: 170 },
  actions: { duration: 175, offsetY: -4 },
  list: { duration: 340, y: 6, staggerMs: 20, maxDelay: 60, moveMs: 260, maxShift: 80, exitMs: 160 },
  removeCard: { delay: 3e3, duration: 160 },
  feedback: { duration: 230, y: 6 },
  favorite: { beatMs: 1250, outlineMs: 150, splitMs: 410 },
  typing: { charMs: 15, maxDuration: 200, staggerMs: 45, fadeWidth: 5 },
  message: { duration: 330, y: 12, scale: 0.94 },
  reply: { openMs: 170, closeMs: 180, childMs: 40, radius: 20 },
  quote: { duration: 240, highlightMs: 1150 },
  contextMenu: { openMs: 170, closeMs: 120, holdMs: 420, anchorMs: 160, offsetY: 6 },
  chatPanel: { duration: 260, fadeMs: 210 },
  media: { duration: 300, scale: 0.975 },
  limit: { duration: 460, y: 9, scale: 0.97 },
  menuList: menu,
  reviewMenu: { ...menu, openMs: 100, closeMs: 100 },
  menuGlyph: { duration: 240, fadeMs: 170 },
  discussion: { openMs: 360, closeMs: 240 },
  backdrop: { openMs: 260, closeMs: 220 },
  sheetDrag: { returnMs: 320, closeMs: 240, threshold: 55, flickDistance: 18, flickSpeed: 0.65 },
  surfacePress: press,
  cardPress: { ...press },
  offerPress: { ...press, travel: 6, zoomRate: 0.8 },
  cardTilt: { ...tilt, inset: 4 },
  statTilt: { ...tilt, inset: 6 },
  reviewTilt: { ...tilt, angle: 8, perspective: 680, scale: 1.025 },
  scroll: { nearEnd: 96 },
  directoryScroll: { jumpMs: 390, maxDuration: 350, baseMs: 200, viewports: 1.15 },
  rail,
  tagRail: { ...rail },
  tabRail: { ...rail },
  caret: { period: 1e3, width: 2 },
  searchCaret: { period: 1e3, width: 2, height: 15 },
  launch: { duration: 320 },
  homeGlow: { duration: 1350, offsetY: -180 },
  searchShine: { duration: 800, delay: 110 },
  buttonState: { duration: 280, filterMs: 220 },
  activeFill: { duration: 260 },
  navigation: { duration: 220 },
  fieldState: { duration: 170 },
  fieldFocus: { duration: 140 },
  tabColor: { duration: 170 },
  tagFill: { duration: 280 },
  hoverFill: { duration: 150 },
  ledgerFill: { duration: 180 },
  optionColor: { duration: 180 },
  indexExtra: { duration: 220, offsetY: -4 },
  repeatIcon: { duration: 280 },
  serviceSwitch: { duration: 170, hoverMs: 200, fillMs: 260, stepY: 56.333 }
};
for (const options of Object.values(table)) Object.freeze(options);
var motionPresets = Object.freeze(table);
var isMotion = (name) => Object.prototype.hasOwnProperty.call(table, name);
function checkMotion(name, values) {
  for (const [key, value] of Object.entries(values)) {
    if (!Object.prototype.hasOwnProperty.call(table[name], key)) throw TypeError("Unknown parameter: " + key);
    let min = 0, max = 500;
    if (key === "period" || /Ms$|duration|^delay$|Duration$|Delay$/.test(key)) max = 6e4;
    if (key === "offsetY") min = -500;
    if (["opacity", "underOpacity", "travelRatio"].includes(key)) max = 1;
    if (["underPercent", "angle"].includes(key)) max = 100;
    if (["scale", "productScale", "gain", "zoomRate", "viewports", "flickSpeed"].includes(key)) max = 5;
    if (["scale", "productScale", "zoomRate", "viewports", "flickSpeed"].includes(key)) min = 0.01;
    if (["dragMs", "wheelMs", "coastMs", "tabMs", "width", "height", "travel", "period"].includes(key)) min = 1;
    if (key.endsWith("Damping")) {
      min = 1;
      max = 100;
    }
    if (key === "pullDistance") min = 1;
    if (key === "stiffness") {
      min = 1;
      max = 1400;
    }
    if (key === "perspective") {
      min = 1;
      max = 4e3;
    }
    if (!Number.isFinite(value) || value < min || value > max) throw RangeError("Invalid parameter: " + key);
  }
  return { version: 1, name, values: { ...table[name], ...values } };
}

// src/transitions.js
var incoming = (t, el, x, y, duration, delay) => t.animate(el, [
  { transform: x ? "translateX(" + x + "px)" : "translateY(" + y + "px)", opacity: 0 },
  { transform: "translate(0)", opacity: 1 }
], duration, curves.travel, { delay, fill: "backwards" });
function content(t, el, name, o, p) {
  const direction = Math.sign(p.direction || 0);
  const fade3 = (transform, end = "none", easing = curves.travel, extra = {}) => t.animate(el, [{ transform, opacity: 0 }, { transform: end, opacity: 1 }], o.duration, easing, extra);
  switch (name) {
    case "content":
      return incoming(t, el, direction * o.x, o.y, o.duration, p.delay ?? o.delay);
    case "productEntry":
      return fade3("translate3d(0," + o.y + "px,0)");
    case "searchEntry": {
      const offset = p.sourceTop == null ? o.fallbackOffset : Math.min(o.maxOffset, Math.max(0, p.sourceTop - (p.target || el).getBoundingClientRect().top));
      t.animate(el, [{ translate: "0 " + offset + "px", opacity: o.opacity, scale: String(o.scale) }, { translate: "0 0", opacity: 1, scale: "1" }], o.duration, curves.travel);
      if (p.content) content(t, p.content, "content", motionPresets.content, {});
      return;
    }
    case "actions":
      return t.animate(el, [{ translate: "0 " + o.offsetY + "px", opacity: 0 }, { translate: "0 0", opacity: 1 }], o.duration);
    case "feedback":
      return t.animate(el, [{ opacity: 0.4, translate: "0 " + o.y + "px" }, { opacity: 1, translate: "0 0" }], o.duration);
    case "message":
    case "limit": {
      const msg = name === "message", transformOrigin = msg ? "right bottom" : "bottom center";
      return t.animate(el, [
        { transformOrigin, opacity: 0, transform: "translateY(" + o.y + "px) scale(" + o.scale + ")" },
        { transformOrigin, opacity: 1, transform: "translateY(0) scale(1)" }
      ], o.duration, msg ? curves.glide : "cubic-bezier(.22,.8,.24,1)", msg ? {} : { fill: "both" });
    }
    case "media":
      return fade3("scale(" + o.scale + ")");
    case "homeGlow":
      return fade3("translateY(" + o.offsetY + "px)", "translateY(0)", "cubic-bezier(.24,.65,.3,1)", { fill: "backwards" });
    default:
      throw TypeError("Unsupported effect: " + name);
  }
}
var travel;
function navigate({ start, el, o }, p) {
  var _a;
  const kind2 = p.kind || "forward";
  if (!["forward", "back", "product-in", "product-out", "section", "search", "search-close"].includes(kind2) || typeof p.update !== "function") throw TypeError("Expected navigation kind and update()");
  travel == null ? void 0 : travel.finish(false);
  const t = start();
  const winKit = navigator.platform === "Win32" && /Version\/[\d.]+ Safari\//.test(navigator.userAgent);
  const sourceTop = (_a = p.source) == null ? void 0 : _a.getBoundingClientRect().top;
  if (calm() || !document.startViewTransition || winKit || p.capture === false || kind2 === "search" || kind2 === "search-close") {
    const next = p.update() || {};
    if (!calm()) {
      const target = next.content || p.content || el;
      if (kind2 === "product-in") content(t, el, "productEntry", motionPresets.productEntry, {});
      else if (kind2 === "search") content(t, next.header || p.header || el, "searchEntry", motionPresets.searchEntry, { sourceTop, target: next.target || p.target, content: target });
      else {
        const direction = kind2 === "section" ? 0 : kind2 === "forward" ? 1 : -1;
        const header = next.header || p.header;
        if (header && header !== target) content(t, header, "content", motionPresets.content, { direction });
        content(t, target, "content", motionPresets.content, { direction });
      }
    }
    return t.done();
  }
  const back = kind2 === "back" || kind2 === "product-out", product = kind2.startsWith("product"), section = kind2 === "section";
  const front = product ? "translate3d(0,100%,0)" : "translate3d(100%,0,0)";
  const under = product ? "scale(" + o.productScale + ")" : "translate3d(-" + o.underPercent + "%,0,0)";
  const duration = (section ? o.sectionMs : o.duration) + "ms " + curves.travel + " both";
  const style = document.createElement("style");
  style.textContent = [
    "::view-transition-group(root){animation:none}",
    "::view-transition-old(root),::view-transition-new(root){mix-blend-mode:normal}",
    "::view-transition-old(root){animation:" + (section ? "none" : (back ? "lg-page-out " : "lg-page-under ") + duration) + (back ? ";z-index:1" : "") + "}",
    "::view-transition-new(root){animation:" + (section ? "lg-section " : back ? "lg-return " : "lg-page-in ") + duration + "}",
    "@keyframes lg-section{from{opacity:0}}",
    "@keyframes lg-page-out{to{transform:" + front + "}}",
    "@keyframes lg-page-in{from{transform:" + front + "}}",
    "@keyframes lg-page-under{to{transform:" + under + ";opacity:" + o.underOpacity + "}}",
    "@keyframes lg-return{from{transform:" + under + ";opacity:" + o.underOpacity + "}}"
  ].join("\n");
  document.head.append(style);
  travel = t;
  let view;
  t.clean.push(() => {
    style.remove();
    if (travel === t) travel = null;
  });
  try {
    view = document.startViewTransition(() => {
      if (t.alive) {
        p.update();
      }
    });
    view.ready.catch(() => {
    });
    t.clean.push(() => {
      if (travel === t) view.skipTransition();
    });
    t.wait(view.finished);
    return t.done();
  } catch (e) {
    t.finish(false);
    throw e;
  }
}
function visible2(list, p) {
  const map = /* @__PURE__ */ new Map();
  const items = p.items ? p.items() : list.children;
  for (const card of items) {
    const { top, bottom } = card.getBoundingClientRect();
    if (top >= innerHeight) break;
    const id = p.key ? p.key(card) : card.dataset.key;
    if (bottom > 0 && id != null) map.set(id, { card, top });
  }
  return map;
}
function reorder(t, list, p, o) {
  const before = visible2(list, p);
  p.update();
  if (calm()) return;
  const after = visible2(list, p);
  if (before.size && after.size && ![...after.keys()].some((id) => before.has(id))) {
    const layer = document.createElement("div"), origin = list.getBoundingClientRect().top;
    layer.inert = true;
    layer.style.cssText = "position:absolute;inset:0 " + (p.inset ?? 12) + "px;overflow:clip;pointer-events:none";
    for (const { card, top } of before.values()) {
      if (card.isConnected) continue;
      t.clean.push(keepStyle(card, ["position", "inset-inline", "top"]));
      Object.assign(card.style, { position: "absolute", insetInline: "0", top: top - origin + "px" });
      layer.append(card);
    }
    list.append(layer);
    t.clean.push(() => layer.remove());
    const exit = t.animate(layer, [{ opacity: 1 }, { opacity: 0 }], o.exitMs, "ease-out", { fill: "forwards" });
    if (exit) exit.finished.then(() => layer.remove(), () => layer.remove());
    else layer.remove();
  }
  let delay = 0;
  for (const [id, { card, top }] of after) {
    const old = before.get(id);
    if (!old) {
      t.animate(
        card,
        [{ opacity: 0, transform: "translateY(" + o.y + "px)" }, { opacity: 1, transform: "translateY(0)" }],
        o.duration,
        "cubic-bezier(.25,.65,.25,1)",
        { delay, fill: "backwards" }
      );
      delay = Math.min(o.maxDelay, delay + o.staggerMs);
    } else if (Math.abs(old.top - top) > 1) {
      const dy = Math.max(-o.maxShift, Math.min(o.maxShift, old.top - top));
      t.animate(card, [{ transform: "translateY(" + dy + "px)", opacity: 0.6 }, { transform: "translateY(0)", opacity: 1 }], o.moveMs, curves.glide);
    }
  }
  if (!after.size && before.size && p.empty) content(t, p.empty, "content", motionPresets.content, {});
}
function layout({ el, name, o, start }, p) {
  var _a;
  if (name === "list" || name === "resize") {
    if (typeof p.update !== "function") throw TypeError("Expected synchronous update()");
    const height2 = el.getBoundingClientRect().height;
    const t2 = start();
    if (name === "list") reorder(t2, el, p, o);
    else {
      const next = p.update();
      const current = next instanceof HTMLElement ? next : el;
      const end = current.getBoundingClientRect().height;
      if (!calm() && height2 !== end) t2.animate(current, [{ height: height2 + "px", overflow: "hidden" }, { height: end + "px", overflow: "hidden" }], o.duration);
    }
    return t2.done();
  }
  const { from, to } = p;
  if (!from || !to || from === to) throw TypeError("Expected different from/to elements");
  const css2 = getComputedStyle(from), before = { transform: css2.transform, opacity: css2.opacity }, height = el.offsetHeight;
  const dir = Math.sign(p.direction ?? 1);
  if (name === "panelSwap") before.translate = css2.translate;
  const t = start();
  from.inert = true;
  to.inert = false;
  from.style.visibility = "hidden";
  to.style.visibility = "visible";
  (_a = p.update) == null ? void 0 : _a.call(p);
  if (calm() || !dir) return t.done();
  if (name === "tabContent") {
    incoming(t, to, dir * o.x, 0, o.duration, o.delay);
    t.animate(from, [{ ...before, visibility: "visible" }, { transform: "translateX(" + -dir * o.exitX + "px)", opacity: 0, visibility: "visible" }], o.exitMs, "ease-out");
  } else if (el.clientWidth) {
    const dx = dir * Math.min(o.maxOffset, el.clientWidth * o.travelRatio), tilt2 = dir * o.angle;
    const curve = "cubic-bezier(.22,.72,.18,1)";
    const off = (k) => ({ translate: k * dx + "px", transform: "rotateY(" + k * tilt2 + "deg)", opacity: 0 });
    t.animate(from, [{ ...before, visibility: "visible" }, { ...off(-1), visibility: "visible" }], o.duration, curve);
    t.animate(to, [off(1), { translate: "0px", transform: "none", opacity: 1 }], o.duration, curve);
    if (height !== to.offsetHeight) t.animate(el, [{ height: height + "px" }, { height: to.offsetHeight + "px" }], o.duration, curve);
  }
  return t.done();
}
function typingMaskFrame(edge, top, bottom) {
  const y = Math.max(0, top);
  return {
    // Keep earlier rows opaque while the active row fades at the moving edge.
    maskSize: `100% ${y}px, ${Math.max(0, edge)}px ${Math.max(0, bottom - y)}px`,
    maskPosition: `0 0, 0 ${y}px`
  };
}
function typingFrames(label, range, typingFadeWidth) {
  const node2 = label.firstChild;
  if (!(node2 == null ? void 0 : node2.data)) return [];
  const box = label.getBoundingClientRect();
  const lineHeight = parseFloat(getComputedStyle(label).lineHeight);
  const frames = [];
  let offset = 0;
  for (const char of node2.data) {
    range.setStart(node2, offset);
    offset += char.length;
    range.setEnd(node2, offset);
    const rect = range.getBoundingClientRect();
    const x = rect.right - box.left;
    const y = rect.top - box.top + (rect.height - lineHeight) / 2;
    if (frames.length === 0) frames.push(typingMaskFrame(0, 0, y + lineHeight));
    frames.push(offset === node2.length ? typingMaskFrame(Math.max(x, box.width) + typingFadeWidth, y, Math.max(y + lineHeight, box.height + 4)) : typingMaskFrame(x, y, y + lineHeight));
  }
  return frames;
}
function directoryCardReveal(card, range, labels, o) {
  const box = card.getBoundingClientRect();
  const lines = [];
  let longestLabel = 0;
  for (const label of labels) {
    longestLabel = Math.max(longestLabel, [...label.textContent].length);
    range.selectNodeContents(label);
    for (const rect of range.getClientRects()) {
      if (rect.width > 0) lines.push(rect);
    }
  }
  lines.sort((a, b) => a.top - b.top || a.left - b.left);
  const rows = [];
  for (const line2 of lines) {
    const row = rows.at(-1);
    if (row && Math.abs(line2.top - row.top) < 2) {
      row.left = Math.min(row.left, line2.left);
      row.right = Math.max(row.right, line2.right);
      row.bottom = Math.max(row.bottom, line2.bottom);
    } else {
      rows.push({ left: line2.left, right: line2.right, top: line2.top, bottom: line2.bottom });
    }
  }
  if (!rows.length) return;
  const totalWidth = rows.reduce((width, row) => width + row.right - row.left, 0);
  let revealedWidth = 0;
  const frames = [];
  for (const [index, row] of rows.entries()) {
    const top = index === 0 ? -4 : row.top - box.top - 2;
    const bottom = row.bottom - box.top + 2;
    const frame2 = (edge, offset) => ({ ...typingMaskFrame(edge - box.left, top, bottom), offset });
    frames.push(frame2(index === 0 ? box.left : row.left - 2, revealedWidth / totalWidth));
    revealedWidth += row.right - row.left;
    const end = index === rows.length - 1 ? 1 : revealedWidth / totalWidth;
    frames.push(frame2(row.right + o.fadeWidth + 2, end));
  }
  return { frames, duration: Math.min(o.maxDuration, longestLabel * o.charMs) };
}
function typing({ el, o }, t, p) {
  const range = document.createRange();
  const cards2 = p.cards ? Array.from(p.cards) : [el], batch = [];
  for (const [index, card] of cards2.entries()) {
    const labels = typeof p.labels === "function" ? p.labels(card) : p.labels;
    const reveal = labels ? directoryCardReveal(card, range, labels, o) : {
      frames: typingFrames(card, range, o.fadeWidth),
      duration: Math.min(o.maxDuration, [...card.textContent].length * o.charMs)
    };
    if (reveal == null ? void 0 : reveal.frames.length) batch.push({ card, ...reveal, delay: (p.search ? index : Math.ceil(index / 2)) * o.staggerMs });
  }
  for (const { card, frames, duration, delay } of batch) {
    t.animate(card, frames.map((frame2) => ({
      ...frame2,
      maskImage: "linear-gradient(black, black), linear-gradient(to right, black calc(100% - " + o.fadeWidth + "px), transparent)",
      maskRepeat: "no-repeat",
      maskClip: "no-clip"
    })), duration, curves.typing, { delay, fill: "backwards" });
  }
}
function favorite({ el: button2, o }, t, p) {
  const [first, second] = button2.querySelectorAll("img,svg");
  const { outline: outline2 = first, heart = second, active } = p;
  if (!outline2 || !heart || typeof active !== "boolean") throw TypeError("Expected two icon layers and active");
  button2.setAttribute("aria-pressed", String(active));
  outline2.style.visibility = active ? "hidden" : "visible";
  heart.style.visibility = active ? "visible" : "hidden";
  if (calm() || p.animate === false) return;
  const saved = ["box-shadow", "background-color", "transition"].map((key) => [key, button2.style.getPropertyValue(key), button2.style.getPropertyPriority(key)]);
  for (const [key, value] of [["transition", "none"], ["background-color", "transparent"], ["box-shadow", "none"]]) button2.style.setProperty(key, value, "important");
  t.clean.push(() => {
    for (const [key, value, priority] of saved) button2.style.setProperty(key, value, priority);
  });
  const pane = button2.querySelector(":scope > .lg-pane");
  const prior = pane == null ? void 0 : pane.style.visibility, stack = button2.style.zIndex;
  if (pane) pane.style.visibility = "hidden";
  button2.style.zIndex = "21";
  t.clean.push(() => {
    button2.style.zIndex = stack;
    if (pane) pane.style.visibility = prior;
  });
  function layer(frames, duration, delay = 0, cut2) {
    const shape = heart.cloneNode(true);
    shape.removeAttribute("id");
    shape.setAttribute("aria-hidden", "true");
    Object.assign(shape.style, { gridArea: "1/1", pointerEvents: "none", visibility: "visible", opacity: "0" });
    shape.style.transformOrigin = "50% 55%";
    if (cut2) shape.style.clipPath = cut2;
    button2.append(shape);
    t.clean.push(() => shape.remove());
    const a = t.animate(shape, frames, duration, "linear", { delay });
    a == null ? void 0 : a.finished.then(() => shape.remove(), () => shape.remove());
  }
  if (active) {
    t.animate(outline2, [
      { visibility: "visible", opacity: 1, offset: 0 },
      { visibility: "visible", opacity: 1, offset: 0.65 },
      { visibility: "visible", opacity: 0 }
    ], o.outlineMs);
    const origin = heart.style.transformOrigin;
    heart.style.transformOrigin = "50% 55%";
    t.clean.push(() => heart.style.transformOrigin = origin);
    t.animate(heart, [
      { transform: "scale(0)", offset: 0 },
      { transform: "scale(.6,.48)", offset: 0.04 },
      { transform: "scale(1.15,.78)", offset: 0.085 },
      { transform: "scale(1.28,1)", offset: 0.11 },
      { transform: "translateY(-1px) scale(1.9,1.85)", offset: 0.14, easing: "ease-out" },
      { transform: "translateY(-4px) rotate(-6deg) scale(2.14,2)", offset: 0.3, easing: "ease-in" },
      { transform: "translateY(-3.7px) rotate(-4deg) scale(2.12,2)", offset: 0.36, easing: "ease-in-out" },
      { transform: "scale(1.44)", offset: 0.44, easing: "ease-in-out" },
      { transform: "translateY(-3.7px) rotate(5deg) scale(2.06,1.96)", offset: 0.545, easing: "ease-out" },
      { transform: "translateY(-4px) rotate(7deg) scale(2.14,2)", offset: 0.65, easing: "ease-in" },
      { transform: "translateY(-3.6px) rotate(5deg) scale(2.1,2)", offset: 0.69, easing: "ease-in-out" },
      { transform: "translateY(-1px) scale(1.27,1.6)", offset: 0.785, easing: "ease-out" },
      { transform: "scale(1.04,1.12)", offset: 0.84, easing: "ease-in-out" },
      { transform: "scale(1.1,.95)", offset: 0.9, easing: "ease-out" },
      { transform: "scale(1)" }
    ], o.beatMs, "linear");
    return;
  }
  layer([
    { transform: "scale(.72)", opacity: 0.2, easing: "cubic-bezier(.6,0,.9,.55)" },
    { transform: "scale(1)", opacity: 1, offset: 0.9, easing: "ease-in" },
    { transform: "scale(1.2)", opacity: 1 }
  ], o.splitMs);
  const crack = "54% 0%,45% 35%,58% 46%,45% 59%,54% 70%,48% 100%";
  for (const side of [-1, 1]) {
    const edge = side < 0 ? "0%" : "100%";
    layer([
      { transform: "scale(1.2)", opacity: 1, easing: "cubic-bezier(.15,.65,.3,1)" },
      { transform: `translateX(${side * 8.5}px) rotate(${side * 12}deg) scale(1.23)`, opacity: 1, offset: 0.68 },
      { transform: `translateX(${side * 9.5}px) rotate(${side * 14}deg) scale(1.23)`, opacity: 0 }
    ], o.splitMs, o.splitMs, `polygon(${edge} 0%,${crack},${edge} 100%)`);
  }
}

// src/interactions.js
var dragClose = /* @__PURE__ */ new WeakMap();
function disclosure(el, name, o, listen, clean2, controller) {
  const dialog = name === "popup" || name === "sheet", notice = name === "notice";
  const hidden = el.hidden, initialInert = el.inert;
  let opened = !hidden, animations = [], timer2, revision = 0;
  const from = name === "sheet" ? "translate3d(0," + o.travelPercent + "%,0)" : "translate3d(0," + o.offsetY + "px,0) scale(" + (o.scaleX ?? 1) + "," + (o.scaleY ?? 1) + ")";
  function stop2() {
    clearTimeout(timer2);
    for (const a of animations) a.cancel();
    animations = [];
    revision++;
  }
  function set(show, dragTransform) {
    if (show === opened && !(notice && show)) return;
    const cs = animations.length && o.interrupt === "continue" ? getComputedStyle(el) : null;
    const start = dragTransform ? { transform: dragTransform, opacity: 1 } : cs ? { transform: cs.transform, opacity: cs.opacity } : null;
    stop2();
    const id = revision;
    opened = show;
    el.hidden = false;
    el.inert = !show;
    if (show) controller == null ? void 0 : controller.refresh();
    const finish = () => {
      if (id !== revision) return;
      el.hidden = !show;
      for (const a of animations) a.cancel();
      animations = [];
    };
    const play2 = (key, off, on, ms2, easing) => {
      if (calm() || !ms2 || !el.animate) return;
      const frames = [{ [key]: (start == null ? void 0 : start[key]) ?? (show ? off : on) }, { [key]: show ? on : off }];
      if (name === "popup" && key === "transform") for (const f2 of frames) f2.transformOrigin = "50% 35%";
      if (name === "dropdown" && key === "transform") for (const f2 of frames) f2.transformOrigin = "top center";
      animations.push(el.animate(frames, { duration: ms2, delay: show ? o.delay : 0, easing, fill: "both" }));
    };
    const duration = show ? o.openMs : o.closeMs;
    const ease3 = dialog ? show ? "cubic-bezier(.32,.04,.18,1)" : "cubic-bezier(.4,0,.55,1)" : "cubic-bezier(.22,.8,.25,1)";
    if (notice) play2("translate", "0 " + o.offsetY + "px", "0 0", duration, ease3);
    else play2("transform", from, "none", duration, ease3);
    if (name !== "sheet") play2("opacity", 0, 1, (show ? o.fadeIn : o.fadeOut) ?? duration, dialog ? "ease-in-out" : ease3);
    if (animations.length) Promise.allSettled(animations.map((a) => a.finished)).then(finish);
    else finish();
    if (notice && show && o.visibleMs) timer2 = setTimeout(() => set(false), o.visibleMs + (calm() ? 0 : o.delay));
    el.dispatchEvent(new CustomEvent(show ? "glass:open" : "glass:close", { bubbles: true }));
  }
  if (name === "sheet") {
    dragClose.set(el, (from2) => set(false, from2));
    clean2.push(() => dragClose.delete(el));
  }
  listen(el, "keydown", (e) => {
    if (e.key === "Escape" && !e.defaultPrevented) set(false);
  });
  clean2.push(() => {
    stop2();
    el.hidden = hidden;
    el.inert = initialInert;
  });
  return { open: () => set(true), close: () => set(false), toggle: () => set(!opened), cancel: () => set(false) };
}
function field(el, o, listen, clean2) {
  const input = el.matches("input,textarea") ? el : el.querySelector("input,textarea");
  const restore = keepStyle(el, ["border-color", "--glass-field-light"]);
  const reset = keepStyle(input, ["color", "transition", "background-image", "background-clip", "-webkit-text-fill-color"]);
  const axis = (x2) => ({ x: x2, v: 0, to: x2 }), light = axis(0), x = axis(0.5), y = axis(0.5);
  let frame2 = 0, previous;
  function integrate(a, dt, damping) {
    const count3 = Math.ceil(dt * 240), h = dt / count3;
    for (let i = 0; i < count3; i++) {
      a.v += ((a.to - a.x) * o.stiffness - a.v * damping) * h;
      a.x += a.v * h;
    }
    if (Math.abs(a.to - a.x) > 1e-3 || Math.abs(a.v) > 0.025) return true;
    a.x = a.to;
    a.v = 0;
    return false;
  }
  function focus() {
    const active = input === document.activeElement;
    el.style.borderColor = active ? o.focus : o.idle;
    input.style.transition = calm() ? "none" : "color " + o.textMs + "ms ease-in-out, background-color " + o.textMs + "ms ease-in-out";
    if (active) input.style.color = "#fff";
    else input.style.color = foreground;
  }
  const foreground = input.style.color;
  function tick2(now) {
    frame2 = 0;
    const dt = Math.max(1e-3, Math.min(0.04, (now - previous) / 1e3));
    previous = now;
    const moving2 = [integrate(light, dt, o.lightDamping), integrate(x, dt, o.spotDamping), integrate(y, dt, o.spotDamping)].some(Boolean);
    if (calm() || !moving2 && !light.to) {
      restore();
      reset();
      focus();
      return;
    }
    const spot = "radial-gradient(circle at " + x.x * 100 + "% " + y.x * 100 + "%,rgba(255,255,255," + 0.25 * light.x + "),transparent " + o.spotRadius + "px)";
    el.style.setProperty("--glass-field-light", spot);
    input.style.backgroundImage = spot + ",linear-gradient(currentColor 0 0)";
    input.style.backgroundClip = "text";
    input.style.setProperty("-webkit-text-fill-color", "transparent");
    if (moving2) frame2 = requestAnimationFrame(tick2);
  }
  function point(e) {
    light.to = 0;
    if ((e == null ? void 0 : e.pointerType) === "mouse" && !input.disabled && !calm()) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      x.to = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      y.to = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      light.to = o.hoverLight;
    }
    if (!frame2) {
      previous = performance.now();
      frame2 = requestAnimationFrame(tick2);
    }
  }
  listen(input, "focus", focus);
  listen(input, "blur", focus);
  focus();
  for (const ev of ["pointermove", "pointerdown", "pointerenter"]) listen(el, ev, point);
  const cancel = () => point(null);
  listen(el, "pointerleave", cancel);
  listen(el, "pointercancel", cancel);
  clean2.push(() => {
    cancelAnimationFrame(frame2);
    restore();
    reset();
  });
  return { cancel };
}

// src/gestures.js
var bindings = /* @__PURE__ */ new WeakMap();
var session;
var users = 0;
function presses() {
  const style = document.createElement("style");
  style.textContent = `@media(prefers-reduced-motion:no-preference){
    [data-lg-spring]{translate:var(--lg-pull-x,0px) var(--lg-pull-y,0px);scale:var(--lg-grow-x,1) var(--lg-grow-y,1)}
    [data-lg-spring-static]{position:relative}
    [data-lg-spring-raised]{z-index:1}
    [data-lg-spring-light]::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;opacity:var(--lg-light,0);
      background:radial-gradient(circle at var(--lg-light-x,50%) var(--lg-light-y,50%),rgb(255 255 255 / 25%),transparent 150px)}
  }`;
  document.head.append(style);
  const off = [];
  const on = (el, type, fn, opts) => {
    el.addEventListener(type, fn, opts);
    off.push(() => el.removeEventListener(type, fn, opts));
  };
  const listen = (type, fn) => on(document, type, fn, { capture: true, passive: true });
  const reduced2 = matchMedia("(prefers-reduced-motion: reduce)");
  const properties2 = ["--lg-pull-x", "--lg-pull-y", "--lg-grow-x", "--lg-grow-y", "--lg-light", "--lg-light-x", "--lg-light-y"];
  const moving2 = /* @__PURE__ */ new Map();
  let current, press2, frame2, previous, cancelledClick, holdTimer;
  function surface(target) {
    var _a;
    const node2 = (_a = target == null ? void 0 : target.closest) == null ? void 0 : _a.call(target, "[data-lg-touch]");
    if (!node2 || !bindings.has(node2) || node2.closest("[inert]") || node2.matches(":disabled,[aria-disabled=true]")) return;
    if (target.closest("button,input,select,a,textarea,[role=button]") && !target.closest("button,input,select,a,textarea,[role=button]").contains(node2)) return;
    return node2;
  }
  function remove(item) {
    const { node: node2 } = item;
    moving2.delete(node2);
    node2.removeAttribute("data-lg-spring");
    node2.removeAttribute("data-lg-spring-static");
    node2.removeAttribute("data-lg-spring-raised");
    node2.removeAttribute("data-lg-spring-light");
    for (const key of properties2) node2.style.removeProperty(key);
    if (item === current) cancel();
  }
  function wake2() {
    if (frame2 || !moving2.size) return;
    previous = performance.now();
    frame2 = requestAnimationFrame(tick2);
  }
  function cancel() {
    clearTimeout(holdTimer);
    document.removeEventListener("touchmove", holdTouch, true);
    current = press2 = null;
    wake2();
  }
  function reset() {
    cancel();
    cancelAnimationFrame(frame2);
    frame2 = 0;
    for (const item of moving2.values()) remove(item);
  }
  function spring(axis, goal, dt, damping) {
    const steps = Math.ceil(dt * 240);
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      axis.v += ((goal - axis.x) * axis.stiffness - axis.v * damping) * h;
      axis.x += axis.v * h;
    }
    if (Math.abs(goal - axis.x) > 1e-3 || Math.abs(axis.v) > 0.025) return true;
    axis.x = goal;
    axis.v = 0;
    return false;
  }
  function tick2(now) {
    frame2 = 0;
    const dt = Math.max(1e-3, Math.min(0.04, (now - previous) / 1e3));
    previous = now;
    for (const item of moving2.values()) {
      const { node: node2, x, y, growth, light, spotX, spotY, rect } = item;
      if (!node2.isConnected) {
        remove(item);
        continue;
      }
      if (item === current && node2.matches(":disabled,[aria-disabled=true]")) cancel();
      const active = item === current;
      const pressed = active && press2;
      if (growth.x >= 0.85) item.finishTap = false;
      const expanding = pressed || item.finishTap;
      const held = pressed && press2.held;
      const { o } = item;
      const damping = held ? o.holdDamping : o.releaseDamping;
      const targetX = held ? item.travel * Math.tanh((item.cx - press2.x) / o.pullDistance) : 0;
      const targetY = held ? item.travel * Math.tanh((item.cy - press2.y) / o.pullDistance) : 0;
      let running2 = spring(x, targetX, dt, damping);
      running2 = spring(y, targetY, dt, damping) || running2;
      running2 = spring(growth, expanding ? 1 : 0, dt * item.zoomRate, expanding ? o.pressDamping : o.releaseDamping) || running2;
      running2 = spring(light, pressed ? item.pressLight : active ? item.hoverLight : 0, dt, o.lightDamping) || running2;
      const scale = 1 + item.zoom * growth.x;
      const pull = (Math.abs(x.x) - Math.abs(y.x)) / item.travel;
      const stretch = 1 + pull * growth.x * item.elasticity;
      const room2 = x.x > 0 ? item.right : rect.left;
      const sx = Math.min(scale * stretch, 1 + 2 * Math.max(0, room2 - Math.abs(x.x) - 3) / rect.width);
      const sy = scale / stretch;
      if (active) {
        const ratio = (v) => Math.min(1, Math.max(0, v));
        running2 = spring(spotX, ratio(0.5 + (item.cx - rect.left - rect.width / 2 - x.x) / (rect.width * sx)), dt, o.spotDamping) || running2;
        running2 = spring(spotY, ratio(0.5 + (item.cy - rect.top - rect.height / 2 - y.x) / (rect.height * sy)), dt, o.spotDamping) || running2;
      }
      if (!active && !running2) {
        remove(item);
        continue;
      }
      const style2 = node2.style;
      if (node2.hasAttribute("data-lg-spring")) {
        style2.setProperty("--lg-pull-x", x.x + "px");
        style2.setProperty("--lg-pull-y", y.x + "px");
        style2.setProperty("--lg-grow-x", sx);
        style2.setProperty("--lg-grow-y", sy);
      }
      if (running2 && !frame2) frame2 = requestAnimationFrame(tick2);
      if (!node2.hasAttribute("data-lg-spring-light")) continue;
      style2.setProperty("--lg-light", light.x);
      if (active) {
        style2.setProperty("--lg-light-x", spotX.x * 100 + "%");
        style2.setProperty("--lg-light-y", spotY.x * 100 + "%");
      }
    }
  }
  function point(node2, event) {
    if (!node2 || reduced2.matches) return cancel();
    if ((current == null ? void 0 : current.node) !== node2) {
      current = moving2.get(node2);
      if (!current) {
        const rect2 = node2.getBoundingClientRect();
        if (!rect2.width || !rect2.height) return cancel();
        const { name, o } = bindings.get(node2);
        const axis = (x = 0) => ({ x, v: 0, stiffness: o.stiffness });
        const card = rect2.height > 84 || name === "cardPress", travel3 = o.travel;
        const extent2 = Math.max(rect2.width, rect2.height);
        const zoom = card ? 9 / extent2 : Math.min(0.14, 20 / extent2);
        const elasticity = card ? 0.012 : Math.min(0.06, 7 / extent2);
        current = {
          node: node2,
          rect: rect2,
          o,
          travel: travel3,
          zoom: zoom * o.gain,
          zoomRate: o.zoomRate,
          elasticity,
          right: innerWidth - rect2.right,
          x: axis(),
          y: axis(),
          growth: axis(),
          light: axis(),
          spotX: axis(0.5),
          spotY: axis(0.5)
        };
        moving2.set(node2, current);
        const css2 = getComputedStyle(node2);
        const rgb = css2.backgroundColor.match(/^rgba?\((\d+), (\d+), (\d+)/);
        const neutral = rgb && rgb[1] === rgb[2] && rgb[2] === rgb[3];
        const dim = node2.localName === "summary" || neutral && !css2.backgroundImage.includes("gradient(") && !node2.hasAttribute("data-lg-art");
        current.hoverLight = (dim ? 0.304 : 0.352) * (card ? 0.5 : 1);
        current.pressLight = dim || card ? 0.62 : 1;
        const staticPosition = css2.position === "static";
        const raise = css2.zIndex === "auto";
        const free = getComputedStyle(node2, "::before").content === "none";
        node2.toggleAttribute("data-lg-spring-static", staticPosition && free);
        node2.toggleAttribute("data-lg-spring-raised", raise);
        node2.toggleAttribute("data-lg-spring-light", free);
        node2.setAttribute("data-lg-spring", "");
      }
    }
    const { rect } = current;
    current.cx = (event == null ? void 0 : event.clientX) ?? rect.left + rect.width / 2;
    current.cy = (event == null ? void 0 : event.clientY) ?? rect.top + rect.height / 2;
    wake2();
  }
  function begin(node2, id, event) {
    point(node2, event);
    if (!current) return;
    clearTimeout(holdTimer);
    press2 = { id, x: current.cx, y: current.cy, held: false };
    if (event && !node2.closest("[data-no-pull]")) holdTimer = setTimeout(() => {
      if (!press2 || press2.id !== id) return;
      press2.held = true;
      if (event.pointerType === "touch") document.addEventListener("touchmove", holdTouch, { capture: true, passive: false });
      wake2();
    }, bindings.get(node2).o.holdMs);
    current.spotX.x = (press2.x - current.rect.left) / current.rect.width;
    current.spotY.x = (press2.y - current.rect.top) / current.rect.height;
    current.growth.v = Math.max(12, current.growth.v);
  }
  const isPressed = (event) => !!press2 && press2.id === event.pointerId;
  const isHeld = (event) => isPressed(event) && press2.held;
  listen("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelledClick = null;
    begin(surface(event.target), event.pointerId, event);
  });
  function holdTouch(event) {
    if (event.touches.length > 1) return cancel();
    if ((press2 == null ? void 0 : press2.held) && event.cancelable) event.preventDefault();
  }
  listen("pointermove", (event) => {
    if (!event.isPrimary) return;
    if (isPressed(event)) {
      if (!(event.buttons & 1)) return cancel();
      point(current.node, event);
    } else if (!press2 && !event.buttons && event.pointerType === "mouse") {
      point(surface(event.target), event);
    }
  });
  listen("pointerout", (event) => {
    if (!press2 && current && !current.node.contains(event.relatedTarget)) cancel();
  });
  listen("pointerup", (event) => {
    var _a;
    if (!isPressed(event)) return;
    const { rect, node: node2 } = current;
    clearTimeout(holdTimer);
    document.removeEventListener("touchmove", holdTouch, true);
    press2 = null;
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (!outside && ((_a = bindings.get(node2)) == null ? void 0 : _a.name) === "offerPress" && current.growth.x < 0.85) {
      current.finishTap = true;
    }
    if (outside) cancelledClick = node2;
    if (!outside && event.pointerType === "mouse") point(node2, event);
    else cancel();
  });
  on(document, "click", (event) => {
    if (!event.detail || !(cancelledClick == null ? void 0 : cancelledClick.contains(event.target))) return;
    cancelledClick = null;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  on(document, "dragstart", (event) => {
    if (press2 && current.node.contains(event.target)) event.preventDefault();
  }, true);
  listen("pointercancel", (event) => {
    if (isPressed(event)) cancel();
  });
  listen("keydown", (event) => {
    if (event.key === "Escape") cancel();
    if (!press2 && !event.repeat && [" ", "Enter"].includes(event.key)) begin(surface(event.target), event.key);
  });
  listen("keyup", (event) => {
    if ((press2 == null ? void 0 : press2.id) === event.key) cancel();
  });
  listen("focusout", () => {
    if (typeof (press2 == null ? void 0 : press2.id) === "string") cancel();
  });
  listen("scroll", cancel);
  on(window, "blur", reset);
  on(window, "resize", reset);
  on(document, "visibilitychange", reset);
  on(reduced2, "change", reset);
  return { isHeld, cancel, release(node2) {
    if (cancelledClick === node2) cancelledClick = null;
    if ((current == null ? void 0 : current.node) === node2) cancel();
    if (moving2.has(node2)) remove(moving2.get(node2));
  }, destroy() {
    reset();
    style.remove();
    off.forEach((f2) => f2());
  } };
}
function bindGesture(ctx) {
  const { el, name, o, listen, clean: clean2, restore } = ctx;
  if (["surfacePress", "cardPress", "offerPress"].includes(name)) {
    if (!users++) session = presses();
    bindings.set(el, { name, o });
    el.setAttribute("data-lg-touch", "");
    const cancel = () => session.release(el);
    clean2.push(() => {
      bindings.delete(el);
      el.removeAttribute("data-lg-touch");
      if (!--users) {
        session.destroy();
        session = null;
      }
    });
    return { cancel };
  }
  if (name === "sheetDrag") return grip(ctx);
  if (!["cardTilt", "statTilt", "reviewTilt"].includes(name)) return;
  const review = name === "reviewTilt", face = el.querySelector("[data-lg-face]") || el.firstElementChild || el;
  const props = ["--lg-sx", "--lg-sy", "--lg-px", "--lg-py"];
  restore(face, "transition", "transform", ...props);
  const original2 = face.style.transform;
  let frame2 = 0, point, held = false, timer2;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const transition = (ms2) => {
    face.style.transition = (review ? ["transform"] : props).map((k) => k + " " + ms2 + "ms " + curves.tilt).join(",");
  };
  if (!review) {
    if (typeof CSS !== "undefined" && CSS.registerProperty && !registered) {
      for (const [i, key] of props.entries()) try {
        CSS.registerProperty({ name: key, syntax: "<number>", inherits: true, initialValue: i < 2 ? "1" : "0" });
      } catch {
      }
      registered = true;
    }
    face.style.transform = "matrix3d(var(--lg-sx,1),0,0,var(--lg-px,0),0,var(--lg-sy,1),0,var(--lg-py,0),0,0,1,0,0,0,0,1)";
  }
  function reset() {
    clearTimeout(timer2);
    held = false;
    cancelAnimationFrame(frame2);
    frame2 = 0;
    transition(calm() ? 0 : el.matches(":hover") ? o.enterMs : o.returnMs);
    if (review) face.style.transform = original2;
    else for (const prop of props) face.style.removeProperty(prop);
  }
  function update() {
    frame2 = 0;
    if (!el.isConnected || calm()) return reset();
    const rect = el.getBoundingClientRect(), event = point;
    if (!rect.width || !rect.height) return reset();
    transition(el.matches(":hover") ? o.enterMs : o.returnMs);
    if (review) {
      const x = Math.max(-1, Math.min(1, 2 * (event.clientX - rect.left) / rect.width - 1));
      const y = Math.max(-1, Math.min(1, 2 * (event.clientY - rect.top) / rect.height - 1));
      face.style.transform = "perspective(" + o.perspective + "px) rotateX(" + -y * o.angle + "deg) rotateY(" + x * o.angle + "deg) scale(" + o.scale + ")";
    } else {
      const group = el.parentElement, maxInset = o.inset;
      const halfWidth = rect.width / 2;
      const halfHeight = rect.height / 2;
      if (!halfWidth || !halfHeight) return;
      const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / halfWidth - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / halfHeight - 1));
      const strength = Math.max(Math.abs(x), Math.abs(y));
      const gaps = getComputedStyle(group);
      const outwardX = Math.max(0, ((parseFloat(gaps.columnGap) || 0) - 6) / 2);
      const outwardY = Math.max(0, ((parseFloat(gaps.rowGap) || 0) - 6) / 2);
      const inset = Math.min(maxInset, halfWidth / 2, halfHeight / 2);
      const depth = strength * Math.min(
        (inset + outwardX) / (rect.width - inset + outwardX),
        (inset + outwardY) / (rect.height - inset + outwardY)
      );
      const direction = Math.abs(x) + Math.abs(y) || 1;
      const values = [
        (1 - depth) * (1 + outwardX * strength / halfWidth),
        (1 - depth) * (1 + outwardY * strength / halfHeight),
        depth * x / (direction * halfWidth),
        depth * y / (direction * halfHeight)
      ];
      props.forEach((k, i) => face.style.setProperty(k, values[i]));
    }
  }
  listen(el, "pointerdown", (e) => {
    reset();
    if (!review && e.button === 0 && !bindings.has(el)) timer2 = setTimeout(() => held = true, 170);
  });
  listen(el, "pointermove", (e) => {
    if (review && e.pointerType !== "mouse" || calm() || !matchMedia("(any-hover: hover)").matches) return reset();
    if (review && e.buttons) return reset();
    if (!review && !((session == null ? void 0 : session.isHeld(e)) || held)) return;
    point = e;
    if (!review) update();
    else if (!frame2) frame2 = requestAnimationFrame(update);
  }, { passive: true });
  for (const type of ["pointercancel", "lostpointercapture", "pointerleave", "pointerup"]) listen(el, type, reset);
  listen(window, "blur", reset);
  listen(window, "scroll", reset, true);
  listen(media, "change", reset);
  return { cancel: reset, play({ point: sample2 } = {}) {
    if (!sample2) return Promise.resolve(true);
    if (!Number.isFinite(sample2.x) || !Number.isFinite(sample2.y)) throw TypeError("Expected viewport coordinates");
    point = { clientX: sample2.x, clientY: sample2.y };
    cancelAnimationFrame(frame2);
    update();
    const jobs2 = face.getAnimations().filter((a) => review ? a.transitionProperty === "transform" : props.includes(a.transitionProperty));
    return Promise.all(jobs2.map((a) => a.finished)).then(() => true, () => false);
  } };
}
var registered = false;
function grip({ el, o, listen, restore, start, cancel }) {
  const handle = el.querySelector("[data-lg-grip]") || el;
  let drag, moved2 = false;
  restore(handle, "touch-action");
  handle.style.touchAction = "none";
  restore(el, "transform");
  const initial = el.style.transform;
  listen(handle, "pointerdown", (e) => {
    if (!e.isPrimary || e.button) return;
    cancel();
    moved2 = false;
    drag = { id: e.pointerId, start: e.clientY, y: e.clientY, time: e.timeStamp, velocity: 0 };
    if (e.isTrusted) handle.setPointerCapture(e.pointerId);
  });
  listen(handle, "pointermove", (e) => {
    if ((drag == null ? void 0 : drag.id) !== e.pointerId) return;
    const dt = e.timeStamp - drag.time;
    if (dt > 0) {
      const speed2 = (e.clientY - drag.y) / dt;
      drag.velocity = dt > 80 ? speed2 : 0.35 * drag.velocity + 0.65 * speed2;
      drag.y = e.clientY;
      drag.time = e.timeStamp;
    }
    const distance = e.clientY - drag.start;
    moved2 ||= Math.abs(distance) >= 5;
    if (calm() || !drag.active && distance < 5) return;
    drag.active = true;
    el.style.transform = "translate3d(0," + Math.max(0, distance) + "px,0)";
  });
  function end(e) {
    if (e.pointerId !== (drag == null ? void 0 : drag.id)) return;
    const d = e.clientY - drag.start, v = e.timeStamp - drag.time < 80 ? drag.velocity : 0;
    const close = e.type === "pointerup" && (d > o.threshold || d > o.flickDistance && v > o.flickSpeed);
    const active = drag.active;
    drag = null;
    const from = getComputedStyle(el).transform;
    el.style.transform = initial;
    if (close && !el.dispatchEvent(new CustomEvent("glass:dismiss", { bubbles: true, cancelable: true }))) return;
    if (close && dragClose.has(el)) {
      dragClose.get(el)(from);
      return;
    }
    const t = start();
    if (!calm() && (active || close)) t.animate(el, [{ transform: from }, { transform: close ? "translate3d(0,100%,0)" : initial || "none" }], close ? o.closeMs : o.returnMs, close ? curves.exit : curves.travel, { fill: "both" });
    if (close) t.success.push(() => {
      el.hidden = true;
      el.dispatchEvent(new CustomEvent("glass:close", { bubbles: true }));
    });
    t.done();
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) listen(handle, type, end);
  listen(el, "click", (e) => {
    if (moved2 && e.detail) {
      moved2 = false;
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  return { cancel() {
    cancel();
    drag = null;
    el.style.transform = initial;
  } };
}
function bindScroll(ctx) {
  const { name, el, o, start, cancel, listen, restore, clean: clean2 } = ctx;
  if (name === "scroll") {
    return { play({ target, position: position2 = 0, obstacle, end: end2 = false, update } = {}) {
      const t = start(), near = el.scrollHeight - el.clientHeight - el.scrollTop <= o.nearEnd;
      update == null ? void 0 : update();
      const offset = (obstacle == null ? void 0 : obstacle.getBoundingClientRect().bottom) ?? (el === document.scrollingElement ? 0 : el.getBoundingClientRect().top);
      const top = end2 ? el.scrollHeight : target ? el.scrollTop + target.getBoundingClientRect().top - offset : position2;
      const smooth3 = !calm() && (!end2 || near);
      const dest = Math.max(0, Math.min(top, el.scrollHeight - el.clientHeight));
      el.scrollTo({ top, behavior: smooth3 ? "smooth" : "instant" });
      if (!smooth3 || Math.abs(dest - el.scrollTop) < 1) return t.done();
      let prior = el.scrollTop, still = 0;
      t.clean.push(() => el.scrollTo({ top: el.scrollTop, behavior: "instant" }));
      return t.frame(() => {
        still = prior === el.scrollTop ? still + 1 : 0;
        prior = el.scrollTop;
        return Math.abs(prior - dest) >= 1 && still < 8;
      });
    } };
  }
  if (name === "directoryScroll") {
    const target = el === document.scrollingElement ? window : el;
    for (const type of ["wheel", "pointerdown", "touchstart", "keydown"]) listen(target, type, cancel, { passive: true, capture: true });
    return { play(p = {}) {
      const t = start();
      const destination = () => p.target ? el.scrollTop + p.target.getBoundingClientRect().top - (typeof p.top === "function" ? p.top() : p.top ?? (target === window ? 0 : el.getBoundingClientRect().top)) - (parseFloat(getComputedStyle(p.target).scrollMarginTop) || 0) : p.position || 0;
      const from = el.scrollTop;
      const distance = Math.max(0, Math.min(destination(), el.scrollHeight - el.clientHeight)) - from;
      if (calm() || !distance) {
        el.scrollTop = from + distance;
        return t.done();
      }
      const travel3 = Math.sign(distance) * Math.min(Math.abs(distance), el.clientHeight * o.viewports);
      const skip = distance - travel3, fade3 = p.fade || el, old = fade3.style.opacity;
      const duration = skip ? o.jumpMs : Math.min(o.maxDuration, o.baseMs + Math.sqrt(Math.abs(distance)) * 6);
      if (skip) t.clean.push(() => fade3.style.opacity = old);
      let begin;
      return t.frame((now) => {
        begin ??= now;
        const k = calm() || !duration ? 1 : Math.min(1, (now - begin) / duration);
        const f2 = 1 - (1 - k) ** 3 * (1 + 3 * k);
        if (skip) {
          const a = Math.min(1, Math.abs(f2 - 0.5) * 3);
          fade3.style.opacity = a * a * (3 - 2 * a);
        }
        target.scrollTo({ top: f2 >= 0.5 ? destination() - travel3 * (1 - f2) : from + travel3 * f2, behavior: "instant" });
        return k < 1;
      });
    } };
  }
  if (!["rail", "tagRail", "tabRail", "stripReveal"].includes(name)) return;
  const tabs2 = name === "tabRail", limit = () => Math.max(0, el.scrollWidth - el.clientWidth);
  const rtl = name === "stripReveal" && getComputedStyle(el).direction === "rtl";
  const clamp6 = (n2) => rtl ? Math.max(-limit(), Math.min(0, n2)) : Math.max(0, Math.min(limit(), n2));
  const inset = () => parseFloat(getComputedStyle(el).paddingLeft) + o.fadeWidth;
  let motion2, drag, suppress = false;
  if (name === "stripReveal") {
    for (const event of ["pointerdown", "wheel"]) listen(el, event, cancel, { passive: true });
    return { play({ track, item }) {
      const css2 = getComputedStyle(el), x = el.scrollLeft;
      const left = track.offsetLeft + track.clientLeft + item.x;
      const padding = (value) => Number.isFinite(parseFloat(value)) ? parseFloat(value) : o.fadeWidth;
      const start2 = left - padding(css2.scrollPaddingLeft);
      const end2 = left + item.w + padding(css2.scrollPaddingRight) - el.clientWidth;
      if (x <= start2 && x >= end2) {
        cancel();
        return Promise.resolve(true);
      }
      return glide(x > start2 ? Math.floor(start2) : Math.ceil(end2), "tab");
    } };
  }
  function edges() {
    const x = clamp6(el.scrollLeft), y = limit() - x, w = o.fadeWidth;
    if (tabs2) {
      const left = Math.min(inset(), x), right = Math.min(inset(), y);
      el.style.maskImage = "linear-gradient(90deg,transparent " + (left - w) + "px,#000 " + left + "px,#000 calc(100% - " + right + "px),transparent calc(100% - " + (right - w) + "px))";
    } else if (name === "tagRail") {
      el.style.maskImage = x > 0.5 || y > 0.5 ? "linear-gradient(90deg," + (x > 0.5 ? "transparent" : "#000") + ",#000 " + w + "px,#000 calc(100% - " + w + "px)," + (y > 0.5 ? "transparent" : "#000") + ")" : "none";
    }
  }
  if (name !== "rail") {
    restore(el, "mask-image", "-webkit-mask-image");
    const size = new ResizeObserver(edges);
    size.observe(el);
    clean2.push(() => size.disconnect());
    listen(el, "scroll", edges, { passive: true });
    if (document.fonts) listen(document.fonts, "loadingdone", edges);
    edges();
  }
  function glide(x, mode) {
    const target = clamp6(x);
    if (calm()) {
      cancel();
      el.scrollLeft = target;
      return Promise.resolve(true);
    }
    if (motion2) {
      Object.assign(motion2, { target, mode });
      return motion2.t.result;
    }
    const position2 = el.scrollLeft;
    if (position2 === target) return Promise.resolve(true);
    const t = start();
    motion2 = { position: position2, target, mode, speed: 0, last: performance.now(), t };
    t.clean.push(() => motion2 = null);
    return t.frame((now) => {
      if (calm()) {
        if (motion2.mode !== "coast") el.scrollLeft = motion2.target;
        return false;
      }
      const elapsed = Math.max(0, Math.min(now - motion2.last, 32));
      motion2.last = Math.max(now, motion2.last);
      const remaining = motion2.target - motion2.position, tau = o[motion2.mode + "Ms"], decay = Math.exp(-elapsed / tau);
      const velocity = remaining > 0 ? Math.min(motion2.speed, remaining / tau) : Math.max(motion2.speed, remaining / tau);
      const rate = velocity - remaining / tau;
      motion2.position = motion2.target + (rate * elapsed - remaining) * decay;
      motion2.speed = (velocity - rate * elapsed / tau) * decay;
      if (Math.abs(motion2.target - motion2.position) < 0.5 && Math.abs(motion2.speed) < 0.015) {
        el.scrollLeft = motion2.target;
        return false;
      }
      el.scrollLeft = motion2.position;
    });
  }
  listen(el, "wheel", (e) => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || e.ctrlKey || e.defaultPrevented || !e.cancelable || (drag == null ? void 0 : drag.active)) return;
    if (!e.shiftKey && (!tabs2 || e.deltaX)) {
      if (e.deltaX) cancel();
      return;
    }
    const delta = (e.deltaY || e.deltaX) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1);
    if (!delta || !limit()) return;
    const continuing = (motion2 == null ? void 0 : motion2.mode) === "wheel" && (motion2.target - motion2.position) * delta > 0;
    const from = continuing ? motion2.target : (motion2 == null ? void 0 : motion2.position) ?? el.scrollLeft;
    const next = clamp6(from + Math.min(el.clientWidth * 0.6, Math.abs(delta)) * Math.sign(delta));
    if (next === from && !e.shiftKey) return;
    e.preventDefault();
    glide(next, "wheel");
  }, { passive: false });
  listen(el, "pointerdown", (e) => {
    if (!e.isPrimary) return;
    cancel();
    suppress = false;
    if (e.button || e.pointerType !== "mouse" || !limit() || e.target.closest("input,textarea,select,[contenteditable]") || getComputedStyle(e.target).userSelect === "text") return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastTime: e.timeStamp, speed: 0 };
    if (tabs2) e.stopPropagation();
  }, true);
  listen(window, "pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!(e.buttons & 1)) {
      drag = null;
      return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.active) {
      if (session == null ? void 0 : session.isHeld(e)) {
        drag = null;
        return;
      }
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        drag = null;
        return;
      }
      session == null ? void 0 : session.cancel();
      drag.active = suppress = true;
      drag.start = el.scrollLeft;
      if (e.isTrusted) el.setPointerCapture(e.pointerId);
    }
    const dt = e.timeStamp - drag.lastTime;
    if (dt > 0) {
      const v = Math.max(-2, Math.min(2, (drag.lastX - e.clientX) / dt));
      drag.speed += (v - drag.speed) * (1 - Math.exp(-dt / (v * drag.speed < 0 ? 12 : 36)));
      drag.lastX = e.clientX;
      drag.lastTime = e.timeStamp;
    }
    drag.next = clamp6(drag.start - dx);
    glide(drag.next, "drag");
  }, true);
  function end(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const { active, next, speed: speed2, lastTime } = drag;
    drag = null;
    if (!active || e.type !== "pointerup" || calm()) return;
    const target = clamp6(next + speed2 * Math.exp(-Math.max(0, e.timeStamp - lastTime - 16) / 32) * 185);
    if (Math.abs(target - next) > 2) glide(target, "coast");
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) listen(window, type, end, true);
  listen(window, "blur", () => {
    drag = null;
  });
  for (const type of ["dragstart", "selectstart"]) listen(el, type, (e) => {
    if (drag) e.preventDefault();
  });
  listen(el, "click", (e) => {
    if (suppress && e.detail) {
      suppress = false;
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  }, true);
  return { cancel() {
    drag = null;
    cancel();
  }, play({ target, position: position2, mode = "tab" } = {}) {
    if (!["wheel", "coast", "tab", "drag"].includes(mode)) throw TypeError("Unknown scroll mode");
    if (target && !tabs2) {
      const box = el.getBoundingClientRect(), rect = target.getBoundingClientRect();
      if (rect.left < box.left - 0.5 || rect.right > box.right + 0.5) {
        const right = box.right - parseFloat(getComputedStyle(el).paddingRight);
        el.scrollLeft += rect.left < box.left ? rect.left - box.left : Math.max(0, rect.right - right);
      }
      return Promise.resolve(true);
    }
    if (target) {
      const left = target.offsetLeft - inset(), right = target.offsetLeft + target.offsetWidth + inset() - el.clientWidth;
      position2 = Math.max(right, Math.min(left, el.scrollLeft));
    }
    if (!Number.isFinite(position2)) throw TypeError("Expected a scroll target or position");
    return glide(position2, mode);
  } };
}

// src/chat.js
function interrupt(el, stop2) {
  const abort = new AbortController();
  for (const event of ["wheel", "pointerdown", "keydown"]) el.addEventListener(event, stop2, { passive: true, signal: abort.signal });
  return () => abort.abort();
}
function reply({ el, o, start }, { open: open3 = true, scroller, animate: animate2 = true }) {
  const atEnd = scroller && scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 1;
  if (open3 && !el.hidden && !el.inert) return Promise.resolve(true);
  const motion2 = animate2 && !calm() && (open3 || !el.hidden);
  const { marginBottom, clipPath, opacity } = getComputedStyle(el);
  const before = el.hidden ? null : { marginBottom, clipPath, opacity };
  const t = start();
  el.inert = !open3;
  el.hidden = false;
  let follow2 = atEnd;
  t.clean.push(() => {
    el.hidden = !open3;
    if (follow2) scroller.scrollTop = scroller.scrollHeight;
  });
  if (!motion2) return t.done();
  const collapsed = { marginBottom: -el.offsetHeight + "px", clipPath: "inset(0 0 100% round " + o.radius + "px)", opacity: 0 };
  const expanded = { marginBottom: getComputedStyle(el).marginBottom, clipPath: "inset(0 round " + o.radius + "px)", opacity: 1 };
  if ((before == null ? void 0 : before.clipPath) === "none") before.clipPath = expanded.clipPath;
  const first = before ?? collapsed;
  t.animate(el, [open3 ? { ...first, opacity: 1 } : first, open3 ? expanded : collapsed], open3 ? o.openMs : o.closeMs, curves.reply, { fill: "both" });
  if (open3) for (const child of el.children) t.animate(child, [{ opacity: 0 }, { opacity: 1 }], o.childMs, "ease-out");
  if (atEnd) {
    const resize = new ResizeObserver(() => {
      if (follow2) scroller.scrollTop = scroller.scrollHeight;
    });
    resize.observe(scroller);
    t.clean.push(() => resize.disconnect(), interrupt(scroller, () => {
      follow2 = false;
      resize.disconnect();
    }));
  }
  return t.done();
}
function quote({ el, o, start, cancel }, { target, viewport = el.getBoundingClientRect(), obstacle }) {
  if (!target) throw TypeError("Expected a quote target");
  const t = start();
  const top = Math.max(viewport.top, (obstacle == null ? void 0 : obstacle.getBoundingClientRect().bottom) ?? viewport.top);
  const rect = target.getBoundingClientRect(), from = el.scrollTop;
  const to = Math.max(0, Math.min(
    el.scrollHeight - el.clientHeight,
    from + rect.top - top - Math.max(0, (viewport.bottom - top - rect.height) / 2)
  ));
  function highlight() {
    const lit = { backgroundColor: "#adccef", boxShadow: "0 0 0 3px #4482c138" };
    const rest2 = { backgroundColor: getComputedStyle(target).backgroundColor, boxShadow: "0 0 0 3px #4482c100" };
    t.animate(target, calm() ? [lit, lit] : [rest2, { ...lit, offset: 0.1 }, { ...lit, offset: 0.46 }, rest2], o.highlightMs, "ease-out");
    t.done();
  }
  if (calm() || !o.duration || Math.abs(to - from) < 1) {
    el.scrollTop = to;
    highlight();
    return t.result;
  }
  const begin = performance.now(), stop2 = interrupt(el, cancel);
  let frame2;
  function step(now) {
    const k = Math.max(0, Math.min(1, (now - begin) / o.duration));
    el.scrollTop = from + (to - from) * k * k * (3 - 2 * k);
    if (k < 1) frame2 = requestAnimationFrame(step);
    else {
      stop2();
      highlight();
    }
  }
  frame2 = requestAnimationFrame(step);
  t.clean.push(stop2, () => cancelAnimationFrame(frame2));
  return t.result;
}
function menu2({ el, o, start, cancel, restore, listen, clean: clean2 }) {
  restore(el, "left", "top", "transform-origin");
  let anchor, reset, hold, held;
  let returning;
  function release(animate2 = false) {
    if (!reset) return;
    const scale = getComputedStyle(anchor).scale;
    reset();
    reset = null;
    if (animate2 && !calm() && scale !== "none" && o.anchorMs) {
      returning = anchor.animate([{ scale }, { scale: "1" }], { duration: o.anchorMs, easing: curves.out });
    }
  }
  function play2({
    open: open3 = true,
    anchor: node2 = anchor,
    container = el.parentElement,
    point,
    viewport = container.getBoundingClientRect(),
    top = viewport.top,
    right = false
  } = {}) {
    var _a, _b;
    if (open3 && !node2) throw TypeError("Expected a menu anchor");
    const { transform, opacity } = getComputedStyle(el);
    const t = start();
    returning == null ? void 0 : returning.cancel();
    release(!open3);
    el.inert = !open3;
    if (!open3) {
      if (!calm() && !el.hidden) t.animate(el, [{ transform, opacity }, { transform: "scale(.86)", opacity: 0 }], o.closeMs);
      t.clean.push(() => {
        el.hidden = true;
      });
      return t.done();
    }
    anchor = node2;
    el.hidden = false;
    const bounds = container.getBoundingClientRect();
    const rect = point ? { top: point.y, bottom: point.y, left: point.x, right: point.x } : anchor.getBoundingClientRect();
    const alignRight = point ? point.x > bounds.left + bounds.width / 2 : right;
    top += 6;
    const bottom = viewport.bottom - el.offsetHeight, above2 = rect.top - el.offsetHeight - 8;
    const below = above2 < top && viewport.bottom - rect.bottom > rect.top - top;
    const x = alignRight ? rect.right - el.offsetWidth : rect.left;
    el.style.left = Math.max(12, Math.min(x - bounds.left, bounds.width - el.offsetWidth - 12)) + "px";
    el.style.top = Math.min(bottom, Math.max(top, below ? rect.bottom + 8 : above2)) - bounds.top + "px";
    el.style.transformOrigin = (alignRight ? "right " : "left ") + (below ? "top" : "bottom");
    reset = keepStyle(anchor, ["scale", "transition"]);
    if (!calm()) {
      anchor.style.transition = "scale " + o.anchorMs + "ms " + curves.out;
      t.animate(el, [
        { transform: "translateY(" + (below ? -o.offsetY : o.offsetY) + "px) scale(.96)", opacity: 0 },
        { transform: "translateY(0) scale(1)", opacity: 1 }
      ], o.openMs, "cubic-bezier(.25,.1,.25,1)");
    }
    anchor.style.scale = ".97";
    if (!point || !((_a = document.activeElement) == null ? void 0 : _a.matches("input,textarea"))) (_b = el.firstElementChild) == null ? void 0 : _b.focus({ preventScroll: true });
    return t.done();
  }
  const stop2 = () => {
    clearTimeout(hold == null ? void 0 : hold.timer);
    hold = null;
  };
  const trigger = el.id && document.querySelector('[aria-controls="' + CSS.escape(el.id) + '"]');
  if (trigger) {
    const show = (point) => play2({ anchor: trigger, point });
    listen(trigger, "contextmenu", (e) => {
      e.preventDefault();
      stop2();
      if (!held) show(e.detail || e.clientX ? { x: e.clientX, y: e.clientY } : null);
    });
    listen(trigger, "keydown", (e) => {
      if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") {
        e.preventDefault();
        show();
      }
    });
    listen(trigger, "pointerdown", (e) => {
      stop2();
      held = false;
      if (e.target.closest("button,a") && e.target.closest("button,a") !== trigger) return;
      if (!e.isPrimary || e.button) return;
      const point = { x: e.clientX, y: e.clientY };
      hold = { ...point, timer: setTimeout(() => {
        hold = null;
        if (trigger.isConnected) {
          held = true;
          show(point);
        }
      }, o.holdMs) };
    });
    listen(trigger, "pointermove", (e) => {
      if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 6) stop2();
    });
    for (const event of ["pointerup", "pointercancel", "pointerleave"]) listen(trigger, event, stop2);
    listen(trigger, "click", (e) => {
      if (held && e.detail) {
        e.preventDefault();
        e.stopPropagation();
      }
      held = false;
    }, true);
  }
  const dismiss = () => {
    stop2();
    if (!el.hidden && !el.inert) play2({ open: false });
  };
  listen(el.parentElement, "scroll", dismiss, { passive: true });
  listen(document, "pointerdown", (e) => {
    if (!el.contains(e.target) && !(anchor == null ? void 0 : anchor.contains(e.target))) dismiss();
  }, true);
  listen(document, "keydown", (e) => {
    if (e.key === "Escape" && !el.hidden && !el.inert) {
      dismiss();
      anchor == null ? void 0 : anchor.focus({ preventScroll: true });
    }
  });
  clean2.push(() => returning == null ? void 0 : returning.cancel(), release, stop2);
  return { play: play2, cancel() {
    stop2();
    cancel();
    release();
    el.hidden = true;
    el.inert = true;
  } };
}
function chat(ctx) {
  const { name, el, o, restore, clean: clean2, start } = ctx;
  if (name === "quote") return { play: (p) => quote(ctx, p || {}) };
  if (!["reply", "contextMenu", "chatPanel"].includes(name)) return;
  const { hidden, inert } = el;
  clean2.push(() => {
    el.hidden = hidden;
    el.inert = inert;
  });
  if (name === "reply") return { play: (p) => reply(ctx, p || {}) };
  if (name === "contextMenu") return menu2(ctx);
  const box = el.firstElementChild, body = el.querySelector("[data-lg-content]") || box;
  if (!body) throw TypeError("Expected a panel body");
  const spacer = el.querySelector("[data-lg-spacer]");
  restore(el, "grid-template-rows", "transition");
  restore(box, "visibility", "transition");
  restore(body, "translate", "opacity", "transition");
  if (spacer) restore(spacer, "translate", "transition");
  const motion2 = o.duration + "ms ease-in-out";
  if (!calm()) {
    el.style.transition = "grid-template-rows " + motion2;
    box.style.transition = "visibility " + o.duration + "ms";
    body.style.transition = (body === box ? box.style.transition + "," : "") + "translate " + motion2 + ", opacity " + o.fadeMs + "ms ease-in-out";
    if (spacer) spacer.style.transition = "translate " + motion2;
  }
  function play2({ open: open3 = true, keepSpace = false, overlap = 0 } = {}) {
    const t = start();
    el.inert = !open3;
    el.hidden = false;
    el.style.gridTemplateRows = open3 || keepSpace ? "1fr" : "0fr";
    box.style.visibility = open3 ? "visible" : "hidden";
    body.style.translate = open3 ? "0 0" : "0 -100%";
    body.style.opacity = open3 ? "1" : "0";
    if (spacer) spacer.style.translate = open3 || !keepSpace ? "0 0" : "0 calc(-100% + " + overlap + "px)";
    for (const node2 of /* @__PURE__ */ new Set([el, box, body, spacer])) if (node2) {
      for (const a of node2.getAnimations()) if (a.transitionProperty) t.wait(a.finished);
    }
    return t.done();
  }
  return { play: play2 };
}

// src/surfaces.js
var lastRegion;
function bindAura({ name, el: canvas2, o, start: begin, clean: clean2, listen, restore }) {
  if (name !== "launch") return;
  const dimensions = [canvas2.width, canvas2.height];
  restore(canvas2, "opacity");
  const ctx = canvas2.getContext("2d", { alpha: false });
  if (!ctx) throw TypeError("Expected a 2D canvas");
  const random2 = (low, high) => low + Math.random() * (high - low);
  const forms = [
    [[1.35, 1.02], [0.78, 0.94], [0.34, 0.83], [0.21, 0.62], [0.38, 0.46], [0.68, 0.44], [0.75, 0.2], [1.05, 0.22], [1.42, 0.22], [2.2, 0.45], [2.4, 1.22], [1.76, 1.85]],
    [[-0.45, 0.5], [0.02, 0.39], [0.32, 0.36], [0.45, 0.44], [0.56, 0.62], [0.71, 0.56], [0.93, 0.59], [1.06, 0.7], [1.48, 0.74], [2, 2], [0.5, 2.4], [-1, 2]],
    [[-0.55, 0.43], [-0.03, 0.44], [0.35, 0.45], [0.49, 0.62], [0.38, 0.83], [0.61, 0.81], [0.76, 0.89], [0.78, 1.05], [0.9, 1.42], [0.24, 2.1], [-1.4, 1.72], [-1.4, 0.56]],
    [[1.14, -0.34], [0.99, 0.2], [0.8, 0.28], [0.97, 0.58], [0.71, 0.76], [0.31, 0.74], [0.05, 0.66], [-0.02, 0.5], [-0.5, 0.43], [-1.5, 0.1], [-1.1, -0.98], [0.48, -1.3]],
    [[1.5, 0.42], [1.01, 0.31], [0.74, 0.28], [0.51, 0.42], [0.48, 0.71], [0.32, 0.64], [0.12, 0.7], [-0.06, 0.83], [-0.48, 0.89], [-0.96, -1], [0.5, -1.2], [2, -1]]
  ];
  let region = Math.floor(random2(0, forms.length));
  if (region === lastRegion) region = (region + Math.floor(random2(1, forms.length))) % forms.length;
  lastRegion = region;
  const seed = random2(0, Math.PI * 2);
  const direction = Math.random() < 0.5 ? -1 : 1;
  const duration = random2(3.5, 4.4);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const start = performance.now();
  const { sin, cos, exp, max, min, round: round4 } = Math;
  const mask = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const points = forms[0].map(() => [0, 0]);
  let pixels, w, h, pad, radius, mw, mh, coverage, temp;
  function size() {
    const ratio = 100 / max(innerWidth, innerHeight, 1);
    w = canvas2.width = max(1, round4(innerWidth * ratio));
    h = canvas2.height = max(1, round4(innerHeight * ratio));
    pixels = ctx.createImageData(w, h);
    radius = max(2, round4(min(w, h) * 0.13));
    pad = radius * 3;
    mw = mask.canvas.width = w + 2 * pad;
    mh = mask.canvas.height = h + 2 * pad;
    coverage = new Float32Array(mw * mh);
    temp = new Float32Array(mw * mh);
  }
  function soften(src, dst, lines, length, stride, step) {
    const weight = 1 / (2 * radius + 1);
    for (let line2 = 0; line2 < lines; line2++) {
      const first = line2 * stride, last2 = first + (length - 1) * step;
      let sum = src[first] * radius;
      for (let k = 0; k <= radius; k++) sum += src[first + k * step];
      for (let p = first; p <= last2; p += step) {
        dst[p] = sum * weight;
        sum += src[min(last2, p + (radius + 1) * step)] - src[max(first, p - radius * step)];
      }
    }
  }
  function paint2(now) {
    if (!canvas2.isConnected) return;
    const t = (now - start) * 1e-3;
    const phase = t / duration;
    const index = Math.floor(phase);
    const mix4 = 0.5 - 0.5 * cos(Math.PI * (phase - index));
    const current = (region + direction * index % forms.length + forms.length) % forms.length;
    const next = (current + direction + forms.length) % forms.length;
    const a = seed + t * 0.65;
    const shiftX = 0.09 * sin(a), shiftY = 0.075 * cos(a * 1.3);
    for (let k = 0; k < points.length; k++) {
      const from = forms[current][k], to = forms[next][k];
      points[k][0] = pad + w * (from[0] + (to[0] - from[0]) * mix4 + shiftX + 0.04 * sin(a * 1.4 + k));
      points[k][1] = pad + h * (from[1] + (to[1] - from[1]) * mix4 + shiftY + 0.032 * cos(a + k * 1.5));
    }
    mask.clearRect(0, 0, mw, mh);
    mask.beginPath();
    const last2 = points[points.length - 1];
    mask.moveTo((last2[0] + points[0][0]) / 2, (last2[1] + points[0][1]) / 2);
    for (let k = 0; k < points.length; k++) {
      const p = points[k], q = points[(k + 1) % points.length];
      mask.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    mask.closePath();
    mask.fill();
    const alpha = mask.getImageData(0, 0, mw, mh).data;
    for (let k = 0; k < coverage.length; k++) coverage[k] = alpha[4 * k + 3] / 255;
    for (let pass = 0; pass < 3; pass++) {
      soften(coverage, temp, mh, mw, mw, 1);
      soften(temp, coverage, mw, mh, 1, mw);
    }
    const data = pixels.data;
    const dx = 0.17 * cos(a), dy = 0.14 * sin(a);
    for (let j = 0, p = 0; j < h; j++) {
      const y = j / h - 0.5;
      for (let i = 0; i < w; i++, p += 4) {
        const x = i / w - 0.5;
        const fill = coverage[(j + pad) * mw + i + pad];
        const blue = exp(-3.6 * (x + dx) ** 2 - 5 * (y + dy) ** 2);
        const cyan = exp(-5 * (x - dx) ** 2 - 6 * (y - dy) ** 2);
        const b = 0.7 * fill * (0.18 + 0.82 * blue);
        const c = 0.5 * fill * cyan * (1 - b);
        data[p] = 17 + (29 - 17) * b + (25 - 17) * c;
        data[p + 1] = 17 + (113 - 17) * b + (163 - 17) * c;
        data[p + 2] = 17 + (197 - 17) * b + (232 - 17) * c;
        data[p + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }
  let id, leaving = false;
  function animate2(now) {
    if (leaving || !canvas2.isConnected) return;
    paint2(now);
    if (!still.matches) id = requestAnimationFrame(animate2);
  }
  function reset() {
    cancelAnimationFrame(id);
    leaving = false;
    canvas2.style.opacity = "1";
    animate2(still.matches ? start : performance.now());
  }
  const resize = new ResizeObserver(() => {
    size();
    paint2(still.matches ? start : performance.now());
  });
  resize.observe(canvas2);
  listen(still, "change", () => {
    if (!leaving) reset();
  });
  clean2.push(() => {
    resize.disconnect();
    cancelAnimationFrame(id);
    [canvas2.width, canvas2.height] = dimensions;
  });
  size();
  animate2(start);
  return { play({ open: open3 = false } = {}) {
    const t = begin();
    if (open3) {
      reset();
      return t.done();
    }
    let frame2, timer2;
    t.clean.push(() => {
      clearTimeout(timer2);
      cancelAnimationFrame(frame2);
    });
    const hide = () => {
      leaving = true;
      canvas2.style.opacity = "0";
      cancelAnimationFrame(id);
    };
    if (calm()) {
      hide();
      return t.done();
    }
    const twice = (fn) => {
      frame2 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(fn);
      });
    };
    twice(() => {
      hide();
      const fade3 = t.animate(canvas2, [{ opacity: 1 }, { opacity: 0 }], o.duration, "cubic-bezier(.32,0,.48,1)");
      const end = () => {
        clearTimeout(timer2);
        if (t.alive) twice(() => t.finish(true));
      };
      if (fade3) {
        timer2 = setTimeout(() => fade3.finish(), o.duration + 530);
        fade3.finished.then(end, () => t.finish(false));
      } else end();
    });
    return t.result;
  } };
}
function bindEditor({ el: input, name, o, listen, clean: clean2 }) {
  if (!["caret", "searchCaret"].includes(name)) return;
  if (!input.matches("input,textarea")) throw TypeError("Expected a text editor");
  const search = name === "searchCaret", forced = matchMedia("(forced-colors: active)");
  const mirror = document.createElement("div"), caret = document.createElement("i");
  const text = mirror.appendChild(document.createTextNode("")), range = document.createRange();
  for (const node2 of [mirror, caret]) node2.setAttribute("aria-hidden", "true");
  caret.style.cssText = "position:absolute;pointer-events:none;z-index:4;width:" + o.width + "px;border-radius:" + (search ? 0 : 1) + "px";
  const resize = new ResizeObserver(schedule);
  let frame2, composing, restore, blink;
  function clear() {
    cancelAnimationFrame(frame2);
    frame2 = 0;
    resize.disconnect();
    blink == null ? void 0 : blink.cancel();
    restore == null ? void 0 : restore();
    restore = null;
    caret.remove();
    mirror.remove();
    text.data = "";
  }
  function draw() {
    frame2 = 0;
    if (document.activeElement !== input || !input.isConnected || input.type === "password" || input.readOnly || forced.matches) return clear();
    const pos = input.selectionEnd;
    if (pos == null) return clear();
    const showText = search && composing;
    caret.hidden = !showText && (composing || pos !== input.selectionStart || !document.hasFocus());
    restore();
    mirror.style.cssText = "position:fixed;top:0;left:0;visibility:hidden;pointer-events:none;overflow:hidden;height:0";
    if (caret.hidden) {
      text.data = "";
      return;
    }
    input.style.setProperty("caret-color", "transparent", "important");
    const css2 = getComputedStyle(input);
    const multiline = input instanceof HTMLTextAreaElement;
    const left = parseFloat(css2.paddingLeft);
    const edge = multiline ? input.clientLeft : parseFloat(css2.borderLeftWidth);
    const innerWidth2 = multiline ? input.clientWidth : input.offsetWidth - edge - parseFloat(css2.borderRightWidth);
    const width = innerWidth2 - left - parseFloat(css2.paddingRight);
    const height = o.height ?? parseFloat(css2.fontSize);
    const line2 = parseFloat(css2.lineHeight) || height * 1.2;
    for (const key of ["font", "letterSpacing", "wordSpacing", "textAlign", "textIndent", "direction", "textTransform", "fontFeatureSettings"]) {
      mirror.style[key] = css2[key];
    }
    mirror.style.width = width + "px";
    mirror.style.whiteSpace = multiline ? "pre-wrap" : "pre";
    mirror.style.overflowWrap = "break-word";
    mirror.style.lineHeight = line2 + "px";
    text.data = input.value + "\u200B";
    range.setStart(text, pos);
    range.collapse(true);
    const rect = range.getBoundingClientRect();
    const x = Math.max(0, Math.min(width - o.width, rect.left - input.scrollLeft));
    const y = multiline ? parseFloat(css2.paddingTop) + rect.top + (rect.height - height) / 2 - input.scrollTop : (input.clientHeight - height) / 2;
    caret.hidden = y + height <= 0 || y >= input.clientHeight;
    caret.style.left = input.offsetLeft + edge + left + x + "px";
    caret.style.top = input.offsetTop + input.clientTop + y + "px";
    caret.style.height = height + "px";
    caret.style.backgroundColor = search ? "#181818" : css2.color;
    if (showText) {
      Object.assign(mirror.style, {
        position: "absolute",
        left: input.offsetLeft + edge + left + "px",
        top: input.offsetTop + (input.offsetHeight - line2) / 2 + "px",
        height: line2 + "px",
        visibility: "visible",
        color: css2.color
      });
      mirror.scrollLeft = input.scrollLeft;
      input.style.opacity = "0";
    }
  }
  function schedule() {
    if (restore && !frame2) frame2 = requestAnimationFrame(draw);
  }
  function focus() {
    clear();
    if (input.selectionEnd == null || input.type === "password" || input.readOnly || forced.matches) return;
    composing = false;
    restore = keepStyle(input, ["caret-color", "opacity"]);
    (search ? input.offsetParent || document.body : document.body).append(mirror);
    (input.offsetParent || document.body).append(caret);
    if (!calm()) blink = caret.animate([{ opacity: 1, easing: "step-end" }, { opacity: 0, easing: "step-end" }, { opacity: 1 }], { duration: o.period, iterations: Infinity });
    resize.observe(input);
    schedule();
  }
  listen(input, "focus", focus);
  listen(input, "blur", clear);
  listen(input, "compositionstart", () => {
    composing = true;
    schedule();
  });
  listen(input, "compositionend", () => {
    composing = false;
    schedule();
  });
  listen(input, "input", () => {
    if (blink && !search) blink.currentTime = 0;
    schedule();
  });
  for (const event of ["keyup", "pointerup", "select", "scroll", "transitionend", "compositionupdate"]) listen(input, event, schedule);
  listen(document, "selectionchange", schedule);
  for (const event of ["resize", "focus", "blur"]) listen(window, event, schedule);
  const refresh = () => {
    if (document.activeElement === input) focus();
  };
  listen(forced, "change", refresh);
  listen(matchMedia("(prefers-reduced-motion: reduce)"), "change", refresh);
  const changes = new MutationObserver(refresh);
  changes.observe(input, { attributes: true, attributeFilter: ["type", "readonly", "disabled"] });
  clean2.push(() => changes.disconnect());
  document.fonts.ready.then(schedule);
  if (document.activeElement === input) focus();
  clean2.push(clear);
  return { cancel: clear };
}
var properties = {
  fieldState: "color background-color",
  activeFill: "background-color",
  navigation: "color",
  fieldFocus: "box-shadow",
  tabColor: "color",
  tagFill: "background-color",
  repeatIcon: "opacity",
  hoverFill: "background-color",
  ledgerFill: "background-color",
  optionColor: "color",
  buttonState: "background-color color border-color opacity box-shadow"
};
function bindStates({ name, el, o, start, restore, listen, clean: clean2 }) {
  const state = properties[name];
  const transition = (node2, css2, ...keys) => {
    restore(node2, "transition", ...keys);
    node2.style.transition = calm() ? "none" : css2;
  };
  const action = (apply) => ({ play(p = {}) {
    const t = start();
    const previous = new Set(el.getAnimations({ subtree: true }));
    apply(p);
    for (const a of el.getAnimations({ subtree: true })) if (!previous.has(a) && a.transitionProperty) t.wait(a.finished);
    return t.done();
  } });
  if (state) {
    const ease3 = name === "fieldState" ? "ease-in-out" : name === "buttonState" ? curves.state : ["hoverFill", "ledgerFill", "optionColor"].includes(name) ? "ease" : curves.out;
    const rules = state.split(" ").map((k) => k + " " + o.duration + "ms " + ease3);
    if (name === "buttonState") rules.push("filter " + o.filterMs + "ms " + curves.out);
    transition(el, rules.join(","));
    return action((p) => {
      var _a;
      return (_a = p.update) == null ? void 0 : _a.call(p);
    });
  }
  if (name === "menuList" && el.localName === "details") {
    const css2 = document.createElement("style");
    restore(el, "--lg-expand");
    el.style.setProperty("--lg-expand", o.openMs + "ms " + curves.out);
    el.setAttribute("data-lg-expand", "");
    css2.textContent = "@media(prefers-reduced-motion:no-preference){@supports (interpolate-size:allow-keywords) and selector(details::details-content){details[data-lg-expand]::details-content{interpolate-size:allow-keywords;height:0;overflow:clip;transition:height var(--lg-expand),content-visibility var(--lg-expand) allow-discrete}details[data-lg-expand][open]::details-content{height:auto}}details[data-lg-expand][open]>:not(summary){animation:lg-expand-in var(--lg-expand)}@keyframes lg-expand-in{from{opacity:0;translate:0 var(--lg-expand-y)}to{opacity:1;translate:0 0}}}";
    restore(el, "--lg-expand-y");
    el.style.setProperty("--lg-expand-y", o.offsetY + "px");
    document.head.append(css2);
    clean2.push(() => {
      css2.remove();
      el.removeAttribute("data-lg-expand");
    });
    return { play({ open: open3 = true } = {}) {
      var _a;
      const t = start();
      el.open = open3;
      for (const a of el.getAnimations({ subtree: true })) {
        if (a.animationName === "lg-expand-in" || ((_a = a.effect) == null ? void 0 : _a.pseudoElement) === "::details-content") t.wait(a.finished);
      }
      return t.done();
    } };
  }
  if (name === "menuGlyph") {
    let show = function(open3) {
      menu3.style.opacity = open3 ? "0" : "1";
      close.style.opacity = open3 ? "1" : "0";
      menu3.style.transform = open3 ? "rotate(36deg) scale(.72)" : "none";
      close.style.transform = open3 ? "none" : "rotate(-42deg) scale(1.44)";
    };
    const [menu3, close] = Array.from(el.children).filter((n2) => !n2.matches("lg-layer,.lg-pane"));
    if (!menu3 || !close) throw TypeError("Expected two glyphs");
    for (const node2 of [menu3, close]) transition(node2, "opacity " + o.fadeMs + "ms ease, transform " + o.duration + "ms " + curves.out, "opacity", "transform");
    show(el.getAttribute("aria-expanded") === "true");
    const sync = new MutationObserver(() => show(el.getAttribute("aria-expanded") === "true"));
    sync.observe(el, { attributes: true, attributeFilter: ["aria-expanded"] });
    clean2.push(() => sync.disconnect());
    return action((p) => show(p.open !== false));
  }
  if (name === "serviceSwitch") {
    let select = function(index) {
      if (!buttons[index]) return;
      if (marker) marker.style.transform = "translateY(" + index * o.stepY + "px)";
      buttons.forEach((b, i) => {
        b.setAttribute("aria-pressed", String(index === i));
        b.style.backgroundColor = index === i ? "#6096ce" : "white";
        const pair = b.querySelectorAll("img,svg");
        if (pair.length === 2) {
          pair[0].style.opacity = i === index ? "0" : "1";
          pair[1].style.opacity = i === index ? "1" : "0";
        }
        hover(b, b.matches(":hover"));
      });
    }, hover = function(b, on) {
      const hint = b.querySelector("[data-lg-hint]");
      if (!hint) return;
      const active = on && matchMedia("(hover:hover)").matches && b.getAttribute("aria-pressed") === "false";
      hint.style.height = active ? "25px" : "10px";
      hint.style.opacity = active ? "1" : "0";
    };
    const buttons = [...el.querySelectorAll("button")], marker = el.querySelector("[data-lg-marker]");
    const duration = o.duration + "ms " + curves.switch;
    if (marker) transition(marker, "transform " + duration, "transform");
    buttons.forEach((b, i) => {
      const was = b.getAttribute("aria-pressed");
      clean2.push(() => was === null ? b.removeAttribute("aria-pressed") : b.setAttribute("aria-pressed", was));
      transition(b, "background-color " + o.fillMs + "ms " + curves.out, "background-color");
      for (const icon of b.querySelectorAll("img,svg")) transition(icon, "opacity " + duration, "opacity");
      const hint = b.querySelector("[data-lg-hint]");
      if (hint) transition(hint, "height " + o.hoverMs + "ms ease-out, opacity " + o.hoverMs + "ms ease-out", "height", "opacity");
      listen(b, "pointerenter", () => hover(b, true));
      listen(b, "pointerleave", () => hover(b, false));
      listen(b, "click", () => select(i));
    });
    select(buttons.findIndex((b) => b.getAttribute("aria-pressed") === "true"));
    return action((p) => select(p.index));
  }
  if (name === "searchShine") {
    restore(el, "position", "isolation");
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate";
    return { play() {
      const t = start();
      if (!calm() && !el.classList.contains("lg-button")) {
        const light = document.createElement("span");
        light.style.cssText = 'content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none; background:linear-gradient( 112deg, transparent 37%,rgb(255 255 255 / 5%) 42%,rgb(255 255 255 / 16%) 47%, rgb(255 255 255 / 27%) 51%,rgb(255 255 255 / 17%) 55%, rgb(255 255 255 / 5%) 60%,transparent 64% ) no-repeat; background-size:285% 100%;';
        el.append(light);
        t.clean.push(() => light.remove());
        t.animate(light, [{ backgroundPosition: "100% center" }, { backgroundPosition: "0% center" }], o.duration, "cubic-bezier(.45,.02,.28,1)", { delay: o.delay, fill: "both" });
      }
      return t.done();
    } };
  }
  if (name === "homeGlow") {
    let align = function() {
      let top = 0;
      for (let box = el.offsetParent; box; box = box.offsetParent) top += box.offsetTop;
      el.style.setProperty("--lg-glow-offset", -Math.max(0, top) + "px");
    };
    restore(el, "--lg-glow-offset");
    align();
    listen(window, "resize", align);
    return;
  }
  if (!["reviewMenu", "menuList", "indexExtra", "discussion", "backdrop"].includes(name)) return;
  const { hidden, inert } = el;
  clean2.push(() => {
    el.hidden = hidden;
    el.inert = inert;
  });
  let running2 = false;
  function play2({ open: open3 = true, up = false } = {}) {
    const css2 = getComputedStyle(el);
    const first = running2 ? { translate: css2.translate, transform: css2.transform, opacity: css2.opacity } : null;
    const t = start();
    running2 = true;
    el.hidden = false;
    el.inert = !open3;
    t.clean.push(() => {
      running2 = false;
      el.hidden = !open3;
    });
    if (calm()) return t.done();
    const duration = o.duration ?? (open3 ? o.openMs : o.closeMs);
    const move = (key, off, on, easing) => t.animate(el, [{ [key]: (first == null ? void 0 : first[key]) ?? (open3 ? off : on) }, { [key]: open3 ? on : off }], duration, easing, { fill: "both" });
    if (name === "discussion") move("transform", "translate3d(100%,0,0)", "translate3d(0,0,0)", open3 ? curves.travel : curves.exit);
    else {
      const ease3 = name === "reviewMenu" ? "ease-out" : name === "backdrop" ? "ease-in-out" : curves.out;
      move("opacity", 0, 1, ease3);
      if (name !== "backdrop") move("translate", "0 " + (up ? -o.offsetY : o.offsetY) + "px", "0 0", ease3);
    }
    return t.done();
  }
  if (name !== "backdrop") listen(el, "keydown", (e) => {
    if (e.key === "Escape" && !el.inert) play2({ open: false });
  });
  return { play: play2 };
}

// src/effects.js
function timeline() {
  let active;
  function cancel() {
    active == null ? void 0 : active.finish(false);
  }
  function start() {
    cancel();
    const jobs2 = [], clean2 = [], success = [];
    let resolve;
    const result = new Promise((done2) => {
      resolve = done2;
    });
    const t = {
      result,
      clean: clean2,
      success,
      get alive() {
        return active === t;
      },
      finish(ok) {
        if (!t.alive) return;
        active = null;
        try {
          if (ok) for (const fn of success) fn();
        } finally {
          for (const fn of clean2.reverse()) fn();
          resolve(ok);
        }
      },
      animate(el, frames, duration, easing = curves.out, extra = {}) {
        if (!el || !t.alive || !el.animate || !duration && !extra.delay) return;
        const a = el.animate(frames, { duration, easing, ...extra });
        jobs2.push(a.finished);
        clean2.push(() => a.cancel());
        return a;
      },
      wait(task) {
        jobs2.push(task);
      },
      done() {
        if (!jobs2.length) t.finish(true);
        else Promise.all(jobs2).then(() => t.finish(true), () => t.finish(false));
        return result;
      },
      frame(draw) {
        let id;
        const next = (now) => {
          if (!t.alive) return;
          if (draw(now) === false) t.finish(true);
          else if (t.alive) id = requestAnimationFrame(next);
        };
        id = requestAnimationFrame(next);
        clean2.push(() => cancelAnimationFrame(id));
        return result;
      }
    };
    active = t;
    return t;
  }
  return { start, cancel };
}
function installMotion(el, name, o, listen, clean2) {
  const { start, cancel } = timeline();
  const ctx = { el, name, o, listen, clean: clean2, start, cancel, restore: (target, ...keys) => clean2.push(keepStyle(target, keys)) };
  if (name === "tabContent" || name === "panelSwap") {
    const previous = [...el.children].map((node2) => ({ node: node2, inert: node2.inert, restore: keepStyle(node2, ["visibility"]) }));
    clean2.push(() => {
      for (const p of previous) {
        p.node.inert = p.inert;
        p.restore();
      }
    });
  }
  let actions = bindGesture(ctx) || bindScroll(ctx) || bindEditor(ctx) || bindAura(ctx) || bindStates(ctx) || chat(ctx);
  if (!actions) {
    let play2 = function(p = {}) {
      if (name === "page") return navigate(ctx, p);
      if (["tabContent", "panelSwap", "resize", "list"].includes(name)) return layout(ctx, p);
      const t = start();
      try {
        if (name === "removeCard") t.success.push(() => {
          el.hidden = true;
        });
        if (name === "favorite") favorite(ctx, t, p);
        else if (!calm()) {
          if (name === "typing") typing(ctx, t, p);
          else if (name === "removeCard") {
            t.animate(el, [{ opacity: 1 }, { opacity: 0 }], o.duration, curves.out, { delay: o.delay });
          } else content(t, el, name, o, p);
        } else if (name === "removeCard" && o.delay) {
          t.wait(new Promise((done2) => {
            const timer2 = setTimeout(done2, o.delay);
            t.clean.push(() => clearTimeout(timer2));
          }));
        }
        return t.done();
      } catch (error) {
        cancel();
        throw error;
      }
    };
    actions = { play: play2 };
  }
  const stop2 = actions.cancel || cancel;
  clean2.push(stop2);
  return { cancel: stop2, play: actions.play || (() => Promise.resolve(true)) };
}

// src/presets.js
var optical = {
  ior: 1.5,
  depth: 7,
  gap: 2,
  bezel: 5,
  blur: 1,
  saturate: 1.04,
  amount: 1,
  shine: 0.2,
  glow: 0,
  rim: 1,
  shade: 0.06
};
var button = {
  ...optical,
  bezel: 4,
  blur: 4,
  tint: "#272727",
  opacity: 0.9,
  shine: 0.13,
  shade: 0.05,
  pressSpeed: 26,
  releaseSpeed: 17,
  pressDamping: 0.7,
  releaseDamping: 0.5,
  gain: 1,
  offset: 1
};
var travel2 = { speed: 16.6, damping: 0.875, stretch: 1, grow: 0.16, liftSpeed: 24, interrupt: "continue" };
var tabs = {
  ...optical,
  tint: "#0a0a0a",
  opacity: 1,
  shine: 0.08,
  pill: "#272727",
  accent: "#e3e3e3",
  ...travel2,
  holdDelay: 100,
  zoom: 1.13
};
var knob2 = {
  ior: 1.5,
  depth: 16,
  gap: 13,
  bezel: 6,
  blur: 0,
  saturate: 1,
  shine: 0.26,
  glow: 0,
  rim: 1,
  shade: 0.27,
  ...travel2,
  grow: 0.38,
  speed: 21,
  glint: 1,
  accent: "#34c759"
};
var popup = {
  openMs: 300,
  closeMs: 240,
  fadeIn: 230,
  fadeOut: 210,
  offsetY: 14,
  scaleX: 0.975,
  scaleY: 0.975,
  delay: 0,
  interrupt: "continue"
};
var floating = { ...optical, blur: 8, tint: "#0a0a0a", opacity: 0.8, closeMs: 0, delay: 0, interrupt: "restart" };
var table2 = {
  button,
  primary: { ...button, tint: "#4482c1", opacity: 0.94 },
  icon: { ...button, tint: "#000000", opacity: 0, shine: 0.06, shade: 0.04 },
  tabs,
  strip: { ...tabs, itemShine: 0.06, itemShade: 0.04, opacity: 0, shine: 0, shade: 0, pill: "#4482c1", accent: "#f1faff" },
  switch: knob2,
  slider: { ...knob2, bezel: 8, depth: 18, gap: 14, speed: 30, accent: "#0a84ff" },
  burger: {
    amount: 1,
    rim: 1,
    bezel: 16,
    depth: 36,
    blur: 8,
    saturate: 1.4,
    tint: "#181818",
    opacity: 1,
    shine: 0.13,
    shade: 0.32,
    openSpeed: 21.6,
    closeSpeed: 12.75,
    openDamping: 0.8,
    closeDamping: 0.83,
    interrupt: "continue"
  },
  dropdown: { ...floating, openMs: 170, offsetY: -4, scaleX: 0.98, scaleY: 0.94 },
  popup,
  sheet: { openMs: 320, closeMs: 240, travelPercent: 100, delay: 0, interrupt: "continue" },
  notice: { ...floating, openMs: 185, offsetY: 7, visibleMs: 2600 },
  input: {
    hoverLight: 0.304,
    stiffness: 780,
    lightDamping: 48,
    spotDamping: 50,
    spotRadius: 150,
    focus: "#929292",
    idle: "#373737",
    textMs: 170
  }
};
for (const item of Object.values(table2)) Object.freeze(item);
var presets = Object.freeze(table2);
var surfacePresets = Object.freeze({
  headerGlass: { ...optical, blur: 12, shine: 0, shade: 0, tint: "#000000", opacity: 0 },
  captionGlass: { ...optical, bezel: 7, blur: 8, tint: "#000000", opacity: 0.4 },
  badgeGlass: { ...optical, blur: 8, tint: "#000000", opacity: 41 / 255 },
  mediaGlass: { ...optical, blur: 12, tint: "#000000", opacity: 7 / 15 },
  messageGlass: { ...optical, blur: 8, tint: "#e3e3e3", opacity: 0.4 },
  cardIcon: { ...button, tint: "#111111", opacity: 1, shine: 0.045, shade: 0.025 },
  toolButton: { ...button, tint: "#181818" },
  mediaButton: { ...button, tint: "#333333", opacity: 11 / 15, blur: 8, shade: 0.04 },
  chatButton: { ...button, tint: "#e3e3e3", opacity: 0.4, blur: 8, shade: 0.04 }
});
for (const item of Object.values(surfacePresets)) Object.freeze(item);
var unit = [0, 1, 0.01];
var speed = [5, 55, 0.05];
var damp = [0.2, 1, 0.01];
var ms = [0, 1600, 5];
var ranges = Object.freeze({
  ior: [1, 2.5, 0.01],
  depth: [0, 64, 0.1],
  gap: [0, 48, 0.1],
  bezel: [1, 32, 0.1],
  blur: [0, 32, 0.1],
  saturate: [0, 3, 0.01],
  amount: unit,
  opacity: unit,
  itemShine: unit,
  itemShade: unit,
  shine: unit,
  glow: unit,
  rim: [0, 3, 0.05],
  shade: unit,
  pressSpeed: speed,
  releaseSpeed: speed,
  pressDamping: damp,
  releaseDamping: damp,
  gain: [0, 2, 0.01],
  offset: [0, 2, 0.01],
  speed,
  damping: [0.2, 1, 5e-3],
  stretch: [0, 1.5, 0.01],
  grow: [0, 0.5, 0.01],
  liftSpeed: speed,
  holdDelay: [0, 600, 5],
  zoom: [1, 1.4, 0.01],
  glint: [0, 2, 0.01],
  openSpeed: speed,
  closeSpeed: speed,
  openDamping: damp,
  closeDamping: damp,
  openMs: ms,
  closeMs: ms,
  fadeIn: ms,
  fadeOut: ms,
  offsetY: [-100, 100, 1],
  scaleX: [0.5, 1.5, 5e-3],
  scaleY: [0.5, 1.5, 5e-3],
  delay: ms,
  travelPercent: [0, 120, 1],
  visibleMs: [0, 15e3, 50],
  hoverLight: [0, 1, 1e-3],
  stiffness: [100, 1400, 5],
  lightDamping: [15, 80, 1],
  spotDamping: [15, 80, 1],
  spotRadius: [20, 350, 1],
  textMs: ms
});
for (const range of Object.values(ranges)) Object.freeze(range);
var own = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
var record = (value) => value && typeof value === "object" && !Array.isArray(value) && [Object.prototype, null].includes(Object.getPrototypeOf(value));
function preset(name, values = {}) {
  if (typeof name === "string" && isMotion(name) && record(values)) return checkMotion(name, values);
  if (typeof name !== "string" || !own(presets, name) && !own(surfacePresets, name) || !record(values)) throw TypeError("Unknown preset or invalid values");
  const base = presets[name] ?? surfacePresets[name];
  for (const [k, v] of Object.entries(values)) {
    if (!own(base, k)) throw TypeError("Unknown parameter: " + k);
    const range = ranges[k];
    const ok = range ? Number.isFinite(v) && v >= range[0] && v <= range[1] : k === "interrupt" ? ["continue", "openMs" in base ? "restart" : "stop"].includes(v) : typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
    if (!ok) throw RangeError("Invalid parameter: " + k);
  }
  return { version: 1, name, values: { ...base, ...values } };
}
function parsePreset(input) {
  const data = typeof input === "string" ? JSON.parse(input) : input;
  if (!record(data) || data.version !== 1 || !record(data.values) || Object.keys(data).some((k) => !["version", "name", "values"].includes(k))) throw TypeError("Invalid preset schema (expected v1)");
  return preset(data.name, data.values);
}

// src/apply.js
var installed = /* @__PURE__ */ new WeakMap();
var observer;
var count2 = 0;
function dispose(el) {
  const group = installed.get(el);
  if (group) for (const handle of [...group.slots.values()]) handle.destroy();
}
function watch(el, handle, clean2, slot) {
  const group = installed.get(el) || { previous: el.getAttribute("data-lg-preset"), slots: /* @__PURE__ */ new Map() };
  installed.set(el, group);
  group.slots.set(slot, handle);
  el.setAttribute("data-lg-preset", "");
  if (!count2++) {
    observer = new MutationObserver((records) => {
      for (const record2 of records) for (const n2 of record2.removedNodes) {
        if (n2.nodeType !== 1 || n2.isConnected || n2.localName === "lg-layer" || n2 instanceof SVGElement) continue;
        dispose(n2);
        for (const child of n2.querySelectorAll("[data-lg-preset]")) dispose(child);
      }
    });
    observer.observe(document, { childList: true, subtree: true });
  }
  clean2.push(() => {
    group.slots.delete(slot);
    if (!--count2) {
      observer.disconnect();
      observer = null;
    }
    if (group.slots.size) return;
    const { previous } = group;
    installed.delete(el);
    if (previous === null) el.removeAttribute("data-lg-preset");
    else el.setAttribute("data-lg-preset", previous);
  });
}
var warm2;
var retain;
var icons = 0;
var cards = /* @__PURE__ */ new WeakMap();
function observeCard(el, show, hide, listen, clean2) {
  if (!icons++) {
    warm2 = new IntersectionObserver((entries) => {
      var _a;
      for (const e of entries) if (e.isIntersecting) (_a = cards.get(e.target)) == null ? void 0 : _a.show();
    }, { rootMargin: "200px" });
    retain = new IntersectionObserver((entries) => {
      var _a;
      for (const e of entries) if (!e.isIntersecting) (_a = cards.get(e.target)) == null ? void 0 : _a.hide();
    }, { rootMargin: "700px" });
  }
  cards.set(el, { show, hide });
  warm2.observe(el);
  retain.observe(el);
  listen(el, "focus", show);
  listen(el, "pointerdown", show, true);
  clean2.push(() => {
    warm2.unobserve(el);
    retain.unobserve(el);
    cards.delete(el);
    if (!--icons) {
      warm2.disconnect();
      retain.disconnect();
      warm2 = retain = null;
    }
  });
  const box = el.getBoundingClientRect();
  if (box.top <= innerHeight + 200 && box.bottom >= -200 && box.left <= innerWidth + 200 && box.right >= -200) show();
}
function paint(o) {
  const { ior, depth, bezel, gap, blur, saturate, amount, shine, glow: glow2, rim, shade } = o;
  const rgb = o.tint.slice(1).match(/../g).map((hex) => parseInt(hex, 16));
  return { ior, depth, bezel, gap, blur, saturate, amount, shine, glow: glow2, rim, shade, tint: "rgba(" + rgb.join(",") + "," + o.opacity + ")" };
}
function setupStrip(glass3, el, controller, o, listen, clean2) {
  const viewport = el.parentElement;
  let scroll;
  if (viewport == null ? void 0 : viewport.hasAttribute("data-glass-scroll")) {
    viewport.setAttribute("data-lg-strip-scroll", "");
    scroll = installMotion(viewport, "stripReveal", motionPresets.tabRail, listen, clean2);
    controller.reveal = (item) => scroll.play({ track: el, item });
    clean2.push(() => {
      delete controller.reveal;
      viewport.removeAttribute("data-lg-strip-scroll");
    });
  }
  const icon = presets.icon;
  const lighting = { o: { ...icon, light: 0, back: 0.4, side: 0.4, scale: 1, rim: o.rim, shine: o.itemShine, shade: o.itemShade } };
  const restore = keepStyle(el, ["--lg-rim-image", "--lg-rim-width", "--lg-rim-inset"]);
  const render = () => {
    var _a;
    const item = (_a = controller.items[0]) == null ? void 0 : _a.el;
    if (!item || controller.dead) return;
    const w = item.offsetWidth, h = item.offsetHeight;
    if (!w || !h) return;
    const style = glass3.rim(lighting, w, h, Math.min(h / 2, radiusOf(item, w, h)));
    el.style.setProperty("--lg-rim-width", style.borderWidth);
    el.style.setProperty("--lg-rim-image", style.borderImage);
    el.style.setProperty("--lg-rim-inset", style.inset);
    el.setAttribute("data-lg-strip", "");
  };
  const size = new ResizeObserver(render);
  size.observe(el);
  render();
  clean2.push(() => {
    size.disconnect();
    el.removeAttribute("data-lg-strip");
    restore();
  });
  return scroll;
}
function mount(glass3, el, recipe, changes) {
  var _a, _b, _c;
  if (!(el instanceof HTMLElement)) throw TypeError("Expected an HTMLElement");
  const { name, values: o } = typeof recipe === "string" ? preset(recipe, changes) : parsePreset(recipe);
  const knob3 = name === "switch" || name === "slider", tabs2 = name === "tabs" || name === "strip";
  if (knob3 && !el.querySelector(name === "switch" ? "input[type=checkbox]" : "input[type=range]")) throw TypeError("Expected a native " + name + " input inside the host");
  if (name === "input" && !el.matches("input,textarea") && !el.querySelector("input,textarea")) throw TypeError("Missing input");
  if (name === "burger" && el.querySelectorAll(":scope > :not(lg-layer)").length < 2) throw TypeError("Expected a trigger and a list");
  const slot = !isMotion(name) ? "glass" : ((_a = /Press$|Tilt$|Rail$|Caret$/.exec(name)) == null ? void 0 : _a[0].toLowerCase()) || name;
  (_c = (_b = installed.get(el)) == null ? void 0 : _b.slots.get(slot)) == null ? void 0 : _c.destroy();
  const clean2 = [], listen = (node2, type, fn, options) => {
    node2.addEventListener(type, fn, options);
    clean2.push(() => node2.removeEventListener(type, fn, options));
  };
  let controller = null, actions = {}, dead = false;
  const destroy = () => {
    if (dead) return;
    dead = true;
    if (controller && glass3.get(el) === controller) glass3.remove(el);
    for (const undo of clean2.reverse()) undo();
  };
  const use = (type, options) => {
    glass3.remove(el);
    controller = glass3(el, { ...options, type });
  };
  try {
    if (isMotion(name)) actions = installMotion(el, name, o, listen, clean2);
    else if (tabs2 || knob3) {
      clean2.push(keepStyle(el, ["--glass-accent", "--glass-pill"]));
      el.style.setProperty("--glass-accent", o.accent);
      const { speed: speed2, damping, stretch, grow, liftSpeed, interrupt: interrupt2 } = o;
      const travel3 = { speed: speed2, damping, stretch, grow, liftSpeed, interrupt: interrupt2 };
      let scroll;
      if (tabs2) {
        el.style.setProperty("--glass-pill", o.pill);
        const drop = { ...travel3, mono23: true, holdDelay: o.holdDelay, zoom: o.zoom };
        if (name === "strip") drop.surface = { blur: o.blur, saturate: o.saturate };
        use("tabs", { ...paint(o), bar: name !== "strip", drop });
        if (name === "strip") scroll = setupStrip(glass3, el, controller, o, listen, clean2);
      } else {
        const { ior, depth, bezel, gap, blur, saturate, shine, glow: glow2, rim, shade, glint } = o;
        use(name, { drop: { ...travel3, ior, depth, bezel, gap, blur, saturate, shine, glow: glow2, rim, shade, glint } });
      }
      actions.cancel = () => {
        scroll == null ? void 0 : scroll.cancel();
        controller.cancel();
      };
    } else if (name === "burger") {
      use("menu", { ...paint(o), motion: o });
      actions = { open: () => controller.open(), close: () => controller.close(), toggle: () => controller.toggle(), cancel: () => controller.close() };
    } else if (name.endsWith("Glass")) {
      use("panel", paint(o));
      if (name === "headerGlass") {
        const mask = "linear-gradient(to top,transparent 6px,#00000008 16px,#0003 28px,#0007 40px,#000b 51px,#000e 62px,#000000fb 72px,#000 80px)";
        controller.view.style.webkitMaskImage = mask;
        controller.view.style.maskImage = mask;
      }
      actions.cancel = () => {
      };
    } else if (name === "input") {
      actions = field(el, o, listen, clean2);
    } else if ("openMs" in o) {
      if (o.tint) use("panel", paint(o));
      actions = disclosure(el, name, o, listen, clean2, controller);
    } else {
      const show = () => {
        if (!dead && !controller) use("button", { ...paint(o), motion: o });
      };
      if (name === "cardIcon" && typeof IntersectionObserver !== "undefined") {
        observeCard(el, show, () => {
          if (!controller || el.matches(":focus")) return;
          if (glass3.get(el) === controller) glass3.remove(el);
          controller = null;
        }, listen, clean2);
      } else show();
      const key = (e) => e.key === " " || e.key === "Enter";
      const release = () => {
        if ((controller == null ? void 0 : controller.id) === -1) controller.lift({ pointerId: -1 });
      };
      listen(el, "keydown", (e) => {
        if (!key(e) || e.repeat || e.defaultPrevented) return;
        show();
        if (controller.press.to) return;
        const b = el.getBoundingClientRect();
        controller.down({ pointerId: -1, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 });
      });
      listen(el, "keyup", (e) => {
        if (key(e)) release();
      });
      listen(el, "blur", release);
      actions.cancel = () => {
        if (controller == null ? void 0 : controller.press.to) controller.lift({ pointerId: controller.id });
      };
    }
    const handle = { get controller() {
      return controller;
    }, destroy };
    for (const [key, fn] of Object.entries(actions)) handle[key] = (...args) => {
      if (!dead) return fn(...args);
      if (key === "play") return Promise.resolve(false);
    };
    watch(el, handle, clean2, slot);
    return handle;
  } catch (error) {
    destroy();
    throw error;
  }
}

// src/index.js
var kinds = { panel: Pane, tabs: Tabs, switch: Switch, slider: Slider, scrubber: Scrubber, button: Button, clear: Clear, text: Liquid, menu: Menu };
var made3 = /* @__PURE__ */ new WeakMap();
var waiting2 = /* @__PURE__ */ new Set();
function glass2(target, options = {}) {
  if (typeof document === "undefined") return null;
  const list = typeof target === "string" ? [...document.querySelectorAll(target)] : target instanceof Element ? [target] : [...target || []];
  const out = list.map((el) => {
    const { type = el.dataset.glass || "panel", ...o } = options, late = waiting2.delete(el), old = !late && glass2.get(el);
    if (old) return old.set(o);
    const Kind = kinds[type];
    if (!Kind) throw new Error(`liquid-glass: unknown type "${type}"`);
    const it = new Kind(el, o);
    made3.set(el, it);
    return it;
  });
  return list.length === 1 ? out[0] : out;
}
glass2.get = (el) => {
  if (waiting2.has(el)) return glass2(el);
  const it = made3.get(el);
  return it && !it.dead ? it : null;
};
glass2.remove = (el) => {
  var _a;
  if (!waiting2.delete(el)) (_a = glass2.get(el)) == null ? void 0 : _a.destroy();
  made3.delete(el);
};
var all2 = (n2) => n2.nodeType === 1 && n2.localName !== "lg-layer" && n2.namespaceURI !== "http://www.w3.org/2000/svg" ? [n2, ...n2.querySelectorAll("[data-glass]")].filter((e) => !e.closest(".lg-space,.lg-bent")) : [];
function later(list) {
  const make2 = (el) => {
    if (!waiting2.has(el) || !el.isConnected) return waiting2.delete(el);
    if (el.dataset.glass === "text" && document.fonts && document.fonts.status !== "loaded") return document.fonts.ready.then(() => {
      if (waiting2.has(el)) glass2(el);
    });
    glass2(el);
  };
  const idle4 = window.requestIdleCallback || ((f2) => setTimeout(f2, 30)), far = [], first = [];
  const near = new IntersectionObserver((seen) => seen.forEach((e) => {
    if (e.isIntersecting) {
      near.unobserve(e.target);
      make2(e.target);
    }
  }), { rootMargin: "50% 0px" });
  list.forEach((el) => {
    const r = el.getBoundingClientRect();
    waiting2.add(el);
    (r.top > innerHeight || r.bottom < 0 ? far : first).push(el);
  });
  first.sort((a, b) => (a.dataset.glass === "text") - (b.dataset.glass === "text"));
  const rest2 = () => {
    const el = far.shift();
    if (!el) return near.disconnect();
    idle4(() => {
      try {
        make2(el);
      } finally {
        rest2();
      }
    }, { timeout: 400 });
  };
  (function next() {
    const until2 = performance.now() + 14;
    try {
      while (first.length && performance.now() < until2) make2(first.shift());
    } finally {
      if (first.length) setTimeout(next);
      else {
        far.forEach((el) => near.observe(el));
        rest2();
      }
    }
  })();
}
function auto(root = document) {
  const add = (e) => {
    if (e.hasAttribute("data-glass") && !glass2.get(e)) glass2(e);
  };
  const drop = (e) => {
    if ((made3.has(e) || waiting2.has(e)) && !e.isConnected) glass2.remove(e);
  };
  const top = root === document ? document.documentElement : root;
  later(all2(top).filter((e) => e.hasAttribute("data-glass") && !glass2.get(e)));
  const seen = new MutationObserver((list) => list.forEach((m) => {
    if (m.type === "attributes") {
      const e = m.target;
      if (m.oldValue === e.getAttribute("data-glass")) return;
      if (made3.has(e) || waiting2.has(e)) glass2.remove(e);
      if (!e.closest(".lg-space,.lg-bent")) add(e);
      return;
    }
    if (m.target.localName === "lg-layer" || m.target.namespaceURI === "http://www.w3.org/2000/svg") return;
    m.removedNodes.forEach((n2) => all2(n2).forEach(drop));
    m.addedNodes.forEach((n2) => all2(n2).forEach(add));
  }));
  seen.observe(top, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-glass"], attributeOldValue: true });
  return () => seen.disconnect();
}
glass2.rim = (button2, width, height, radius) => {
  const span2 = document.createElement("span");
  setLight(span2, boxLight(width, height, radius, button2.o, dpr()));
  return span2.style;
};
function applyPreset(element, name, overrides) {
  return mount(glass2, element, name, overrides);
}
export {
  applyPreset,
  auto,
  config,
  defaults,
  glass2 as glass,
  motionPresets,
  parsePreset,
  play,
  preset,
  presets,
  ranges,
  surfacePresets
};
