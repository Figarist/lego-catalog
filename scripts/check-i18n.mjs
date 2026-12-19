#!/usr/bin/env node
/**
 * Automated i18n parity & completeness gate for LEGO WeDo 2.0 Catalog.
 * Verifies:
 *  1. 100% key parity across uk, en, pl, ru, ko in I18N_DATA, I18N_ACHIEVEMENTS, CATEGORY_MAP.
 *  2. Every data-i18n, data-i18n-title, data-i18n-aria, data-i18n-href, data-i18n-alt,
 *     and data-search-key in index.html and legal.html exists in all 5 locales.
 *  3. No <summary class="seo-faq-summary"> or <p class="seo-faq-answer"> lacks data-i18n.
 *  4. No Ukrainian Cyrillic characters (є, ї, і, ґ) inside en, pl, ru, or ko values in I18N_DATA.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const LANGS = ['uk', 'en', 'pl', 'ru', 'ko'];
const NON_CYRILLIC_LANGS = ['en', 'pl', 'ko'];
const UK_CYRILLIC_RE = /[єіїґЄІЇҐ]/;
const ALL_CYRILLIC_RE = /[а-яА-ЯёЁєіїґЄІЇҐ]/;

const translationsSrc = readFileSync(join(ROOT, 'translations.js'), 'utf8');
const ctx = {};
vm.runInNewContext(
  `${translationsSrc}\n;globalThis.__OUT__ = { I18N_DATA, I18N_ACHIEVEMENTS, CATEGORY_MAP };`,
  ctx
);
const { I18N_DATA, I18N_ACHIEVEMENTS, CATEGORY_MAP } = ctx.__OUT__;

const errors = [];

function checkLocaleParity(obj, name) {
  for (const lang of LANGS) {
    if (!obj || typeof obj[lang] !== 'object') {
      errors.push(`${name} is missing locale "${lang}"`);
    }
  }
  const allKeys = new Set();
  for (const lang of LANGS) {
    if (obj && obj[lang]) {
      for (const k of Object.keys(obj[lang])) allKeys.add(k);
    }
  }
  for (const lang of LANGS) {
    if (!obj || !obj[lang]) continue;
    for (const k of allKeys) {
      if (!(k in obj[lang]) || typeof obj[lang][k] !== 'string' || obj[lang][k].trim() === '') {
        errors.push(`${name}.${lang} is missing or empty key "${k}"`);
      }
    }
  }
}

function checkCyrillicLeak(val, label, lang) {
  if (typeof val === 'string') {
    if (NON_CYRILLIC_LANGS.includes(lang) && ALL_CYRILLIC_RE.test(val)) {
      errors.push(`${label} contains Cyrillic character(s) in non-Cyrillic locale "${lang}": ${val}`);
    } else if (lang === 'ru' && UK_CYRILLIC_RE.test(val)) {
      errors.push(`${label} contains Ukrainian-only Cyrillic character(s): ${val}`);
    }
  } else if (Array.isArray(val)) {
    val.forEach((item, idx) => checkCyrillicLeak(item, `${label}[${idx}]`, lang));
  }
}

checkLocaleParity(I18N_DATA, 'I18N_DATA');
checkLocaleParity(I18N_ACHIEVEMENTS, 'I18N_ACHIEVEMENTS');

if (!CATEGORY_MAP || typeof CATEGORY_MAP !== 'object') {
  errors.push('CATEGORY_MAP is missing');
} else {
  for (const [ukCat, map] of Object.entries(CATEGORY_MAP)) {
    for (const lang of LANGS) {
      if (!map || typeof map[lang] !== 'string' || map[lang].trim() === '') {
        errors.push(`CATEGORY_MAP["${ukCat}"].${lang} is missing or empty`);
      } else {
        checkCyrillicLeak(map[lang], `CATEGORY_MAP["${ukCat}"].${lang}`, lang);
      }
    }
  }
}

for (const lang of ['en', 'pl', 'ru', 'ko']) {
  for (const [dictName, dictObj] of [['I18N_DATA', I18N_DATA], ['I18N_ACHIEVEMENTS', I18N_ACHIEVEMENTS]]) {
    const dict = (dictObj && dictObj[lang]) || {};
    for (const [k, v] of Object.entries(dict)) {
      checkCyrillicLeak(v, `${dictName}.${lang}.${k}`, lang);
    }
  }
}

const ATTR_RE = /\bdata-(?:i18n|i18n-title|i18n-aria|i18n-href|i18n-alt|search-key)="([^"]+)"/g;
for (const file of ['index.html', 'legal.html']) {
  const html = readFileSync(join(ROOT, file), 'utf8');
  const keys = new Set();
  let m;
  while ((m = ATTR_RE.exec(html)) !== null) {
    keys.add(m[1]);
  }
  for (const k of keys) {
    for (const lang of LANGS) {
      if (!I18N_DATA[lang] || !(k in I18N_DATA[lang])) {
        errors.push(`${file} references i18n key "${k}" missing in I18N_DATA.${lang}`);
      }
    }
  }
}

const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
const FAQ_TAG_RE = /<(summary|p)\b([^>]*class="[^"]*\bseo-faq-(?:summary|answer)\b[^"]*"[^>]*)>/g;
let fm;
while ((fm = FAQ_TAG_RE.exec(indexHtml)) !== null) {
  if (!/\bdata-i18n="[^"]+"/.test(fm[2])) {
    errors.push(`index.html <${fm[1]} ${fm[2]}> is missing data-i18n`);
  }
}

// Verify every .seo-cat-nav a.lp-cat has both data-cat-uk and data-cat-slug for live re-translation
const SEO_CAT_LINK_RE = /<a\b([^>]*class="[^"]*\blp-cat\b[^"]*"[^>]*)>/g;
let catLinkCount = 0;
let cm;
while ((cm = SEO_CAT_LINK_RE.exec(indexHtml)) !== null) {
  catLinkCount++;
  const attrs = cm[1];
  if (!/\bdata-cat-uk="[^"]+"/.test(attrs) || !/\bdata-cat-slug="[^"]+"/.test(attrs)) {
    errors.push(`index.html <a ${attrs.trim()}> is missing data-cat-uk or data-cat-slug`);
  }
}
if (catLinkCount === 0) {
  errors.push('index.html has no .lp-cat category links in .seo-cat-nav');
}

// Verify wedy-bot.js BOT_I18N parity and Cyrillic leakage across all 5 locales
const wedySrc = readFileSync(join(ROOT, 'wedy-bot.js'), 'utf8');
const wedyMatch = wedySrc.match(/const BOT_I18N = (\{[\s\S]*?\n  \});/);
if (!wedyMatch) {
  errors.push('wedy-bot.js is missing BOT_I18N');
} else {
  const wedyCtx = {};
  vm.runInNewContext(`globalThis.__BOT_I18N = ${wedyMatch[1]}`, wedyCtx);
  const BOT_I18N = wedyCtx.__BOT_I18N;
  const botKeys = new Set(Object.keys(BOT_I18N.uk || {}));
  for (const lang of LANGS) {
    if (!BOT_I18N[lang]) {
      errors.push(`wedy-bot.js BOT_I18N is missing locale "${lang}"`);
      continue;
    }
    for (const k of botKeys) {
      if (!(k in BOT_I18N[lang])) {
        errors.push(`wedy-bot.js BOT_I18N.${lang} is missing key "${k}"`);
      } else if (Array.isArray(BOT_I18N.uk[k]) && (!Array.isArray(BOT_I18N[lang][k]) || BOT_I18N[lang][k].length === 0)) {
        errors.push(`wedy-bot.js BOT_I18N.${lang}.${k} must be a non-empty array`);
      } else {
        checkCyrillicLeak(BOT_I18N[lang][k], `BOT_I18N.${lang}.${k}`, lang);
      }
    }
  }
}

// Verify index.html body has no hardcoded Cyrillic outside lang-option, generated category links, and data-i18n elements
const indexBody = indexHtml
  .replace(/<head[\s\S]*?<\/head>/i, '')
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<!-- GENERATED:category-links:start[\s\S]*?GENERATED:category-links:end -->/, '')
  .replace(/<([a-z0-9]+)\b[^>]*\bdata-i18n="[^"]+"[^>]*>[\s\S]*?<\/\1>/gi, '');
for (const line of indexBody.split(/\r?\n/)) {
  if (ALL_CYRILLIC_RE.test(line) && !/data-i18n/.test(line) && !/class="lang-option"/.test(line)) {
    errors.push(`index.html body has untranslated Cyrillic without data-i18n: ${line.trim().slice(0, 100)}`);
  }
}

if (errors.length > 0) {
  console.error(`i18n check FAILED (${errors.length} issue(s)):`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}

console.log(`i18n check passed (${Object.keys(I18N_DATA.uk).length} keys x ${LANGS.length} locales, ${Object.keys(CATEGORY_MAP).length} categories).`);
