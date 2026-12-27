// Local static preview only. No store server, Telegram token, database or payment API.
import { context } from 'esbuild';
import { createServer } from 'node:http';
import { readFileSync, realpathSync, statSync, createReadStream } from 'node:fs';
import { basename, extname, resolve, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { networkInterfaces } from 'node:os';
import { adapt } from './compat.mjs';
import { tabAssets } from './tab-assets.mjs';
import { routeStyles } from './route-styles.mjs';

const root = realpathSync(process.argv[2] || process.env.NULLA_DONATE_DIR || resolve(process.env.USERPROFILE || '.', 'Documents/Codex/2026-12-17/new-chat-4/work/nulla'));
const host = process.argv[3] || '127.0.0.1';
const port = Number(process.env.NULLA_DONATE_PORT || 4175);
if (host !== '127.0.0.1' && (!/^192\.168\.\d+\.\d+$/.test(host) ||
  !Object.values(networkInterfaces()).flat().some(i => i.address === host))) throw Error('Specify a local Wi-Fi address');
const read = f => readFileSync(f,'utf8').replaceAll('\r\n','\n');
const vendor = 'assets/vendor/liquid-glass/';
const originalScript = /assets\/vendor\/liquid-glass\/dist\/liquid-glass\.min\.js(?:\?[^"]*)?/;
const notice = read(resolve(root,vendor+'NOTICE'));
if (!notice.includes('Nulla nd2') || !originalScript.test(read(resolve(root,'index.html')))) throw Error('Expected the Donate redesign with nd2');
const clients = new Set();
let bundle, revision, error = '';
const installed = process.env.NULLA_DONATE_VENDOR === '1';
if (installed) {
  bundle = readFileSync(resolve(root,vendor+'dist/liquid-glass.min.js'));
  revision = createHash('sha256').update(bundle).digest('hex').slice(0,16);
}
const ctx = await context({
  entryPoints:['src/browser.js'], bundle:true, write:false, minify:true, legalComments:'inline',
  format:'iife', globalName:'LiquidGlass', target:['chrome90','firefox103','safari15.4'],
  banner:{js:'/*! Nulla Glass development preview. Modified from Liquid Glass 1.4.1 with Donate nd2 adaptations.\n'+
    [read('LICENSE'),read('NOTICE'),read('licenses/Apache-2.0.txt'),notice].join('\n')+'\n*/'},
  plugins:[{name:'donate',setup(build) {
    let assets;
    if (process.env.NULLA_TAB_ASSETS==='1') build.onStart(async()=>{
      assets=await tabAssets();
    });
    build.onLoad({filter:/[\\/]src[\\/][^\\/]+\.js$/},({path})=>({
      contents:adapt(basename(path),read(path),assets),loader:'js',watchFiles:[path]
    }));
    build.onEnd(result=>{
      error = result.errors.length ? 'Nulla Glass: build failed. See the development server log.' : '';
      if (!error) {
        bundle = result.outputFiles[0].contents;
        revision = createHash('sha256').update(bundle).digest('hex').slice(0,16);
        console.log(new Date().toISOString(),revision);
      }
      for (const res of clients) res.write(event());
    });
  }}]
});
function event() { return 'data: '+JSON.stringify({revision,error})+'\n\n'; }
if (installed) await ctx.dispose();
else {
  await ctx.rebuild();
  await ctx.watch();
}
const types = {'.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml',
  '.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.avif':'image/avif',
  '.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.mp4':'video/mp4','.webm':'video/webm','.ico':'image/x-icon'};
const pages = new Set(['app.js','styles.css','buyer.js','buyer.css','admin.js','admin.css','catalog.js','store-client.js']);
const server = createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('Content-Security-Policy',"default-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; object-src 'none'");
  const deny = () => res.writeHead(404).end();
  const send = (type,body)=>res.writeHead(200,{'Content-Type':type}).end(body);
  if (req.headers.host !== host+':'+port || !['GET','HEAD'].includes(req.method)) return deny();
  try {
    const url = new URL(req.url,'http://'+host);
    const key = decodeURIComponent(url.pathname.slice(1));
    if (!key || key === 'index.html') {
      if (url.searchParams.get('demo') !== '1') return res.writeHead(302,{Location:'/?demo=1'}).end();
      let html = read(resolve(root,'index.html'));
      if (!installed && /Android/.test(req.headers['user-agent']) && url.searchParams.get('ink')==='mono' &&
          (Number(url.searchParams.get('flow')) & 16)) {
        html=html.replace(/href="(buyer\.css|assets\/redesign\/menu\/menu\.css)\?/g, 'href="$1?monoHome=1&');
      }
      if (!originalScript.test(html)) return res.writeHead(503).end('Check Donate script path');
      return send('text/html; charset=utf-8',html
        .replace('<html ', '<html data-static-preview ')
        .replace(/<script[^>]*src="https:\/\/telegram\.org\/[^"]+"[^>]*><\/script>/,'')
        .replace(originalScript,'/__glass.js?v='+revision)
        .replace('</head>',`<script>
          const preview = new EventSource('/__changes');
          preview.onmessage = e => {
            const build = JSON.parse(e.data);
            if (build.error) console.error(build.error);
            else if (build.revision !== '${revision}') location.reload();
          };
          document.documentElement.dataset.nullaGlass = '${revision}';
          ${url.searchParams.get('frames') === '1' ? read('scripts/donate/phone.js') : ''}
        </script></head>`));
    }
    if (key === '__changes') {
      res.writeHead(200,{'Content-Type':'text/event-stream'});
      clients.add(res); res.on('close',()=>clients.delete(res)); res.write(event()); return;
    }
    if (key === '__glass.js') return send(types['.js'],bundle);
    if (key === 'favicon.ico') return res.writeHead(204).end();
    if (key === 'api/stats') return send(types['.json'],'{}');
    if (!pages.has(key) && !/^(assets|catalog)\//.test(key)) return deny();
    if (key.includes('\\') || key.includes(':') || key.split('/').some(p=>p.startsWith('.')) || key.startsWith(vendor)) return deny();
    const type = types[extname(key).toLowerCase()];
    if (!type) return deny();
    const path = realpathSync(resolve(root,key));
    if (!path.startsWith(root+sep) || !statSync(path).isFile()) return deny();
    if (!installed && type===types['.css'] && url.searchParams.get('monoHome')==='1')
      return send(type,routeStyles(key,read(path)));
    if (key === 'assets/redesign/glass.js') {
      // Keep the storefront's synthetic press out of cold preview runs.
      return send(type,read(path).replace(/^  preparePress\(\);$/m,
        "  if (new URLSearchParams(location.search).get('warm') === '1') preparePress();"));
    }
    if (key === 'store-client.js') {
      // Only this isolated origin can see this in-memory demo response.
      return send(type,read(path).replace(/^const testPaymentsEnabled = .*;$/m,'const testPaymentsEnabled = true;'));
    }
    // shader.unpack reads the browser's same-origin image cache.
    if (type.startsWith('image/')) res.setHeader('Cache-Control','private, max-age=60');
    res.writeHead(200,{'Content-Type':type});
    createReadStream(path).on('error',()=>res.destroy()).pipe(res);
  } catch { deny(); }
});
server.listen(port,host,()=>console.log('http://'+host+':'+port+'/?demo=1#home'));
