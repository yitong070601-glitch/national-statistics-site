// Views for China in Numbers — one renderer per hash route.
// Each view is built from the figures in data.js and the charts in charts.js.

import {
  HEADLINES, GDP_SERIES, SECTORS, POPULATION_SERIES, AGE_GROUPS, VITAL,
  URBAN, PROVINCES, TRADE, CONSUMPTION, INDUSTRY, MONEY, SOURCES, NOTES, META,
} from './data.js';
import { gdpBarChart, populationLineChart, ageBars, provinceBars, sectorDonut } from './charts.js';

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function sectionTitle(title, sub) {
  const s = el('section', 'block');
  const h = el('h2', null, title);
  s.appendChild(h);
  if (sub) s.appendChild(el('p', 'lede', sub));
  return s;
}

function statTable(rows, headA, headB, headC) {
  const table = el('table', 'data-table');
  const thead = document.createElement('thead');
  const tr = document.createElement('tr');
  for (const h of [headA, headB, headC].filter(Boolean)) {
    const th = el('th', null, h);
    tr.appendChild(th);
  }
  thead.appendChild(tr);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  for (const r of rows) {
    const row = document.createElement('tr');
    for (const c of r) {
      const td = el('td', null, c);
      row.appendChild(td);
    }
    tbody.appendChild(row);
  }
  table.appendChild(tbody);
  return table;
}

function sourceLine(source) {
  return el('p', 'source', 'Source: ' + source);
}

// ---- Overview -------------------------------------------------------------
export function viewOverview() {
  const root = el('div', 'view');
  const hero = el('section', 'hero');
  hero.appendChild(el('p', 'eyebrow', 'National Bureau of Statistics of China · 2024 edition'));
  hero.appendChild(el('h1', null, 'China in Numbers'));
  hero.appendChild(el('p', 'lede', 'The country at a glance: how many people, how big the economy, how life is changing — every figure from an official release, with its source named.'));
  const meta = el('p', 'hero-meta', `Reference date ${META.referenceDate} · Figures published ${META.updated}`);
  hero.appendChild(meta);
  root.appendChild(hero);

  const grid = el('div', 'kpi-grid');
  for (const k of HEADLINES) {
    const card = el('article', 'kpi');
    card.appendChild(el('h3', null, k.label));
    card.appendChild(el('p', 'kpi-value', k.value));
    card.appendChild(el('p', 'kpi-change', k.change));
    card.appendChild(el('p', 'kpi-note', k.note));
    card.appendChild(el('p', 'source', 'Source: ' + k.source));
    grid.appendChild(card);
  }
  root.appendChild(grid);

  const gdp = sectionTitle('The economy kept growing', 'GDP at current prices, 2015–2024. Growth rates are at constant prices.');
  gdp.appendChild(gdpBarChart(GDP_SERIES));
  gdp.appendChild(sourceLine('NBS Statistical Communiqué 2024; earlier years as first published by the NBS.'));
  root.appendChild(gdp);

  const split = el('div', 'two-col');
  const sec = sectionTitle('What the economy is made of', 'Value added by industry, 2024.');
  const donutWrap = el('div', 'donut-wrap');
  donutWrap.appendChild(sectorDonut(SECTORS));
  const legend = el('ul', 'legend');
  for (const s of SECTORS) {
    const li = el('li', null, `${s.name} — ${s.share}% of GDP (¥${s.value.toLocaleString('en-US')}bn, +${s.growth}%)`);
    legend.appendChild(li);
  }
  donutWrap.appendChild(legend);
  sec.appendChild(donutWrap);
  sec.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  split.appendChild(sec);

  const pop = sectionTitle('Fewer people, older population', 'Year-end population peaked in 2021 and has fallen for three straight years.');
  pop.appendChild(populationLineChart(POPULATION_SERIES));
  pop.appendChild(sourceLine('NBS Statistical Communiqué 2024; 2020 is the seventh census year.'));
  split.appendChild(pop);
  root.appendChild(split);

  const nav = sectionTitle('Explore the numbers', 'Each section below is a page of its own, reached from the menu above.');
  const links = el('div', 'explore-grid');
  const pages = [
    ['#/economy', 'Economy', 'GDP, industry, trade and investment'],
    ['#/population', 'Population', 'Age structure, births and deaths, cities'],
    ['#/provinces', 'Provinces', 'The twelve largest provincial economies'],
    ['#/prices', 'Prices & living', 'Income, spending, prices and money'],
    ['#/sources', 'Sources & notes', 'Where every figure comes from'],
  ];
  for (const [href, name, desc] of pages) {
    const a = el('a', 'explore-card', null);
    a.href = href;
    a.appendChild(el('h3', null, name));
    a.appendChild(el('p', null, desc));
    links.appendChild(a);
  }
  nav.appendChild(links);
  root.appendChild(nav);
  return root;
}

// ---- Economy ---------------------------------------------------------------
export function viewEconomy() {
  const root = el('div', 'view');
  root.appendChild(el('h1', 'page-title', 'Economy'));
  root.appendChild(el('p', 'lede', 'Output, industry, trade and investment in 2024. All figures are the NBS preliminary estimates published in February 2025.'));

  const gdp = sectionTitle('GDP: ¥134.91 trillion, +5.0%', 'At current prices, 2015–2024. The economy passed ¥130 trillion for the first time.');
  gdp.appendChild(gdpBarChart(GDP_SERIES));
  gdp.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  root.appendChild(gdp);

  const sec = sectionTitle('Industry shares of GDP', 'Services are more than half the economy; industry is a little over a third.');
  sec.appendChild(statTable(
    SECTORS.map((s) => [s.name, `¥${s.value.toLocaleString('en-US')} billion`, `${s.share}% · +${s.growth}%`]),
    'Industry', 'Value added', 'Share · growth',
  ));
  sec.appendChild(el('p', 'note', 'Final consumption drove GDP growth by 2.2 percentage points in 2024.'));
  sec.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  root.appendChild(sec);

  const two = el('div', 'two-col');
  const trade = sectionTitle('Trade', 'Goods and services crossing the border.');
  trade.appendChild(statTable(
    TRADE.map((t) => [t.label, t.value, t.change]),
    'Flow', 'Value', 'Change',
  ));
  trade.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  two.appendChild(trade);

  const cons = sectionTitle('Spending and investment', 'What households bought and what was built.');
  cons.appendChild(statTable(
    CONSUMPTION.map((t) => [t.label, t.value, t.change]),
    'Item', 'Value', 'Change',
  ));
  cons.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  two.appendChild(cons);
  root.appendChild(two);

  const ind = sectionTitle('Industry highlights', 'Records and fast movers in 2024.');
  ind.appendChild(statTable(
    INDUSTRY.map((t) => [t.label, t.value, t.change]),
    'Item', 'Value', 'Change',
  ));
  ind.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  root.appendChild(ind);
  return root;
}

// ---- Population ------------------------------------------------------------
export function viewPopulation() {
  const root = el('div', 'view');
  root.appendChild(el('h1', 'page-title', 'Population'));
  root.appendChild(el('p', 'lede', '1,408.28 million people at the end of 2024 — down 1.39 million on the year before, the third annual fall in a row.'));

  const trend = sectionTitle('Population, 2015–2024', 'Year-end resident population, million persons. The 2020 figure is the seventh national census.');
  trend.appendChild(populationLineChart(POPULATION_SERIES));
  trend.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  root.appendChild(trend);

  const two = el('div', 'two-col');
  const age = sectionTitle('Age structure', 'Who the population is, at the end of 2024.');
  age.appendChild(ageBars(AGE_GROUPS));
  age.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  two.appendChild(age);

  const vital = sectionTitle('Births and deaths', 'The natural decrease behind the falling total.');
  vital.appendChild(statTable(
    VITAL.map((v) => [v.label, v.value, v.rate]),
    'Measure', '2024', 'Detail',
  ));
  vital.appendChild(el('p', 'note', 'Births fell to 9.54 million while deaths rose to 10.93 million.'));
  vital.appendChild(sourceLine('NBS Statistical Communiqué 2024; life expectancy: National Health Commission.'));
  two.appendChild(vital);
  root.appendChild(two);

  const urb = sectionTitle('Cities', 'Two in three residents now live in urban areas.');
  urb.appendChild(statTable(
    URBAN.map((u) => [u.label, u.value, u.share]),
    'Measure', 'Value', 'Detail',
  ));
  urb.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  root.appendChild(urb);
  return root;
}

// ---- Provinces -------------------------------------------------------------
export function viewProvinces(state) {
  const root = el('div', 'view');
  root.appendChild(el('h1', 'page-title', 'Provinces'));
  root.appendChild(el('p', 'lede', 'The twelve largest provincial economies in 2024. Guangdong and Jiangsu together are bigger than the next two provinces combined. Search the table, or sort it by name, GDP or growth.'));

  const chart = sectionTitle('Provincial GDP, 2024', 'Billion yuan. Guangdong has led the provinces for 36 straight years.');
  chart.appendChild(provinceBars(PROVINCES));
  chart.appendChild(sourceLine('Provincial statistical communiqués, January–February 2025.'));
  root.appendChild(chart);

  const sec = sectionTitle('The twelve largest provincial economies', 'Type to filter; click a column heading to sort.');
  const controls = el('div', 'table-controls');
  const search = document.createElement('input');
  search.type = 'search';
  search.id = 'prov-search';
  search.placeholder = 'Search provinces…';
  search.setAttribute('aria-label', 'Search provinces');
  search.value = state.query || '';
  controls.appendChild(search);
  const count = el('p', 'count', '');
  controls.appendChild(count);
  sec.appendChild(controls);

  const table = el('table', 'data-table sortable');
  table.id = 'prov-table';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const cols = [
    { key: 'name', label: 'Province' },
    { key: 'gdp', label: 'GDP (¥ billion)' },
    { key: 'growth', label: 'Real growth' },
  ];
  for (const c of cols) {
    const th = document.createElement('th');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sort-btn';
    btn.dataset.key = c.key;
    btn.textContent = c.label + (state.sortKey === c.key ? (state.sortDir === 1 ? ' ▲' : ' ▼') : '');
    th.appendChild(btn);
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  tbody.id = 'prov-body';
  table.appendChild(tbody);
  sec.appendChild(table);
  sec.appendChild(el('p', 'note', 'Provincial GDP sums exceed national GDP: provincial and national accounts are compiled separately.'));
  sec.appendChild(sourceLine('Provincial bureaus of statistics, 2024 statistical communiqués.'));
  root.appendChild(sec);

  // Wire the controls after the view is in the document. Guard against the
  // user navigating away before this frame runs.
  requestAnimationFrame(() => {
    const body = document.getElementById('prov-body');
    const countEl = document.querySelector('.count');
    const searchEl = document.getElementById('prov-search');
    if (!body || !countEl || !searchEl) return;
    const render = () => {
      const q = (state.query || '').trim().toLowerCase();
      let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
      rows = [...rows].sort((a, b) => {
        const k = state.sortKey;
        const av = a[k];
        const bv = b[k];
        return (typeof av === 'string' ? av.localeCompare(bv) : av - bv) * state.sortDir;
      });
      body.innerHTML = '';
      for (const p of rows) {
        const tr = document.createElement('tr');
        for (const c of [p.name, `¥${p.gdp.toLocaleString('en-US')}`, `+${p.growth}%`]) {
          tr.appendChild(el('td', null, c));
        }
        body.appendChild(tr);
      }
      countEl.textContent = `${rows.length} of ${PROVINCES.length} provinces shown`;
    };
    searchEl.addEventListener('input', (e) => {
      state.query = e.target.value;
      render();
    });
    document.querySelectorAll('#prov-table .sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        if (state.sortKey === key) state.sortDir *= -1;
        else { state.sortKey = key; state.sortDir = key === 'name' ? 1 : -1; }
        document.querySelectorAll('#prov-table .sort-btn').forEach((b) => {
          const k = b.dataset.key;
          const label = { name: 'Province', gdp: 'GDP (¥ billion)', growth: 'Real growth' }[k];
          b.textContent = label + (state.sortKey === k ? (state.sortDir === 1 ? ' ▲' : ' ▼') : '');
        });
        render();
      });
    });
    render();
  });
  return root;
}

// ---- Prices & living -------------------------------------------------------
export function viewPrices() {
  const root = el('div', 'view');
  root.appendChild(el('h1', 'page-title', 'Prices & living'));
  root.appendChild(el('p', 'lede', 'What people earn, what things cost, and what money is worth — 2024.'));

  const inc = sectionTitle('Income', 'Disposable income per capita, 2024.');
  inc.appendChild(statTable([
    ['National', '¥41,314', '+5.3% nominal · +5.1% real'],
    ['Urban residents', '¥54,188', '+5.0% nominal · +4.6% real'],
    ['Rural residents', '¥23,119', '+6.6% nominal · +6.3% real'],
  ], 'Group', 'Per capita', 'Change'));
  inc.appendChild(el('p', 'note', 'Rural incomes grew faster than urban ones, narrowing the gap: the urban–rural income ratio fell to 2.34.'));
  inc.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  root.appendChild(inc);

  const two = el('div', 'two-col');
  const money = sectionTitle('Prices and money', 'Inflation was near flat; the money supply kept growing.');
  money.appendChild(statTable(
    MONEY.map((m) => [m.label, m.value, m.note]),
    'Measure', 'Value', 'Note',
  ));
  money.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  two.appendChild(money);

  const spend = sectionTitle('What households spent', 'Retail sales of consumer goods, 2024.');
  spend.appendChild(statTable(
    CONSUMPTION.slice(0, 5).map((t) => [t.label, t.value, t.change]),
    'Item', 'Value', 'Change',
  ));
  spend.appendChild(sourceLine('NBS Statistical Communiqué 2024.'));
  two.appendChild(spend);
  root.appendChild(two);
  return root;
}

// ---- Sources ---------------------------------------------------------------
export function viewSources() {
  const root = el('div', 'view');
  root.appendChild(el('h1', 'page-title', 'Sources & notes'));
  root.appendChild(el('p', 'lede', 'Every figure on this site comes from an official release. Nothing here is estimated by this site, and no figure is invented.'));

  const list = el('div', 'source-list');
  for (const s of SOURCES) {
    const item = el('article', 'source-item');
    item.appendChild(el('h3', null, s.title));
    item.appendChild(el('p', 'source-meta', `${s.date} · ${s.url}`));
    item.appendChild(el('p', null, s.covers));
    list.appendChild(item);
  }
  root.appendChild(list);

  const notes = sectionTitle('Reading the numbers', 'Five things to know before quoting a figure.');
  const ol = el('ol', 'notes-list');
  for (const n of NOTES) {
    const li = el('li', null, n);
    ol.appendChild(li);
  }
  notes.appendChild(ol);
  root.appendChild(notes);
  return root;
}
