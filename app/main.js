// DealHound — a working deal finder, no network at runtime.
// Routes: #/ the board, with search + category/store/discount filters and sorting;
// #/deal/<id> one deal, with its verdict and the evidence behind it.
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { deals, CHECKED_AT } from './data.js';
import { card, deal, list, missing, whenChecked } from './views.js';

const app = document.getElementById('app');
const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

const state = { q: '', cat: '', store: '', disc: 0, sort: 'discount' };

function filtered() {
  const q = state.q.trim().toLowerCase();
  const pct = (d) => Math.round((1 - d.price / d.was) * 100); // rounded, so the filter matches the % shown on the cards
  let shown = deals.filter(
    (d) =>
      (state.cat === '' || d.category === state.cat) &&
      (state.store === '' || d.store === state.store) &&
      (state.disc === 0 || pct(d) >= state.disc) &&
      (q === '' || `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)),
  );
  if (state.sort === 'discount') shown = [...shown].sort((a, b) => pct(b) - pct(a));
  else if (state.sort === 'saving') shown = [...shown].sort((a, b) => b.was - b.price - (a.was - a.price));
  else if (state.sort === 'price-asc') shown = [...shown].sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') shown = [...shown].sort((a, b) => b.price - a.price);
  return shown;
}

function renderGrid() {
  const shown = filtered();
  const grid = document.getElementById('grid');
  const count = document.getElementById('count');
  if (!grid) return;
  grid.innerHTML = shown.length === 0 ? '<p class="empty">No deal matches — try clearing a filter.</p>' : shown.map(card).join('');
  count.textContent =
    shown.length === deals.length
      ? `Showing all ${deals.length} deals — every price checked ${whenChecked(CHECKED_AT)}.`
      : `Showing ${shown.length} of ${deals.length} deals.`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealHound`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'DealHound — Real Black Friday deals, checked today';
    app.innerHTML = list(deals, { ...state, categories, stores });
    const q = document.getElementById('q');
    const cat = document.getElementById('f-cat');
    const store = document.getElementById('f-store');
    const disc = document.getElementById('f-disc');
    const sort = document.getElementById('f-sort');
    q.addEventListener('input', () => {
      state.q = q.value;
      renderGrid();
    });
    cat.addEventListener('change', () => {
      state.cat = cat.value;
      renderGrid();
    });
    store.addEventListener('change', () => {
      state.store = store.value;
      renderGrid();
    });
    disc.addEventListener('change', () => {
      state.disc = Number(disc.value);
      renderGrid();
    });
    sort.addEventListener('change', () => {
      state.sort = sort.value;
      renderGrid();
    });
    renderGrid();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
