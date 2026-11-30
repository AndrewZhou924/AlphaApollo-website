// Usage: node scripts/extract-homepage-results.cjs <AlphaApollo source checkout>
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const sourceRoot = process.argv[2];
assert(sourceRoot, 'Supply the AlphaApollo checkout containing docs/domains/*/results.md');
const revision = '72dbffb57691400cc32deb69c01210b500a4121a';
const sourceHashes = {
  math: '22133459c8dc75f86a3036c7b5f48730b473554790fa452afd950c918606f014',
  software: '2684a6c935dc410f7a87f5b6872f0da96ab956cabf4cabc75d1748d12b14a8a0',
  bio: '2db1ab4396cb109839682ed31a548588500a4b11e194fb96dffc8514a2b18fc5',
  robotics: 'defe7519af7955df577db1c1a005bc8d4814db189b130ae1696b0d85aa4730c3',
};
const sources = {};
function read(domain) {
  const file = `docs/domains/${domain}/results.md`;
  const text = fs.readFileSync(path.join(sourceRoot, file), 'utf8');
  const hash = crypto.createHash('sha256').update(text).digest('hex');
  assert.equal(hash, sourceHashes[domain], `Use the pinned ${revision} version of ${file}`);
  sources[domain] = {path: file, sha256: hash,
    url: `https://github.com/tmlr-group/AlphaApollo/blob/${revision}/${file}`};
  return text.split('\n').flatMap((line, index) => line.startsWith('|') ? [{
    cells: line.split('|').slice(1, -1).map(cell => cell.replace(/\*\*|`|\\\*/g, '').trim()),
    line: index + 1,
  }] : []);
}
function row(rows, name, count) {
  const result = rows.find(item => item.cells[0] === name && item.cells.length === count);
  assert(result, `Missing source row: ${name} (${count} columns)`);
  return result;
}
function number(cell) {
  const result = Number(cell.replaceAll(',', ''));
  assert(Number.isFinite(result), `Invalid source value: ${cell}`);
  return result;
}
function series(rows, name, count, label, color, parse) {
  const found = row(rows, name, count);
  return {label, sourceMethod: name, sourceLine: found.line, color, values: found.cells.slice(1).map(parse)};
}
const gray = ['#cbd5e1', '#94a3b8', '#64748b'];
const red = '#8c1830';
const mathRows = read('math');
const mathTasks = mathRows.filter(item => /^AHC\d+$/.test(item.cells[0]));
assert.equal(mathTasks.length, 10);
const mathMean = mathRows.find(item => item.cells[0] === '1,179.8');
assert(mathMean);
const math = {categories: [...mathTasks.map(item => item.cells[0]), 'Mean'],
  series: ['Direct', 'Pi', 'Apollo + Pi'].map((name, index) => ({
    label: ['Direct', 'Pi Coding Agent', 'Apollo + Pi'][index], sourceMethod: name,
    sourceLines: [...mathTasks.map(item => item.line), mathMean.line],
    color: [gray[0], gray[2], red][index],
    values: [...mathTasks.map(item => ({mean: number(item.cells[index + 1])})), {mean: number(mathMean.cells[index])}],
  }))};

const softwareRows = read('software');
const softwareAverage = softwareRows.find(item => item.cells[0] === '1.009 / 1.045');
assert(softwareAverage);
const software = {categories: ['RMSNorm\nH2048', 'GEMM\nN128 K2048', 'GQA Paged\nDecoding', 'Mean'],
  series: ['Direct', 'Pi', 'Apollo'].map((name, index) => {
    const item = series(softwareRows, name, 4, ['Direct', 'Pi Coding Agent', 'AlphaApollo'][index], [gray[0], gray[2], red][index], cell => {
      const [meanSD, best] = cell.split(' / ');
      const [mean, sd] = meanSD.split(' ± ').map(number);
      assert(sd >= 0);
      return {mean, sd, best: number(best)};
    });
    const [mean, best] = softwareAverage.cells[index].split(' / ').map(number);
    return {...item, summarySourceLine: softwareAverage.line, values: [...item.values, {mean, best}]};
  })};

const bioRows = read('bio');
const bio = {categories: ['K562', 'RPE1', 'HepG2', 'Jurkat', 'Mean'],
  series: ['Pi + Qwen', 'Virtual Cell (STATE-only)', 'AlphaApollo (DB-on)'].map((name, index) => {
    const found = row(bioRows, name, 9);
    const values = [1, 3, 5, 7].map(column => {
      const [mean, sd] = found.cells[column].split(' ± ').map(number);
      assert(sd >= 0);
      return {mean, sd};
    });
    return {label: name, sourceMethod: name, sourceLine: found.line, color: [gray[0], gray[2], red][index],
      summary: 'Equal-weight mean of the four reported cell-line means; no pooled error bar.',
      values: [...values, {mean: values.reduce((total, value) => total + value.mean, 0) / values.length}]};
  })};

const roboticsRows = read('robotics');
const robotics = {categories: ['Arrange Largest\nNumber (T3)', 'Classify\nObjects (T5)', 'Build\nTower (T6)', 'Fold\nClothes (T8)', 'Cover\nBlocks (T10)', '5-Task\nMean'],
  series: ['Direct VLA (replan=10)', 'Vanilla Model', 'Pi Coding Agent', 'AlphaApollo (w/o skills & workflow)', 'AlphaApollo'].map((name, index) => {
    // The GPT per-task table has five fractions and a rigid-task total; the main table has percentages.
    const perTask = roboticsRows.find(item => item.cells[0] === name && item.cells[1].includes('/10'));
    assert(perTask);
    const main = roboticsRows.find(item => item.cells[0] === name && item.cells[1].includes('%'));
    assert(main);
    const values = perTask.cells.slice(1, 6).map(cell => {
      const match = cell.match(/^(\d+)\/10$/);
      assert(match, `Invalid episode count: ${cell}`);
      return {mean: number(match[1]) * 10};
    });
    const mean = number(main.cells[1].split('%')[0]);
    assert.equal(values.reduce((total, value) => total + value.mean, 0) / 5, mean);
    return {label: ['Direct VLA (replan=10)', 'Vanilla Model', 'Pi Coding Agent', 'AlphaApollo (no skills/workflow)', 'AlphaApollo'][index],
      sourceMethod: name, sourceLine: perTask.line, summarySourceLine: main.line,
      color: [...gray, '#c87581', red][index], values: [...values, {mean}]};
  })};

const data = {revision, sources, math, software, bio, robotics};
const destination = path.join(__dirname, '../src/components/OptimizedHome/results-data.json');
fs.writeFileSync(destination, JSON.stringify(data, null, 2) + '\n');
assert.equal([math, software, bio, robotics].flatMap(panel => panel.series.flatMap(item => item.values)).length, 90);
console.log('Extracted 90 bars and 21 sample-SD error bars from four results.md files.');
