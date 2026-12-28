import { networkInterfaces } from 'node:os';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const base = 'b707f7e5c877f9b871b76874a35d83ed52630fe9';
const original = execFileSync('git', ['show', base + ':dist/liquid-glass.mjs']);
const routes = new Map([
  ['/catalog.js','bench/catalog.js'], ['/scenes.js','bench/scenes.js'], ['/scenes.css','bench/scenes.css'],
  ['/lab','bench/lab.html'], ['/lab.css','bench/lab.css'], ['/lab.js','bench/lab.js'],
  ['/', 'bench/index.html'], ['/run.js', 'bench/run.js'], ['/probe.js', 'bench/probe.js'],
  ['/fork.mjs', 'dist/liquid-glass.mjs'], ['/original.mjs', original]
]);
export function serve(port = 0, host = '127.0.0.1') {
  if(host!=='127.0.0.1'){
    const allowed=Object.values(networkInterfaces()).flat().some(n=>n.address===host&&!n.internal&&
      /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(host));
    if(!allowed)throw Error('Expected the private IPv4 address of your Wi-Fi adapter');
  }
  const server = createServer((req, res) => {
    if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end();
    const path = req.url.split('?')[0], file = routes.get(path);
    if (!file) return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': (path === '/' || path === '/lab' ? 'text/html' : path.endsWith('.css') ? 'text/css' : 'text/javascript') + ';charset=utf-8',
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(Buffer.isBuffer(file) ? file : readFileSync(file));
  });
  return new Promise((resolve,reject)=>server.once('error',reject).listen(port,host,()=>resolve(server)));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port=Number(process.env.PORT || 4174);
  const server = await serve(port);
  if(process.argv[2]==='--lan'){
    const host=process.argv[3];
    if(!host)throw Error('Usage: npm run bench -- --lan <private IPv4>');
    await serve(server.address().port,host);
    console.log('http://'+host+':'+server.address().port+'/lab');
  }
  console.log('http://127.0.0.1:' + server.address().port+'/lab');
}
