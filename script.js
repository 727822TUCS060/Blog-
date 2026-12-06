/* Blue Magic VFX blog: enhancements for the hosted page.
   Medium ignores JavaScript; this only runs on your own site / local preview. */
(function () {
  'use strict';

  // 1. "Back to contents" link under every section heading
  document.querySelectorAll('article h2[id]').forEach(function (h) {
    var a = document.createElement('a');
    a.href = '#contents';
    a.className = 'back-link';
    a.textContent = 'Back to contents';
    h.insertAdjacentElement('afterend', a);
  });

  // 2. Reading progress bar + back-to-top button
  var bar = document.createElement('div'); bar.id = 'progress';
  var top = document.createElement('button'); top.id = 'to-top'; top.setAttribute('aria-label', 'Back to top'); top.textContent = '\u2191';
  document.body.append(bar, top);
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // 3. Highlight current section in the contents list
  var links = Array.prototype.slice.call(document.querySelectorAll('#contents a'));
  var sections = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    top.classList.toggle('show', h.scrollTop > 600);

    var current = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 120) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 4. Click an image to view it full size
  var box = document.createElement('div'); box.id = 'lightbox';
  var big = document.createElement('img'); big.alt = '';
  box.appendChild(big); document.body.appendChild(box);
  document.querySelectorAll('article figure img').forEach(function (img) {
    img.addEventListener('click', function () { big.src = img.src; big.alt = img.alt; box.classList.add('open'); });
  });
  function close() { box.classList.remove('open'); }
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // 5. Lazy-load images below the fold
  document.querySelectorAll('article figure img').forEach(function (img, i) { if (i > 0) img.loading = 'lazy'; });
})();
