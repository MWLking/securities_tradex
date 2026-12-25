const tableMap=new Map(dbs.flatMap(m=>m.tables.map(t=>[t[0],expand(t,m)])));
const displayKey=(m)=>({trade:'trade_execution',cash:'deposit_application',risk:'risk_snapshot',market:'instrument',statement:'account_statement',clearing:'client_settlement_obligation',settlement:'settlement_instruction',recon:'recon_difference',gl:'journal_line',ems:'route_rule',ca:'ca_entitlement',ams:'brokerage_account',fee:'trade_fee_detail'}[m.id]||m.tables[0][0]);
const goTable=k=>'#preview/'+k;
const rels={
trade_order:{order_id:['trade_execution','order_version','order_status_log'],account_id:['brokerage_account','cash_balance'],instrument_id:['instrument']},
trade_execution:{order_id:['trade_order'],trade_id:['trade_fee_detail','clearing_trade_detail','trade_confirmation','client_settlement_obligation','statement_trade_detail']},
trade_fee_detail:{trade_id:['trade_execution','clearing_trade_detail']},
clearing_trade_detail:{trade_id:['trade_execution','trade_fee_detail']},
security_position:{instrument_id:['instrument','market_quote'],account_id:['cash_balance']},
instrument:{instrument_id:['market_quote','instrument_trade_rule','security_position']},
market_quote:{instrument_id:['instrument','security_position']},
cash_balance:{account_id:['brokerage_account','security_position','trade_order']},
kyc_application:{customer_id:['customer'],application_id:['kyc_document']},
customer:{customer_id:['kyc_application','brokerage_account']},
brokerage_account:{customer_id:['customer'],account_id:['cash_balance','security_position','trade_order']},
deposit_application:{deposit_id:['bank_transaction_match'],account_id:['cash_balance']},
withdrawal_application:{withdrawal_id:['payment_instruction'],account_id:['cash_balance']},
payment_instruction:{withdrawal_id:['withdrawal_application'],payment_id:['payment_callback']},
payment_callback:{payment_id:['payment_instruction']},
client_settlement_obligation:{trade_id:['trade_execution','clearing_trade_detail']},
security_transfer_order:{transfer_id:['security_transfer_detail','transfer_cost_basis']},
settlement_instruction:{instruction_id:['settlement_instruction_detail','settlement_confirmation']},
account_statement:{statement_id:['statement_cash_detail','statement_position_detail','statement_trade_detail','statement_fee_detail']},
ca_entitlement:{entitlement_id:['ca_distribution']},
recon_difference:{},recon_case:{difference_id:['recon_case_log']}}
const hints={
trade_order:'一行代表一笔委托。查看 O1001 的详情，可核对它对应的三笔成交。',
trade_execution:'三笔成交来自同一笔委托 O1001。合计 1,000 股，成交金额 9,977.00 港元，未计费用。',
cash_balance:'每行对应一个账户的一种币种。已交收资金、未交收款和委托预占分列记录。',
security_position:'按账户和证券查看持仓。待收、待交付与卖出预占分别列示。',
journal_line:'同一凭证 JV001 包含三条分录，借贷双方合计各 10,000.00 港元。',
trade_fee_detail:'三条费用分摊合计 15.00 港元。打开详情可以联查对应成交。',
recon_difference:'对照内部数值和外部数值，区分金额、股数与入账时间的差异。',
kyc_application:'通过申请编号追踪开户进度。打开详情可查看对应的客户主档与申请材料。'}
let fieldMode=false,sortIndex=-1,sortDir=1,selectedTable,filterText='',relFilter=null;
const numberTest=v=>/^[+-]?\d+(\.\d+)?%?$/.test(v);
function showValue(c,v){
 if(/status|decision|^result$|^side$|^risk_level$|^direction$|^is_/.test(c.key)){
 const hue=/拒绝|失败|退回|不符|异常|断开|停牌|高|卖出|转出|未通过/.test(v)?'red':/待|部分|处理中|审核中|重连|预警|调查|中$|已报送|冻结/.test(v)?'amber':/关闭|取消|撤销|否/.test(v)?'gray':'green';
 return `<span class="pill ${hue}">${v}</span>`}
 const format=numberTest(v)&&!['account_code','gl_account_id','security_code'].includes(c.key)?v.replace(/\B(?=(\d{3})+(?!\d))/g,','):v;
 return `<span class="${numberTest(v)?'numeric':''}">${format}</span>`
}
function tableItems(m){return m.tables.map(([key,label])=>`<a href="${goTable(key)}${fieldMode?'/fields':''}" class="${key===selectedTable.key?'picked':''}" ${key===selectedTable.key?'aria-current="page"':''}>${label}</a>`).join('')}
function preview(key,filterKey,filterVal){
 selectedTable=tableMap.get(key)||tableMap.get('kyc_application');
 const {m,label,columns,keys,rule}=selectedTable;
 fieldMode=filterKey==='fields';
 relFilter=columns.some(c=>c.key===filterKey&&c.vals.includes(filterVal))?[filterKey,filterVal]:null;sortIndex=-1;filterText='';
 document.title=label+(fieldMode?' · 字段说明':'')+' · 管理表预览 · 证券业务图谱';
 main.innerHTML=`<div class="wrap preview"><div class="crumb"><a href="#home">模块总览</a>　/　${m.id==='common'?'公共基础':`<a href="#${m.id}">${m.name}</a>`}　/　管理表预览</div>
 <div class="pvHead"><h1>管理表预览</h1><label>业务模块<select id="modulePick">${dbs.map(v=>`<option value="${displayKey(v)}" ${v===m?'selected':''}>${v.name}</option>`).join('')}</select></label></div>
 <div class="pvGrid"><aside><div class="sideHead">${ico('db',17)}${m.name} <span>${m.tables.length}</span></div><div class="tableMenu">${tableItems(m)}</div></aside>
 <section class="canvas"><div class="panelTop"><div class="pvTitle"><h2>${label}</h2><span class="pill amber">模拟数据</span></div><code>${m.db}.${selectedTable.key}</code>
 ${hints[selectedTable.key]?`<p>${hints[selectedTable.key]}</p>`:''}
 <div class="specLinks"><a class="${fieldMode?'':'chosen'}" href="${goTable(selectedTable.key)}">记录预览</a><a class="${fieldMode?'chosen':''}" href="${goTable(selectedTable.key)}/fields">字段说明 · ${columns.length}</a><a href="${flowUrl(m.id)}">流程泳道图 ↗</a></div>
 ${fieldMode?`<div class="keyNote"><b>业务键</b>　${keys.map(k=>columns.find(c=>c.key===k).label+' ('+k+')').join(' + ')}<p>${rule}</p></div>`:''}
 ${tableRoutes(selectedTable.key)}
 <div class="tools"><label>${ico('search',18)}<input type="search" id="rowQuery" aria-label="${fieldMode?'搜索字段':'搜索当前记录'}" placeholder="${fieldMode?'搜中英文名、类型或规则':'搜索当前表中的记录'}"></label><button id="resetRows">重置</button><button id="wideView">${ico('grid',16)}<span>展开表格</span></button></div>
 <div id="linkedFilter"></div></div><div id="sheet"></div>
 <div class="panelBottom"><span id="rowCount" aria-live="polite"></span><span>${fieldMode?'— 表示未提供或不适用':'点击列名排序，点击记录查看详情'}</span></div></section></div>
 <p class="demoNote">各表采用虚构的独立场景及时间截点，金额、费率和日期仅供教学。表间联查以详情中的关联记录为准。</p>
 <dialog id="recordDialog" aria-labelledby="recordTitle"></dialog></div>`;
 $('#modulePick').onchange=e=>location.hash=goTable(e.target.value)+(fieldMode?'/fields':'');
 $('#rowQuery').oninput=e=>{filterText=e.target.value.trim().toLowerCase();renderSheet()};
 $('#resetRows').onclick=()=>{if(relFilter){location.hash=goTable(selectedTable.key);return}sortIndex=-1;filterText='';$('#rowQuery').value='';renderSheet()};
 $('#wideView').onclick=()=>{let wide=$('.pvGrid').classList.toggle('wide');$('#wideView span').textContent=wide?'显示目录':'展开表格'};
 renderSheet();
 const active=$('.tableMenu .picked');if(active)active.parentElement.scrollLeft=Math.max(0,active.offsetLeft-16)
}
function renderFields(){
 const t=selectedTable
 const list=t.columns.filter(c=>[c.key,c.label,c.type,c.rule,c.need,c.target,c.sensitive?'敏感':'',...c.vals].join(' ').toLowerCase().includes(filterText))
 $('#sheet').innerHTML=`<div class="fieldGrid"><div class="fieldHead"><span>字段 / 标识</span><span>建议类型 / 条件</span><span>业务含义与校验</span><span>示例值</span></div>
 ${list.map(c=>`<div class="fieldLine"><div><strong>${c.label}</strong><code>${c.key}</code>${c.sensitive?'<small>敏感信息</small>':''}</div><div><code>${c.type}</code><span class="pill ${c.need==='业务键'?'green':c.need==='必填'?'gray':'amber'}">${c.need}</span></div>
 <div>${c.rule}${c.target?`<a href="${goTable(c.target)}/fields">关联 · ${tableMap.get(c.target).label} ↗</a>`:''}</div>
 <div>${[...new Set(c.vals)].map(v=>`<span>${v}</span>`).join('')}</div></div>`).join('')||'<p class="noRows">没有匹配的字段，请调整关键词或重置。</p>'}</div>`
 $('#rowCount').textContent=`${list.length} / ${t.columns.length} 个字段`
}
function renderSheet(){
 if(fieldMode){renderFields();return}

 const {columns,records}=selectedTable;
 let list=records.map((r,i)=>({r,i})).filter(({r})=>{
 if(relFilter&&r[columns.findIndex(c=>c.key===relFilter[0])]!==relFilter[1])return false;
 return r.join(' ').toLowerCase().includes(filterText.replaceAll(',',''))});
 if(sortIndex>=0)list.sort(({r:a},{r:b})=>{
 let v=a[sortIndex],w=b[sortIndex];return sortDir*(numberTest(v)&&numberTest(w)?parseFloat(v)-parseFloat(w):v.localeCompare(w,'zh-Hans',{numeric:true}))});
 $('#linkedFilter').innerHTML=relFilter?`<button class="linked">${columns.find(c=>c.key===relFilter[0]).label} = ${relFilter[1]}　×</button>`:'';
 if(relFilter)$('.linked').onclick=()=>location.hash=goTable(selectedTable.key);
 const sheet=$('#sheet'),old=sheet.scrollLeft;
 sheet.innerHTML=`<table><thead><tr>${columns.map((c,i)=>`<th aria-sort="${sortIndex===i?(sortDir===1?'ascending':'descending'):'none'}"><button data-sort="${i}"><strong>${c.label} <em>${i===sortIndex?(sortDir===1?'▲':'▼'):'⇅'}</em></strong><code>${c.key}</code></button></th>`).join('')}<th>操作</th></tr></thead><tbody>${list.map(({r,i})=>`<tr data-row="${i}">${r.map((v,j)=>`<td>${showValue(columns[j],v)}</td>`).join('')}<td><button>详情</button></td></tr>`).join('')}</tbody></table>${list.length?'':'<p class="noRows">暂无匹配记录，请调整搜索条件或重置。</p>'}`;
 sheet.scrollLeft=old;
 $('#rowCount').textContent=`${list.length} 条记录 · ${columns.length} 个字段`;
 sheet.onclick=e=>{let sort=e.target.closest('[data-sort]'),row=e.target.closest('[data-row]');if(sort){let i=+sort.dataset.sort;sortDir=i===sortIndex?-sortDir:1;sortIndex=i;renderSheet()}if(row)recordDetail(+row.dataset.row)}
}
function relatedRows(t,i){
 let links=[];
 for(let [f,keys] of Object.entries(rels[t.key]||{})){
 let value=t.records[i][t.columns.findIndex(c=>c.key===f)];
 for(let k of keys){let ref=tableMap.get(k),j=ref.columns.findIndex(c=>c.key===f);
 let count=ref.records.filter(r=>r[j]===value).length;
 if(count)links.push(`<a href="${goTable(k)}/${f}/${value}">${ref.label} · ${count} 条</a>`)
 }}return links.join('')
}
function recordDetail(i){
 const t=selectedTable,d=$('#recordDialog'),links=relatedRows(t,i);
 d.innerHTML=`<div class="pvTitle"><h2 id="recordTitle">${t.label}详情</h2><button aria-label="关闭详情" id="closeRecord">×</button></div><code>${t.key}</code><p>${t.rule}</p><a class="fieldLink" href="${goTable(t.key)}/fields">查看全部字段说明 →</a><dl>${t.columns.map((c,j)=>`<div><dt>${c.label}<code>${c.key}</code></dt><dd>${showValue(c,t.records[i][j])}</dd></div>`).join('')}</dl>${links?`<h3>关联记录</h3><div class="recordLinks">${links}</div>`:''}`;
 $('#closeRecord').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()};d.showModal()
}
