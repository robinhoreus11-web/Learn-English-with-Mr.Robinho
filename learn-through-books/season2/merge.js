#!/usr/bin/env node
/* Season 2: add the new pages of a book to pilot-books.js, once all four narrators are recorded.
     node season2/merge.js 21            -> checks and merges season2/21.json + season2/21-narration.json
     node season2/merge.js 21 --check    -> only checks, writes nothing
   21-narration.json = {"santa":[page7..page12], "adam":[…], "bryce":[…], "puck":[…]}, each page exactly like the
   existing narrators entries: {"audio":"editions/21-santa-7.mp3","length":seconds,"sentences":[[[word,start,end],…],…]}.
   Nothing is merged twice: the script stops if the book already has the new pages. */
'use strict';
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..'), id = process.argv[2], checkOnly = process.argv.includes('--check');
if (!id) { console.error('usage: node season2/merge.js <book id> [--check]'); process.exit(1); }
const s2 = JSON.parse(fs.readFileSync(path.join(__dirname, id + '.json'), 'utf8'));
const nar = JSON.parse(fs.readFileSync(path.join(__dirname, id + '-narration.json'), 'utf8'));
global.window = {};
const src = fs.readFileSync(path.join(dir, 'pilot-books.js'), 'utf8');
new Function('window', src)(global.window);
const book = window.PilotBooks[id];
const fail = (m) => { console.error('STOP: ' + m); process.exit(2); };
if (!book) fail('no book ' + id);
const voices = Object.keys(book.narrators);
const before = book.pages.length;
if (before !== 6) fail(`book ${id} has ${before} pages, expected 6 (already merged?)`);
const core = s2.keepExistingExpressions;
if (core !== undefined && (!Array.isArray(core) || core.length !== 8 || new Set(core).size !== 8 || core.some(i => !Number.isInteger(i) || i < 0 || i >= book.study.chunks.length) || book.study.chunks.length !== 16 || s2.chunks.length !== 8)) fail('invalid selection of earlier featured expressions');
const splitEarlier = entries => ({
  featured: core.map(i => entries[i]),
  extra: entries.filter((_, i) => !core.includes(i))
});
const words = (t) => t.replace(/[“”"]/g, '').split(/\s+/).filter(Boolean).map((w) => w.toLowerCase().replace(/[^a-z0-9']/g, ''));
for (const v of voices) {
  const pages = nar[v];
  if (!Array.isArray(pages) || pages.length !== s2.pages.length) fail(`${v}: needs ${s2.pages.length} pages`);
  pages.forEach((p, i) => {
    if (!fs.existsSync(path.join(dir, p.audio))) fail(`${v} page ${i + 7}: missing ${p.audio}`);
    if (!(p.length > 5)) fail(`${v} page ${i + 7}: bad length`);
    const got = p.sentences.flat().map((w) => w[0]), want = words(s2.pages[i].text);
    if (words(got.join(' ')).join(' ') !== want.join(' ')) fail(`${v} page ${i + 7}: words differ from the text`);
    let last = -1;
    for (const [w, a, b] of p.sentences.flat()) { if (!(a >= last - 0.05 && b >= a && b <= p.length + 0.5)) fail(`${v} page ${i + 7}: timing of "${w}"`); last = a; }
  });
}
for (const k of Object.keys(nar)) if (!voices.includes(k)) fail('unknown narrator ' + k);
console.log(`book ${id}: ${s2.pages.length} new pages for ${voices.join(', ')} look right`);
if (checkOnly) process.exit(0);

book.pages.push(...s2.pages.map((p) => ({ en: p.en, ar: p.ar })));
for (const v of voices) book.narrators[v].push(...nar[v]);
for (const [w, e] of Object.entries(s2.dictionary)) if (!book.dictionary[w]) book.dictionary[w] = e;
for (const w of s2.vocabulary) if (!book.vocabulary.includes(w)) book.vocabulary.push(w);
if (core) {
  const { featured, extra } = splitEarlier(book.study.chunks);
  book.study.chunks = featured;
  book.study.earlierExpressions = extra;
}
book.study.chunks.push(...s2.chunks);
book.study.summary.push(s2.summary);
book.study.chars.push(s2.chars);
for (const [loc, tail] of [['bn', 'bn'], ['hi', 'hi']]) {
  const L = book.locales[loc];
  if (!L) continue;
  if (core) {
    const { featured, extra } = splitEarlier(L.chunks);
    L.chunks = featured;
    L.earlierExpressions = extra;
  }
  L.chunks.push(...s2['chunks_' + tail]);
  L.summary.push(s2['summary_' + tail]);
  L.chars.push(s2['chars_' + tail]);
  if (s2['title_' + tail]) L.ar = s2['title_' + tail];
}
fs.writeFileSync(path.join(dir, 'pilot-books.js'), 'window.PilotBooks=' + JSON.stringify(window.PilotBooks) + ';\n');
console.log(`merged: book ${id} now has ${book.pages.length} pages and ${book.study.chunks.length} expressions`);
