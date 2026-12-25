const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const read = name => fs.readFileSync(path.join(__dirname, '..', 'dist', name), 'utf8');
const elements = new Map();
const document = {
  querySelector(selector) {
    if (selector === '.tableMenu .picked') return null;
    if (!elements.has(selector)) elements.set(selector, {showModal() {}});
    return elements.get(selector);
  },
  addEventListener() {}
};
const location = {hash: ''};
const context = vm.createContext({
  document, location, history: {}, window: {}, localStorage: {}, scrollTo() {}
});
for (const [, src, inline] of read('index.html').matchAll(/<script(?: src="([^"]*)")?>(.*?)<\/script>/gs)) {
  vm.runInContext(src ? read(src) : inline, context, {filename: src || 'index.html'});
}
const {raw, tableMap, render, recordDetail} = vm.runInContext('({raw, tableMap, render, recordDetail})', context);
const content = selector => document.querySelector(selector).innerHTML;
function visit(hash) {
  location.hash = hash;
  render();
}
assert.equal(raw.length, 20);
assert.equal(tableMap.size, 202);
for (const m of raw) {
  for (const tab of ['overview', 'steps', 'tables', 'test']) {
    visit('#' + m.id + '/' + tab);
    assert.ok(content('main').includes(m.name));
    assert.ok(!content('main').includes('undefined'));
  }
}
let count = 0;
for (const [key, table] of tableMap) {
  visit('#preview/' + key);
  assert.equal(content('#sheet').match(/data-row=/g).length, 3, key);
  assert.ok(!content('#sheet').includes('undefined'), key);
  for (const [i, row] of table.records.entries()) {
    assert.equal(row.length, table.columns.length);
    recordDetail(i);
    assert.ok(!content('#recordDialog').includes('undefined'), key);
    count++;
  }
}
visit('#preview/trade_order');
recordDetail(0);
assert.ok(content('#recordDialog').includes('成交明细 · 3 条'));
visit('#preview/trade_execution/order_id/O1001');
assert.equal(content('#sheet').match(/data-row=/g).length, 3);
document.querySelector('#rowQuery').oninput({target: {value: '9.98'}});
assert.equal(content('#sheet').match(/data-row=/g).length, 1);
console.log('PASS', raw.length, 'modules,', tableMap.size, 'tables,', count, 'records');
