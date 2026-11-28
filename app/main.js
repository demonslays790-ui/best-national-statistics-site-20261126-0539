// Bangladesh National Statistics Portal — hash router and control wiring.
// Routes: #/ overview · #/population · #/economy · #/health · #/education
//         #/divisions (with live filter/search/sort state) · #/data
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { overview, population, economy, health, education, divisions, dataPage, missing } from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));

// Filter/search/sort state for the divisions explorer, kept across renders.
const divState = { division: 'All', q: '', sort: 'pop-desc' };

const routes = {
  '': overview,
  population,
  economy,
  health,
  education,
  divisions: () => divisions(divState),
  data: dataPage,
};

function bindDivisions() {
  const filter = document.getElementById('div-filter');
  const search = document.getElementById('dist-search');
  const sort = document.getElementById('dist-sort');
  const reset = document.getElementById('dist-reset');
  if (filter) filter.addEventListener('change', () => { divState.division = filter.value; render(); });
  if (search) search.addEventListener('input', () => { divState.q = search.value; render(); });
  if (sort) sort.addEventListener('change', () => { divState.sort = sort.value; render(); });
  if (reset) reset.addEventListener('click', () => { divState.division = 'All'; divState.q = ''; divState.sort = 'pop-desc'; render(); });
  document.querySelectorAll('.div-card').forEach((card) => {
    card.addEventListener('click', () => {
      const name = card.getAttribute('data-div');
      divState.division = divState.division === name ? 'All' : name;
      render();
      const table = document.querySelector('.controls');
      if (table) table.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  // Keep the caret where the user was typing while the table re-renders live.
  if (search && document.activeElement === search) {
    const pos = search.value.length;
    search.focus();
    search.setSelectionRange(pos, pos);
  }
}

function render() {
  window.__shotReady = false;
  const route = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
  const view = routes[route] || missing;
  document.title = `${route ? route.charAt(0).toUpperCase() + route.slice(1) : 'Overview'} | Bangladesh National Statistics Portal`;
  app.innerHTML = view();
  navLinks.forEach((a) => {
    const r = a.getAttribute('href').replace(/^#\/?/, '').split('/')[0];
    a.classList.toggle('active', r === route);
    if (r === route) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (route === 'divisions') bindDivisions();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
