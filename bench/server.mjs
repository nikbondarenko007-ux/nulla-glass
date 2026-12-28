import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const base = 'b707f7e5c877f9b871b76874a35d83ed52630fe9';
const original = execFileSync('git', ['show', base + ':dist/liquid-glass.mjs']);
const routes = new Map([
  ['/lab','bench/lab.html'], ['/lab.css','bench/lab.css'], ['/lab.js','bench/lab.js'],
  ['/', 'bench/index.html'], ['/run.js', 'bench/run.js'], ['/probe.js', 'bench/probe.js'],
  ['/fork.mjs', 'dist/liquid-glass.mjs'], ['/original.mjs', original]
]);
export function serve(port = 0) {
  const server = createServer((req, res) => {
    const path = req.url.split('?')[0], file = routes.get(path);
    if (!file) return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': (path === '/' || path === '/lab' ? 'text/html' : path.endsWith('.css') ? 'text/css' : 'text/javascript') + ';charset=utf-8',
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(Buffer.isBuffer(file) ? file : readFileSync(file));
  });
  return new Promise(resolve => server.listen(port, '127.0.0.1', () => resolve(server)));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = await serve(Number(process.env.PORT || 4174));
  console.log('http://127.0.0.1:' + server.address().port+'/lab');
}
