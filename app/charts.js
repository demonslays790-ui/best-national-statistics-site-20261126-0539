// Small inline-SVG chart builders. Every chart is drawn from the data in data.js with
// plain arithmetic — no chart library, no network, no canvas. Each builder returns an
// SVG string with a <title> for accessibility and a caption line underneath.

const GREEN = '#0b5d3b';
const GREEN_LIGHT = '#2e8b62';
const RED = '#c0392b';
const SAND = '#e9e2d2';
const INK = '#1c2b23';
const MUTED = '#5d6b62';

function fmt(n) {
  return Number(n).toLocaleString('en-US');
}

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet"><title>${label}</title>`;
}

// Line chart with labelled points. points: [{x: label, y: number}], yLabel shown on the axis.
export function lineChart(points, opts) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 52, padR = 14, padT = 18, padB = 34;
  const vals = points.map((p) => p.y);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const lo = Math.floor((min - (max - min) * 0.15) * 10) / 10;
  const hi = Math.ceil((max + (max - min) * 0.1) * 10) / 10;
  const x = (i) => padL + ((w - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (hi - v)) / (hi - lo);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = lo + (hi - lo) * f;
    const yy = y(v);
    return `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e3ddd0" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(Math.round(v * 10) / 10)}</text>`;
  }).join('');
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${h - padB} L${x(0).toFixed(1)},${h - padB} Z`;
  const dots = points.map((p, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="3.5" fill="#fff" stroke="${GREEN}" stroke-width="2.5"/>`
    + `<text x="${x(i).toFixed(1)}" y="${y(p.y).toFixed(1) - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${p.y}</text>`).join('');
  const labels = points.map((p, i) =>
    `<text x="${x(i).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.x}</text>`).join('');
  return svgOpen(w, h, opts.label || 'Line chart')
    + grid
    + `<path d="${area}" fill="${GREEN}" fill-opacity="0.08"/>`
    + `<path d="${path}" fill="none" stroke="${GREEN}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + labels + '</svg>';
}

// Vertical bar chart. bars: [{x: label, y: number, note?}]
export function barChart(bars, opts) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 52, padR = 14, padT = 26, padB = 34;
  const max = Math.max(...bars.map((b) => b.y)) * 1.12;
  const slot = (w - padL - padR) / bars.length;
  const bw = Math.min(56, slot * 0.62);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / max;
  const grid = [0, 0.5, 1].map((f) => {
    const v = max * f;
    const yy = y(v);
    return `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e3ddd0" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(Math.round(v))}</text>`;
  }).join('');
  const rects = bars.map((b, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(b.y);
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${(h - padB - top).toFixed(1)}" rx="3" fill="${b.color || GREEN}"/>`
      + `<text x="${cx.toFixed(1)}" y="${(top - 7).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${b.y}</text>`
      + `<text x="${cx.toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${b.x}</text>`;
  }).join('');
  return svgOpen(w, h, opts.label || 'Bar chart') + grid + rects + '</svg>';
}

// Donut chart with a centre label and a legend list beside it (legend is HTML in views.js).
export function donutChart(parts, opts) {
  const size = opts.size || 240;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  const total = parts.reduce((s, p) => s + p.share, 0);
  const colors = ['#0b5d3b', '#2e8b62', '#c9a227', '#7a9e8a', '#c0392b', '#8a6d3b'];
  let acc = 0;
  const arcs = parts.map((p, i) => {
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    acc += p.share;
    const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${p.name}: ${p.share}%</title></path>`;
  }).join('');
  return svgOpen(size, size, opts.label || 'Donut chart')
    + arcs
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${opts.centre || ''}</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${MUTED}">${opts.centreSub || ''}</text>`
    + '</svg>';
}

// Horizontal bar list: [{label, value, max, display}]
export function hbarList(rows, opts) {
  const max = opts.max || Math.max(...rows.map((r) => r.value));
  return rows.map((r) => {
    const pct = Math.max(1.5, (r.value / max) * 100);
    return `<div class="hbar-row"><div class="hbar-label">${r.label}</div>`
      + `<div class="hbar-track"><div class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${r.color || GREEN}"></div></div>`
      + `<div class="hbar-value">${r.display}</div></div>`;
  }).join('');
}

// Population pyramid: rows [{band, male, female}] as percent of total population.
export function pyramid(rows, opts) {
  const w = opts.width || 640;
  const rowH = 20;
  const h = rows.length * rowH + 46;
  const mid = w / 2;
  const max = Math.max(...rows.map((r) => Math.max(r.male, r.female))) * 1.15;
  const half = mid - 56;
  const scale = (v) => (v / max) * half;
  const head = `<text x="${mid - 8}" y="18" text-anchor="end" font-size="11" font-weight="700" fill="${INK}">Male %</text>`
    + `<text x="${mid + 8}" y="18" font-size="11" font-weight="700" fill="${INK}">Female %</text>`;
  const body = rows.map((r, i) => {
    const y = 28 + i * rowH;
    return `<rect x="${(mid - scale(r.male)).toFixed(1)}" y="${y}" width="${scale(r.male).toFixed(1)}" height="15" fill="${GREEN}"><title>Male ${r.band}: ${r.male}%</title></rect>`
      + `<rect x="${mid}" y="${y}" width="${scale(r.female).toFixed(1)}" height="15" fill="${GREEN_LIGHT}"><title>Female ${r.band}: ${r.female}%</title></rect>`
      + `<text x="${mid}" y="${y + 12}" text-anchor="middle" font-size="10.5" fill="${MUTED}">${r.band}</text>`
      + (i % 4 === 0 ? `<text x="${mid - scale(r.male) - 6}" y="${y + 12}" text-anchor="end" font-size="10.5" fill="${INK}">${r.male}%</text><text x="${mid + scale(r.female) + 6}" y="${y + 12}" font-size="10.5" fill="${INK}">${r.female}%</text>` : '');
  }).join('');
  return svgOpen(w, h, opts.label || 'Population pyramid') + head + body + '</svg>';
}

// Grouped bars: two series side by side per category.
export function groupedBars(cats, seriesA, seriesB, opts) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 52, padR = 14, padT = 26, padB = 34;
  const max = Math.max(...cats.map((c, i) => Math.max(seriesA[i], seriesB[i]))) * 1.15;
  const slot = (w - padL - padR) / cats.length;
  const bw = Math.min(26, slot * 0.28);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / max;
  const grid = [0, 0.5, 1].map((f) => {
    const v = max * f;
    const yy = y(v);
    return `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e3ddd0" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(Math.round(v))}</text>`;
  }).join('');
  const rects = cats.map((c, i) => {
    const cx = padL + slot * i + slot / 2;
    return `<rect x="${(cx - bw - 3).toFixed(1)}" y="${y(seriesA[i]).toFixed(1)}" width="${bw}" height="${(h - padB - y(seriesA[i])).toFixed(1)}" rx="2" fill="${GREEN}"><title>${c}: ${opts.labelA} ${seriesA[i]}</title></rect>`
      + `<rect x="${(cx + 3).toFixed(1)}" y="${y(seriesB[i]).toFixed(1)}" width="${bw}" height="${(h - padB - y(seriesB[i])).toFixed(1)}" rx="2" fill="${GREEN_LIGHT}"><title>${c}: ${opts.labelB} ${seriesB[i]}</title></rect>`
      + `<text x="${cx.toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${c}</text>`;
  }).join('');
  const legend = `<g font-size="11" fill="${INK}"><rect x="${padL}" y="4" width="10" height="10" fill="${GREEN}"/><text x="${padL + 14}" y="13">${opts.labelA}</text><rect x="${padL + 130}" y="4" width="10" height="10" fill="${GREEN_LIGHT}"/><text x="${padL + 144}" y="13">${opts.labelB}</text></g>`;
  return svgOpen(w, h, opts.label || 'Grouped bar chart') + grid + legend + rects + '</svg>';
}
