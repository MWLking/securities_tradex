const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const read = name => fs.readFileSync(path.join(__dirname, '..', 'dist', name.split('?')[0]), 'utf8');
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

// Paths must render on direct entry, including redirects from table and exception pages.
const {journeys, flowUrl, routeUrl, specs, routes} = vm.runInContext('({journeys,flowUrl,routeUrl,specs,routes})', context);
const usedTables = new Set();
let routeCount = 0, branchCount = 0, exceptionCount = 0, nodeCount = 0, fields = 0;
let decisions = 0, destinations = 0, branchSteps = 0;
const references = new Map();
for (const [id, g] of journeys) {
  assert.ok(g.branches.length && g.errors.length, id);
  assert.equal(g.routes.length, new Set(g.routes.map(r => r.key)).size);
  branchCount += g.branches.length;
  exceptionCount += g.errors.length;
  for (const r of g.routes) {
    const url = flowUrl(id, r.key);
    visit(url);
    const html = content('main');
    assert.ok(html.includes('class="laneGrid"') && html.includes(r.title), url);
    assert.ok(!/undefined|NaN|\[object Object\]/.test(html), url);
    assert.ok(new Set(r.steps.map(s => s.role)).size >= 2, url);
    assert.ok(r.steps.length >= 4, url);
    assert.equal(html.match(/class="connector"/g).length, r.steps.length - 1, url);
    if (r !== g.main) assert.ok(r.trigger && r.end, url);
    if (g.branches.includes(r)) branchSteps += r.steps.length;
    if (g.errors.includes(r)) {
      assert.ok(r.from && r.results.length >= 2, url);
      assert.ok(html.includes('href="' + url + '/results"'));
      visit(url + '/results');
      assert.ok(content('main').includes('class="outcomes"'));
      assert.equal(new Set(r.results.map(x => x.when)).size, r.results.length, url);
      for (const result of r.results) {
        decisions++;
        assert.ok(result.when && result.action && html.includes(result.when) && html.includes(result.action), url);
        if (!result.href) continue;
        destinations++;
        assert.ok(html.includes('href="' + result.href + '"'), url);
        visit(result.href);
        const focused = content('main').split('class="laneRow focusRow"')[1]?.split('class="connector"')[0];
        assert.ok(focused?.includes(result.role) && focused.includes(result.task), result.href);
        assert.ok(focused.includes('id="lane-' + result.href.split('/').pop() + '"'));
      }
    }
    if (r.from) {
      visit(routeUrl(id, r.from.key, r.from.at));
      assert.ok(content('main').includes('focusRow'), url);
      assert.ok(content('main').includes('href="' + url + '"'), url);
    }
    for (const [i,s] of r.steps.entries()) {
      assert.ok(s.role && s.title && s.info && tableMap.has(s.table), url);
      assert.ok(!s.title.includes('~') && !s.info.includes('~'), url);
      assert.ok(html.includes('data-step="' + (i+1) + '"'), url);
      if (!references.has(s.table)) references.set(s.table, []);
      references.get(s.table).push(routeUrl(id,r.key,i+1));
      assert.ok(html.includes('#preview/' + s.table + '/fields'), url);
      usedTables.add(s.table);
      nodeCount++;
    }
    routeCount++;
  }
}
assert.equal(usedTables.size, tableMap.size);
assert.equal(specs.size, tableMap.size);
for (let i = 0; i < routes.length; i++) {
  visit('#flow/' + i);
  assert.ok(content('main').includes('class="laneGrid"'));
  assert.ok(!content('main').includes('undefined'));
}
for (const [key, t] of tableMap) {
  visit('#preview/' + key + '/fields');
  const html = content('#sheet');
  assert.equal(html.match(/class="fieldLine"/g).length, t.columns.length, key);
  assert.ok(content('main').includes('关联流程') && content('main').includes(t.rule), key);
  for (const url of references.get(key)) assert.ok(content('main').includes('href="' + url + '"'), key + ' ' + url);
  assert.ok(!html.includes('undefined'), key);
  assert.equal(new Set(t.columns.map(c => c.key)).size, t.columns.length);
  const indexes = t.keys.map(k => t.columns.findIndex(c => c.key === k));
  assert.ok(indexes.length && indexes.every(i => i >= 0), key);
  assert.equal(new Set(t.records.map(row => indexes.map(i => row[i]).join('|'))).size, t.records.length, key);
  for (const c of t.columns) {
    const name = key + '.' + c.key;
    assert.ok(c.label && c.type && c.rule && c.need && html.includes(c.key), name);
    assert.equal(c.vals.length, 3, name);
    if (c.target) assert.ok(tableMap.has(c.target), name);
    if (['业务键','必填'].includes(c.need)) assert.ok(!c.vals.includes('—'), name);
    if (c.type.startsWith('numeric')) assert.ok(c.vals.every(v => /^[-+]?\d+(\.\d+)?%?$|^—$/.test(v)), name);
    fields++;
  }
}
visit('#preview/trade_order/fields');
for (const term of ['filled_qty', '累计成交']) {
  document.querySelector('#rowQuery').oninput({target:{value:term}});
  assert.ok(content('#sheet').includes('filled_qty'));
  assert.ok(!content('#sheet').includes('submitted_at'));
}
visit('#db');
document.querySelector('.search input').oninput({target:{value:'filled_qty'}});
assert.ok(content('#entries').includes('#preview/trade_order/fields'));
visit('#cash/steps/e2');
assert.ok(content('main').includes('#cash/steps/b1/4'));
for (const target of ['b1/6','b4/3','b2/2','e6/1']) assert.ok(content('main').includes('#cash/steps/' + target));
visit('#cash/steps/b1');
assert.ok(content('main').includes('分支 · 银行退汇') && content('main').includes('异常 · 银行退汇'));
visit('#oms/steps/e1');
assert.ok(content('main').includes('#oms/steps/b2/2'));
visit('#preview/payment_instruction');
recordDetail(1);
assert.ok(content('#recordDialog').includes('#preview/payment_callback/payment_id/PAY002'));
const column = (key, k) => tableMap.get(key).columns.find(c => c.key === k).vals;
const sum = (key, k) => Math.round(column(key,k).reduce((n,v) => n+Number(v),0)*100)/100;
assert.equal(sum('trade_execution','fill_qty'),1000);
assert.equal(sum('trade_execution','gross_amount'),9977);
assert.equal(sum('trade_fee_detail','actual_amount'),15);
assert.equal(sum('client_settlement_obligation','cash_due'),-9992);
assert.equal(sum('journal_line','debit'),sum('journal_line','credit'));
for (let i=0; i<3; i++) {
  const v = (key,k) => Number(column(key,k)[i]);
  const order = k => v('trade_order', k);
  assert.equal(order('quantity'), order('filled_qty')+order('cancelled_qty')+order('leaves_qty'));
  assert.equal(v('trade_execution','fill_qty')*v('trade_execution','fill_price'),v('trade_execution','gross_amount'));
  assert.equal(v('trade_execution','fee_amount'),v('trade_fee_detail','actual_amount'));
  assert.equal(v('trade_execution','gross_amount')+v('trade_execution','fee_amount'),-v('client_settlement_obligation','cash_due'));
  const snap = k => v('asset_snapshot',k);
  assert.equal(snap('cash_total')+snap('market_value')-snap('debt_total'),snap('net_asset'));
}
console.log('PASS', journeys.size, 'main,', branchCount, 'branches,', exceptionCount, 'exceptions,', routeCount, 'swimlanes,', nodeCount, 'steps,', fields, 'fields');
console.log('PASS', branchSteps, 'branch steps,', decisions, 'outcomes,', destinations, 'linked steps');
