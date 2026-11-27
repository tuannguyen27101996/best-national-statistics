function escapeText(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function domain(series) {
  const min = Math.min(...series.values);
  const max = Math.max(...series.values);
  if (series.fromZero) {
    const floor = Math.min(0, min);
    const span = max - floor || 1;
    return { low: floor, high: max + span * 0.14, truncated: false };
  }
  const span = max - min || 1;
  return { low: min - span * 0.22, high: max + span * 0.22, truncated: true };
}

function tickLabel(series, value) {
  if (series.kind === 'people') return `${(value / 1e6).toFixed(0)}m`;
  if (series.kind === 'dollars') return `${(value / 1e9).toFixed(0)}`;
  if (series.kind === 'usd') return `$${Math.round(value / 100) * 100}`;
  return value.toFixed(series.digits > 1 ? 1 : 0);
}

export function lineChart(series, year, wide = false) {
  const width = wide ? 1080 : 640;
  const height = wide ? 200 : 208;
  const pad = { l: 52, r: wide ? 40 : 22, t: 16, b: 28 };
  const { low, high } = domain(series);
  const xAt = (index) => pad.l + (index * (width - pad.l - pad.r)) / (series.years.length - 1);
  const yAt = (value) => pad.t + ((high - value) * (height - pad.t - pad.b)) / (high - low);
  const points = series.values.map((value, index) => `${xAt(index).toFixed(1)},${yAt(value).toFixed(1)}`).join(' ');
  const chosen = series.years.indexOf(year);
  const grids = [0, 1, 2].map((step) => {
    const value = low + ((high - low) * step) / 2;
    const y = yAt(value);
    return `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${width - pad.r}" y2="${y.toFixed(1)}" class="grid"/>
      <text x="${pad.l - 6}" y="${(y + 4).toFixed(1)}" class="tick">${tickLabel(series, value)}</text>`;
  }).join('');
  const labels = series.years.map((item, index) => {
    if (index !== 0 && index !== series.years.length - 1 && item !== year) return '';
    return `<text x="${xAt(index).toFixed(1)}" y="${height - 8}" class="tick year">${item}</text>`;
  }).join('');
  const dot = chosen < 0 ? '' : `<line class="guide" x1="${xAt(chosen).toFixed(1)}" y1="${pad.t}" x2="${xAt(chosen).toFixed(1)}" y2="${height - pad.b}"/>
    <circle cx="${xAt(chosen).toFixed(1)}" cy="${yAt(series.values[chosen]).toFixed(1)}" r="5" class="dot"/>`;
  const shape = wide ? 'plot wide' : 'plot';
  return `<svg class="${shape}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeText(series.label)}, ${escapeText(series.unit)}">
    ${grids}
    <polyline points="${points}" class="line"/>
    ${dot}${labels}
  </svg>`;
}

export function barChart(rows, color, options = {}) {
  const suffix = options.suffix ?? '';
  const digits = options.digits ?? 1;
  const label = options.label ?? 'Ranked values in billion US dollars';
  const width = 640;
  const rowH = 36;
  const height = rows.length * rowH + 8;
  const labelW = 210;
  const valueW = 120;
  const max = Math.max(...rows.map((row) => row.usd));
  const bars = rows.map((row, index) => {
    const y = 8 + index * rowH;
    const span = width - labelW - valueW - 12;
    const bar = Math.max(2, (row.usd / max) * span);
    const change = row.change == null ? '' : ` <tspan class="change">${row.change > 0 ? '+' : ''}${row.change.toFixed(1)}%</tspan>`;
    return `<text x="0" y="${y + 18}" class="bar-label">${escapeText(row.name)}</text>
      <rect x="${labelW}" y="${y + 6}" width="${bar.toFixed(1)}" height="16" rx="2" fill="${color}"/>
      <text x="${width}" y="${y + 18}" class="bar-value">${row.usd.toFixed(digits)}${suffix}${change}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeText(label)}">${bars}</svg>`;
}
