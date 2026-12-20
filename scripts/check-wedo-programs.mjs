#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const rawProg = readFileSync(join(ROOT, 'wedo-programs.js'), 'utf8');
const rawData = readFileSync(join(ROOT, 'data_localized.js'), 'utf8');
const rawApp = readFileSync(join(ROOT, 'app.js'), 'utf8');
const rawWb = readFileSync(join(ROOT, 'wedo-blocks.js'), 'utf8');

const errors = [];

// 1. Duplicate keys in wedo-programs.js
const keyRe = /^\s+"([^"]+)"\s*:\s*\{/gm;
const seenKeys = new Set();
let km;
while ((km = keyRe.exec(rawProg)) !== null) {
  if (seenKeys.has(km[1])) errors.push(`Duplicate key in wedo-programs.js: "${km[1]}"`);
  seenKeys.add(km[1]);
}

// 2. Load data, programs, slugifyUk, and scratchblocksToPython in sandboxed VM
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(rawData.replace(/^const /gm, 'var '), ctx);
vm.runInContext(rawProg.replace(/^const /gm, 'var '), ctx);
const tMatch = rawApp.match(/const UK_TRANSLIT\s*=\s*\{[\s\S]*?\};/);
const sMatch = rawApp.match(/function slugifyUk[\s\S]*?\n  \}/);
if (!tMatch || !sMatch) {
  console.error('Could not extract UK_TRANSLIT / slugifyUk from app.js');
  process.exit(1);
}
vm.runInContext(tMatch[0].replace(/^const /, 'var ') + '\n' + sMatch[0], ctx);

const fnStart = rawWb.indexOf('function convertCondition');
const fnEnd = rawWb.indexOf('function renderBox');
if (fnStart === -1 || fnEnd === -1) {
  console.error('Could not extract scratchblocksToPython from wedo-blocks.js');
  process.exit(1);
}
vm.runInContext(rawWb.slice(fnStart, fnEnd), ctx);

const data = Object.values(ctx).find(v => Array.isArray(v) && v.length > 500);
const progs = ctx.WEDO_PROGRAMS;
const allSlugs = new Set(data.map(i => ctx.slugifyUk(i.t.uk)));

// 3. Load pysbDropdowns for uk/ru/pl/ko
const dropdownMaps = {};
for (const lang of ['uk', 'ru', 'pl', 'ko']) {
  const src = readFileSync(join(ROOT, 'vendor', 'scratchblocks', `${lang}.js`), 'utf8');
  const m = src.match(/window\.pysbDropdowns\["\w+"\]\s*=\s*(\{[\s\S]*?\});/);
  dropdownMaps[lang] = m ? JSON.parse(m[1]) : {};
}

// 4. Validate every program
const codeHashes = new Map();
for (const [slug, obj] of Object.entries(progs)) {
  if (!allSlugs.has(slug)) {
    errors.push(`Key "${slug}" does not match any slugifyUk(item.t.uk) in data_localized.js`);
  }
  const code = obj && obj.code;
  if (typeof code !== 'string' || !code.trim()) {
    errors.push(`Empty program code for "${slug}"`);
    continue;
  }
  const norm = code.trim();
  if (codeHashes.has(norm)) {
    errors.push(`Exact duplicate program code: "${slug}" duplicates "${codeHashes.get(norm)}"`);
  } else {
    codeHashes.set(norm, slug);
  }
  if (!ctx.scratchblocksToPython(code)) {
    errors.push(`scratchblocksToPython() returned null for "${slug}"`);
  }
  for (const ln of code.split('\n')) {
    let m;
    if ((m = ln.match(/power to \((-?\d+(?:\.\d+)?)\)/))) {
      const v = Number(m[1]);
      if (v < 0 || v > 100) errors.push(`Out-of-range motor power (${v}) in "${slug}"`);
    }
    if ((m = ln.match(/light color to \((-?\d+(?:\.\d+)?)\)/))) {
      const v = Number(m[1]);
      if (v < 0 || v > 100) errors.push(`Out-of-range light color (${v}) in "${slug}"`);
    }
    if ((m = ln.match(/play note \((-?\d+(?:\.\d+)?)\)/))) {
      const v = Number(m[1]);
      if (v < 21 || v > 108) errors.push(`Out-of-range MIDI note (${v}) in "${slug}"`);
    }
    if (/::\s*wedo/i.test(ln)) {
      errors.push(`Forbidden ":: wedo" override in "${slug}": ${ln.trim()}`);
    }
    if (/if\s+<tilted\s+\[[^\]]+\]>/i.test(ln)) {
      errors.push(`Missing "?" in tilted boolean in "${slug}": ${ln.trim()}`);
    }
    for (const dm of ln.matchAll(/\[([^\[\]\n]+?) v\]/g)) {
      const val = dm[1];
      if (val === '<' || val === '>') continue;
      for (const lang of ['uk', 'ru', 'pl', 'ko']) {
        if (!Object.prototype.hasOwnProperty.call(dropdownMaps[lang], val)) {
          errors.push(`Untranslated dropdown "[${val} v]" in "${slug}" for locale "${lang}"`);
        }
      }
    }
  }
  // Check multi-hat forever race conditions without stop [other scripts in sprite v]
  const hats = code.split(/\n\n(?=when )/);
  if (hats.length > 1) {
    const hasForeverMotor = /forever[\s\S]*turn \[motor/.test(hats[0]);
    const hasForeverLed = /forever[\s\S]*set light color/.test(hats[0]);
    for (const h of hats.slice(1)) {
      const stopsOther = /stop \[other scripts in sprite v\]/.test(h);
      if (hasForeverMotor && /turn \[motor.*off/.test(h) && !stopsOther) {
        errors.push(`Race condition in "${slug}": forever motor loop vs second hat motor off without stop [other scripts in sprite v]`);
      }
      if (hasForeverLed && /set light color/.test(h) && !stopsOther) {
        errors.push(`Race condition in "${slug}": forever LED loop vs second hat LED change without stop [other scripts in sprite v]`);
      }
    }
  }
}

if (errors.length) {
  console.error(`WeDo programs audit FAILED (${errors.length} issue(s)):`);
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

const covered = data.filter(i => progs[ctx.slugifyUk(i.t.uk)]).length;
console.log(`WeDo programs check passed (${covered}/${data.length} models, 0 duplicates, 0 pyScratch failures, 0 races, 4/4 locale dropdown parity).`);
