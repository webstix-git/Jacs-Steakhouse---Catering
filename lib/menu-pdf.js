import { LC, TM, DRINKS } from './site-data';

var PAGE_W = 612;
var PAGE_H = 792;
var MARGIN = 36;
var COL_GAP = 20;
var COL_W = (PAGE_W - MARGIN * 2 - COL_GAP) / 2;
var BOTTOM = 40;
var TOP_FIRST = 92;
var TOP_NEXT = 58;

var HELV = [
  278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,
  556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,
  1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,
  667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,
  333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,
  556,556,333,500,278,556,500,722,500,500,500,334,260,334,584
];
var HELVB = [
  278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,
  556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,
  975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,
  667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,
  333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,
  611,611,389,556,333,611,556,778,556,556,500,389,280,389,584
];

function ascii(s) {
  return String(s)
    .replace(/[\u2018\u2019\u2032]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00a0/g, ' ')
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, '');
}

function pdfEscape(s) {
  return ascii(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function widthOf(text, size, bold) {
  var table = bold ? HELVB : HELV;
  var s = ascii(text);
  var w = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    w += (c >= 32 && c <= 126 ? table[c - 32] : 500);
  }
  return (w * size) / 1000;
}

function wrapWidth(text, size, maxW, bold) {
  var words = ascii(text).split(/\s+/).filter(Boolean);
  var lines = [];
  var cur = '';
  words.forEach(function (w) {
    var next = cur ? cur + ' ' + w : w;
    if (cur && widthOf(next, size, bold) > maxW) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  });
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

function money(p, c) {
  if (!p) return '';
  return c ? '$' + p : '$' + p;
}

function cardNote(c) {
  return c ? '$' + c + ' card' : '';
}

function Doc(meta) {
  this.meta = meta;
  this.pages = [[]];
  this.page = 0;
  this.col = 0;
  this.y = PAGE_H - TOP_FIRST;
  this.colTop = this.y;
  this.first = true;
}

Doc.prototype.ops = function () {
  return this.pages[this.page];
};

Doc.prototype.x = function () {
  return MARGIN + this.col * (COL_W + COL_GAP);
};

Doc.prototype.newPage = function () {
  this.pages.push([]);
  this.page += 1;
  this.col = 0;
  this.first = false;
  this.y = PAGE_H - TOP_NEXT;
  this.colTop = this.y;
};

Doc.prototype.ensure = function (h, full) {
  if (this.y - h >= BOTTOM) return;
  if (!full && this.col === 0) {
    this.col = 1;
    this.y = this.colTop;
    return;
  }
  this.newPage();
};

Doc.prototype.text = function (str, x, y, size, bold, grey) {
  this.ops().push((grey ? '0.33 0.33 0.33 rg' : '0 0 0 rg'));
  this.ops().push('BT');
  this.ops().push('/F' + (bold ? '2' : '1') + ' ' + size + ' Tf');
  this.ops().push('1 0 0 1 ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' Tm');
  this.ops().push('(' + pdfEscape(str) + ') Tj');
  this.ops().push('ET');
};

Doc.prototype.rule = function (x1, y, x2, thick) {
  this.ops().push('0 0 0 RG');
  this.ops().push((thick || 1).toFixed(2) + ' w');
  this.ops().push(x1.toFixed(2) + ' ' + y.toFixed(2) + ' m ' + x2.toFixed(2) + ' ' + y.toFixed(2) + ' l S');
};

Doc.prototype.dots = function (x1, y, x2) {
  if (x2 - x1 < 8) return;
  this.ops().push('0.55 0.55 0.55 RG');
  this.ops().push('0.6 w');
  this.ops().push('[1 2] 0 d');
  this.ops().push(x1.toFixed(2) + ' ' + y.toFixed(2) + ' m ' + x2.toFixed(2) + ' ' + y.toFixed(2) + ' l S');
  this.ops().push('[] 0 d');
};

Doc.prototype.header = function () {
  this.pages.forEach(function (ops, i) {
    var yTitle = PAGE_H - 36;
    ops.push('0 0 0 rg');
    ops.push('BT /F2 11 Tf 1 0 0 1 ' + MARGIN + ' ' + yTitle + ' Tm (' + pdfEscape(this.meta.title) + ') Tj ET');
    if (i === 0) {
      ops.push('BT /F1 9 Tf 1 0 0 1 ' + MARGIN + ' ' + (yTitle - 14) + ' Tm (' + pdfEscape(this.meta.sub) + ') Tj ET');
      ops.push('BT /F1 8 Tf 1 0 0 1 ' + MARGIN + ' ' + (yTitle - 26) + ' Tm (' + pdfEscape(this.meta.detail) + ') Tj ET');
      ops.push('0 0 0 RG 1.2 w ' + MARGIN + ' ' + (PAGE_H - 72) + ' m ' + (PAGE_W - MARGIN) + ' ' + (PAGE_H - 72) + ' l S');
    } else {
      ops.push('0 0 0 RG 0.8 w ' + MARGIN + ' ' + (PAGE_H - 46) + ' m ' + (PAGE_W - MARGIN) + ' ' + (PAGE_H - 46) + ' l S');
    }
    ops.push('BT /F1 8 Tf 1 0 0 1 ' + MARGIN + ' 24 Tm (Page ' + (i + 1) + ' of ' + this.pages.length + ') Tj ET');
  }, this);
};

Doc.prototype.banner = function (label) {
  this.ensure(22, true);
  if (this.col !== 0) {
    this.newPage();
  }
  this.y -= 6;
  this.text(ascii(label).toUpperCase(), MARGIN, this.y, 11, true);
  this.y -= 8;
  this.rule(MARGIN, this.y, PAGE_W - MARGIN, 1.2);
  this.y -= 16;
  this.col = 0;
  this.colTop = this.y;
};

Doc.prototype.section = function (title, sub) {
  this.ensure(28);
  this.y -= 4;
  this.text(ascii(title).toUpperCase(), this.x(), this.y, 9, true);
  this.y -= 5;
  this.rule(this.x(), this.y, this.x() + COL_W, 1);
  this.y -= 12;
  if (sub) {
    wrapWidth(sub, 8, COL_W, false).forEach(function (line) {
      this.ensure(11);
      this.text(line, this.x(), this.y, 8, false, true);
      this.y -= 10;
    }, this);
    this.y -= 2;
  }
};

Doc.prototype.item = function (name, price, card, desc, extras) {
  var priceText = price || '';
  var nameW = widthOf(name, 9, true);
  var priceW = widthOf(priceText, 9, true);
  var nameLines = nameW + priceW + 16 > COL_W ? wrapWidth(name, 9, COL_W - (priceText ? priceW + 12 : 0), true) : [ascii(name)];
  var descLines = [];
  if (desc) descLines = descLines.concat(wrapWidth(desc, 8, COL_W, false));
  (extras || []).forEach(function (ex) { descLines = descLines.concat(wrapWidth(ex, 8, COL_W, false)); });
  var h = nameLines.length * 12 + (card ? 10 : 0) + descLines.length * 10 + 8;
  this.ensure(h);
  nameLines.forEach(function (line, i) {
    this.text(line, this.x(), this.y, 9, true);
    if (i === 0 && priceText) {
      this.text(priceText, this.x() + COL_W - priceW, this.y, 9, true);
      var nameEnd = this.x() + widthOf(line, 9, true) + 6;
      var priceStart = this.x() + COL_W - priceW - 6;
      this.dots(nameEnd, this.y + 2, priceStart);
    }
    this.y -= 12;
  }, this);
  if (card) {
    var cw = widthOf(card, 7, false);
    this.text(card, this.x() + COL_W - cw, this.y + 2, 7, false, true);
    this.y -= 10;
  }
  descLines.forEach(function (line) {
    this.text(line, this.x(), this.y, 8, false, true);
    this.y -= 10;
  }, this);
  this.y -= 4;
  this.rule(this.x(), this.y + 2, this.x() + COL_W, 0.3);
  this.y -= 6;
};

Doc.prototype.plain = function (text) {
  wrapWidth(text, 8, COL_W, false).forEach(function (line) {
    this.ensure(11);
    this.text(line, this.x(), this.y, 8, false, true);
    this.y -= 10;
  }, this);
  this.y -= 4;
};

function addSection(doc, sec) {
  doc.section(sec.t, sec.sub);
  if (sec.items) {
    sec.items.forEach(function (it) {
      var extras = [];
      if (it.alt) extras.push(it.alt);
      if (it.opts) it.opts.forEach(function (o) {
        extras.push(o[0] + (o[1] ? '  ' + money(o[1], o[2]) + (o[2] ? ' / ' + cardNote(o[2]) : '') : ''));
      });
      doc.item(it.n, money(it.p, it.c), cardNote(it.c), it.d, extras);
    });
  }
  if (sec.opts) {
    sec.opts.forEach(function (o) {
      doc.item(o[0], o[1] ? money(o[1], o[2]) : '', cardNote(o[2]), '', []);
    });
  }
  if (sec.list) {
    sec.list.forEach(function (x) { doc.plain('- ' + x); });
  }
  if (sec.foot) doc.plain(sec.foot);
}

function addNotes(doc, notes) {
  if (!notes || !notes.length) return;
  doc.section('Notes');
  notes.forEach(function (n) { doc.plain(n); });
}

function addDrinks(doc, title, arr) {
  doc.section(title);
  (arr || []).forEach(function (d) {
    doc.item(d[0], '', '', d[1], []);
  });
}

function finish(doc) {
  doc.header();
  return doc.pages;
}

function lcPages() {
  var doc = new Doc({
    title: "JAC'S SIGNATURE STEAKHOUSE",
    sub: 'La Crosse Menu',
    detail: '200 Main St., Ste 101, La Crosse, WI 54601  ·  608-519-0575'
  });
  doc.banner('Dinner');
  LC.dinner.forEach(function (s) { addSection(doc, s); });
  addNotes(doc, LC.dinnerNotes);
  doc.banner('Lunch');
  LC.lunch.forEach(function (s) { addSection(doc, s); });
  addNotes(doc, LC.lunchNotes);
  doc.banner('Happy Hour');
  LC.hh.forEach(function (s) { addSection(doc, s); });
  addNotes(doc, LC.hhNotes);
  return finish(doc);
}

function tmPages() {
  var doc = new Doc({
    title: "JAC'S STEAKHOUSE",
    sub: 'Tomah Menu',
    detail: '309 Superior Ave., Tomah, WI 54660  ·  608-372-4136'
  });
  doc.banner('Dinner');
  TM.dinner.forEach(function (s) { addSection(doc, s); });
  addNotes(doc, TM.dinnerNotes);
  doc.banner("New Year's Eve");
  TM.nye.forEach(function (s) { addSection(doc, s); });
  addNotes(doc, TM.nyeNotes);
  return finish(doc);
}

function drinkPages() {
  var doc = new Doc({
    title: "JAC'S STEAKHOUSE",
    sub: 'Cocktails, Wine & Spirits',
    detail: 'Tomah and La Crosse'
  });
  if (DRINKS.intro) doc.plain(DRINKS.intro);
  doc.banner('Signature Cocktails');
  addDrinks(doc, 'Old Fashioneds', DRINKS.old);
  addDrinks(doc, 'Specialty Drinks', DRINKS.spec);
  addDrinks(doc, 'Martinis', DRINKS.mart);
  addDrinks(doc, 'Mocktails', DRINKS.mock);
  doc.banner('Wine');
  doc.section('House Wines');
  doc.plain(DRINKS.house);
  addDrinks(doc, 'Red Wines', DRINKS.red);
  addDrinks(doc, 'White Wines', DRINKS.white);
  addDrinks(doc, 'Rose & Sparkling', DRINKS.rose || []);
  doc.banner('Craft Beer');
  doc.section('On Tap');
  (DRINKS.tap || []).forEach(function (x) { doc.plain('- ' + x); });
  addDrinks(doc, 'Beer & Other Beverages', DRINKS.beer || []);
  doc.banner('Premium Spirits');
  doc.plain('Select premium spirits available while supplies last.');
  (DRINKS.spirits || []).forEach(function (x) { doc.plain('- ' + x); });
  return finish(doc);
}

function pageStream(ops) {
  return ops.join('\n');
}

function buildPdf(pages) {
  var objects = [];
  objects.push('<< /Type /Catalog /Pages 2 0 R >>');
  var kids = pages.map(function (_, idx) { return (3 + idx * 2) + ' 0 R'; }).join(' ');
  objects.push('<< /Type /Pages /Kids [' + kids + '] /Count ' + pages.length + ' >>');
  var font1 = 3 + pages.length * 2;
  var font2 = 4 + pages.length * 2;
  pages.forEach(function (ops, idx) {
    var content = pageStream(ops);
    var contentObj = 4 + idx * 2;
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ' + font1 + ' 0 R /F2 ' + font2 + ' 0 R >> >> /Contents ' + contentObj + ' 0 R >>');
    objects.push('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
  });
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  var pdf = '%PDF-1.4\n';
  var offsets = [0];
  objects.forEach(function (obj, i) {
    offsets.push(pdf.length);
    pdf += (i + 1) + ' 0 obj\n' + obj + '\nendobj\n';
  });
  var xref = pdf.length;
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n';
  pdf += '0000000000 65535 f \n';
  for (var o = 1; o < offsets.length; o++) {
    pdf += String(offsets[o]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
  return pdf;
}

function triggerDownload(filename, pdf) {
  var blob = new Blob([pdf], { type: 'application/pdf' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
}

function pagesFor(kind) {
  if (kind === 'lc') return lcPages();
  if (kind === 'tm') return tmPages();
  return drinkPages();
}

export function downloadMenuPdf(kind) {
  if (kind === 'lc') triggerDownload("JACs-La-Crosse-Menu.pdf", buildPdf(lcPages()));
  else if (kind === 'tm') triggerDownload("JACs-Tomah-Menu.pdf", buildPdf(tmPages()));
  else triggerDownload("JACs-Wine-Spirits.pdf", buildPdf(drinkPages()));
}

export function buildMenuPdfText(kind) {
  return buildPdf(pagesFor(kind));
}
