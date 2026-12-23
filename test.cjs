// Run with Node.js 18+ from this directory. No network requests or dependencies.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const rates = JSON.parse(fs.readFileSync('rates.json', 'utf8'));
const nodes = {};
for (const [, id] of html.matchAll(/ id="([^"]+)"/g)) {
  nodes[id] = {value: '', setAttribute(k, v) { this[k] = v; }};
}
nodes.rates.textContent = html.split('id="rates" type="application/json">')[1].split('</script>')[0];
assert.deepEqual(JSON.parse(nodes.rates.textContent), rates);
assert.equal(rates.models.length, 10);
assert.doesNotMatch(html, /<script[^>]+src=|fetch\(|XMLHttpRequest/);
nodes.model.value = 'claude-sonnet-5-6';
nodes.group.value = 'default';
const context = vm.createContext({
  document: {getElementById: id => nodes[id], querySelectorAll: () => [], documentElement: {}},
  location: {hash: ''}
});
const run = s => vm.runInContext(s, context);
run(html.split('<script>')[1].split('</script>')[0]);
nodes.reset.onclick();
assert.equal(nodes.total.textContent, '$3.970575');
const csv = run('csv');
const rows = csv.trim().split('\n').slice(1).map(line => line.split(','));
assert.equal(rows.length, 40);
assert.equal(rows.filter(row => row[3] === 'ok').length, 29);
assert.equal(rows.filter(row => row[3] === 'verify').length, 8);
assert.equal(rows.filter(row => row[3] === 'unlisted').length, 3);
for (const row of rows) {
  assert.equal(row.length, 13);
  if (row[3] !== 'ok') assert.ok(row.slice(7).every(cell => cell === ''));
  else assert.ok(Math.abs(Number(row[10]) + Number(row[11]) - Number(row[12])) < 1e-9);
}
if (process.argv.includes('--write-example')) fs.writeFileSync('example.csv', csv);
assert.equal(fs.readFileSync('example.csv', 'utf8').replace(/\r/g, ''), csv);
nodes.actual.value = '4';
nodes.actual.oninput();
assert.ok(nodes.diff.textContent.includes('+$0.029425'));
assert.equal(run('csv'), csv);
nodes.group.value = 'Claude-Code-3';
nodes.group.oninput();
assert.equal(nodes.actual.value, '');
assert.equal(nodes.total.textContent, '$10.125');
nodes.group.value = 'AWS-Bedrock-2';
nodes.group.oninput();
assert.equal(nodes.total.textContent, 'Unlisted');
nodes.model.value = 'claude-sonnet-5-5';
nodes.group.value = 'Claude-Code-3';
nodes.group.oninput();
assert.equal(nodes.total.textContent, 'Check rate');
nodes.lang.onclick();
assert.equal(nodes.total.textContent, '需核价');
for (const value of ['-1', '1e2', '0', '1.5', '', '10000001']) {
  nodes.calls.value = value;
  nodes.calls.oninput();
  assert.equal(run('csv'), '');
  assert.ok(nodes.export.disabled && nodes.plot.hidden);
}
nodes.reset.onclick();
nodes.one.onclick();
assert.equal(nodes.total.textContent, '$0.003970575');
nodes.long.onclick();
assert.equal(nodes.total.textContent, '$10.5882');
nodes.short.onclick();
assert.equal(nodes.total.textContent, '$1.323525');
console.log('Snapshot, all 40 rows, CSV, bill check, language, invalid inputs and presets passed.');
