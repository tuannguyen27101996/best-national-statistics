export function group(value) {
  return Math.round(value).toLocaleString('en-US');
}

export function at(series, year) {
  const index = series.years.indexOf(year);
  return index < 0 ? null : series.values[index];
}

export function priorDifference(series, year) {
  const index = series.years.indexOf(year);
  if (index <= 0) return null;
  return series.values[index] - series.values[index - 1];
}

export function priorPercent(series, year) {
  const index = series.years.indexOf(year);
  if (index <= 0) return null;
  const previous = series.values[index - 1];
  if (!previous) return null;
  return ((series.values[index] - previous) / previous) * 100;
}

export function billions(dollars) {
  return `$${(dollars / 1e9).toFixed(1)} billion`;
}

export function signedPoints(value, digits) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(digits)}`;
}

export function formatValue(series, value) {
  if (value == null) return '—';
  if (series.kind === 'people') return group(value);
  if (series.kind === 'dollars') return billions(value);
  if (series.kind === 'usd') return `$${group(value)}`;
  if (series.kind === 'years') return `${value.toFixed(series.digits)} years`;
  return `${value.toFixed(series.digits)}%`;
}
