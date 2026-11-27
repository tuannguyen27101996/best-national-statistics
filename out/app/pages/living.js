import { release } from '../data/release.js';
import { barChart } from '../chart.js';

const levels = [
  { id: 'primary', name: 'Primary, correct age', usd: release.schoolPrimary, change: null },
  { id: 'lower', name: 'Lower secondary, correct age', usd: release.schoolLower, change: null },
  { id: 'upper', name: 'Upper secondary, correct age', usd: release.schoolUpper, change: null },
];

const notes = {
  primary: '98.3 percent of primary-age children were in the right grade in 2024. Primary schooling is effectively universal.',
  lower: '95.2 percent of lower-secondary-age children were in the right grade. The gap with primary is small.',
  upper: '79.4 percent of upper-secondary-age children were in the right grade. Among people 15 and older, 40 percent had finished upper secondary or more.',
};

export function render(root) {
  let pick = 'upper';

  const draw = () => {
    root.innerHTML = `<h1>Living</h1>
      <p class="lede">Schooling and the household, from the 2024 census and the living-standards survey. Bars are percents, not dollars.</p>
      <div class="toggles" role="group" id="levels">
        <button type="button" data-pick="primary" aria-pressed="${pick === 'primary'}">Primary</button>
        <button type="button" data-pick="lower" aria-pressed="${pick === 'lower'}">Lower secondary</button>
        <button type="button" data-pick="upper" aria-pressed="${pick === 'upper'}">Upper secondary</button>
      </div>
      <div id="chart"></div>
      <p class="readout" id="note"></p>
      <div class="facts">
        <article class="card"><p class="kicker">Years in school</p><p class="figure">${release.schoolingYears.toFixed(1)}</p><p class="caption">Mean years of schooling, 2024 census.</p></article>
        <article class="card"><p class="kicker">People in a household</p><p class="figure">${release.household.toFixed(1)}</p><p class="caption">Average household size, living-standards survey 2024.</p></article>
        <article class="card"><p class="kicker">Dependency ratio</p><p class="figure">${release.dependency.toFixed(2)}</p><p class="caption">Dependants per person of working age. It was 0.73 in 2023.</p></article>
        <article class="card"><p class="kicker">Urban and rural</p><p class="figure">${release.dependencyUrban.toFixed(2)}<span class="quiet"> / ${release.dependencyRural.toFixed(2)}</span></p><p class="caption">Urban dependency, then rural. Rural households support more dependants.</p></article>
      </div>
      <p class="src">Correct-age enrolment, mean years and the 40 percent finishing upper secondary: National Statistics Office mid-term survey, 2024. Household size and dependency: household living standards survey 2024.</p>`;
    root.querySelector('#chart').innerHTML = barChart(levels, '#1e3a5f', { suffix: '%', label: 'Correct-age enrolment, percent' });
    root.querySelector('#note').textContent = notes[pick];
    root.querySelectorAll('#levels button').forEach((button) => {
      button.addEventListener('click', () => {
        pick = button.dataset.pick;
        draw();
      });
    });
  };

  draw();
}
