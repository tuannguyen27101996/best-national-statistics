import { decade } from '../data/national.js';
import { tradeSource } from '../data/trade.js';

export function render(root) {
  const rows = decade.map((series) => `<dt>${series.label}</dt><dd>${series.source} Unit: ${series.unit}. Years ${series.years[0]}–${series.years[series.years.length - 1]}.</dd>`).join('');
  root.innerHTML = `<h1>Notes</h1>
    <p class="lede">Every figure on Lantern is a published number. The national release and the World Bank series are shown side by side when they measure the same year in different ways.</p>
    <dl class="notes">
      <dt>Census and mid-year population</dt>
      <dd>The 1 April 2024 census count is 101,112,656. The World Bank mid-year estimate for 2024 is 100,987,686. Both are on the People page. They answer different questions.</dd>
      <dt>Growth in 2024</dt>
      <dd>The National Statistics Office put GDP growth at 7.09 percent. The World Bank series, used on the chart, is 7.04 percent. Lantern does not average them.</dd>
      <dt>Prices</dt>
      <dd>The national CPI for 2024 is 3.63 percent and core inflation is 2.71 percent. The chart uses the World Bank consumer-price series, 3.62 percent in 2024.</dd>
      <dt>Unemployment</dt>
      <dd>The line is an International Labour Organization modelled estimate. It is not a vacancy count and it is not labelled as the labour-force survey rate.</dd>
      <dt>Trade</dt>
      <dd>${tradeSource} The bars are the largest goods lines and partners named in that release, not the whole tariff book.</dd>
      <dt>What is not here</dt>
      <dd>Provincial totals, a map, and quarterly GDP are left out. Lantern only charts a figure when the year and the publisher are both in hand.</dd>
      ${rows}
      <dt>How the pages work</dt>
      <dd>Links in the bar open each section. Year controls highlight a year in that page’s series. The buttons switch which series or which trade flow is drawn. Nothing is loaded from another site.</dd>
    </dl>`;
}
