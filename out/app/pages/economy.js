import { getYear, setYear } from '../state.js';
import { growth, gdp, income } from '../data/national.js';
import { release } from '../data/release.js';
import { lineChart } from '../chart.js';
import { group } from '../format.js';
import { yearField, bindYear, toggles, bindToggles, seriesTable, readout, sourceLine } from '../ui.js';

const choices = [
  { id: 'growth', label: 'Growth', series: growth },
  { id: 'gdp', label: 'Size', series: gdp },
  { id: 'income', label: 'Income', series: income },
];

export function render(root) {
  let pick = 'growth';
  root.innerHTML = `<h1>Economy</h1>
    <p class="lede">Three ways to read the same decade: the pace of growth, the size of GDP, and GDP per person.</p>
    <div class="statgrid">
      <article class="card"><p class="kicker">National growth, 2024</p><p class="figure">${release.gdpGrowth.toFixed(2)}%</p><p class="caption">National Statistics Office. The World Bank series says 7.04%.</p></article>
      <article class="card"><p class="kicker">Income a person, 2024</p><p class="figure">$${group(release.incomeUsd)}</p><p class="caption">National Statistics Office. World Bank: $4,717.</p></article>
      <article class="card"><p class="kicker">Dong GDP, 2024</p><p class="figure">${group(release.gdpVndTrillion)}</p><p class="caption">Trillion dong, current prices.</p></article>
    </div>
    ${toggles(choices, pick)}
    ${yearField(getYear())}
    <div class="chart-row">
      <div id="chart"></div>
      <div id="table"></div>
    </div>
    <p class="readout" id="readout"></p>
    <div id="source"></div>`;

  const paint = () => {
    const series = choices.find((item) => item.id === pick).series;
    const year = getYear();
    root.querySelector('#year-out').textContent = String(year);
    root.querySelector('#chart').innerHTML = lineChart(series, year);
    root.querySelector('#table').innerHTML = seriesTable(series, year);
    root.querySelector('#readout').textContent = readout(series, year);
    root.querySelector('#source').innerHTML = sourceLine(series.source);
    root.querySelectorAll('.toggles button').forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.pick === pick ? 'true' : 'false');
    });
  };

  bindToggles(root, (next) => { pick = next; paint(); });
  bindYear(root, (next) => { setYear(next); paint(); });
  paint();
}
