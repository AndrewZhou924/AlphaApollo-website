import data from './results-data.json';

type Value = {mean: number; sd?: number};
type Series = {label: string; color: string; values: Value[]};
type Panel = {categories: string[]; series: Series[]};
const escape = (value: string | number) => String(value).replace(/[&<>"']/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]!));
const text = (x: number, y: number, value: string | number, size = 15, anchor = 'start', fill = '#475569', weight = 400) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}">${escape(value)}</text>`;
const line = (x1: number, y1: number, x2: number, y2: number, stroke = '#dfe4e9', extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" ${extra}/>`;

function legend(series: Series[], x: number, y: number, widths: number[], wrapAfter = 0) {
  const left = x;
  return series.map((item, index) => {
    if (wrapAfter && index === wrapAfter) {x = left; y += 20;}
    const result = `<rect x="${x}" y="${y - 10}" width="16" height="10" fill="${item.color}" stroke="#718096" stroke-width=".7"/>` + text(x + 27, y, item.label, 14, 'start', '#111827');
    x += widths[index];
    return result;
  }).join('');
}

function panel(key: string, source: Panel, x: number, top: number, width: number, height: number, max: number,
  ticks: number[], title: string, subtitle: string, axis: string, note: string, widths: number[],
  format: (value: number, summary: boolean) => string, tickFormat: (value: number) => string, wrapAfter = 0) {
  const bottom = top + height;
  const y = (value: number) => bottom - value / max * height;
  const groupWidth = width / source.categories.length;
  const barWidth = groupWidth * .84 / source.series.length;
  let svg = `<g data-result-panel="${key}">`;
  svg += text(x, top - 34, title, 20, 'start', '#111827', 700);
  svg += text(x, top - 13, subtitle, 14);
  svg += legend(source.series, x + 3, top + 29, widths, wrapAfter);
  // The mean column summarizes tasks, not seed/split uncertainty; it has no error bar.
  const divider = x + width - groupWidth - 2;
  svg += line(divider, top + 30, divider, bottom, '#94a3b8', 'stroke-dasharray="2 3"');
  ticks.forEach(tick => {
    svg += line(x, y(tick), x + width, y(tick));
    svg += line(x - 5, y(tick), x, y(tick), '#718096');
    svg += text(x - 12, y(tick) + 5, tickFormat(tick), 15, 'end');
  });
  svg += line(x, top, x, bottom, '#718096') + line(x, bottom, x + width, bottom, '#718096');
  if (key === 'software') svg += line(x, y(1), x + width, y(1), '#94a3b8', 'stroke-dasharray="5 3"');
  svg += `<text transform="translate(${x - 68} ${top + height / 2}) rotate(-90)" text-anchor="middle" font-size="15" fill="#475569">${escape(axis)}</text>`;
  source.categories.forEach((category, group) => {
    const center = x + groupWidth * (group + .5);
    const summary = group === source.categories.length - 1;
    svg += line(center, bottom, center, bottom + 5, '#718096');
    category.split('\n').forEach((label, row) => {svg += text(center, bottom + 24 + row * 18, label, 15, 'middle', '#111827', summary ? 700 : 400);});
    source.series.forEach((item, method) => {
      const value = item.values[group];
      const bx = center - barWidth * source.series.length / 2 + method * barWidth;
      const sd = value.sd;
      const tip = `${category.replace('\n', ' ')} · ${item.label}: ${value.mean}${sd === undefined ? '' : ` ± ${sd} (sample SD)`}`;
      svg += `<g data-method="${escape(item.label)}" data-category="${escape(category.replace('\n', ' '))}" data-mean="${value.mean}"${sd === undefined ? '' : ` data-sd="${sd}"`}><title>${escape(tip)}</title>`;
      svg += `<rect x="${bx}" y="${y(value.mean)}" width="${barWidth}" height="${bottom - y(value.mean)}" fill="${item.color}" stroke="#718096" stroke-width=".7"/>`;
      if (sd !== undefined) {
        const cx = bx + barWidth / 2;
        const lower = y(Math.max(0, value.mean - sd));
        const upper = y(value.mean + sd);
        svg += line(cx, upper, cx, lower, '#334155', 'stroke-width="1.2"');
        svg += line(cx - 5, upper, cx + 5, upper, '#334155', 'stroke-width="1.2"');
        svg += line(cx - 5, lower, cx + 5, lower, '#334155', 'stroke-width="1.2"');
      }
      const accent = method === source.series.length - 1;
      svg += text(bx + barWidth / 2, y(value.mean + (sd ?? 0)) - 7, format(value.mean, summary), 12, 'middle', accent ? '#8c1830' : '#526174', accent ? 700 : 400) + '</g>';
    });
  });
  // Keep the original result callout above the bars, aligned to the right edge.
  const noteWidth = note.length * 7.5 + 10;
  svg += `<rect x="${x + width - noteWidth}" y="${top + 5}" width="${noteWidth}" height="23" rx="2" fill="#fcf2f4" stroke="#e8b9c4"/>`;
  svg += text(x + width - 5, top + 21, note, 14, 'end', '#8c1830', 700);
  return svg + '</g>';
}

const integer = (value: number) => value.toLocaleString('en-US');
const chart = `<svg class="results-chart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1496" width="1800" height="1496" role="img" aria-label="AlphaApollo cross-domain benchmark results: four panels from the linked results reports" style="font-family:Inter,Arial,sans-serif">
<title>AlphaApollo · Cross-domain benchmark results</title>
<desc>Math across the top; software and biology side by side in the middle; robotics across the bottom. Bars retain the original method order and colors. Error bars show sample standard deviation for software seeds and biology split means. Each bar includes its exact reported value in a title.</desc>
<rect width="1800" height="1496" fill="white"/>
${text(100, 70, 'AlphaApollo · Cross-domain benchmark results', 32, 'start', '#111827', 700)}
${text(100, 105, 'Per-task comparisons across Math, Software, Biology, and Robotics · reported metrics · higher is better (↑)', 17)}
${panel('math', data.math, 100, 201, 1668, 316, 3550, [0, 1000, 2000, 3000],
  'a   Math · ALE-Bench Lite (10 tasks)  ↑',
  'Qwen3.8-27B-FP8 · official private Performance per task and equal-weight 10-task mean',
  'Private Performance', '9/10 tasks highest · 1,906.7 mean (+232.4 vs Pi Coding Agent)', [95, 155, 160],
  (value, summary) => summary ? value.toFixed(1) : String(value), integer)}
${panel('software', data.software, 100, 660, 768, 300, 1.78, [0, .4, .8, 1, 1.2, 1.4],
  'b   Software · FlashInfer-Bench (3 kernels)  ↑',
  'Qwen3.8-27B-FP8 · 3-seed mean ± sample SD speedup',
  'Speedup (×)', '3/3 highest · 1.232× mean of task-wise maxima', [95, 155, 160],
  value => value.toFixed(2), value => `${value.toFixed(1)}×`)}
${panel('bio', data.bio, 1000, 660, 768, 300, 64, [0, 10, 20, 30, 40, 50],
  'c   Biology · PerturbHD (4 cell lines)  ↑',
  'Qwen3.8-27B-FP8 · 150 test tasks / cell line (600 total) · 3-split mean ± sample SD',
  'Recall@5% budget (%)', '38.2% mean (+5.8 pp vs STATE · 4/4 cells)', [210, 210, 210],
  value => value.toFixed(1), String, 2)}
${panel('robotics', data.robotics, 100, 1102, 1668, 316, 122, [0, 25, 50, 75, 100],
  'd   Robotics · RoboDojo (5 tasks, Fast-50 l0–9)  ↑',
  'GPT-6.1 Terra (low) · RTX 3090 · 10 episodes / task (50 total) · official episode success rate',
  'Success rate (%)', '58% mean (+28 pp vs Pi Coding Agent) · 25.9 vs 85.7 turns (-70%)', [205, 152, 165, 338, 140],
  value => `${value}%`, value => `${value}%`)}
</svg>`;

export default chart;
