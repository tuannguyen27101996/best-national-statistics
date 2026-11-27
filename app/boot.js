const pages = {
  '': { label: 'Overview', title: 'Overview', load: () => import('./pages/overview.js') },
  people: { label: 'People', title: 'People', load: () => import('./pages/people.js') },
  economy: { label: 'Economy', title: 'Economy', load: () => import('./pages/economy.js') },
  prices: { label: 'Prices', title: 'Prices and work', load: () => import('./pages/prices.js') },
  living: { label: 'Living', title: 'Living', load: () => import('./pages/living.js') },
  trade: { label: 'Trade', title: 'Trade', load: () => import('./pages/trade.js') },
  notes: { label: 'Notes', title: 'Notes', load: () => import('./pages/notes.js') },
};

function routeKey() {
  const raw = location.hash.replace(/^#\/?/, '').split('?')[0];
  return Object.prototype.hasOwnProperty.call(pages, raw) ? raw : '';
}

function paintNav(key) {
  const nav = document.querySelector('#nav');
  nav.innerHTML = Object.entries(pages).map(([id, page]) => {
    const href = id ? `#/${id}` : '#/';
    const current = id === key ? ' aria-current="page"' : '';
    return `<a href="${href}"${current}>${page.label}</a>`;
  }).join('');
}

async function show() {
  const key = routeKey();
  if (location.hash.replace(/^#\/?/, '').split('?')[0] !== key) {
    location.hash = '#/';
    return;
  }
  const page = pages[key];
  paintNav(key);
  document.title = `${page.title} — Lantern`;
  const module = await page.load();
  module.render(document.querySelector('#content'));
}

window.addEventListener('hashchange', show);
show();
