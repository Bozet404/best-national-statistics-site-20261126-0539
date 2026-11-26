/* NusaStat — pembuat grafik SVG. Semua grafik digambar dari data lokal,
   tanpa pustaka luar dan tanpa request jaringan. */
"use strict";

var NUSA_CHARTS = (function () {
  var NAVY = "#0b2a4a";
  var RED = "#c8102e";
  var TEAL = "#0e7c7b";
  var AMBER = "#d98a04";
  var SLATE = "#5b6b7a";
  var GRID = "#dfe6ec";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function fmt(n, digits) {
    return n.toLocaleString("id-ID", {
      minimumFractionDigits: digits == null ? 0 : digits,
      maximumFractionDigits: digits == null ? 0 : digits
    });
  }

  /* Grafik batang tegak; nilai negatif digambar di bawah garis nol.
     items: [{label, value}], opts: {unit, color, highlight} */
  function barChart(items, opts) {
    opts = opts || {};
    var w = 640, h = 300, padL = 46, padB = 34, padT = 18, padR = 10;
    var max = 0, min = 0, i;
    for (i = 0; i < items.length; i++) {
      if (items[i].value > max) max = items[i].value;
      if (items[i].value < min) min = items[i].value;
    }
    if (max <= 0) max = 1;
    if (min >= 0) min = 0;
    var span = max - min;
    max = max + span * 0.08;
    min = min - span * 0.08;
    span = max - min;
    var cw = w - padL - padR, ch = h - padT - padB;
    function py(v) { return padT + ch * (1 - (v - min) / span); }
    var zeroY = py(0);
    var bw = cw / items.length;
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Grafik batang">');
    var g, gy, y;
    for (g = 0; g <= 4; g++) {
      gy = padT + ch - (ch * g / 4);
      y = min + span * g / 4;
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + SLATE + '">' + fmt(y, y < 10 && y > -10 ? 1 : 0) + '</text>');
    }
    out.push('<line x1="' + padL + '" y1="' + zeroY.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + zeroY.toFixed(1) + '" stroke="' + SLATE + '" stroke-width="1.5"/>');
    for (i = 0; i < items.length; i++) {
      var v = items[i].value;
      var yTop = v >= 0 ? py(v) : zeroY;
      var bh = Math.abs(py(v) - zeroY);
      var x = padL + i * bw + bw * 0.18;
      var bw2 = bw * 0.64;
      var col = (opts.highlight != null && items[i].label === opts.highlight) ? RED : (v < 0 ? RED : (opts.color || TEAL));
      out.push('<rect x="' + x.toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + bw2.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + col + '"><title>' + esc(items[i].label) + ': ' + fmt(v, opts.digits || 0) + ' ' + esc(opts.unit || '') + '</title></rect>');
      var ly = v >= 0 ? yTop - 5 : yTop + bh + 14;
      out.push('<text x="' + (x + bw2 / 2).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + NAVY + '">' + fmt(v, opts.digits || 0) + '</text>');
      out.push('<text x="' + (x + bw2 / 2).toFixed(1) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="11" fill="' + SLATE + '">' + esc(items[i].label) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  /* Grafik garis dengan titik. items: [{label, value}], opts: {unit, digits, color, min} */
  function lineChart(items, opts) {
    opts = opts || {};
    var w = 640, h = 300, padL = 52, padB = 34, padT = 20, padR = 16;
    var max = -Infinity, min = Infinity, i;
    for (i = 0; i < items.length; i++) {
      if (items[i].value > max) max = items[i].value;
      if (items[i].value < min) min = items[i].value;
    }
    if (opts.min != null) min = Math.min(min, opts.min);
    if (min > 0) min = 0;
    var span = max - min;
    if (span <= 0) span = 1;
    max = max + span * 0.12;
    min = min - span * 0.08;
    span = max - min;
    var cw = w - padL - padR, ch = h - padT - padB;
    function px(i2) { return padL + cw * (items.length === 1 ? 0.5 : i2 / (items.length - 1)); }
    function py(v) { return padT + ch * (1 - (v - min) / span); }
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Grafik garis">');
    var g, gy, y;
    for (g = 0; g <= 4; g++) {
      gy = padT + ch - (ch * g / 4);
      y = min + span * g / 4;
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + SLATE + '">' + fmt(y, opts.digits == null ? 1 : opts.digits) + '</text>');
    }
    var pts = [];
    for (i = 0; i < items.length; i++) pts.push(px(i).toFixed(1) + "," + py(items[i].value).toFixed(1));
    out.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + (opts.color || RED) + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>');
    for (i = 0; i < items.length; i++) {
      out.push('<circle cx="' + px(i).toFixed(1) + '" cy="' + py(items[i].value).toFixed(1) + '" r="5" fill="#fff" stroke="' + (opts.color || RED) + '" stroke-width="3"><title>' + esc(items[i].label) + ': ' + fmt(items[i].value, opts.digits == null ? 2 : opts.digits) + ' ' + esc(opts.unit || '') + '</title></circle>');
      out.push('<text x="' + px(i).toFixed(1) + '" y="' + (py(items[i].value) - 11).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + NAVY + '">' + fmt(items[i].value, opts.digits == null ? 2 : opts.digits) + '</text>');
      out.push('<text x="' + px(i).toFixed(1) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="11" fill="' + SLATE + '">' + esc(items[i].label) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  /* Grafik donat. items: [{label, value}], opts: {unit} */
  function donutChart(items, opts) {
    opts = opts || {};
    var colors = [TEAL, RED, AMBER, NAVY, "#3a86a8", "#8a9ba8"];
    var total = 0, i;
    for (i = 0; i < items.length; i++) total += items[i].value;
    var cx = 130, cy = 130, r = 104, ir = 62;
    var out = [];
    out.push('<svg viewBox="0 0 640 260" role="img" aria-label="Grafik donat">');
    var a0 = -Math.PI / 2;
    for (i = 0; i < items.length; i++) {
      var frac = items[i].value / total;
      var a1 = a0 + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
      var xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
      var col = colors[i % colors.length];
      out.push('<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A ' + ir + ' ' + ir + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + col + '"><title>' + esc(items[i].label) + ': ' + fmt(items[i].value, 1) + '%</title></path>');
      a0 = a1;
    }
    out.push('<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + NAVY + '">100%</text>');
    out.push('<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="' + SLATE + '">PDB 2024</text>');
    var ly = 34;
    for (i = 0; i < items.length; i++) {
      var col2 = colors[i % colors.length];
      out.push('<rect x="290" y="' + (ly - 10) + '" width="14" height="14" rx="3" fill="' + col2 + '"/>');
      out.push('<text x="312" y="' + (ly + 2) + '" font-size="13" fill="' + NAVY + '">' + esc(items[i].label) + ' — ' + fmt(items[i].value, 1) + '%</text>');
      ly += 34;
    }
    out.push('</svg>');
    return out.join("");
  }

  /* Batang horizontal dengan label nilai. items: [{label, value}], opts: {unit, digits, max} */
  function hbarChart(items, opts) {
    opts = opts || {};
    var w = 640, rowH = 40, padL = 170, padR = 70, padT = 8;
    var h = padT + items.length * rowH + 10;
    var max = opts.max || 0, i;
    for (i = 0; i < items.length; i++) if (items[i].value > max) max = items[i].value;
    if (max <= 0) max = 1;
    max = max * 1.08;
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Grafik batang horizontal">');
    for (i = 0; i < items.length; i++) {
      var y = padT + i * rowH;
      var bw = (w - padL - padR) * items[i].value / max;
      var col = (opts.highlight != null && items[i].label === opts.highlight) ? RED : (opts.color || TEAL);
      out.push('<text x="' + (padL - 10) + '" y="' + (y + 21) + '" text-anchor="end" font-size="12" fill="' + NAVY + '">' + esc(items[i].label) + '</text>');
      out.push('<rect x="' + padL + '" y="' + (y + 6) + '" width="' + bw.toFixed(1) + '" height="20" rx="3" fill="' + col + '"><title>' + esc(items[i].label) + ': ' + fmt(items[i].value, opts.digits || 0) + ' ' + esc(opts.unit || '') + '</title></rect>');
      out.push('<text x="' + (padL + bw + 8).toFixed(1) + '" y="' + (y + 21) + '" font-size="12" font-weight="600" fill="' + NAVY + '">' + fmt(items[i].value, opts.digits || 0) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  return { barChart: barChart, lineChart: lineChart, donutChart: donutChart, hbarChart: hbarChart, fmt: fmt, esc: esc };
})();
