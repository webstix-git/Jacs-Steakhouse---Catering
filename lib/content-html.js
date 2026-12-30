import { IMG } from './images';
import { LC, TM, DRINKS, FAQS, GALLERY } from './site-data';

export function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function money(p) { return '$' + p; }

function priceHtml(p, c) {
  return '<span class="mi-price">' + money(p) + (c ? '<small>' + money(c) + ' card</small>' : '') + '</span>';
}

function optsHtml(o) {
  if (!o) return '';
  return '<ul class="mi-opts">' + o.map(function (x) {
    return '<li><span>' + esc(x[0]) + '</span><b>' + money(x[1]) + (x[2] ? ' <small style="font-weight:400;color:#555;font-size:1rem">/ ' + money(x[2]) + ' card</small>' : '') + '</b></li>';
  }).join('') + '</ul>';
}

function itemHtml(it) {
  var top = '<div class="mi-top"><span class="mi-name">' + esc(it.n) + '</span>' + (it.p ? '<span class="mi-dots" aria-hidden="true"></span>' + priceHtml(it.p, it.c) : '') + '</div>';
  var d = it.d ? '<p class="mi-desc">' + esc(it.d) + '</p>' : '';
  var alt = it.alt ? '<p class="mi-desc">' + esc(it.alt) + '</p>' : '';
  return '<div class="mi">' + top + d + alt + optsHtml(it.opts) + '</div>';
}

export function menuSlug(t) {
  return String(t).toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function sectionHtml(s, prefix) {
  var id = (prefix || 'menu') + '-' + menuSlug(s.t);
  var h = '<section class="menu-sec" id="' + id + '"><h3>' + esc(s.t) + '</h3>';
  if (s.sub) h += '<p class="msub">' + esc(s.sub) + '</p>';
  if (s.items) h += '<div class="menu-items">' + s.items.map(itemHtml).join('') + '</div>';
  if (s.opts) h += '<div style="max-width:520px">' + optsHtml(s.opts).replace('class="mi-opts"', 'class="mi-opts" style="font-size:1.05rem"') + '</div>';
  if (s.list) h += '<ul class="name-list">' + s.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  if (s.foot) h += '<p class="msub">' + esc(s.foot) + '</p>';
  if (s.img) {
    var m = IMG[s.img] || {};
    h += '<figure class="menu-photo"><img data-img="' + s.img + '" alt="' + esc(s.imgAlt || '') + '" src="' + (m.d || '') + '" width="' + (m.w || '') + '" height="' + (m.h || '') + '" decoding="async"></figure>';
  }
  return h + '</section>';
}

export function menuHtml(secs, notes, prefix) {
  return secs.map(function (s) { return sectionHtml(s, prefix); }).join('') + (notes ? '<div class="menu-note">' + notes.map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</div>' : '');
}

function catBlock(label, prefix, titles) {
  return '<p class="menu-cats-h">' + esc(label) + '</p><ul>' + titles.map(function (t) {
    return '<li><a href="#' + prefix + '-' + menuSlug(t) + '">' + esc(t) + '</a></li>';
  }).join('') + '</ul>';
}

export const CAT_HTML = {
  lc: catBlock('Dinner', 'lc-dinner', LC.dinner.map(function (s) { return s.t; }))
    + catBlock('Lunch', 'lc-lunch', LC.lunch.map(function (s) { return s.t; }))
    + catBlock('Happy Hour', 'lc-hh', LC.hh.map(function (s) { return s.t; })),
  tm: catBlock('Dinner', 'tm-dinner', TM.dinner.map(function (s) { return s.t; }))
    + catBlock("New Year's Eve", 'tm-nye', TM.nye.map(function (s) { return s.t; })),
  ws: catBlock('Signature Cocktails', 'ws-cocktails', ['Old Fashioneds', 'Specialty Drinks', 'Martinis', 'Mocktails'])
    + catBlock('Wine', 'ws-wine', ['House Wines', 'Red Wines', 'White Wines', 'Rosé & Sparkling'])
    + catBlock('Craft Beer', 'ws-beer', ['On Tap', 'Beer & Other Beverages'])
    + catBlock('Premium Spirits', 'ws-spirits', ['Premium Spirits'])
};

function drinkList(arr) {
  return '<div class="drink-cols">' + arr.map(function (d) {
    return '<div class="drink"><b>' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span></div>';
  }).join('') + '</div>';
}

function nameList(arr) {
  return '<ul class="name-list">' + arr.map(function (d) {
    return '<li>' + esc(d[0]) + (d[1] ? ' <em>&mdash; ' + esc(d[1]) + '</em>' : '') + '</li>';
  }).join('') + '</ul>';
}

function sec(title, body, sub, prefix) {
  var id = (prefix || 'menu') + '-' + menuSlug(title);
  return '<section class="menu-sec" id="' + id + '"><h3>' + esc(title) + '</h3>' + (sub ? '<p class="msub">' + esc(sub) + '</p>' : '') + body + '</section>';
}

export function accent(t) {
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
    ['Gluten-free options', '/menus'],
    ['Tomah menu page', '/menu-tomah'],
    ['wine and spirits page', '/wine-spirits'],
    ['contact page', '/contact'],
    ['each location page', '/locations']
  ];
  html = html.replace(/saharajensis1036@gmail\.com/g, '<a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a>');
  links.forEach(function (pair) { html = linkFaq(html, esc(pair[0]), pair[1], pair[2]); });
  if (/In Tomah,/.test(text)) html = linkFaq(html, 'Tomah', '/tomah');
  if (/In La Crosse,/.test(text)) html = linkFaq(html, 'La Crosse', '/la-crosse');
  if (/call to inquire/i.test(text)) html += ' You can also <a href="/contact">contact us</a>.';
  else if (/reserve a private dining/i.test(text)) html += ' See <a href="/private-dining">private dining</a> or <a href="/contact">contact us</a>.';
  else if (/Please call for lunch/i.test(text)) html += ' You can also <a href="/contact">contact us</a>.';
  else if (/questions about access/i.test(text)) html += ' See <a href="/private-dining">private dining</a>.';
  return html;
}

export function faqListHtml() {
  return FAQS.map(function (g) {
    return '<h2>' + accent(g[0]) + '</h2>' + g[1].map(function (q) {
      return '<div class="faq-item"><h3>' + esc(q[0]) + '</h3><p>' + faqHtml(q[1]) + '</p></div>';
    }).join('');
  }).join('');
}

export function galleryHtml(cat) {
  var filter = cat || 'all';
  return GALLERY.map(function (g, i) { return { g: g, i: i }; })
    .filter(function (x) { return filter === 'all' || x.g[2] === filter; })
    .map(function (x) {
      var g = x.g;
      var m = IMG[g[0]] || {};
      return '<button type="button" data-i="' + x.i + '" aria-label="Open photo: ' + esc(g[1]) + '"><img data-img="' + g[0] + '" alt="' + esc(g[1]) + '" src="' + (m.d || '') + '" width="' + (m.w || '') + '" height="' + (m.h || '') + '" decoding="async"></button>';
    }).join('');
}

export const PAGE_HTML = {
  'lc-dinner': menuHtml(LC.dinner, LC.dinnerNotes, 'lc-dinner'),
  'lc-lunch': menuHtml(LC.lunch, LC.lunchNotes, 'lc-lunch'),
  'lc-hh': menuHtml(LC.hh, LC.hhNotes, 'lc-hh'),
  'tm-dinner': menuHtml(TM.dinner, TM.dinnerNotes, 'tm-dinner'),
  'tm-nye': '<p class="msub" style="font-size:1rem"><span class="badge-special" style="margin:0 .5rem 0 0">Special</span>New Year’s Eve Menu</p>' + menuHtml(TM.nye, TM.nyeNotes, 'tm-nye'),
  'ws-cocktails': '<p class="muted" style="margin-bottom:28px">' + esc(DRINKS.intro) + '</p>' + sec('Old Fashioneds', drinkList(DRINKS.old), '', 'ws-cocktails') + sec('Specialty Drinks', drinkList(DRINKS.spec), '', 'ws-cocktails') + sec('Martinis', drinkList(DRINKS.mart), '', 'ws-cocktails') + sec('Mocktails', drinkList(DRINKS.mock), '', 'ws-cocktails'),
  'ws-wine': sec('House Wines', '<p style="max-width:80ch">' + esc(DRINKS.house) + '</p>', '', 'ws-wine') + sec('Red Wines', nameList(DRINKS.red), '', 'ws-wine') + sec('White Wines', nameList(DRINKS.white), '', 'ws-wine') + sec('Rosé & Sparkling', nameList(DRINKS.rose), '', 'ws-wine'),
  'ws-beer': sec('On Tap', nameList(DRINKS.tap.map(function (x) { return [x, '']; })), '', 'ws-beer') + sec('Beer & Other Beverages', nameList(DRINKS.beer), '', 'ws-beer'),
  'ws-spirits': sec('Premium Spirits', nameList(DRINKS.spirits.map(function (x) { return [x, '']; })), 'Select premium spirits available while supplies last.', 'ws-spirits')
};
