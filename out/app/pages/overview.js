import { getYear, setYear } from '../state.js';
import { growth, gdp, population } from '../data/national.js';
import { release } from '../data/release.js';
import { lineChart } from '../chart.js';
import { group, billions, at } from '../format.js';
import { yearField, bindYear, readout } from '../ui.js';

function releaseCard(kicker, figure, caption, extra) {
  const kind = extra ? ` ${extra}` : '';
  return `<article class="card${kind}"><p class="kicker">${kicker}</p><p class="figure">${figure}</p><p class="caption">${caption}</p></article>`;
}

export function render(root) {
  root.innerHTML = `<h1>Overview</h1>
    <p class="lede">The 2024 national release, then a comparable decade from the World Bank. Move the year control to highlight another year on the chart.</p>
    <section class="release" id="release" aria-label="2024 national release">
      ${releaseCard('People, 1 April 2024', group(release.censusPeople), 'National Statistics Office census count', 'hero-card')}
      ${releaseCard('GDP growth, 2024', `${release.gdpGrowth.toFixed(2)}%`, 'National Statistics Office')}
      ${releaseCard('GDP, 2024', `$${release.gdpUsdBillion} billion`, `${group(release.gdpVndTrillion)} trillion dong`)}
    </section>
    <section class="statgrid" aria-label="More from the 2024 release">
      ${releaseCard('Prices', `+${release.cpi.toFixed(2)}%`, `Core inflation ${release.core.toFixed(2)}%`)}
      ${releaseCard('Life expectancy', `${release.lifeYears.toFixed(1)}`, `Women ${release.lifeWomen.toFixed(1)} · men ${release.lifeMen.toFixed(1)}`)}
      ${releaseCard('Trade surplus', `$${release.surplus.toFixed(1)} billion`, 'Merchandise, 2024')}
    </section>
    <section class="panel" id="growth-panel">
      <h2>GDP growth, 2015–2024</h2>
      ${yearField(getYear())}
      <p class="readout" id="readout"></p>
      <div id="chart"></div>
      <p class="src" id="source"></p>
    </section>`;

  const paint = () => {
    const year = getYear();
    root.querySelector('#year-out').textContent = String(year);
    root.querySelector('#chart').innerHTML = lineChart(growth, year, true);
    const income = billions(at(gdp, year));
    const people = group(at(population, year));
    root.querySelector('#readout').textContent = `${readout(growth, year)} GDP was ${income}. Mid-year population was ${people}.`;
    root.querySelector('#source').textContent = `${growth.source} The 2024 national release put growth at ${release.gdpGrowth.toFixed(2)} percent, close to this series.`;
  };
  bindYear(root, (year) => {
    setYear(year);
    paint();
  });
  paint();
}
