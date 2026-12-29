// Build the library independently of the upstream demo.
import { build } from 'esbuild';
import fs from 'node:fs';
import { resolve } from 'node:path';
import zlib from 'node:zlib';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const notices = ['LICENSE', 'NOTICE', 'licenses/Apache-2.0.txt'];
const banner = { js: `/*! Nulla Glass v${pkg.version} | Modified from Liquid Glass 1.4.1 by the Nulla Glass project
 * https://github.com/millkivey/liquid-glass | MIT AND Apache-2.0
${notices.map(f => fs.readFileSync(f, 'utf8')).join('\n')}
*/` };
const common = { bundle: true, target: ['chrome90', 'firefox103', 'safari15.4'], banner, legalComments: 'inline' };

await build({ ...common, entryPoints: ['src/browser.js'], outfile: 'dist/liquid-glass.min.js', format: 'iife', globalName: 'LiquidGlass', minify: true });
await build({ ...common, entryPoints: ['src/index.js'], outfile: 'dist/liquid-glass.mjs', format: 'esm' });
await build({ ...common, entryPoints: ['src/donate.js'], outfile: 'dist/liquid-glass.donate.min.js', format: 'iife', globalName: 'LiquidGlass', minify: true });
await build({ ...common, entryPoints: ['src/warm-worker.js'], outfile: 'dist/liquid-glass-warm.js', format: 'iife', minify: true,
  plugins: [{name:'worker-raster', setup(builder) {
    builder.onResolve({filter:/^\.\/raster\.js$/}, () => ({path:resolve('src/worker-raster.js')}));
  }}]
});
fs.copyFileSync('src/types.d.ts', 'dist/liquid-glass.d.ts');
fs.mkdirSync('dist/licenses', { recursive: true });
for (const f of notices) fs.copyFileSync(f, 'dist/' + f);

for (const f of fs.readdirSync('dist')) {
  if (!f.startsWith('liquid-glass')) continue;
  const b = fs.readFileSync('dist/' + f);
  console.log(f.padEnd(24), (b.length / 1024).toFixed(1).padStart(6), 'KB', (zlib.gzipSync(b, { level: 9 }).length / 1024).toFixed(1).padStart(6), 'KB gzip');
}
