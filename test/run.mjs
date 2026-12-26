// Runs test/test.html in headless Chrome. No npm packages needed: node test/run.mjs
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chrome = [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => p && existsSync(p));
if (!chrome) { console.error('Chrome not found. Set the CHROME variable to its path.'); process.exit(2); }

const files = { '/test/test.html': 'text/html', '/dist/ha-infrared-sauna-card.js': 'text/javascript' };
const profile = mkdtempSync(join(tmpdir(), 'sauna-card-'));
const finish = async (text, code) => {
  console.log(text); server.close(); server.closeAllConnections();
  await new Promise(r => setTimeout(r, 1500)); // let Chrome close before its profile is removed
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* still in use */ }
  process.exit(code);
};
// The page posts its results here. On Windows Chrome may detach, so its own output cannot be relied on.
const server = createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (req.method === 'POST' && path === '/report') {
    let body = ''; req.on('data', d => { body += d; });
    req.on('end', () => {
      res.end(); const lines = body.trim().split('\n'), passed = lines.filter(l => l.startsWith('OK')).length, failed = lines.filter(l => l.startsWith('BAD')).length;
      finish(`${lines.join('\n')}\n${passed} passed, ${failed} failed`, failed || !passed ? 1 : 0);
    });
  } else if (files[path]) { res.setHeader('Content-Type', files[path]); res.end(readFileSync(new URL('..' + path, import.meta.url))); } else { res.statusCode = 404; res.end(); }
});
server.listen(0, '127.0.0.1', () => {
  const p = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', ...(process.env.CI ? ['--no-sandbox'] : []), `--user-data-dir=${profile}`, '--virtual-time-budget=600000', '--dump-dom',
    `http://127.0.0.1:${server.address().port}/test/test.html?report`], { stdio: 'ignore' });
  p.on('error', e => finish('Chrome did not start: ' + e.message, 2));
});
setTimeout(() => finish('No result within 75 seconds', 1), 75000).unref();
