import { at, formatValue, priorDifference, signedPoints } from './format.js';

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export function yearField(year) {
  return `<label class="year" id="year-control">Highlight a year
    <input id="year" type="range" min="2015" max="2024" step="1" value="${year}">
    <output id="year-out">${year}</output>
  </label>`;
}

export function bindYear(root, onYear) {
  const input = root.querySelector('#year');
  input.addEventListener('input', () => onYear(Number(input.value)));
}

export function toggles(options, current) {
  const buttons = options.map((option) => {
    const pressed = option.id === current ? 'true' : 'false';
    return `<button type="button" data-pick="${option.id}" aria-pressed="${pressed}">${escapeText(option.label)}</button>`;
  }).join('');
  return `<div class="toggles" role="group">${buttons}</div>`;
}

export function bindToggles(root, onPick) {
  root.querySelectorAll('.toggles button').forEach((button) => {
    button.addEventListener('click', () => onPick(button.dataset.pick));
  });
}

export function seriesTable(series, year) {
  const rows = series.years.map((item, index) => {
    const mark = item === year ? ' class="on"' : '';
    return `<tr${mark}><th scope="row">${item}</th><td>${formatValue(series, series.values[index])}</td></tr>`;
  }).join('');
  return `<table class="figures"><caption>${escapeText(series.label)}</caption>
    <thead><tr><th scope="col">Year</th><th scope="col">${escapeText(series.unit)}</th></tr></thead>
    <tbody>${rows}</tbody></table>`;
}

export function readout(series, year) {
  const value = formatValue(series, at(series, year));
  const gap = priorDifference(series, year);
  if (gap == null) return `${year}: ${value}.`;
  const digits = series.kind === 'percent' ? series.digits : 0;
  let moved;
  if (series.kind === 'percent') moved = `${signedPoints(gap, digits)} points from ${year - 1}`;
  else if (series.kind === 'years') moved = `${signedPoints(gap, series.digits)} years from ${year - 1}`;
  else if (series.kind === 'people') moved = `${signedPoints(gap / 1e6, 2)} million people from ${year - 1}`;
  else if (series.kind === 'dollars') moved = `${signedPoints(gap / 1e9, 1)} billion dollars from ${year - 1}`;
  else moved = `${signedPoints(gap, 0)} dollars a person from ${year - 1}`;
  return `${year}: ${value}, ${moved}.`;
}

export function sourceLine(text) {
  return `<p class="src">${escapeText(text)}</p>`;
}
