/*!
 * simple-portal-ui — lightweight SVG charts (no dependencies)
 * Line / area, bar, donut, funnel, dot-map and sparkline charts.
 *
 * Usage:
 *   <div class="spui-chart" style="height:auto" data-spui-chart='{"type":"line", ...}'></div>
 * Charts are responsive: the SVG uses a fixed viewBox and scales to its container.
 */
(function () {
  'use strict';

  var SPUI = (window.SPUI = window.SPUI || {});
  var UID = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function niceMax(max, ticks) {
    var raw = max / ticks;
    var mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var norm = raw / mag;
    var step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
    return step * mag * ticks;
  }

  /* ---- Smooth path through points (Catmull-Rom → cubic Bézier) ------------ */
  function smoothPath(points, tension) {
    if (points.length < 2) return '';
    var t = tension == null ? 0.18 : tension;
    var d = 'M' + points[0][0].toFixed(1) + ' ' + points[0][1].toFixed(1);
    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[i - 1] || points[i];
      var p1 = points[i];
      var p2 = points[i + 1];
      var p3 = points[i + 2] || p2;
      var c1x = p1[0] + (p2[0] - p0[0]) * t;
      var c1y = p1[1] + (p2[1] - p0[1]) * t;
      var c2x = p2[0] - (p3[0] - p1[0]) * t;
      var c2y = p2[1] - (p3[1] - p1[1]) * t;
      d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ',' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ',' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }

  function linePath(points) {
    return points.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
  }

  /* ---- Line / area chart ---------------------------------------------------- */
  function renderLine(cfg, el) {
    var W = cfg.width || 760;
    var H = cfg.height || 280;
    var pad = Object.assign({ top: 22, right: 16, bottom: 34, left: 38 }, cfg.padding || {});
    var labels = cfg.labels || [];
    var series = cfg.series || [];
    var all = [];
    series.forEach(function (s) { all = all.concat(s.values || []); });
    var yMin = cfg.yMin != null ? cfg.yMin : Math.min.apply(null, all);
    var yMax = cfg.yMax != null ? cfg.yMax : niceMax(Math.max.apply(null, all), cfg.yTicks || 5);
    var ticks = cfg.yTicks || 5;
    var plotW = W - pad.left - pad.right;
    var plotH = H - pad.top - pad.bottom;
    var n = labels.length || Math.max.apply(null, series.map(function (s) { return s.values.length; }));
    var stepX = n > 1 ? plotW / (n - 1) : 0;

    function x(i) { return pad.left + i * stepX; }
    function y(v) { return pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH; }

    var svg = '';
    // grid + y labels
    for (var t = 0; t <= ticks; t++) {
      var val = yMin + ((yMax - yMin) * t) / ticks;
      var gy = y(val);
      svg += '<line x1="' + pad.left + '" y1="' + gy + '" x2="' + (W - pad.right) + '" y2="' + gy + '" stroke="' + (cfg.gridColor || '#E6E9F4') + '" stroke-width="1" stroke-dasharray="' + (t === 0 ? '0' : '3 5') + '"/>';
      svg += '<text x="' + (pad.left - 12) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="12" fill="#7E84A3">' + esc(cfg.yFormat ? cfg.yFormat(val) : Math.round(val)) + '</text>';
    }
    // x labels
    labels.forEach(function (lb, i) {
      if (cfg.xEvery && i % cfg.xEvery !== 0) return;
      svg += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="#7E84A3">' + esc(lb) + '</text>';
    });

    series.forEach(function (s, si) {
      var pts = s.values.map(function (v, i) { return [x(i), y(v)]; });
      var d = cfg.straight ? linePath(pts) : smoothPath(pts, cfg.tension);
      if (s.fill || cfg.area) {
        var id = 'spui-grad-' + (++UID);
        var color = s.color || '#1E5EFF';
        svg += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + color + '" stop-opacity="' + (s.fillOpacity == null ? 0.22 : s.fillOpacity) + '"/><stop offset="100%" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>';
        svg += '<path d="' + d + ' L' + pts[pts.length - 1][0] + ' ' + (pad.top + plotH) + ' L' + pts[0][0] + ' ' + (pad.top + plotH) + ' Z" fill="url(#' + id + ')"/>';
      }
      svg += '<path d="' + d + '" fill="none" stroke="' + (s.color || '#1E5EFF') + '" stroke-width="' + (s.width || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (s.dash ? ' stroke-dasharray="' + s.dash + '"' : '') + '/>';
      if (cfg.dots) {
        pts.forEach(function (p) { svg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#fff" stroke="' + (s.color || '#1E5EFF') + '" stroke-width="2"/>'; });
      }
      // Selected marker with permanent tooltip
      var m = s.marker || (cfg.marker && cfg.marker.series === si ? cfg.marker : null);
      if (m) {
        var mx = x(m.index), my = y(s.values[m.index]);
        svg += '<line x1="' + mx + '" y1="' + (pad.top + 4) + '" x2="' + mx + '" y2="' + (pad.top + plotH) + '" stroke="' + (s.color || '#1E5EFF') + '" stroke-opacity=".18" stroke-dasharray="4 4"/>';
        svg += '<circle cx="' + mx + '" cy="' + my + '" r="9" fill="' + (s.color || '#1E5EFF') + '" fill-opacity=".18"/><circle cx="' + mx + '" cy="' + my + '" r="5" fill="#fff" stroke="' + (s.color || '#1E5EFF') + '" stroke-width="3"/>';
        var tip = document.createElement('div');
        tip.className = 'spui-chart__tooltip' + (m.below ? ' is-below' : '');
        tip.style.left = (mx / W) * 100 + '%';
        tip.style.top = (my / H) * 100 + '%';
        tip.style.marginTop = m.below ? '8px' : '-12px';
        tip.innerHTML = '<strong>' + esc(m.label || '') + '</strong>' + (m.sub ? '<span>' + esc(m.sub) + '</span>' : '');
        el.appendChild(tip);
      }
    });

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(cfg.title || 'Line chart') + '">' + svg + '</svg>';
  }

  /* ---- Bar chart ------------------------------------------------------------- */
  function renderBar(cfg, el) {
    var W = cfg.width || 740;
    var H = cfg.height || 280;
    var pad = Object.assign({ top: 34, right: 8, bottom: 30, left: 8 }, cfg.padding || {});
    var values = cfg.values || [];
    var labels = cfg.labels || [];
    var max = cfg.yMax || Math.max.apply(null, values);
    var plotW = W - pad.left - pad.right;
    var plotH = H - pad.top - pad.bottom;
    var n = values.length;
    var slot = plotW / n;
    var barW = cfg.barWidth || Math.min(28, Math.floor(slot * 0.55));
    var svg = '';
    if (cfg.grid) {
      for (var g = 0; g <= (cfg.yTicks || 4); g++) {
        var gy = pad.top + (plotH * g) / (cfg.yTicks || 4);
        svg += '<line x1="' + pad.left + '" y1="' + gy + '" x2="' + (W - pad.right) + '" y2="' + gy + '" stroke="#E6E9F4" stroke-dasharray="3 5"/>';
      }
    }
    values.forEach(function (v, i) {
      var h = Math.max(4, (v / max) * plotH);
      var bx = pad.left + slot * i + (slot - barW) / 2;
      var by = pad.top + plotH - h;
      var active = cfg.activeIndex === i;
      var color = active ? (cfg.activeColor || '#131523') : (cfg.color || '#25E191');
      svg += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="' + Math.min(4, barW / 2) + '" fill="' + color + '"/>';
      if (labels[i] != null) {
        var lx = pad.left + slot * i + slot / 2;
        svg += '<text x="' + lx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="' + (active ? '#131523' : '#7E84A3') + '" font-weight="' + (active ? '600' : '400') + '">' + esc(labels[i]) + '</text>';
      }
      if (active) {
        var tip = document.createElement('div');
        tip.className = 'spui-chart__tooltip';
        tip.style.left = ((bx + barW / 2) / W) * 100 + '%';
        tip.style.top = ((by - 8) / H) * 100 + '%';
        tip.innerHTML = '<strong>' + esc(cfg.activeLabel || v) + '</strong>';
        el.appendChild(tip);
      }
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(cfg.title || 'Bar chart') + '">' + svg + '</svg>';
  }

  /* ---- Donut chart ------------------------------------------------------------ */
  function renderDonut(cfg) {
    var size = cfg.size || 140;
    var stroke = cfg.stroke || 18;
    var r = (size - stroke) / 2;
    var c = 2 * Math.PI * r;
    var total = cfg.segments.reduce(function (a, s) { return a + s.value; }, 0) || 1;
    var offset = 0;
    var svg = '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (cfg.track || '#F5F6FA') + '" stroke-width="' + stroke + '"/>';
    cfg.segments.forEach(function (seg) {
      var len = (seg.value / total) * c;
      svg += '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + seg.color + '" stroke-width="' + stroke + '" stroke-dasharray="' + (len - 2).toFixed(2) + ' ' + (c - len + 2).toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" stroke-linecap="round" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>';
      offset += len;
    });
    if (cfg.center) {
      svg += '<text x="50%" y="49%" text-anchor="middle" font-size="22" font-weight="700" fill="#131523">' + esc(cfg.center) + '</text>';
      if (cfg.centerLabel) svg += '<text x="50%" y="64%" text-anchor="middle" font-size="12" fill="#7E84A3">' + esc(cfg.centerLabel) + '</text>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(cfg.title || 'Donut chart') + '">' + svg + '</svg>';
  }

  /* ---- Funnel chart ------------------------------------------------------------- */
  function renderFunnel(cfg) {
    var W = cfg.width || 728;
    var H = cfg.height || 250;
    var stages = cfg.stages || [];
    var max = stages[0] ? stages[0].value : 1;
    var gap = 10;
    var stageH = (H - gap * (stages.length - 1)) / stages.length;
    var svg = '';
    stages.forEach(function (s, i) {
      var topW = W * (0.35 + 0.65 * (s.value / max));
      var nextVal = stages[i + 1] ? stages[i + 1].value : s.value * 0.86;
      var bottomW = W * (0.35 + 0.65 * (nextVal / max));
      var y0 = i * (stageH + gap);
      var y1 = y0 + stageH;
      var cx = W / 2;
      var color = s.color || ['#1E5EFF', '#4F81FF', '#89ABFF', '#B6CBFF'][i % 4];
      var pts = [cx - topW / 2, y0, cx + topW / 2, y0, cx + bottomW / 2, y1, cx - bottomW / 2, y1].join(' ');
      svg += '<polygon points="' + pts + '" fill="' + color + '" opacity="' + (1 - i * 0.08) + '"/>';
      svg += '<text x="' + cx + '" y="' + (y0 + stageH / 2 - 1) + '" text-anchor="middle" font-size="14" font-weight="600" fill="' + (i < 2 ? '#fff' : '#131523') + '">' + esc(s.label) + '</text>';
      svg += '<text x="' + cx + '" y="' + (y0 + stageH / 2 + 16) + '" text-anchor="middle" font-size="12" fill="' + (i < 2 ? 'rgba(255,255,255,.85)' : '#5A607F') + '">' + esc(s.valueLabel || s.value) + '</text>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(cfg.title || 'Funnel chart') + '">' + svg + '</svg>';
  }

  /* ---- Dot-matrix world map ------------------------------------------------------- */
  // Coarse 52 × 24 land bitmap (one character per dot; roughly recognisable continents).
  var WORLD = [
    '................................#...#.......',
    '........#####..........####.....###..##.....',
    '......########.......#######....########....',
    '....###########.....#########....########...',
    '.....##########.....########......######....',
    '.......#######........######.......####.....',
    '........#####..........####.........###.....',
    '.........#####.........####..........##.....',
    '..........####..........###..........#......',
    '...........####..........##.................',
    '...........#####.........###................',
    '............#####........###........#.......',
    '.............####.........##.......###......',
    '..............####.......###......#####.....',
    '...............###......####.......###......',
    '...............###......###.........#.......',
    '................##.....####.................',
    '.................##....####.................',
    '.................##....###..................',
    '..................##...##...................',
    '..................#.....#...................',
    '..................#.........................',
    '..................#.........................',
    '..................#.........................'
  ];

  function renderMap(cfg) {
    var W = cfg.width || 590;
    var H = cfg.height || 290;
    var cols = WORLD[0].length, rows = WORLD.length;
    var dot = 5.2, gap = W / cols;
    var svg = '';
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        if (WORLD[r][c] !== '#') continue;
        var x = c * gap + gap / 2;
        var y = (r + 0.5) * (H / rows);
        var active = cfg.highlight && cfg.highlight.some(function (h) { return h.r === r && h.c === c; });
        svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + dot / 2 + '" fill="' + (active ? (cfg.activeColor || '#1E5EFF') : (cfg.color || '#D9E4FF')) + '"/>';
      }
    }
    // pulsing markers for highlighted countries
    (cfg.markers || []).forEach(function (m) {
      var mx = m.c * gap + gap / 2, my = (m.r + 0.5) * (H / rows);
      svg += '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="10" fill="' + (cfg.activeColor || '#1E5EFF') + '" opacity=".16"/><circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="4.5" fill="' + (cfg.activeColor || '#1E5EFF') + '"/>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(cfg.title || 'World map') + '">' + svg + '</svg>';
  }

  /* ---- Sparkline ------------------------------------------------------------------ */
  function renderSparkline(cfg) {
    var W = cfg.width || 120, H = cfg.height || 40;
    var vals = cfg.values || [];
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var pts = vals.map(function (v, i) { return [(i / (vals.length - 1)) * W, H - 4 - ((v - min) / ((max - min) || 1)) * (H - 8)]; });
    var d = smoothPath(pts, 0.16);
    var color = cfg.color || '#1E5EFF';
    var area = cfg.fill === false ? '' : '<path d="' + d + ' L' + W + ' ' + H + ' L0 ' + H + ' Z" fill="' + color + '" opacity=".12"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(cfg.title || 'Sparkline') + '">' + area + '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (cfg.strokeWidth || 2.5) + '" stroke-linecap="round"/></svg>';
  }

  var RENDERERS = { line: renderLine, area: renderLine, bar: renderBar, donut: renderDonut, funnel: renderFunnel, map: renderMap, sparkline: renderSparkline };

  SPUI.renderChart = function (el) {
    var raw = el.getAttribute('data-spui-chart');
    if (!raw) return;
    var cfg;
    try { cfg = JSON.parse(raw); } catch (e) { return; }
    var fn = RENDERERS[cfg.type || 'line'];
    if (!fn) return;
    // Keep any pre-existing tooltips out of re-renders
    Array.prototype.slice.call(el.querySelectorAll('.spui-chart__tooltip')).forEach(function (t) { t.remove(); });
    var html = fn(cfg, el); // renderers may append tooltip nodes to el
    var tips = Array.prototype.slice.call(el.querySelectorAll('.spui-chart__tooltip'));
    tips.forEach(function (t) { t.remove(); });
    el.innerHTML = html;
    tips.forEach(function (t) { el.appendChild(t); });
  };

  function init() {
    Array.prototype.slice.call(document.querySelectorAll('[data-spui-chart]')).forEach(SPUI.renderChart);
  }

  SPUI.charts = { render: SPUI.renderChart, refresh: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
