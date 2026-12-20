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
const rawGen = readFileSync(join(ROOT, 'scripts', 'generate-pages.mjs'), 'utf8');
const rawSb = readFileSync(join(ROOT, 'vendor', 'scratchblocks', 'scratchblocks.min.js'), 'utf8');
const soundDoc = JSON.parse(readFileSync(join(ROOT, 'scripts', 'scratch-sounds.json'), 'utf8'));
const validSounds = new Set((soundDoc.sounds || []).map(s => s.name));

const errors = [];

// 1. Duplicate keys in wedo-programs.js
const keyRe = /^\s+"([^"]+)"\s*:\s*\{/gm;
const seenKeys = new Set();
let km;
while ((km = keyRe.exec(rawProg)) !== null) {
  if (seenKeys.has(km[1])) errors.push(`Duplicate key in wedo-programs.js: "${km[1]}"`);
  seenKeys.add(km[1]);
}

// 2. Load data, programs, slugifyUk, scratchblocksToPython, and real scratchblocks in sandboxed VM
const dummyEl = () => ({
  setAttribute() {}, getAttribute() { return ''; }, appendChild() {}, style: {},
  getContext() { return { font: '', measureText: () => ({ width: 50 }) }; },
  getBoundingClientRect: () => ({ width: 50, height: 20 })
});
const ctx = {
  window: null, self: null, globalThis: null, console,
  document: {
    head: { appendChild() {} },
    createElementNS: dummyEl,
    createElement: dummyEl,
    createTextNode: () => ({}),
    implementation: { createHTMLDocument: () => ({ createElement: dummyEl }) }
  },
  navigator: { userAgent: '' },
  DOMParser: class { parseFromString() { return { documentElement: dummyEl(), createCDATASection: () => ({}) }; } },
  XMLSerializer: class { serializeToString() { return ''; } },
  Node: { ELEMENT_NODE: 1, TEXT_NODE: 3 }
};
ctx.window = ctx;
ctx.self = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(rawData.replace(/^const /gm, 'var '), ctx);
vm.runInContext(rawProg.replace(/^const /gm, 'var '), ctx);
vm.runInContext(rawSb, ctx);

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
const sb = ctx.scratchblocks;
const itemBySlug = new Map(data.map(i => [ctx.slugifyUk(i.t.uk), i]));

// 3. Load pysbDropdowns for uk/ru/pl/ko
const dropdownMaps = {};
for (const lang of ['uk', 'ru', 'pl', 'ko']) {
  const src = readFileSync(join(ROOT, 'vendor', 'scratchblocks', `${lang}.js`), 'utf8');
  const m = src.match(/window\.pysbDropdowns\["\w+"\]\s*=\s*(\{[\s\S]*?\});/);
  dropdownMaps[lang] = m ? JSON.parse(m[1]) : {};
}

// Helper to recursively detect obsolete/unknown blocks in scratchblocks AST
function findObsoleteBlocks(node, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (node.info && node.info.category === 'obsolete') {
    out.push(node.stringify ? node.stringify() : String(node.info.id || 'obsolete'));
  }
  for (const key of ['scripts', 'blocks', 'children']) {
    if (Array.isArray(node[key])) {
      for (const child of node[key]) findObsoleteBlocks(child, out);
    }
  }
  return out;
}

// 4. Validate every program
const codeHashes = new Map();
let totalSoundsUsed = 0;
for (const [slug, obj] of Object.entries(progs)) {
  const item = itemBySlug.get(slug);
  if (!item) {
    errors.push(`Key "${slug}" does not match any slugifyUk(item.t.uk) in data_localized.js`);
    continue;
  }
  const cats = item.ac || [item.c];
  if (item.c === 'Моделі без смартхаба' || cats.includes('Моделі без смартхаба') || item.c === 'Міні-моделі' || cats.includes('Міні-моделі')) {
    errors.push(`Forbidden WeDo program on no-SmartHub/mini model "${slug}" (${item.t.uk})`);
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
  if (sb && typeof sb.parse === 'function') {
    const doc = sb.parse(code, { languages: ['en'] });
    const obsolete = findObsoleteBlocks(doc);
    if (obsolete.length) {
      errors.push(`Obsolete/unknown scratchblocks in "${slug}": ${obsolete.join(' | ')}`);
    }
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
    if (/<(?:not\s+<)?tilted\s+\[[^\]]+\]>/i.test(ln)) {
      errors.push(`Missing "?" in tilted boolean in "${slug}": ${ln.trim()}`);
    }
    const isSoundLine = /^(?:play\s+sound\s+\[([^\]]+?)\s+v\]\s+until\s+done|start\s+sound\s+\[([^\]]+?)\s+v\])$/i.exec(ln.trim());
    if (isSoundLine) {
      const snd = (isSoundLine[1] || isSoundLine[2]).trim();
      totalSoundsUsed++;
      if (!validSounds.has(snd)) {
        errors.push(`Unknown Scratch 3.0 sound "[${snd} v]" in "${slug}" (not in scripts/scratch-sounds.json)`);
      }
      continue; // Scratch 3.0 sound asset names are universal English in all locales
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

// 5. Verify getModelFacets parity between app.js and scripts/generate-pages.mjs
const appFacetMatch = rawApp.match(/function getModelFacets\(item\)[\s\S]*?\n  \}/);
const genFacetMatch = rawGen.match(/function getModelFacets\(item, prog\)[\s\S]*?\n\}/);
if (!appFacetMatch || !genFacetMatch) {
  errors.push('Could not extract getModelFacets() from app.js or scripts/generate-pages.mjs');
} else {
  const fCtx = { WEDO_PROGRAMS: progs, slugifyUk: ctx.slugifyUk };
  vm.createContext(fCtx);
  vm.runInContext(appFacetMatch[0].replace('function getModelFacets', 'function appFacets'), fCtx);
  vm.runInContext(genFacetMatch[0].replace('function getModelFacets', 'function genFacets'), fCtx);
  for (const it of data) {
    const slug = ctx.slugifyUk(it.t.uk);
    const a = fCtx.appFacets(it);
    const g = fCtx.genFacets(it, progs[slug]);
    if (a.sensor !== g.sensor || a.mech !== g.mech || a.diff !== g.diff) {
      errors.push(`getModelFacets drift on "${slug}": app=${JSON.stringify(a)} vs gen=${JSON.stringify(g)}`);
    }
  }
}

if (errors.length) {
  console.error(`WeDo programs audit FAILED (${errors.length} issue(s)):`);
  for (const e of errors.slice(0, 40)) console.error('  -', e);
  if (errors.length > 40) console.error(`  ... and ${errors.length - 40} more`);
  process.exit(1);
}

const covered = data.filter(i => progs[ctx.slugifyUk(i.t.uk)]).length;
console.log(`WeDo programs check passed (${covered}/${data.length} models, 0 no-hub leaks, 0 obsolete blocks, ${totalSoundsUsed} verified Scratch sounds, 0 duplicates, 0 pyScratch failures, 0 races, 4/4 locale dropdown parity, 100% getModelFacets parity).`);
