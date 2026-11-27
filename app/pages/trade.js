import { release } from '../data/release.js';
import { goodsExports, goodsImports, partners, tradeSource } from '../data/trade.js';
import { barChart } from '../chart.js';

const views = {
  exports: { label: 'Goods exports', rows: goodsExports, color: '#b42318', blurb: `Exports were $${release.exports.toFixed(2)} billion, up ${release.exportChange}% from 2023.` },
  imports: { label: 'Goods imports', rows: goodsImports, color: '#1e3a5f', blurb: `Imports were $${release.imports.toFixed(2)} billion, up ${release.importChange}% from 2023.` },
  partners: { label: 'Two-way trade', rows: partners, color: '#1d6b43', blurb: `China is the largest partner: $144.3 billion of imports and $60.6 billion of exports. The merchandise surplus was $${release.surplus.toFixed(2)} billion.` },
};

export function render(root) {
  let pick = 'exports';

  const draw = () => {
    const view = views[pick];
    root.innerHTML = `<h1>Trade</h1>
      <p class="lede">Merchandise in 2024. Choose exports, imports, or the largest partners. Values are billion US dollars.</p>
      <div class="statgrid">
        <article class="card"><p class="kicker">Exports</p><p class="figure">$${release.exports.toFixed(0)}bn</p><p class="caption">+${release.exportChange}% from 2023</p></article>
        <article class="card"><p class="kicker">Imports</p><p class="figure">$${release.imports.toFixed(0)}bn</p><p class="caption">+${release.importChange}% from 2023</p></article>
        <article class="card"><p class="kicker">Surplus</p><p class="figure">$${release.surplus.toFixed(1)}bn</p><p class="caption">FDI disbursed $${release.fdiDone.toFixed(2)}bn</p></article>
      </div>
      <div class="toggles" role="group">
        <button type="button" data-pick="exports" aria-pressed="${pick === 'exports'}">Exports</button>
        <button type="button" data-pick="imports" aria-pressed="${pick === 'imports'}">Imports</button>
        <button type="button" data-pick="partners" aria-pressed="${pick === 'partners'}">Partners</button>
      </div>
      <h2 id="trade-title">${view.label}</h2>
      <div id="chart"></div>
      <p class="readout" id="blurb"></p>
      <p class="src">${tradeSource} Registered FDI was $${release.fdiPledged.toFixed(2)} billion and disbursed FDI was $${release.fdiDone.toFixed(2)} billion, up 9.4%.</p>`;
    root.querySelector('#chart').innerHTML = barChart(view.rows, view.color, { suffix: 'bn', label: `${view.label}, billion US dollars` });
    root.querySelector('#blurb').textContent = view.blurb;
    root.querySelectorAll('.toggles button').forEach((button) => {
      button.addEventListener('click', () => {
        pick = button.dataset.pick;
        draw();
      });
    });
  };

  draw();
}
