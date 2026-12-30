'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { IMG } from '../lib/images';
import { LC, TM, DRINKS, FAQS, GALLERY } from '../lib/site-data';

const FORM_ENDPOINT = '';
const TAB_GROUP = { '/menu-la-crosse': 'lc', '/menu-tomah': 'tm', '/wine-spirits': 'ws' };
const HEROLESS = { '/': true, '/thank-you': true };

function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}
function money(p) { return '$' + p; }
function priceHtml(p, c) { return '<span class="mi-price">' + money(p) + (c ? '<small>' + money(c) + ' card</small>' : '') + '</span>'; }
function optsHtml(o) {
  if (!o) return '';
  return '<ul class="mi-opts">' + o.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>' + money(x[1]) + (x[2] ? ' <small style="font-weight:400;color:#555;font-size:1rem">/ ' + money(x[2]) + ' card</small>' : '') + '</b></li>'; }).join('') + '</ul>';
}
function itemHtml(it) {
  var top = '<div class="mi-top"><span class="mi-name">' + esc(it.n) + '</span>' + (it.p ? '<span class="mi-dots" aria-hidden="true"></span>' + priceHtml(it.p, it.c) : '') + '</div>';
  var d = it.d ? '<p class="mi-desc">' + esc(it.d) + '</p>' : '';
  var alt = it.alt ? '<p class="mi-desc">' + esc(it.alt) + '</p>' : '';
  return '<div class="mi">' + top + d + alt + optsHtml(it.opts) + '</div>';
}
function sectionHtml(s) {
  var h = '<section class="menu-sec"><h3>' + esc(s.t) + '</h3>';
  if (s.sub) h += '<p class="msub">' + esc(s.sub) + '</p>';
  if (s.items) h += '<div class="menu-items">' + s.items.map(itemHtml).join('') + '</div>';
  if (s.opts) h += '<div style="max-width:520px">' + optsHtml(s.opts).replace('class="mi-opts"', 'class="mi-opts" style="font-size:1.05rem"') + '</div>';
  if (s.list) h += '<ul class="name-list">' + s.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  return h + '</section>';
}
function menuHtml(secs, notes) {
  return secs.map(sectionHtml).join('') + (notes ? '<div class="menu-note">' + notes.map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</div>' : '');
}
function drinkList(arr) { return '<div class="drink-cols">' + arr.map(function (d) { return '<div class="drink"><b>' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span></div>'; }).join('') + '</div>'; }
function nameList(arr) { return '<ul class="name-list">' + arr.map(function (d) { return '<li>' + esc(d[0]) + (d[1] ? ' <em>&mdash; ' + esc(d[1]) + '</em>' : '') + '</li>'; }).join('') + '</ul>'; }
function sec(title, body, sub) { return '<section class="menu-sec"><h3>' + esc(title) + '</h3>' + (sub ? '<p class="msub">' + esc(sub) + '</p>' : '') + body + '</section>'; }
function accent(t) {
  t = t.trim();
  var lead = /^(Signature|New Year.s) (.+)$/.exec(t);
  if (lead) return '<span class="sc">' + esc(lead[1]) + '</span> ' + esc(lead[2]);
  var w = t.split(' '), l = w.pop();
  return (w.length ? esc(w.join(' ')) + ' ' : '') + '<span class="sc">' + esc(l) + '</span>';
}
function linkFaq(html, label, href, ext) {
  var i = 0, extra = ext ? ' target="_blank" rel="noopener"' : '';
  while ((i = html.indexOf(label, i)) > -1) {
    var before = html.slice(0, i), open = before.lastIndexOf('<a '), close = before.lastIndexOf('</a>');
    if (open > close) { i += label.length; continue; }
    var a = '<a href="' + href + '"' + extra + '>' + label + '</a>';
    html = html.slice(0, i) + a + html.slice(i + label.length);
    i += a.length;
  }
  return html;
}
function faqHtml(text) {
  var html = esc(text).replace(/608-\d{3}-\d{4}/g, function (t) { return '<a href="tel:+1' + t.replace(/-/g, '') + '">' + t + '</a>'; });
  var links = [
    ['OpenTable', 'https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse', true],
    ["JAC’s Signature Steakhouse in La Crosse", '/la-crosse'],
    ["JAC’s Signature Steakhouse", '/la-crosse'],
    ["JAC’s Steakhouse", '/tomah'],
    ['The Reserve Room in Tomah', '/private-dining'],
    ['The Signature Room in La Crosse', '/private-dining'],
    ['private dining space', '/private-dining'],
    ['happy hour menu', '/menu-la-crosse?tab=happy-hour'],
    ['lunch menu', '/menu-la-crosse?tab=lunch'],
    ['La Crosse dinner menu', '/menu-la-crosse'],
    ['Our Tomah menu', '/menu-tomah'],
    ['dinner service menu', '/menus'],
    ['catering menu', '/catering-packages'],
    ['full-service, on-site catering', '/catering'],
    ['the location you plan to visit', '/locations'],
    ['Steakhouse Classics', '/menus'],
    ['Gluten-free options', '/menus']
  ];
  links.forEach(function (pair) { html = linkFaq(html, esc(pair[0]), pair[1], pair[2]); });
  if (/In Tomah,/.test(text)) html = linkFaq(html, 'Tomah', '/tomah');
  if (/In La Crosse,/.test(text)) html = linkFaq(html, 'La Crosse', '/la-crosse');
  if (/call to inquire/i.test(text)) html += ' You can also <a href="/contact">contact us</a>.';
  else if (/reserve a private dining/i.test(text)) html += ' See <a href="/private-dining">private dining</a> or <a href="/contact">contact us</a>.';
  else if (/Please call for lunch/i.test(text)) html += ' You can also <a href="/contact">contact us</a>.';
  return html;
}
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
  grid.innerHTML = galleryVisible().map(function (i) {
    var g = GALLERY[i];
    return '<button type="button" data-i="' + i + '" aria-label="Open photo: ' + esc(g[1]) + '"><img data-img="' + g[0] + '" alt="' + esc(g[1]) + '"></button>';
  }).join('');
  fillImgs(grid);
}

function setHtml(id, html) {
  var el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

function renderPageContent() {
  setHtml('lc-dinner', menuHtml(LC.dinner, LC.dinnerNotes));
  setHtml('lc-lunch', menuHtml(LC.lunch, LC.lunchNotes));
  setHtml('lc-hh', menuHtml(LC.hh, LC.hhNotes));
  setHtml('tm-dinner', menuHtml(TM.dinner, TM.dinnerNotes));
  setHtml('tm-nye', '<p class="msub" style="font-size:1rem"><span class="badge-special" style="margin:0 .5rem 0 0">Special</span>New Year’s Eve Menu</p>' + menuHtml(TM.nye, TM.nyeNotes));
  setHtml('ws-cocktails', '<p class="muted" style="margin-bottom:28px">' + esc(DRINKS.intro) + '</p>' + sec('Old Fashioneds', drinkList(DRINKS.old)) + sec('Specialty Drinks', drinkList(DRINKS.spec)) + sec('Martinis', drinkList(DRINKS.mart)) + sec('Mocktails', drinkList(DRINKS.mock)));
  setHtml('ws-wine', sec('House Wines', '<p style="max-width:80ch">' + esc(DRINKS.house) + '</p>') + sec('Red Wines', nameList(DRINKS.red)) + sec('White Wines', nameList(DRINKS.white)) + sec('Rosé & Sparkling', nameList(DRINKS.rose)));
  setHtml('ws-beer', sec('On Tap', nameList(DRINKS.tap.map(function (x) { return [x, '']; }))) + sec('Beer & Other Beverages', nameList(DRINKS.beer)));
  setHtml('ws-spirits', sec('Premium Spirits', nameList(DRINKS.spirits.map(function (x) { return [x, '']; })), 'Select premium spirits available while supplies last.'));
  var faqList = document.getElementById('faqList');
  if (faqList) faqList.innerHTML = FAQS.map(function (g) { return '<h2>' + accent(g[0]) + '</h2>' + g[1].map(function (q) { return '<div class="faq-item"><h3>' + esc(q[0]) + '</h3><p>' + faqHtml(q[1]) + '</p></div>'; }).join(''); }).join('');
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

  useEffect(() => {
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
    window.addEventListener('scroll', dripTimeline, { passive: true });
    window.addEventListener('resize', dripTimeline);
    footer.addEventListener('pointermove', onFooterMove);
    var toTop = footer.querySelector('.to-top');
    if (toTop) toTop.addEventListener('click', onTop);

    var io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      window.__jacsReveal = function (el) {
        if (!el || el.classList.contains('reveal')) return;
        el.classList.add('reveal');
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
      window.removeEventListener('scroll', dripTimeline);
      window.removeEventListener('resize', dripTimeline);
      footer.removeEventListener('pointermove', onFooterMove);
      if (toTop) toTop.removeEventListener('click', onTop);
      if (io) io.disconnect();
    };
  }, [router]);

  useEffect(() => {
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
    if (lb && galleryGrid) {
      var lbImg = document.getElementById('lbImg');
      var lbCap = document.getElementById('lbCap');
      var cur = 0;
      function showLb(i) { cur = i; var g = GALLERY[cur]; lbImg.src = IMG[g[0]].d; lbImg.alt = g[1]; lbCap.textContent = g[1]; }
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
        if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
      }
      function onClose() { lb.close ? lb.close() : lb.removeAttribute('open'); }
      function onPrev() { stepLb(-1); }
      function onNext() { stepLb(1); }
      function onLbClick(e) { if (e.target === lb) lb.close(); }
      function onLbKey(e) { if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); }
      galleryGrid.addEventListener('click', onGrid);
      document.getElementById('lbClose').addEventListener('click', onClose);
      document.getElementById('lbPrev').addEventListener('click', onPrev);
      document.getElementById('lbNext').addEventListener('click', onNext);
      lb.addEventListener('click', onLbClick);
      lb.addEventListener('keydown', onLbKey);
      cleanups.push(function () {
        galleryGrid.removeEventListener('click', onGrid);
        var c = document.getElementById('lbClose'); if (c) c.removeEventListener('click', onClose);
        var p = document.getElementById('lbPrev'); if (p) p.removeEventListener('click', onPrev);
        var n = document.getElementById('lbNext'); if (n) n.removeEventListener('click', onNext);
        lb.removeEventListener('click', onLbClick);
        lb.removeEventListener('keydown', onLbKey);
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
            if (res.ok && String(res.j.success) !== 'false') { form.reset(); statusEl.hidden = true; btn.disabled = false; btn.textContent = 'Submit Inquiry'; router.push('/thank-you'); }
            else throw new Error('failed');
          })
          .catch(function () {
            btn.disabled = false; btn.textContent = 'Submit Inquiry';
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
