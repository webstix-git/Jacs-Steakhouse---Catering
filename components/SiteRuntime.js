'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { IMG } from '../lib/images';
import { GALLERY } from '../lib/site-data';
import { accent, esc, faqListHtml, galleryHtml, PAGE_HTML } from '../lib/content-html';
import { downloadMenuPdf } from '../lib/menu-pdf';

const FORM_ENDPOINT = '';
const TAB_GROUP = { '/menu-la-crosse': 'lc', '/menu-tomah': 'tm', '/wine-spirits': 'ws' };
const HEROLESS = { '/': true, '/thank-you': true };

function fillImgs(root) {
  Array.prototype.forEach.call((root || document).querySelectorAll('img[data-img]'), function (im) {
    var m = IMG[im.getAttribute('data-img')];
    if (!m) return;
    im.src = m.d; im.width = m.w; im.height = m.h; im.decoding = 'async';
  });
}

var galCat = 'all';
function galleryVisible() {
  return GALLERY.map(function (g, i) { return i; }).filter(function (i) { return galCat === 'all' || GALLERY[i][2] === galCat; });
}
function fillGallery() {
  var grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = galleryHtml(galCat);
  fillImgs(grid);
}

function setHtml(id, html) {
  var el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

function renderPageContent() {
  Object.keys(PAGE_HTML).forEach(function (id) { setHtml(id, PAGE_HTML[id]); });
  var faqList = document.getElementById('faqList');
  if (faqList) faqList.innerHTML = faqListHtml();
  galCat = 'all';
  fillGallery();
  fillImgs(document);

  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs] [role=tab]'), function (b) {
    var p = document.getElementById(b.getAttribute('aria-controls'));
    var first = p && p.querySelector('.menu-sec>h3');
    if (p && !p.querySelector('.panel-title') && !(first && first.textContent.trim().toLowerCase() === b.textContent.trim().toLowerCase())) {
      p.insertAdjacentHTML('afterbegin', '<h2 class="panel-title">' + accent(b.textContent) + '</h2>');
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (t) {
    var f = t.querySelector('[role=tab]');
    if (f) { t.querySelectorAll('[role=tab]').forEach(function (b, i) { b.tabIndex = i === 0 ? 0 : -1; }); }
  });

  var glass = function (d) { return '<svg class="panel-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">' + d + '</svg>'; };
  [['ws-cocktails', '<path d="M3 4h18l-9 9z"/><path d="M12 13v7M8 20h8"/><circle cx="14" cy="7" r="1.2"/>'],
    ['ws-wine', '<path d="M7 3h10c0 6-1.5 10-5 10S7 9 7 3z"/><path d="M7.3 7h9.4M12 13v7M8 20h8"/>'],
    ['ws-beer', '<path d="M6 6h10v14H6z"/><path d="M16 9h3v7h-3M9 10v6M13 10v6"/><path d="M6 6c0-3 3-3 4-2 1-2 5-1 6 2"/>'],
    ['ws-spirits', '<path d="M5 7h14l-1.5 13h-11z"/><path d="M5.6 12h12.8"/><rect x="9" y="9" width="5" height="5" transform="rotate(12 11.5 11.5)"/>']
  ].forEach(function (x) {
    var el = document.getElementById(x[0]);
    if (el && !el.querySelector('.panel-ico')) el.insertAdjacentHTML('afterbegin', glass(x[1]));
  });
}

function markTab(tabs, id) {
  Array.prototype.forEach.call(tabs.querySelectorAll('[role=tab]'), function (b) {
    var on = b.getAttribute('data-tab') === id;
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
    if (on && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = b.offsetLeft - 16;
  });
}
function activateTab(group, id, instant) {
  var tabs = document.querySelector('[data-tabs="' + group + '"]');
  if (!tabs) return;
  var btn = tabs.querySelector('[role=tab][data-tab="' + id + '"]');
  if (!btn) return;
  markTab(tabs, id);
  var p = document.getElementById(btn.getAttribute('aria-controls'));
  if (p) p.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
}
function applyMenuSearch(q) {
  q = String(q || '').trim().toLowerCase();
  var any = false;
  Array.prototype.forEach.call(document.querySelectorAll('.tabpanel .mi, .tabpanel .drink, .tabpanel .name-list li'), function (el) {
    var hit = !q || el.textContent.toLowerCase().indexOf(q) > -1;
    el.hidden = !hit;
    if (hit) any = true;
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tabpanel .menu-sec'), function (sec) {
    var items = sec.querySelectorAll('.mi, .drink, .name-list li');
    if (!items.length) {
      var textHit = !q || sec.textContent.toLowerCase().indexOf(q) > -1;
      sec.hidden = !textHit;
      if (textHit) any = true;
      return;
    }
    var show = !q || Array.prototype.some.call(items, function (el) { return !el.hidden; });
    sec.hidden = !show;
    if (show) any = true;
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tabpanel'), function (panel) {
    var items = panel.querySelectorAll('.mi, .drink, .name-list li');
    var anyShow = !q || Array.prototype.some.call(items, function (el) { return !el.hidden; });
    Array.prototype.forEach.call(panel.querySelectorAll('.menu-note'), function (note) {
      note.hidden = !!q && !anyShow;
    });
  });
  var layout = document.querySelector('.menu-layout');
  if (layout) layout.classList.toggle('is-empty', !!q && !any);
}

function spyMenuCats() {
  var nav = document.getElementById('menuCats');
  if (!nav) return;
  var links = nav.querySelectorAll('a[href^="#"]');
  if (!links.length) return;
  var line = (document.querySelector('.tabs.sticky') || nav).getBoundingClientRect().bottom + 28;
  var cur = null;
  Array.prototype.forEach.call(document.querySelectorAll('.menu-sec'), function (sec) {
    if (sec.hidden) return;
    if (sec.getBoundingClientRect().top <= line) cur = sec.id;
  });
  Array.prototype.forEach.call(links, function (a) {
    a.classList.toggle('is-active', !!cur && a.getAttribute('href') === '#' + cur);
  });
}

function spyTabs() {
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (tabs) {
    var page = tabs.closest('.page');
    if (page && page.hidden) return;
    var line = tabs.getBoundingClientRect().bottom + 24, cur = null;
    Array.prototype.forEach.call(tabs.querySelectorAll('[role=tab]'), function (b) {
      var p = document.getElementById(b.getAttribute('aria-controls'));
      if (p && p.getBoundingClientRect().top <= line) cur = b.getAttribute('data-tab');
    });
    if (!cur) { var f = tabs.querySelector('[role=tab]'); cur = f && f.getAttribute('data-tab'); }
    if (cur && tabs.querySelector('[aria-selected="true"]') !== tabs.querySelector('[data-tab="' + cur + '"]')) markTab(tabs, cur);
  });
}
function dripTimeline() {
  Array.prototype.forEach.call(document.querySelectorAll('.timeline'), function (tl) {
    var page = tl.closest('.page');
    if (page && page.hidden) return;
    var r = tl.getBoundingClientRect(), tip = window.innerHeight * 0.6 - r.top;
    var p = Math.max(0, Math.min(r.height, tip));
    tl.style.setProperty('--p', p + 'px');
    tl.classList.toggle('done', p >= r.height);
    Array.prototype.forEach.call(tl.children, function (li) { li.classList.toggle('on', li.offsetTop + 14 <= p); });
  });
}
function loadOpenTable() {
  var box = document.getElementById('otWidget');
  if (!box || box.querySelector('iframe')) return;
  var f = document.createElement('iframe');
  f.className = 'ot-frame';
  f.title = 'Reserve a table at JAC’s Signature Steakhouse on OpenTable';
  f.loading = 'lazy';
  f.src = 'https://www.opentable.com/widget/reservation/canvas?rid=' + box.getAttribute('data-ot-rid') + '&type=standard&theme=standard&color=1&dark=false&iframe=true&domain=com&lang=en-US&newtab=false&ot_source=Restaurant%20website&cfe=true';
  box.appendChild(f);
}

export default function SiteRuntime() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams ? searchParams.toString() : '';

  useEffect(() => {
    if (window.location.hash.indexOf('#/') === 0) {
      var dest = window.location.hash.slice(1) || '/';
      router.replace(dest, { scroll: false });
    }
  }, [router]);

  useLayoutEffect(() => {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('menuToggle');
    var siteHeader = document.querySelector('.site-header');
    var rb = document.getElementById('reserveBtn');
    var footer = document.querySelector('.site-footer');
    if (!nav || !toggle || !siteHeader || !rb || !footer) return;

    function updateHeader() {
      var home = document.body.classList.contains('is-home') || document.body.classList.contains('has-hero');
      var scrolled = (window.pageYOffset || document.documentElement.scrollTop) > 40;
      siteHeader.classList.toggle('scrolled', scrolled);
      siteHeader.classList.toggle('top', home && !scrolled && !nav.classList.contains('open'));
    }
    function closeNav() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
      updateHeader();
      Array.prototype.forEach.call(document.querySelectorAll('.has-sub.open'), function (x) {
        x.classList.remove('open');
        var c = x.querySelector('.caret');
        if (c) c.setAttribute('aria-expanded', 'false');
      });
    }
    function onToggle() {
      var o = !nav.classList.contains('open');
      nav.classList.toggle('open', o);
      toggle.setAttribute('aria-expanded', o);
      toggle.textContent = o ? 'Close' : 'Menu';
      updateHeader();
    }
    function onCaret(e) {
      var c = e.currentTarget;
      var li = c.closest('.has-sub');
      var o = !li.classList.contains('open');
      li.classList.toggle('open', o);
      c.setAttribute('aria-expanded', o);
    }
    function onReserve() {
      var li = rb.closest('.has-sub');
      var o = !li.classList.contains('open');
      li.classList.toggle('open', o);
      rb.setAttribute('aria-expanded', o);
    }
    function onDocClick(e) {
      if (!e.target.closest('.hdr-cta')) {
        var li = document.querySelector('.hdr-cta');
        if (li) li.classList.remove('open');
        rb.setAttribute('aria-expanded', 'false');
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        closeNav();
        var li = document.querySelector('.hdr-cta');
        if (li) li.classList.remove('open');
      }
    }
    function onFooterMove(e) {
      var r = footer.getBoundingClientRect();
      footer.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      footer.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
    function onTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    function updateToTop() {
      var btn = document.querySelector('.to-top');
      if (!btn) return;
      btn.classList.toggle('is-show', (window.pageYOffset || document.documentElement.scrollTop || 0) > 80);
    }
    function onLinkClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest('a');
      if (!a) return;
      if (a.target && a.target !== '_self') return;
      var href = a.getAttribute('href');
      if (!href) return;
      if (href.charAt(0) === '#' || href.indexOf('://') > -1 || href.indexOf('tel:') === 0 || href.indexOf('mailto:') === 0) return;
      if (href.charAt(0) === '/') {
        e.preventDefault();
        router.push(href, { scroll: false });
      }
    }

    toggle.addEventListener('click', onToggle);
    var carets = Array.prototype.slice.call(document.querySelectorAll('.caret'));
    carets.forEach(function (c) { c.addEventListener('click', onCaret); });
    rb.addEventListener('click', onReserve);
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onLinkClick);
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('scroll', spyTabs, { passive: true });
    window.addEventListener('scroll', spyMenuCats, { passive: true });
    window.addEventListener('scroll', dripTimeline, { passive: true });
    window.addEventListener('scroll', updateToTop, { passive: true });
    window.addEventListener('resize', dripTimeline);
    footer.addEventListener('pointermove', onFooterMove);
    var toTop = document.querySelector('.to-top');
    if (toTop) toTop.addEventListener('click', onTop);
    updateToTop();

    var io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      window.__jacsReveal = function (el) {
        if (!el) return;
        el.classList.add('reveal');
        if (el.classList.contains('in')) return;
        var rect = el.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < vh && rect.bottom > 0) {
          el.classList.add('in');
          return;
        }
        io.observe(el);
      };
    }

    updateHeader();

    return function () {
      toggle.removeEventListener('click', onToggle);
      carets.forEach(function (c) { c.removeEventListener('click', onCaret); });
      rb.removeEventListener('click', onReserve);
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onLinkClick);
      window.removeEventListener('scroll', updateHeader);
      window.removeEventListener('scroll', spyTabs);
      window.removeEventListener('scroll', spyMenuCats);
      window.removeEventListener('scroll', dripTimeline);
      window.removeEventListener('scroll', updateToTop);
      window.removeEventListener('resize', dripTimeline);
      footer.removeEventListener('pointermove', onFooterMove);
      if (toTop) toTop.removeEventListener('click', onTop);
      if (io) io.disconnect();
      window.__jacsReveal = null;
    };
  }, [router]);

  useLayoutEffect(() => {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('menuToggle');
    var siteHeader = document.querySelector('.site-header');
    var path = window.location.pathname || '/';
    if (path.length > 1) path = path.replace(/\/+$/, '');

    renderPageContent();

    document.body.classList.toggle('is-home', path === '/');
    var page = document.querySelector('.page');
    if (page) {
      document.body.classList.toggle('has-hero', !!page.querySelector(':scope > .ph'));
    } else {
      document.body.classList.toggle('has-hero', !HEROLESS[path] && path !== '/');
    }

    Array.prototype.forEach.call(document.querySelectorAll('.nav a, .site-footer a'), function (a) {
      var h = a.getAttribute('href');
      if (h && h.charAt(0) === '/') {
        if (h === path) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.nav li[data-route]'), function (li) {
      li.classList.toggle('is-active', li.getAttribute('data-route').split(',').indexOf(path) > -1);
    });

    if (path === '/la-crosse') loadOpenTable();

    if (nav && toggle) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
      Array.prototype.forEach.call(document.querySelectorAll('.has-sub.open'), function (x) {
        x.classList.remove('open');
        var c = x.querySelector('.caret');
        if (c) c.setAttribute('aria-expanded', 'false');
      });
    }

    var tabReq = null;
    var group = TAB_GROUP[path];
    if (group) {
      var query = window.location.search.replace(/^\?/, '');
      var m = /(?:^|&)tab=([^&]+)/.exec(query);
      if (m) tabReq = decodeURIComponent(m[1]);
    }

    if (!tabReq) {
      window.scrollTo(0, 0);
    }
    var toTopBtn = document.querySelector('.to-top');
    if (toTopBtn) toTopBtn.classList.toggle('is-show', (window.pageYOffset || document.documentElement.scrollTop || 0) > 80);
    if (siteHeader && nav) {
      var home = document.body.classList.contains('is-home') || document.body.classList.contains('has-hero');
      var scrolled = (window.pageYOffset || document.documentElement.scrollTop) > 40;
      siteHeader.classList.toggle('scrolled', scrolled);
      siteHeader.classList.toggle('top', home && !scrolled && !nav.classList.contains('open'));
    }

    var h1 = page && page.querySelector('h1');
    if (h1) h1.focus({ preventScroll: true });

    function applyTabReq() {
      if (tabReq) activateTab(group, tabReq, true);
      spyTabs();
      dripTimeline();
    }
    applyTabReq();
    var tabRaf = 0;
    var tabTimers = [];
    if (tabReq) {
      tabRaf = requestAnimationFrame(applyTabReq);
      tabTimers.push(setTimeout(applyTabReq, 50));
      tabTimers.push(setTimeout(applyTabReq, 200));
    }

    if (window.__jacsReveal) {
      Array.prototype.forEach.call(document.querySelectorAll('.page>.sec>.wrap,.page>.sec-tight>.wrap'), function (el) {
        if (el.querySelector('.tabs.sticky')) {
          Array.prototype.forEach.call(el.querySelectorAll('.photo-strip,.menu-sec,.masonry'), window.__jacsReveal);
          return;
        }
        window.__jacsReveal(el);
      });
      window.__jacsReveal(document.querySelector('.ft'));
    }

    var cleanups = [];

    Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (tabs) {
      var g = tabs.getAttribute('data-tabs');
      function onClick(e) { var b = e.target.closest('[role=tab]'); if (b) activateTab(g, b.getAttribute('data-tab')); }
      function onKey(e) {
        var list = Array.prototype.slice.call(tabs.querySelectorAll('[role=tab]'));
        var i = list.indexOf(document.activeElement);
        if (i < 0) return;
        var n = null;
        if (e.key === 'ArrowRight') n = list[(i + 1) % list.length];
        if (e.key === 'ArrowLeft') n = list[(i - 1 + list.length) % list.length];
        if (n) { e.preventDefault(); n.focus(); activateTab(g, n.getAttribute('data-tab')); }
      }
      tabs.addEventListener('click', onClick);
      tabs.addEventListener('keydown', onKey);
      cleanups.push(function () { tabs.removeEventListener('click', onClick); tabs.removeEventListener('keydown', onKey); });
    });

    var galleryTabs = document.getElementById('galleryTabs');
    if (galleryTabs) {
      function setGal(id) {
        galCat = id;
        Array.prototype.forEach.call(galleryTabs.querySelectorAll('[role=tab]'), function (b) {
          var on = b.getAttribute('data-gal') === id;
          b.setAttribute('aria-selected', on);
          b.tabIndex = on ? 0 : -1;
        });
        document.getElementById('galleryGrid').setAttribute('aria-labelledby', galleryTabs.querySelector('[data-gal="' + id + '"]').id);
        fillGallery();
      }
      function onGalClick(e) { var b = e.target.closest('[role=tab]'); if (b) setGal(b.getAttribute('data-gal')); }
      function onGalKey(e) {
        var list = Array.prototype.slice.call(galleryTabs.querySelectorAll('[role=tab]'));
        var i = list.indexOf(document.activeElement);
        if (i < 0) return;
        var n = null;
        if (e.key === 'ArrowRight') n = list[(i + 1) % list.length];
        if (e.key === 'ArrowLeft') n = list[(i - 1 + list.length) % list.length];
        if (n) { e.preventDefault(); n.focus(); setGal(n.getAttribute('data-gal')); }
      }
      galleryTabs.addEventListener('click', onGalClick);
      galleryTabs.addEventListener('keydown', onGalKey);
      Array.prototype.forEach.call(galleryTabs.querySelectorAll('[role=tab]'), function (b, i) { b.tabIndex = i === 0 ? 0 : -1; });
      cleanups.push(function () { galleryTabs.removeEventListener('click', onGalClick); galleryTabs.removeEventListener('keydown', onGalKey); });
    }

    var lb = document.getElementById('lightbox');
    var galleryGrid = document.getElementById('galleryGrid');
    var dineGrid = document.getElementById('dineGrid');
    if (lb && galleryGrid) {
      var lbImg = document.getElementById('lbImg');
      var cur = 0;
      function showLb(i) { cur = i; var g = GALLERY[cur]; lbImg.src = IMG[g[0]].d; lbImg.alt = g[1]; }
      function stepLb(dir) {
        var vis = galleryVisible();
        if (!vis.length) return;
        var pos = vis.indexOf(cur);
        if (pos < 0) pos = 0;
        showLb(vis[(pos + dir + vis.length) % vis.length]);
      }
      function onGrid(e) {
        var b = e.target.closest('button[data-i]');
        if (!b) return;
        showLb(+b.getAttribute('data-i'));
        document.body.classList.add('lb-open');
        if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
      }
      function onClose() { document.body.classList.remove('lb-open'); lb.close ? lb.close() : lb.removeAttribute('open'); }
      function onPrev() { stepLb(-1); }
      function onNext() { stepLb(1); }
      function onLbClick(e) { if (e.target === lb) onClose(); }
      function onLbClose() { document.body.classList.remove('lb-open'); }
      function onLbKey(e) { if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); }
      galleryGrid.addEventListener('click', onGrid);
      document.getElementById('lbClose').addEventListener('click', onClose);
      document.getElementById('lbPrev').addEventListener('click', onPrev);
      document.getElementById('lbNext').addEventListener('click', onNext);
      lb.addEventListener('click', onLbClick);
      lb.addEventListener('keydown', onLbKey);
      lb.addEventListener('close', onLbClose);
      cleanups.push(function () {
        galleryGrid.removeEventListener('click', onGrid);
        var c = document.getElementById('lbClose'); if (c) c.removeEventListener('click', onClose);
        var p = document.getElementById('lbPrev'); if (p) p.removeEventListener('click', onPrev);
        var n = document.getElementById('lbNext'); if (n) n.removeEventListener('click', onNext);
        lb.removeEventListener('click', onLbClick);
        lb.removeEventListener('keydown', onLbKey);
        lb.removeEventListener('close', onLbClose);
        document.body.classList.remove('lb-open');
      });
    }

    if (lb && dineGrid) {
      var dineImg = document.getElementById('lbImg');
      var dineBtns = Array.prototype.slice.call(dineGrid.querySelectorAll('button[data-dine]'));
      var dineCur = 0;
      function showDine(i) {
        dineCur = (i + dineBtns.length) % dineBtns.length;
        var im = dineBtns[dineCur].querySelector('img');
        dineImg.src = im.currentSrc || im.src;
        dineImg.alt = im.alt;
      }
      function onDineGrid(e) {
        var b = e.target.closest('button[data-dine]');
        if (!b) return;
        showDine(+b.getAttribute('data-dine'));
        document.body.classList.add('lb-open');
        if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
      }
      function onDineClose() { document.body.classList.remove('lb-open'); lb.close ? lb.close() : lb.removeAttribute('open'); }
      function onDinePrev() { showDine(dineCur - 1); }
      function onDineNext() { showDine(dineCur + 1); }
      function onDineClick(e) { if (e.target === lb) onDineClose(); }
      function onDineLbClose() { document.body.classList.remove('lb-open'); }
      function onDineKey(e) { if (e.key === 'ArrowLeft') onDinePrev(); if (e.key === 'ArrowRight') onDineNext(); }
      dineGrid.addEventListener('click', onDineGrid);
      document.getElementById('lbClose').addEventListener('click', onDineClose);
      document.getElementById('lbPrev').addEventListener('click', onDinePrev);
      document.getElementById('lbNext').addEventListener('click', onDineNext);
      lb.addEventListener('click', onDineClick);
      lb.addEventListener('keydown', onDineKey);
      lb.addEventListener('close', onDineLbClose);
      cleanups.push(function () {
        dineGrid.removeEventListener('click', onDineGrid);
        var c = document.getElementById('lbClose'); if (c) c.removeEventListener('click', onDineClose);
        var p = document.getElementById('lbPrev'); if (p) p.removeEventListener('click', onDinePrev);
        var n = document.getElementById('lbNext'); if (n) n.removeEventListener('click', onDineNext);
        lb.removeEventListener('click', onDineClick);
        lb.removeEventListener('keydown', onDineKey);
        lb.removeEventListener('close', onDineLbClose);
        document.body.classList.remove('lb-open');
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-rev-tabs]'), function (tabs) {
      function setRev(id) {
        Array.prototype.forEach.call(tabs.querySelectorAll('[role=tab]'), function (b) {
          var on = b.getAttribute('data-rev') === id;
          b.setAttribute('aria-selected', on);
          b.tabIndex = on ? 0 : -1;
          var p = document.getElementById(b.getAttribute('aria-controls'));
          if (p) p.hidden = !on;
        });
      }
      function onClick(e) { var b = e.target.closest('[role=tab]'); if (b) setRev(b.getAttribute('data-rev')); }
      function onKey(e) {
        var list = Array.prototype.slice.call(tabs.querySelectorAll('[role=tab]'));
        var i = list.indexOf(document.activeElement);
        if (i < 0) return;
        var n = null;
        if (e.key === 'ArrowRight') n = list[(i + 1) % list.length];
        if (e.key === 'ArrowLeft') n = list[(i - 1 + list.length) % list.length];
        if (n) { e.preventDefault(); n.focus(); setRev(n.getAttribute('data-rev')); }
      }
      tabs.addEventListener('click', onClick);
      tabs.addEventListener('keydown', onKey);
      Array.prototype.forEach.call(tabs.querySelectorAll('[role=tab]'), function (b) { b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1; });
      cleanups.push(function () { tabs.removeEventListener('click', onClick); tabs.removeEventListener('keydown', onKey); });
    });

    var menuSearch = document.getElementById('menuSearch');
    var menuDownload = document.getElementById('menuDownload');
    var menuLayout = document.querySelector('.menu-layout');
    if (menuSearch) {
      function onMenuSearch() { applyMenuSearch(menuSearch.value); }
      menuSearch.addEventListener('input', onMenuSearch);
      cleanups.push(function () { menuSearch.removeEventListener('input', onMenuSearch); });
    }
    if (menuDownload) {
      function onMenuDownload() { downloadMenuPdf(menuDownload.getAttribute('data-menu') || 'ws'); }
      menuDownload.addEventListener('click', onMenuDownload);
      cleanups.push(function () { menuDownload.removeEventListener('click', onMenuDownload); });
    }
    if (menuLayout) {
      spyMenuCats();
    }

    var catTabs = document.querySelector('[data-cat-tabs]');
    if (catTabs) {
      function setCat(id) {
        Array.prototype.forEach.call(catTabs.querySelectorAll('[role=tab]'), function (b) {
          var on = b.getAttribute('data-cat') === id;
          b.setAttribute('aria-selected', on);
          b.tabIndex = on ? 0 : -1;
        });
        var plate = document.getElementById('cat-plate');
        var buffet = document.getElementById('cat-buffet');
        if (plate) plate.hidden = id !== 'plate';
        if (buffet) buffet.hidden = id !== 'buffet';
      }
      function onCatClick(e) { var b = e.target.closest('[role=tab]'); if (b) setCat(b.getAttribute('data-cat')); }
      function onCatKey(e) {
        var list = Array.prototype.slice.call(catTabs.querySelectorAll('[role=tab]'));
        var i = list.indexOf(document.activeElement);
        if (i < 0) return;
        var n = null;
        if (e.key === 'ArrowRight') n = list[(i + 1) % list.length];
        if (e.key === 'ArrowLeft') n = list[(i - 1 + list.length) % list.length];
        if (n) { e.preventDefault(); n.focus(); setCat(n.getAttribute('data-cat')); }
      }
      catTabs.addEventListener('click', onCatClick);
      catTabs.addEventListener('keydown', onCatKey);
      Array.prototype.forEach.call(catTabs.querySelectorAll('[role=tab]'), function (b) { b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1; });
      cleanups.push(function () { catTabs.removeEventListener('click', onCatClick); catTabs.removeEventListener('keydown', onCatKey); });
    }

    var form = document.getElementById('contactForm');
    var statusEl = document.getElementById('formStatus');
    var btn = document.getElementById('submitBtn');
    if (form && statusEl && btn) {
      function setErr(input, bad) {
        var f = input.closest('.field');
        f.classList.toggle('invalid', bad);
        input.setAttribute('aria-invalid', bad ? 'true' : 'false');
        return bad;
      }
      var REQUIRED = [['name', 'Name'], ['phone', 'Phone number'], ['email', 'Email'], ['location', 'Location'], ['inquiry_type', 'Inquiry type']];
      function validate() {
        var bad = [], missing = [], invalid = [];
        REQUIRED.forEach(function (r) {
          var el = form.elements[r[0]], v = el.value.trim(), wrong = false;
          if (v && r[0] === 'email') wrong = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
          if (v && r[0] === 'phone') wrong = v.replace(/\D/g, '').length < 10;
          if (!v) missing.push(r[1]); else if (wrong) invalid.push(r[1].toLowerCase());
          if (setErr(el, !v || wrong)) bad.push(el);
        });
        var g = form.elements.guests;
        if (setErr(g, g.value !== '' && !(+g.value >= 1))) { bad.push(g); invalid.push('number of guests'); }
        return { bad: bad, missing: missing, invalid: invalid };
      }
      function joinList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
      function errorHtml(v) {
        var parts = [];
        if (v.missing.length) parts.push('Please fill: ' + esc(joinList(v.missing)) + ' <span class="req">*</span>');
        if (v.invalid.length) parts.push('Please enter a valid ' + esc(joinList(v.invalid)) + '.');
        return parts.join('<br>');
      }
      function showStatus(kind, msg, html) { statusEl.className = 'status ' + kind; if (html) statusEl.innerHTML = msg; else statusEl.textContent = msg; statusEl.hidden = false; }
      var fields = Array.prototype.slice.call(form.querySelectorAll('input,select,textarea'));
      function onField() {
        var el = this;
        var f = el.closest('.field');
        if (!f || !f.classList.contains('invalid')) return;
        var v = validate();
        if (!v.bad.length) statusEl.hidden = true;
        else if (!statusEl.hidden && statusEl.classList.contains('error')) showStatus('error', errorHtml(v), true);
      }
      fields.forEach(function (el) {
        el.addEventListener('input', onField);
        el.addEventListener('change', onField);
      });
      function onSubmit(ev) {
        ev.preventDefault();
        statusEl.hidden = true;
        var v = validate();
        if (v.bad.length) { showStatus('error', errorHtml(v), true); statusEl.focus(); statusEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        if (form.elements._honey.value) { return; }
        if (!FORM_ENDPOINT) { form.reset(); statusEl.hidden = true; router.push('/thank-you'); return; }
        var data = { _subject: 'JAC’s Steakhouse website inquiry: ' + form.elements.inquiry_type.value, _template: 'table', _captcha: 'false' };
        ['name', 'email', 'phone', 'location', 'inquiry_type', 'guests', 'event_date', 'message'].forEach(function (k) { data[k] = form.elements[k].value.trim(); });
        btn.disabled = true; btn.textContent = 'Sending…'; showStatus('info', 'Sending your message…');
        fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (res) {
            if (res.ok && String(res.j.success) !== 'false') { form.reset(); statusEl.hidden = true; btn.disabled = false; btn.textContent = 'Send Message'; router.push('/thank-you'); }
            else throw new Error('failed');
          })
          .catch(function () {
            btn.disabled = false; btn.textContent = 'Send Message';
            showStatus('error', 'Sorry, we couldn’t send your message. Please try again, or call us: La Crosse 608-519-0575 or Tomah 608-372-4136.');
          });
      }
      form.addEventListener('submit', onSubmit);
      cleanups.push(function () {
        fields.forEach(function (el) {
          el.removeEventListener('input', onField);
          el.removeEventListener('change', onField);
        });
        form.removeEventListener('submit', onSubmit);
      });
    }

    return function () {
      cleanups.forEach(function (fn) { fn(); });
      if (tabRaf) cancelAnimationFrame(tabRaf);
      tabTimers.forEach(function (id) { clearTimeout(id); });
    };
  }, [pathname, router, search]);

  return null;
}
