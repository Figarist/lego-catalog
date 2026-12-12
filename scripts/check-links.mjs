#!/usr/bin/env node
// Checks that every instruction link in data_localized.js still opens (ROADMAP: "Аудит посилань Google Drive").
// Node 18+, no dependencies. Read-only: it only sends GET requests to the public preview URLs.
//
//   node scripts/check-links.mjs            # check all links, exit 1 if any are broken
//   node scripts/check-links.mjs --limit 20 # quick sample
//   node scripts/check-links.mjs --json     # machine-readable report on stdout
//
// Result per link:
//   ok        HTTP 200 on the preview page
//   missing   HTTP 404/410: the file was deleted or the link is wrong
//   private   redirect to a Google sign-in page: the file is no longer shared publicly
//   error     anything else (timeouts, 429 rate limits, 5xx); re-run later before acting on these
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const asJson = args.includes('--json');
const limitIdx = args.indexOf('--limit');
const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) : Infinity;
const CONCURRENCY = 4;
const TIMEOUT_MS = 20000;

const ctx = {};
vm.runInNewContext(`${readFileSync(join(ROOT, 'data_localized.js'), 'utf8')}\n;globalThis.__OUT__ = LEGO_DATA;`, ctx);
const data = ctx.__OUT__;

const offline = data.filter(it => !/^https?:\/\//.test(it.p || ''));
const targets = data.filter(it => /^https?:\/\//.test(it.p || '')).slice(0, limit);

async function check(item) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(item.p, { redirect: 'manual', signal: ctrl.signal, headers: { 'User-Agent': 'lego-catalog-link-check' } });
    const loc = res.headers.get('location') || '';
    if (res.status === 200) return 'ok';
    if (res.status === 404 || res.status === 410) return 'missing';
    if (res.status >= 300 && res.status < 400 && /accounts\.google\.com|ServiceLogin/.test(loc)) return 'private';
    return `error ${res.status}`;
  } catch (e) {
    return `error ${e.name === 'AbortError' ? 'timeout' : e.message}`;
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
let next = 0;
async function worker() {
  while (next < targets.length) {
    const item = targets[next++];
    const status = await check(item);
    results.push({ title: item.t.uk, en: item.t.en, url: item.p, status });
    if (!asJson && results.length % 50 === 0) process.stderr.write(`  ${results.length}/${targets.length}\n`);
    await new Promise(r => setTimeout(r, 150));
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const bad = results.filter(r => r.status !== 'ok');
if (asJson) {
  console.log(JSON.stringify({ checked: results.length, offline: offline.map(it => it.t.uk), problems: bad }, null, 2));
} else {
  console.log(`Checked ${results.length} links: ${results.length - bad.length} ok, ${bad.length} with problems.`);
  console.log(`${offline.length} models have no online instruction yet.`);
  for (const r of bad.sort((a, b) => a.status.localeCompare(b.status))) console.log(`  [${r.status}] ${r.title} (${r.en}) ${r.url}`);
}
process.exit(bad.some(r => r.status === 'missing' || r.status === 'private') ? 1 : 0);
