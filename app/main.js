// China in Numbers — router and boot code.
// Hash routes: #/ overview, #/economy, #/population, #/provinces,
// #/prices, #/sources. No network requests: everything is local.

import { viewOverview, viewEconomy, viewPopulation, viewProvinces, viewPrices, viewSources } from './views.js';

const NAV = [
  ['#/', 'Overview'],
  ['#/economy', 'Economy'],
  ['#/population', 'Population'],
  ['#/provinces', 'Provinces'],
  ['#/prices', 'Prices & living'],
  ['#/sources', 'Sources'],
];

const ROUTES = {
  '/': viewOverview,
  '/economy': viewEconomy,
  '/population': viewPopulation,
  '/provinces': () => viewProvinces(provState),
  '/prices': viewPrices,
  '/sources': viewSources,
};

// The provinces table keeps its search and sort while you stay on the page.
const provState = { query: '', sortKey: 'gdp', sortDir: -1 };

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  return ROUTES[path] ? path : '/';
}

const TITLES = {
  '/': 'China in Numbers — National Statistics 2024',
  '/economy': 'Economy — China in Numbers',
  '/population': 'Population — China in Numbers',
  '/provinces': 'Provinces — China in Numbers',
  '/prices': 'Prices & living — China in Numbers',
  '/sources': 'Sources & notes — China in Numbers',
};

function render() {
  const path = currentRoute();
  document.title = TITLES[path];
  const main = document.getElementById('app');
  main.innerHTML = '';
  main.appendChild(ROUTES[path]());
  document.querySelectorAll('.site-nav a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === '#' + path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

function buildNav() {
  const nav = document.querySelector('.site-nav');
  nav.innerHTML = '';
  for (const [href, label] of NAV) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    nav.appendChild(a);
  }
}

buildNav();
window.addEventListener('hashchange', render);
render();
