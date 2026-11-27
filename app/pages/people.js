import { getYear, setYear } from '../state.js';
import { population, urban, life } from '../data/national.js';
import { release } from '../data/release.js';
import { lineChart } from '../chart.js';
import { at, formatValue, group } from '../format.js';
import { yearField, bindYear, toggles, bindToggles, seriesTable, readout, sourceLine } from '../ui.js';

const choices = [
  { id: 'population', label: 'Population', series: population },
  { id: 'urban', label: 'Urban share', series: urban },
  { id: 'life', label: 'Longevity', series: life },
];

function chosen(pick) {
  return choices.find((item) => item.id === pick).series;
}

export function render(root) {
  let pick = 'population';
  root.innerHTML = `<h1>People</h1>
    <p class="lede">How many people, where they live, and how long they live. The census count and the mid-year estimate are different measurements.</p>
    <p class="kicker" id="hero-kicker">Highlighted year</p>
    <p class="figure" id="hero"></p>
    <p class="caption" id="hero-note"></p>
    ${toggles(choices, pick)}
    ${yearField(getYear())}
    <div id="chart"></div>
    <p class="readout" id="readout"></p>
    <div class="split">
      <article class="card"><p class="kicker">Women, 2024</p><p class="figure">${release.lifeWomen.toFixed(1)}</p><p class="caption">Years of life expectancy. National Statistics Office.</p></article>
      <article class="card"><p class="kicker">Men, 2024</p><p class="figure">${release.lifeMen.toFixed(1)}</p><p class="caption">Census count on 1 April 2024: ${group(release.censusPeople)}.</p></article>
    </div>
    <div id="table"></div>
    <div id="source"></div>`;

  const paint = () => {
    const series = chosen(pick);
    const year = getYear();
    root.querySelector('#year-out').textContent = String(year);
    root.querySelector('#hero').textContent = formatValue(series, at(series, year));
    root.querySelector('#hero-note').textContent = series.unit;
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
