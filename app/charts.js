// Charts for China in Numbers — plain SVG, no libraries, no network.
// Every chart is built from the figures in data.js.

function svgEl(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function fmt(n, digits = 1) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// Vertical bar chart of GDP by year, with the real growth rate on each bar.
export function gdpBarChart(series, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 46;
  const padB = 46;
  const padT = 26;
  const max = Math.max(...series.map((d) => d.gdp)) * 1.08;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${w} ${h}`,
    class: 'chart',
    role: 'img',
    'aria-label': 'Bar chart of GDP by year, 2015 to 2024',
  });
  const plotW = w - padL - 14;
  const plotH = h - padT - padB;
  const bw = plotW / series.length;
  const barW = Math.min(44, bw * 0.62);
  series.forEach((d, i) => {
    const x = padL + i * bw + (bw - barW) / 2;
    const bh = (d.gdp / max) * plotH;
    const y = padT + plotH - bh;
    const bar = svgEl('rect', {
      x: x.toFixed(1),
      y: y.toFixed(1),
      width: barW.toFixed(1),
      height: bh.toFixed(1),
      rx: 3,
      class: i === series.length - 1 ? 'bar bar-last' : 'bar',
    });
    const tip = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    tip.textContent = `${d.year}: GDP ¥${fmt(d.gdp, 2)} trillion, real growth +${d.growth}%`;
    bar.appendChild(tip);
    svg.appendChild(bar);
    const val = svgEl('text', {
      x: (x + barW / 2).toFixed(1),
      y: (y - 5).toFixed(1),
      'text-anchor': 'middle',
      class: 'chart-value',
    });
    val.textContent = fmt(d.gdp, 0);
    svg.appendChild(val);
    const yr = svgEl('text', {
      x: (x + barW / 2).toFixed(1),
      y: (padT + plotH + 18).toFixed(1),
      'text-anchor': 'middle',
      class: 'chart-label',
    });
    yr.textContent = d.year;
    svg.appendChild(yr);
    const gr = svgEl('text', {
      x: (x + barW / 2).toFixed(1),
      y: (padT + plotH + 32).toFixed(1),
      'text-anchor': 'middle',
      class: 'chart-growth',
    });
    gr.textContent = `+${d.growth}%`;
    svg.appendChild(gr);
  });
  const axis = svgEl('line', {
    x1: padL, y1: padT + plotH, x2: w - 14, y2: padT + plotH, class: 'axis',
  });
  svg.appendChild(axis);
  const unit = svgEl('text', { x: padL, y: 14, class: 'chart-unit' });
  unit.textContent = 'GDP, trillion yuan (current prices)';
  svg.appendChild(unit);
  return svg;
}

// Line chart of year-end population, million persons.
export function populationLineChart(series, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 260;
  const padL = 52;
  const padB = 30;
  const padT = 26;
  const min = Math.min(...series.map((d) => d.total)) - 8;
  const max = Math.max(...series.map((d) => d.total)) + 8;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${w} ${h}`,
    class: 'chart',
    role: 'img',
    'aria-label': 'Line chart of year-end population, 2015 to 2024',
  });
  const plotW = w - padL - 20;
  const plotH = h - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * plotW;
  const y = (v) => padT + ((max - v) / (max - min)) * plotH;
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.total).toFixed(1)}`).join(' ');
  const area = svgEl('polygon', {
    points: `${padL},${padT + plotH} ${pts} ${x(series.length - 1).toFixed(1)},${padT + plotH}`,
    class: 'area',
  });
  svg.appendChild(area);
  const line = svgEl('polyline', { points: pts, class: 'line', fill: 'none' });
  svg.appendChild(line);
  series.forEach((d, i) => {
    const dot = svgEl('circle', {
      cx: x(i).toFixed(1), cy: y(d.total).toFixed(1), r: i === series.length - 1 ? 5 : 3.5,
      class: i === series.length - 1 ? 'dot dot-last' : 'dot',
    });
    const tip = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    tip.textContent = `${d.year}: ${fmt(d.total, 2)} million`;
    dot.appendChild(tip);
    svg.appendChild(dot);
    if (i % 2 === 0 || i === series.length - 1) {
      const yr = svgEl('text', {
        x: x(i).toFixed(1), y: (padT + plotH + 18).toFixed(1),
        'text-anchor': 'middle', class: 'chart-label',
      });
      yr.textContent = d.year;
      svg.appendChild(yr);
    }
  });
  const first = svgEl('text', { x: x(0), y: y(series[0].total) - 10, 'text-anchor': 'middle', class: 'chart-value' });
  first.textContent = fmt(series[0].total, 0);
  svg.appendChild(first);
  const last = svgEl('text', { x: x(series.length - 1), y: y(series[series.length - 1].total) - 10, 'text-anchor': 'middle', class: 'chart-value' });
  last.textContent = fmt(series[series.length - 1].total, 2);
  svg.appendChild(last);
  const unit = svgEl('text', { x: padL, y: 14, class: 'chart-unit' });
  unit.textContent = 'Year-end population, million persons';
  svg.appendChild(unit);
  return svg;
}

// Horizontal bars for the age structure. The 65+ row is drawn as a subset
// marker inside the 60+ bar, not as a separate bar.
export function ageBars(groups) {
  const wrap = document.createElement('div');
  wrap.className = 'age-bars';
  const max = Math.max(...groups.filter((g) => !g.subset).map((g) => g.value));
  for (const g of groups) {
    if (g.subset) continue;
    const row = document.createElement('div');
    row.className = 'age-row';
    const label = document.createElement('div');
    label.className = 'age-label';
    label.textContent = g.group;
    const track = document.createElement('div');
    track.className = 'age-track';
    const bar = document.createElement('div');
    bar.className = 'age-bar';
    bar.style.width = `${((g.value / max) * 100).toFixed(1)}%`;
    bar.title = `${g.group}: ${fmt(g.value, 2)} million (${g.share}% of population)`;
    const val = document.createElement('span');
    val.className = 'age-value';
    val.textContent = `${fmt(g.value, 2)}m · ${g.share}%`;
    bar.appendChild(val);
    track.appendChild(bar);
    row.appendChild(label);
    row.appendChild(track);
    wrap.appendChild(row);
  }
  const sub = groups.find((g) => g.subset);
  const note = document.createElement('p');
  note.className = 'age-note';
  note.textContent = `Within the 60-and-over group, ${fmt(sub.value, 2)} million people (${sub.share}%) are aged 65 and over.`;
  wrap.appendChild(note);
  return wrap;
}

// Horizontal bar chart of provincial GDP.
export function provinceBars(provinces, limit = 12) {
  const wrap = document.createElement('div');
  wrap.className = 'prov-bars';
  const rows = provinces.slice(0, limit);
  const max = rows[0].gdp;
  for (const p of rows) {
    const row = document.createElement('div');
    row.className = 'prov-row';
    const label = document.createElement('div');
    label.className = 'prov-label';
    label.textContent = p.name;
    const track = document.createElement('div');
    track.className = 'prov-track';
    const bar = document.createElement('div');
    bar.className = 'prov-bar';
    bar.style.width = `${((p.gdp / max) * 100).toFixed(1)}%`;
    bar.title = `${p.name}: GDP ¥${p.gdp.toLocaleString('en-US')} billion, +${p.growth}%`;
    const val = document.createElement('span');
    val.className = 'prov-value';
    val.textContent = `¥${p.gdp.toLocaleString('en-US')}bn · +${p.growth}%`;
    bar.appendChild(val);
    track.appendChild(bar);
    row.appendChild(label);
    row.appendChild(track);
    wrap.appendChild(row);
  }
  return wrap;
}

// Donut of the three industries' shares of GDP.
export function sectorDonut(sectors, opts = {}) {
  const size = opts.size || 220;
  const r = size / 2 - 14;
  const cx = size / 2;
  const cy = size / 2;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${size} ${size}`,
    class: 'donut',
    role: 'img',
    'aria-label': 'Donut chart of GDP by industry',
  });
  const colors = ['#2e7d6b', '#1f5f8b', '#c97b2d'];
  let start = -90;
  sectors.forEach((s, i) => {
    const frac = s.share / 100;
    const end = start + frac * 360;
    const large = frac > 0.5 ? 1 : 0;
    const a0 = (start * Math.PI) / 180;
    const a1 = (end * Math.PI) / 180;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const path = svgEl('path', {
      d: `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`,
      fill: colors[i],
      class: 'donut-slice',
    });
    const tip = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    tip.textContent = `${s.name}: ${s.share}% of GDP (¥${s.value.toLocaleString('en-US')} billion, +${s.growth}%)`;
    path.appendChild(tip);
    svg.appendChild(path);
    start = end;
  });
  const hole = svgEl('circle', { cx, cy, r: r * 0.58, fill: '#ffffff' });
  svg.appendChild(hole);
  const mid = svgEl('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', class: 'donut-mid' });
  mid.textContent = '¥134.91T';
  svg.appendChild(mid);
  const mid2 = svgEl('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', class: 'donut-mid2' });
  mid2.textContent = 'GDP 2024';
  svg.appendChild(mid2);
  return svg;
}
