(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* theme: light, dark, remembered */
  var saved = null;
  try { saved = localStorage.getItem('kd-theme'); } catch (e) {}
  function setTheme(t) { root.setAttribute('data-t', t); try { localStorage.setItem('kd-theme', t); } catch (e) {} if (window.kdApply) kdApply(); }
  if (!saved) saved = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-t', saved);
  $('#theme').addEventListener('click', function () { setTheme(root.getAttribute('data-t') === 'dark' ? 'light' : 'dark'); });

  /* follow the app's theme and light or dark, also while the guide is open */
  addEventListener('storage', function (e) { if (!e.key || e.key === 'ka-theme' || e.key === 'ka-mode') { if (window.kdApply) kdApply(); } });
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (window.kdApply) kdApply(); }); } catch (e) {}

  /* mobile drawer */
  var side = $('nav.side'), scrim = $('.scrim');
  function drawer(on) { side.classList.toggle('on', on); scrim.classList.toggle('on', on); }
  $('#menu').addEventListener('click', function () { drawer(!side.classList.contains('on')); });
  scrim.addEventListener('click', function () { drawer(false); });
  side.addEventListener('click', function (e) { if (e.target.closest('a')) drawer(false); });

  /* scroll spy */
  var links = {};
  $$('nav.side a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var secs = $$('section.sec');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          $$('nav.side a.on').forEach(function (a) { a.classList.remove('on'); });
          var a = links[en.target.id];
          if (a) { a.classList.add('on'); if (a.scrollIntoView && getComputedStyle(side).position === 'sticky') { var r = a.getBoundingClientRect(), s = side.getBoundingClientRect(); if (r.top < s.top || r.bottom > s.bottom) side.scrollTop += r.top - s.top - 80; } }
        }
      });
    }, { rootMargin: '-80px 0px -65% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* back to top */
  var topb = $('#top');
  addEventListener('scroll', function () { topb.classList.toggle('on', scrollY > 900); }, { passive: true });
  topb.addEventListener('click', function () { scrollTo({ top: 0 }); });

  /* inside the app, jumping to a heading must not add Back-button steps */
  var EMB = root.classList.contains('embed');
  function go(h) { var id = decodeURIComponent((h || '').replace(/^#/, '')), t = id && document.getElementById(id); if (!t) return; if (EMB) { t.scrollIntoView(); try { history.replaceState(null, '', '#' + id); } catch (e) {} } else { location.hash = '#' + id; } }
  if (EMB) document.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); go(a.getAttribute('href')); } });

  /* search */
  var idx = window.KD_INDEX || [], inp = $('#q'), box = $('#sres'), sel = -1;
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function run() {
    var q = inp.value.trim().toLowerCase();
    if (!q) { box.classList.remove('on'); box.innerHTML = ''; return; }
    var words = q.split(/\s+/).filter(Boolean), out = [];
    idx.forEach(function (it) {
      var t = it.t.toLowerCase(), b = it.b.toLowerCase(), score = 0, ok = true;
      words.forEach(function (w) {
        var inT = t.indexOf(w) > -1, inB = b.indexOf(w) > -1;
        if (!inT && !inB) ok = false; else score += (inT ? 10 : 0) + (inB ? 1 : 0);
      });
      if (ok) out.push({ it: it, s: score + (it.lvl === 2 ? 2 : 0) });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    out = out.slice(0, 8);
    if (!out.length) { box.innerHTML = '<div class="none">Nothing found for "' + esc(inp.value) + '".</div>'; box.classList.add('on'); return; }
    box.innerHTML = out.map(function (o) {
      var b = o.it.b, lb = b.toLowerCase(), p = lb.indexOf(words[0]);
      var snip = p > -1 ? b.slice(Math.max(0, p - 40), p + 110) : b.slice(0, 120);
      snip = esc(snip);
      words.forEach(function (w) { snip = snip.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
      return '<a href="#' + o.it.id + '"><b>' + esc(o.it.t) + '</b><span>' + (p > 40 ? '… ' : '') + snip + ' …</span></a>';
    }).join('');
    box.classList.add('on'); sel = -1;
  }
  inp.addEventListener('input', run);
  inp.addEventListener('focus', run);
  inp.addEventListener('keydown', function (e) {
    var as = $$('a', box);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!as.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length;
      as.forEach(function (a, i) { a.classList.toggle('sel', i === sel); });
    } else if (e.key === 'Enter') { var t = as[sel < 0 ? 0 : sel]; if (t) { go(t.getAttribute('href')); inp.blur(); box.classList.remove('on'); } }
    else if (e.key === 'Escape') { inp.value = ''; box.classList.remove('on'); inp.blur(); }
  });
  box.addEventListener('click', function (e) { if (e.target.closest('a')) { box.classList.remove('on'); inp.blur(); drawer(false); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.sbox')) box.classList.remove('on'); });
  addEventListener('keydown', function (e) {
    if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); inp.focus(); inp.select(); }
  });
})();
