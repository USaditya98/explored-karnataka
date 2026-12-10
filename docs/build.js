#!/usr/bin/env node
/* Builds docs/index.html from docs/USER-GUIDE.md.
   Run from the repo root:  node docs/build.js
   Edit the guide (USER-GUIDE.md) and the look (assets/docs.css, template below), then rebuild. */
const fs = require('fs');
const path = require('path');
const D = __dirname;
const md = fs.readFileSync(path.join(D, 'USER-GUIDE.md'), 'utf8').replace(/\r/g, '');

const APP = 'https://usaditya98.github.io/explored-karnataka/';
const REPO = 'https://github.com/USaditya98/explored-karnataka';

/* ---- screenshots: which pictures go with which section (file in img/, caption) ---- */
const GALLERY = {
  5: [['home', 'Home'], ['home-tools', 'Tools on Home'], ['home-dark', 'Dark mode']],
  6: [['map', 'Progress view'], ['map-layers', 'Layers panel'], ['map-dark', 'Dark map at night'], ['search', 'Main search'], ['map-3d', '3D terrain'], ['map-sun', 'Sun and moon']],
  8: [['explore', 'For you'], ['near', 'Near me'], ['collections', 'Collections']],
  9: [['game', 'Choose a puzzle']],
  10: [['visited', 'Visited'], ['journal', 'Journal'], ['passport', 'Passport cover'], ['passport-page', 'A stamped page']],
  11: [['badges', 'Badges'], ['rewards', 'Rewards roadmap']],
  12: [['fog', 'Fog of war']],
  16: [['settings', 'Settings']],
};
const TOOLSHOT = { plan: 'plan', wallet: 'wallet', pack: 'pack', print: 'print', here: 'here', trail: 'trail', offline: 'offline', compass: 'compass', type: 'type', match: 'match', speak: 'speak', hills: 'hills' };
const GROUPS = [[1, 'Get started'], [4, 'Using the app'], [14, 'Explorer tools and trips'], [16, 'Reference']];

/* ---- tiny markdown converter (headings, paragraphs, lists, tables, quotes) ---- */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = s => s.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
function inline(s) {
  s = esc(s);
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => '<a href="' + u.replace(/\.\.\/README\.md/, REPO + '#readme') + '"' + (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + codes[+i] + '</code>');
}
const plain = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

function list(lines, i) {            // returns [html, nextIndex]; supports one nesting level per 2+ spaces
  const re = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
  function build(indent) {
    const first = re.exec(lines[i]);
    const ordered = /\d/.test(first[2]);
    let html = '<' + (ordered ? 'ol' : 'ul') + '>';
    while (i < lines.length) {
      const m = re.exec(lines[i]);
      if (!m) break;
      const ind = m[1].length;
      if (ind < indent) break;
      if (ind > indent) { html = html.replace(/<\/li>$/, '') + build(ind) + '</li>'; continue; }
      html += '<li>' + inline(m[3]);
      i++;
      if (i < lines.length) { const n = re.exec(lines[i]); if (n && n[1].length > indent) { html += build(n[1].length); } }
      html += '</li>';
    }
    return html + '</' + (ordered ? 'ol' : 'ul') + '>';
  }
  const h = build(re.exec(lines[i])[1].length);
  return [h, i];
}

const lines = md.split('\n');
const secs = [];           // {num,title,id,html,h3:[{id,title}]}
let cur = null, h1 = '', skipping = false, i = 0;
const idsUsed = new Set();
const uid = s => { let b = slug(s), n = b, k = 2; while (idsUsed.has(n)) n = b + '-' + k++; idsUsed.add(n); return n; };
const index = [];          // search index
let body = [];             // text lines of the block being collected for search
let blockRef = null;
const flushBlock = () => { if (blockRef) { blockRef.b = body.join(' ').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim(); index.push(blockRef); } body = []; blockRef = null; };
const add = (html, txt) => { cur.html += html; if (txt) body.push(txt); };

while (i < lines.length) {
  const l = lines[i];
  if (/^# /.test(l)) { h1 = l.slice(2); i++; continue; }
  if (/^\*\*Contents\*\*/.test(l)) { skipping = true; i++; continue; }
  if (skipping) { if (/^---\s*$/.test(l)) skipping = false; i++; continue; }
  if (/^---\s*$/.test(l)) { i++; continue; }
  let m;
  if ((m = /^## (\d+)\. (.*)$/.exec(l))) {
    flushBlock();
    cur = { num: +m[1], title: m[2], id: uid(m[1] + '-' + m[2]), html: '', h3: [] };
    secs.push(cur);
    blockRef = { id: cur.id, t: cur.title, lvl: 2, b: '' };
    i++; continue;
  }
  if (!cur) { i++; continue; }
  if ((m = /^### (.*)$/.exec(l))) {
    flushBlock();
    const id = uid(m[1]);
    cur.h3.push({ id, title: m[1] });
    blockRef = { id, t: plain(inline(m[1])), lvl: 3, b: '' };
    cur.html += '\n<h3 id="' + id + '"><a class="hl" href="#' + id + '">' + inline(m[1]) + '</a></h3>';
    // pictures for the explorer tools sit beside the matching sub-heading
    if (cur.num === 14) {
      const key = Object.keys(TOOLSHOT).find(k => m[1].toLowerCase().startsWith(k));
      if (key) cur.html += '<figure class="side"><div class="phone"><img src="img/' + TOOLSHOT[key] + '.jpg" alt="' + esc(m[1]) + ' screen" loading="lazy" width="390" height="844"></div><figcaption>' + esc(m[1].split(':')[0]) + '</figcaption></figure>';
    }
    i++; continue;
  }
  if ((m = /^#### (.*)$/.exec(l))) { add('<h4>' + inline(m[1]) + '</h4>', m[1]); i++; continue; }
  if (/^\|/.test(l) && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) {
    const row = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    const head = row(l); i += 2; const rows = [];
    while (i < lines.length && /^\|/.test(lines[i])) { rows.push(row(lines[i])); i++; }
    let t = '<div class="tw"><table><thead><tr>' + head.map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>';
    rows.forEach(r => { t += '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>'; });
    add(t + '</tbody></table></div>', rows.map(r => r.join(' ')).join(' '));
    continue;
  }
  if (/^>\s?/.test(l)) {
    let q = []; while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
    const t = q.join(' '); const kind = /^\*\*Important/.test(t) ? 'imp' : /^\*\*Note/.test(t) ? 'note' : 'tip';
    add('<div class="call ' + kind + '"><p>' + inline(t) + '</p></div>', t);
    continue;
  }
  if (/^\s*([-*]|\d+\.)\s+/.test(l)) { const [h, ni] = list(lines, i); i = ni; add(h, plain(h)); continue; }
  if (!l.trim()) { i++; continue; }
  // paragraph (join following non-blank, non-structural lines)
  let p = [l]; i++;
  while (i < lines.length && lines[i].trim() && !/^(#|\||>|---|\s*([-*]|\d+\.)\s)/.test(lines[i])) { p.push(lines[i]); i++; }
  add('<p>' + inline(p.join(' ')) + '</p>', p.join(' '));
}
flushBlock();

/* ---- assemble section HTML (gallery after heading, "in this section" chips) ---- */
const numStr = n => String(n).padStart(2, '0');
const content = secs.map(s => {
  let g = '';
  if (GALLERY[s.num]) {
    g = '<div class="gal">' + GALLERY[s.num].map(([f, cap]) => '<figure><div class="phone"><img src="img/' + f + '.jpg" alt="' + esc(cap) + ' screen" loading="lazy" width="390" height="844"></div><figcaption>' + esc(cap) + '</figcaption></figure>').join('') + '</div>';
  }
  const chips = s.h3.length > 3 ? '<div class="chips"><span>In this section:</span>' + s.h3.map(h => '<a href="#' + h.id + '">' + esc(h.title.split(':')[0]) + '</a>').join('') + '</div>' : '';
  return '<section class="sec" id="' + s.id + '"><h2><span class="num">' + numStr(s.num) + '</span><a class="hl" href="#' + s.id + '">' + esc(s.title) + '</a></h2>' + g + chips + s.html + '</section>';
}).join('\n');

const nav = GROUPS.map(([from, label], gi) => {
  const to = (GROUPS[gi + 1] || [99])[0];
  return '<h4>' + label + '</h4>' + secs.filter(s => s.num >= from && s.num < to).map(s => '<a href="#' + s.id + '"><i>' + numStr(s.num) + '</i><span>' + esc(s.title) + '</span></a>').join('');
}).join('');

/* ---- feature cards on the landing page ---- */
const idOf = n => (secs.find(s => s.num === n) || {}).id;
const tool = k => { for (const s of secs) { const h = s.h3.find(h => h.title.toLowerCase().startsWith(k)); if (h) return h.id; } };
const ic = {
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  pass: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17h7"/>',
  fog: '<path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5 4.2 4.2 0 0 0 7 18z"/><path d="M5 21h14" opacity=".5"/>',
  puz: '<path d="M10 4h4v3a2 2 0 1 0 0 4h3v3a2 2 0 1 1 0 4v2H6v-4a2 2 0 1 0 0-4V8h4z"/>',
  exp: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  food: '<path d="M5 9h12v4a6 6 0 0 1-12 0z"/><path d="M17 10h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>',
  plan: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
  wal: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/><path d="M6 6l9-3 2 3"/>',
  trl: '<path d="M6 21V4"/><path d="M6 5h11l-2.5 3.5L17 12H6"/>',
  off: '<path d="M3 3l18 18"/><path d="M8.5 16.4a5 5 0 0 1 7 0M5 12.6a10 10 0 0 1 4-2.3M19 12.6a10 10 0 0 0-5.2-2.8"/><circle cx="12" cy="20" r=".8"/>',
  bak: '<path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9.5 4.5 4.5 0 0 1 17.5 18z"/><path d="M12 16V10m-2.5 2.5L12 10l2.5 2.5"/>',
  thm: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.1-2.5 1.5-2.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
};
const feats = [
  ['map', 'The map', 'Colour in every district, taluk, village and ward. Layers, styles, rivers, forests, history eras.', idOf(6)],
  ['pass', 'Passport', 'Ink stamps for every district and taluk, with your first-visit date and photo.', idOf(10)],
  ['fog', 'Fog of war', 'Karnataka under fog that lifts wherever you go.', idOf(12)],
  ['puz', 'Map puzzle', 'Jigsaw, name it, find it, rivers. Daily and weekly challenges.', idOf(9)],
  ['exp', 'Explore', '550 places ranked by season and distance, nearby gems, themed collections.', idOf(8)],
  ['food', 'Taste of Karnataka', '74 dishes to try, with stamps for every district.', idOf(13)],
  ['plan', 'Trip planner', 'Order stops, split into days, flag the wrong season.', tool('plan')],
  ['wal', 'Trip wallet', 'Emergency card, bookings and permits, all usable with no signal.', tool('wallet')],
  ['trl', 'Trail kit', 'Turn-back time, trail recording, a way back, offline tips.', tool('trail')],
  ['off', 'No signal, weak GPS', 'Where am I in words, rescue text, hand-set position.', tool('here')],
  ['bak', 'Backup to Drive', 'One tap to your Google Drive. No account, no key.', idOf(17)],
  ['thm', 'Nine themes', 'Illustrated scenes, light and dark, minimal or full layout.', idOf(16)],
].map(([k, t, d, h]) => '<a class="fc" href="#' + h + '"><i><svg viewBox="0 0 24 24" aria-hidden="true">' + ic[k] + '</svg></i><b>' + t + '</b><span>' + d + '</span></a>').join('');

/* ---- the app's theme palettes, so the guide can wear whichever theme the app is using ---- */
function themesJson() {
  const src = fs.readFileSync(path.join(D, '..', 'index.html'), 'utf8');
  const m = src.match(/window\.KT=\(function\(\)\{\s*const T=(\[[\s\S]*?\]);\s*const ld=/);
  if (!m) throw new Error('could not find the theme list in index.html');
  const T = new Function('return ' + m[1])(), o = {};
  T.forEach(t => { o[t.id] = { g1: t.g1, g2: t.g2, gl: t.gl, bg: t.bg, line: t.line, act: t.act, aci: t.aci }; });
  return JSON.stringify(o);
}

/* ---- write the page ---- */
const tpl = fs.readFileSync(path.join(D, 'template.html'), 'utf8');
const out = tpl
  .replace('{{FEATURES}}', () => feats)
  .replace('{{NAV}}', () => nav)
  .replace('{{CONTENT}}', () => content)
  .replace('{{INDEX}}', () => JSON.stringify(index).replace(/</g, '\\u003c'))
  .replace('{{THEMES}}', () => themesJson())
  .replace('{{START}}', '#' + idOf(3))
  .replace(/\{\{APP\}\}/g, APP)
  .replace(/\{\{REPO\}\}/g, REPO)
  .replace('{{DATE}}', new Date().toISOString().slice(0, 10));
fs.writeFileSync(path.join(D, 'index.html'), out);
const walk = (d, p = '') => fs.readdirSync(path.join(D, d)).flatMap(f => fs.statSync(path.join(D, d, f)).isDirectory() ? walk(path.join(d, f), p + f + '/') : [p + f]);
fs.writeFileSync(path.join(D, 'files.json'), JSON.stringify(['index.html'].concat(walk('assets', 'assets/'), walk('img', 'img/'))));
console.log('built docs/index.html: ' + secs.length + ' sections, ' + index.length + ' search entries, ' + Math.round(out.length / 1024) + ' KB');
