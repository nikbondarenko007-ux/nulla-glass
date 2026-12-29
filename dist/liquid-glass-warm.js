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
(()=>{var C={round:t=>Math.sqrt(1-(1-t)**2),soft:t=>(1-(1-t)**4)**.25,drop:t=>.55*Math.sqrt(1-(1-t)**2)+.45*Math.sin(t*Math.PI/2),lip:t=>1+.15*(1+Math.cos(Math.PI*t))};function q(t,{bezel:e,depth:a,profile:n}){if(t>=e)return 0;let c=C[n]||C.soft,r=.001,o=Math.min(1-r,Math.max(r,t/e));return(c(o+r)-c(o-r))/(2*r)*(a/e)}function Mt(t,e){if(t>=e.bezel)return 0;if(e.profile in X)return e.depth*X[e.profile](Math.max(0,t)/e.bezel);let a=C[e.profile]||C.soft,n=Math.atan(q(t,e)),c=Math.asin(Math.sin(n)/e.ior);return(a(Math.max(0,t)/e.bezel)*e.depth+e.gap)*Math.tan(n-c)}var X={dome:t=>1-Math.sqrt(1-(1-t)**2),bowl:t=>(1-t)**2,ring:t=>-(Math.sin(Math.PI/2*(t<.21?t/.21:((1-t)/.79)**1.25))**2)};function B(t){let e=t.profile==="dome"?16:2,a=Math.max(2,Math.ceil(t.bezel*e)+1),n=new Float32Array(a),c=t.most||1/0,r=0,o=0;for(let s=0;s<a;s++)n[s]=Math.max(-c,Math.min(c,Mt(s/e,t))),r=Math.max(r,Math.abs(n[s])),o=Math.max(o,-n[s]-s/e);return{table:n,max:r,out:o,at:s=>xt(n,s*e)}}function xt(t,e){if(e<=0)return t[0];let a=Math.floor(e);return a>=t.length-1?0:t[a]+(t[a+1]-t[a])*(e-a)}function K(t,e,a,n,c,r){let o=t-a/2,s=e-n/2,i=Math.abs(o)-(a/2-c),l=Math.abs(s)-(n/2-c),d=o<0?1:-1,b=s<0?1:-1;if(i>0&&l>0){let u=Math.hypot(i,l)||1e-6;return r.x=d*i/u,r.y=b*l/u,c-u}return i>l?(r.x=d,r.y=0,c-i):(r.x=0,r.y=b,c-l)}var k;function W(t){return k={known:new Set(t),keys:[],entries:[],pngs:[]},k}function w(){k=null}function T(t,e){let a=t.join();if(k.keys.push(a),k.known.has(a))return null;let n=e();return k.entries.push([a,n]),k.known.add(a),n}function S(t,e){let a=new OffscreenCanvas(Math.max(1,t),Math.max(1,e));return a.toDataURL=()=>{let n=k.pngs.length;return k.pngs.push(a.convertToBlob({type:"image/png"}).then(c=>new FileReaderSync().readAsDataURL(c))),"png:"+n},a}var N=t=>t.getContext("2d",{willReadFrequently:!0});function mt(t,e,a,n){let c=Math.ceil(Math.max(a,n))+1,r=Math.min(c,Math.floor(t/2)),o=Math.min(c,Math.floor(e/2));return{cx:r,cy:o,w:t>2*r?2*r+1:t,h:e>2*o?2*o+1:e}}function U(t,e,a,n,[c,r,o],[s,i,l],d,b){let u=Math.min(Math.max(a,n),t/2,e/2),f=Math.max(a,n),z={x:0,y:0},m={x:0,y:0,round:0};for(let x=0;x<l;x++){let h=s+(x+.5)*i/l,y=h>n&&h<e-n;for(let M=0;M<o;M++){let A=c+(M+.5)*r/o;if(y&&A>f&&A<t-f){M=Math.max(M,Math.floor((t-f-c)*o/r)-1);continue}let D=K(A,h,t,e,u,m),g=u>a?K(A,h,t,e,a,z):D;if(!(g>=n)&&(m.round=m.x&&m.y?u-D:1e9,d(x*o+M,g,m),b&&!m.x&&A>f+n&&A<t-f-n)){let p=Math.min(o,Math.floor((t-f-n-c)*o/r));p>M+1&&(b.fill(b[x*o+M],x*o+M+1,x*o+p),M=p-1)}}}}var j=(t,e)=>{let a=52.9829189*((.06711056*t+.00583715*e)%1);return a-Math.floor(a)};function _(t,e,a,n,c){let r=S(t,e),o=N(r);o.fillStyle="rgb(128,128,0)",o.fillRect(0,0,t,e);let s=o.getImageData(0,0,t,e),i=s.data;return n((l,d,b,u=1,f=0)=>{let z=c?.5:j(l%t,l/t|0),m=c?.5:j(l%t+47,(l/t|0)+17);i[l*4]=Math.floor(127.5+127.5*d/a+z),i[l*4+1]=Math.floor(127.5+127.5*b/a+m),f&&(i[l*4+2]=Math.round(255*f)),u<1&&(i[l*4+3]=Math.round(255*u))}),o.putImageData(s,0,0),{parts:[{x:E,y:E,url:r.toDataURL()}],scale:2*a}}var E=0,Q=1,I=2,V=3;var yt=(t,e,a,n)=>t===Q?[-n,a+n]:t===I?[a-1,Math.max(0,e-2*a+2)]:t===V?[e-a,a+n]:[-n,e+n*2],bt=16e3;function G(t,e,a,n,c){let r=Math.ceil(Math.max(a,n))+1,o=[t,e].map(s=>s>2*r+8);return t*e*c*c>bt&&(o[0]||o[1])?{c:r,long:o}:null}var tt=(t,e,a)=>[a!=null&&a.long[0]?"long":t,a!=null&&a.long[1]?"long":e];function nt(t,e,a,n,c,r,o,s,i,l=()=>1,d=()=>0){let{c:b=0,long:u=[]}=t||{},f={x:0,y:0},z=[],m=(x,h)=>{let[y,M]=yt(x,h,b,o);return[y,M,x===I?1:Math.max(1,Math.round(M*r))]};for(let x of u[1]?[I,Q,V]:[E])for(let h of u[0]?[I,Q,V]:[E]){if(h===I&&x===I)continue;let y=m(h,e),M=m(x,a);z.push({x:h,y:x,url:_(y[2],M[2],s,A=>U(e,a,n,c,y,M,(D,g,p)=>{i(g,p,f),A(D,f.x,f.y,l(g),d(g))})).parts[0].url})}return z.sort((x,h)=>(h.x===I||h.y===I)-(x.x===I||x.y===I)),{m:o,parts:z,c:b,flat:u[0]&&u[1],scale:2*s}}var et=(t,e,a)=>t*e*a*a<4e5?a:1,gt=.5;function at(t,e,a,n,c=1,r=0,o=!1,s=0){let i=1-1/(n.zoom||1),l=o&&i?gt:et(t,e,c),d=o&&!i?G(t,e,a,n.bezel,l):null;return T(["bend",...tt(t,e,d),a,l,r,o,s,n.bezel,n.depth,n.gap,n.ior,n.profile,n.most,n.near,i],()=>{let b=B(n),u=Math.hypot(b.max,2*s)+Math.abs(i)*(Math.max(t,e)/2+r)||1,f=Y(t,e,n),z=!!(o&&r),m=z?g=>Math.max(0,Math.min(1,g*l+.5)):void 0,x={m:r,shaped:z,out:b.out},h=n.near&&(g=>{let p=Math.max(0,Math.min(1,(1-g/n.bezel)/.35));return p*p*(3-2*p)});if(!i)return{...x,...nt(d,t,e,a,n.bezel,l,r,u,(g,p,L)=>{let O=b.at(g),R=s&&s*P(g,f)*Math.max(-2,Math.min(2,1-O/p.round));L.x=p.x*O+p.y*R,L.y=p.y*O-p.x*R},m,h||void 0)};let y=Math.round((t+r*2)*l),M=Math.round((e+r*2)*l),A=g=>t/2+r-(g%y+.5)/l,D=g=>e/2+r-((g/y|0)+.5)/l;return{...x,..._(y,M,u,g=>{for(let p=0;p<y*M;p++)g(p,A(p)*i,D(p)*i);U(t,e,a,n.bezel,[-r,t+r*2,y],[-r,e+r*2,M],(p,L,O)=>{let R=b.at(L);g(p,O.x*R+A(p)*i,O.y*R+D(p)*i,m==null?void 0:m(L))})})}})}var P=(t,e)=>{let a=Math.max(0,Math.min(1,(t/e-.68)/.32));return 1-a*a*(3-2*a)},Y=(t,e,a)=>Math.min(a.bezel*.5,t/2,e/2);function ot(t,e,a,n,c=1,r=0,o=!1){let s=Y(t,e,n),i=o?1:et(t,e,c),l=o?G(t,e,a,s,i):null;return T(["turn",...tt(t,e,l),a,i,r,s],()=>nt(l,t,e,a,s,i,r,1,(d,b,u)=>{let f=P(d,s);u.x=b.y*f,u.y=-b.x*f}))}function rt(t,e,a,n,c,r,o){return T(["loupe",t,e,a,r,o,c,n.bezel,n.depth,n.gap,n.ior,n.profile],()=>{let s=B(n),i=Math.round((t+o*2)*r),l=Math.round((e+o*2)*r),d=u=>{let f=Math.max(0,Math.min(1,(1-u/n.bezel)/.16));return f*f*(3-2*f)},b=(u,f,z)=>({m:o,c:0,..._(i,l,u,m=>U(t,e,a,f,[-o,t+o*2,i],[-o,e+o*2,l],(x,h,y)=>z(m,x,h,y)),!0)});return{bend:b(s.max,n.bezel,(u,f,z,m)=>{let x=s.at(z);u(f,m.x*x,m.y*x,Math.max(0,Math.min(1,z*r+.5)),d(z))}),turn:b(1,c,(u,f,z,m)=>{let x=P(z,c);u(f,m.y*x,-m.x*x)})}})}function dt(t,e,a,n){if(t<-.5)return 0;let c=n.light*Math.PI/180,r=a*Math.cos(c)-e*Math.sin(c),o=t/(n.scale||1),s=(r>0?1:n.back)*Math.abs(r)**1.6,i=Math.min(1,t+.5),l=Math.min(1,n.shine)*Math.exp(-(((o/n.rim-.75)/.62)**2))*(n.side+(1-n.side)*s),d=Math.min(1,n.glow)*Math.exp(-((Math.max(0,o-.8)/2.8)**2))*s;return(l+d-l*d)*i}var At=(t,e)=>e.shade*Math.exp(-(((t+.2)/.55)**2));function zt(t,e,a,n){let c=a+n*(1-a),r=c>1e-4?Math.round(255*a/c):255;t[e*4]=t[e*4+1]=t[e*4+2]=r,t[e*4+3]=Math.round(c*255)}var F=1,Dt=9;function st(t,e,a,n,c,r=!1){let o=Dt*Math.max(1,n.scale||1),s=r?{w:t,h:e,cx:0,cy:0}:mt(t,e,a,o);return T(["light",s.w,s.h,a,c,r,n.light,n.shine,n.glow,n.rim,n.shade,n.back,n.side,n.scale],()=>{let i=S(Math.round((s.w+F*2)*c),Math.round((s.h+F*2)*c)),l=N(i),d=l.createImageData(i.width,i.height);return U(s.w,s.h,a,o,[-F,s.w+F*2,i.width],[-F,s.h+F*2,i.height],(b,u,f)=>zt(d.data,b,dt(u,f.x,f.y,n),At(u,n)),r?new Uint32Array(d.data.buffer):null),l.putImageData(d,0,0),{url:i.toDataURL(),cx:s.cx+F,cy:s.cy+F,out:F,dpr:c,whole:r}})}function ct(t,e,a,n,c){if(t*e>16e3||G(t,e,a,n.bezel,1)||!n.near||n.zoom)return null;let r=["printMaps",t,e,a,n.bezel,n.depth,n.gap,n.ior,n.profile,n.most,...c];return T(r,()=>{let s=Math.round(t+4),i=Math.round(e+4),l=B(n),d=Y(t,e,n),b=S(s,i),u=N(b),f=c.map(h=>{let y=u.createImageData(s,i),M=y.data;for(let A=0;A<M.length;A+=4)M[A]=M[A+1]=128,M[A+3]=255;return{image:y,p:M,aside:h,max:Math.hypot(l.max,2*h)||1}}),z=f.length===1&&f[0].aside===0,{p:m,max:x}=f[0]||{};return U(t,e,a,n.bezel,[-2,t+4,s],[-2,e+4,i],z?(h,y,M)=>{let A=h%s,D=h/s|0,g=l.at(y),p=Math.max(0,Math.min(1,(1-y/n.bezel)/.35));m[h*4]=Math.floor(127.5+127.5*(M.x*g)/x+j(A,D)),m[h*4+1]=Math.floor(127.5+127.5*(M.y*g)/x+j(A+47,D+17)),m[h*4+2]=Math.round(255*(p*p*(3-2*p))),m[h*4+3]=Math.round(255*Math.max(0,Math.min(1,y+.5)))}:(h,y,M)=>{let A=h%s,D=h/s|0,g=j(A,D),p=j(A+47,D+17),L=l.at(y),O=P(y,d),R=Math.max(-2,Math.min(2,1-L/M.round)),Z=Math.max(0,Math.min(1,(1-y/n.bezel)/.35)),it=Math.round(255*(Z*Z*(3-2*Z))),lt=Math.round(255*Math.max(0,Math.min(1,y+.5)));for(let J=0;J<f.length;J++){let{p:v,aside:ft,max:$}=f[J],H=ft*O*R,ht=M.x*L+M.y*H,ut=M.y*L-M.x*H;v[h*4]=Math.floor(127.5+127.5*ht/$+g),v[h*4+1]=Math.floor(127.5+127.5*ut/$+p),v[h*4+2]=it,v[h*4+3]=lt}}),f.map(({image:h,max:y})=>(u.putImageData(h,0,0),{m:2,shaped:!0,out:l.out,parts:[{x:E,y:E,url:b.toDataURL()}],scale:2*y}))})}var It={bend:at,turn:ot,light:st,loupe:rt,printMono:ct};self.onmessage=async({data:{id:t,requests:e,cached:a}})=>{let n=W(a);try{for(let[o,s]of e){if(o==="printMono"&&(s[4].length!==1||s[4][0]!==0))throw Error("Single-ray print only");It[o](...s)}let c=await Promise.all(n.pngs),r=o=>typeof o=="string"&&o.startsWith("png:")?c[Number(o.slice(4))]:Array.isArray(o)?o.map(r):o&&typeof o=="object"?Object.fromEntries(Object.entries(o).map(([s,i])=>[s,r(i)])):o;self.postMessage({id:t,keys:n.keys,entries:n.entries.map(r)})}catch(c){self.postMessage({id:t,error:String(c)})}finally{w()}};})();
