import { getYear, setYear } from '../state.js';
import { prices, jobless } from '../data/national.js';
import { release } from '../data/release.js';
import { lineChart } from '../chart.js';
import { group } from '../format.js';
import { yearField, bindYear, toggles, bindToggles, seriesTable, readout, sourceLine } from '../ui.js';

const choices = [
  { id: 'prices', label: 'Inflation', series: prices },
  { id: 'jobless', label: 'Unemployment', series: jobless },
];

export function render(root) {
  let pick = 'prices';
  root.innerHTML = `<h1>Prices and work</h1>
    <p class="lede">Consumer prices and the share of the labour force without work. The labour figure is an ILO estimate, not a count of job vacancies.</p>
    <div class="statgrid">
      <article class="card"><p class="kicker">CPI, 2024</p><p class="figure">+${release.cpi.toFixed(2)}%</p><p class="caption">National Statistics Office. Core ${release.core.toFixed(2)}%.</p></article>
      <article class="card"><p class="kicker">Output a worker, 2024</p><p class="figure">$${group(release.productivityUsd)}</p><p class="caption">Labour productivity, current US dollars.</p></article>
      <article class="card"><p class="kicker">Trained workers, 2024</p><p class="figure">${release.trained}%</p><p class="caption">Workers with a degree or certificate.</p></article>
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
