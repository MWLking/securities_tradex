const $=s=>document.querySelector(s), main=$('main'), icons={
id:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM14 9h5m-5 4h4M5 16q3-5 6 0M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
people:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21v-2q0-5 8-5t8 5v2M17 4q6 4 0 8m2 3q4 1 3 6',
wallet:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h15V8m1 4h-5a2 2 0 0 0 0 4h5Z',
pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
doc:'M5 2h10l4 4v16H5ZM14 2v6h5M9 12h6m-6 4h5',
route:'M4 7h12a3 3 0 0 0 0-6m0 0h0M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M7 10v4q0 4 4 4h4M15 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
chart:'M3 3v18h18M6 15l5-6 4 3 6-8',
bars:'M5 5v14m-2-9h4v5H3ZM12 2v17m-2-14h4v7h-4ZM19 7v15m-2-10h4v6h-4Z',
bank:'M2 9l10-6 10 6H2ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
gift:'M2 8h20v4H2ZM4 12v9h16v-9M12 8v13M12 8Q0 8 6 3q4-2 6 5 3-7 6-5 5 5-6 5Z',
calc:'M5 2h14v20H5ZM9 6h6M9 11h.5m5 0h.5M9 15h.5m5 0h.5M9 18h.5m5 0h.5',
shield:'M12 2l9 4v5q0 7-9 11-9-4-9-11V6ZM8 12l3 3 5-6',
check:'M16 3h4v18H4V3h4m0-1h8v4H8ZM8 13l3 3 5-6',
save:'M6 3h12a1 1 0 0 1 1 1v18l-7-5-7 5V4q0-1 1-1Z',
share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
db:'M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0',
flow:'M9 2h6v6H9ZM2 16h6v6H2ZM16 16h6v6h-6ZM12 8v4m-7 4v-4h14v4',book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15'}
const ico=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const pages={home:'模块总览',flow:'业务流程',preview:'管理表预览',db:'数据字典',saved:'我的收藏'}, find=k=>raw.find(m=>m.id===k),dbs=[...raw,{id:'common',name:'公共基础',db:'db_common',tables:shared.trim().split(';').map(x=>x.split(' '))}];
let saved=[],layout='grid',filter=0,q='',current='',lastScroll=0;
try{saved=JSON.parse(localStorage.atlasBookmarks||'[]')}catch{}
const mark=m=>`<button class="mark ${saved.includes(m.id)?'on':''}" data-save="${m.id}" aria-pressed="${saved.includes(m.id)}" aria-label="${saved.includes(m.id)?'取消收藏':'收藏'}${m.name}" title="${saved.includes(m.id)?'取消收藏':'收藏'}">${ico('save',19)}</button>`;
let timer;function toast(t){$('#toast').textContent=t;$('#toast').className='show';clearTimeout(timer);timer=setTimeout(()=>$('#toast').className='',2100)}
$('#share').innerHTML=ico('share',17)+'分享链接';
$('#share').onclick=async()=>{if(location.protocol==='file:'){toast('请直接发送这份 HTML 文件给对方。');return}let url=current==='saved'?location.href.split('#')[0]:location.href;try{await navigator.clipboard.writeText(url);toast(current==='saved'?'已复制首页链接，收藏仅在本机可见':'已复制当前页面链接')}catch{let d=$('dialog');d.querySelector('input').value=url;d.showModal();d.querySelector('input').select()}}
const search=hint=>`<label class="search">${ico('search',22)}<input type="search" aria-label="搜索" placeholder="${hint}"><kbd>/</kbd></label>`;
const iconbox=m=>`<span class="tile ${m.color}">${ico(m.icon,25)}</span>`;
const card=m=>`<article>${mark(m)}<a href="#${m.id}">${iconbox(m)}<div class="desc"><h3>${m.name}<small>${m.abbr}</small></h3><p>${m.desc}</p></div></a><div class="meta"><a class="laneCount" href="#${m.id}/steps">${ico("flow",16)}流程 · ${journeys.get(m.id).routes.length}</a><a href="${goTable(displayKey(m))}">${ico('db',16)}表格预览 · ${m.tables.length}</a></div></article>`;
const match=(...words)=>words.join(' ').toLowerCase().includes(q.toLowerCase());
function catalog(){
let items=raw.filter(m=>(current!=='saved'||saved.includes(m.id))&&(!filter||m.group===filter)&&(!q||match(...Object.values(m).flat(3),journeys.get(m.id).search,...m.tables.map(t=>fieldWords(tableMap.get(t[0]))))));
$('#num').textContent=items.length;
$('#filters').innerHTML=groups.map((g,i)=>`<button data-group="${i}" class="${i===filter?'selected':''}">${g}</button>`).join('');
$('#views').innerHTML=['grid','list'].map((l,i)=>`<button data-layout="${l}" class="${l===layout?'selected':''}" aria-label="${i?'列表':'网格'}视图">${ico(l,18)}</button>`).join('');
$('#results').className=layout;$('#results').innerHTML=items.map(card).join('')||`<div class="empty">${current==='saved'&&!saved.length?'还没有收藏。点击模块右上角的书签即可收藏。<a href="#home">浏览模块</a>':'没有匹配的模块。<button data-reset>清除筛选</button>'}</div>`}
function listPage(){
const home=current==='home'; main.innerHTML=(home?`<section class="hero"><div class="wrap"><div class="art">${harbour()}</div><div class="intro"><h1>证券业务学习手册</h1><p>从开户到清算交收，系统了解香港与新加坡证券业务。</p>${search("搜索模块、流程、异常或字段")}</div></div></section>`:`<div class="wrap title"><h1>我的收藏</h1><p>收藏仅保存在当前浏览器中。</p>${search("搜索已收藏的模块")}</div>`)+`<section class="wrap catalog"><div class="bar"><h2>${home?'业务模块':'已收藏模块'}<span id="num"></span></h2><div id="views"></div></div><div id="filters"></div><div id="results"></div></section>`;catalog()}
const rows=arr=>`<div class="rows">${arr.map(([k,t])=>{
 const a=tableMap.get(k);
 return `<div class="tr"><a class="tableLink" href="${goTable(k)}"><strong>${t}</strong><span>预览数据</span></a>
 <div><code>${k}</code><br><a class="fieldLink" href="${goTable(k)}/fields">字段说明 · ${a.columns.length} →</a></div>
 <div><p>${a.rule}</p><details><summary>查看字段清单</summary>${a.columns.map(c=>`<code>${c.label} · ${c.key}</code>`).join(' ')}</details></div></div>`
 }).join('')}</div>`;
function dictionary(){let n=0;$('#entries').innerHTML=dbs.map(m=>{let ts=m.tables.filter(t=>match(m.db,m.name,m.abbr,...t,fieldWords(tableMap.get(t[0]))));n+=ts.length;return ts.length?`<section class="part"><h2>${m.id==='common'?m.name:`<a href="#${m.id}/tables">${m.name}</a>`}<small>${m.db}</small></h2>${rows(ts)}</section>`:''}).join('')||'<div class="empty">未找到相关数据表。<button data-reset>清除搜索</button></div>';$('#num').textContent=n}
const routes=[['现金账户买入','kyc ams cash oms ems trade fee clearing settlement recon gl statement'],['证券转仓','crm ams custody asset recon statement'],['保证金风险处置','asset risk oms ems trade clearing settlement recon'],['第三方授权','crm compliance mandate ams oms trade']];
function pathway(i){
 let common=location.hash.split('/')[1]==='common'
 const [name,seq]=routes[i]
 const picks=[[1,6,5,4,5,3,4,4,4,4,5,6],[2,6,5,3,4,4],[6,'b1/2',5,5,3,4,4,4],[1,'b1/2',4,6,2,3]][i]
 const steps=seq.split(' ').map((id,j)=>{
   let [key,num]=String(picks[j]).includes('/')?picks[j].split('/'):['m',picks[j]]
   const r=journeys.get(id).routes.find(a=>a.key===key),n=r.steps[num-1]
   return {...n,module:id,route:key,title:find(id).name,info:n.title+' · '+n.info}
 })
 main.innerHTML=`<div class="wrap reading flowWide"><h1>业务流程</h1><p>跨模块场景列出关键交接点。选择具体业务查看完整泳道、分支和异常处置。</p>
 <details class="routeIndex" ${common?'':'open'}><summary>按模块查找流程 · ${dbs.length}</summary><div>${dbs.map(m=>`<a href="${flowUrl(m.id)}">${m.name}</a>`).join('')}</div></details>
 <div class="tabs">${routes.map(([t],j)=>`<a class="${!common&&j===i?'selected':''}" href="#flow/${j}">${t}</a>`).join('')}<a class="${common?'selected':''}" href="#flow/common">公共审批与审计</a></div>
 <div class="part">${common?lanePage(dbs.at(-1),location.hash.split('/')[2]):`<h2>${name}<small>跨模块泳道图</small></h2>${drawLanes(steps)}`}</div></div>`
}
function detail(m,tab){
let tabs={overview:'业务概览',steps:'流程泳道图',tables:'关联数据表',test:'验收案例'};
if(!tabs[tab])tab='overview';
let steps=`<h2>主要流程</h2><ol>${m.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`,test=`<h2>场景练习</h2><p>${m.question}</p><details><summary>查看参考答案与验收要点</summary><p>${m.answer}</p></details>`;
test+=`<h2>异常验收练习</h2>${journeys.get(m.id).errors.map(e=>`<details><summary>${e.title} · ${e.trigger}</summary><p>首要检查　${e.steps[1].info}</p><p>处理要求　${e.steps[2].info}</p><p>验收结果　${e.end}</p><div class="nodeLinks"><a href="${flowUrl(m.id,e.key)}">追踪异常泳道 →</a><a href="${goTable(e.steps[1].table)}/fields">核查${tableMap.get(e.steps[1].table).label}字段 →</a></div></details>`).join('')}`;
let body={overview:`${learningSteps(m)}<h2>常见状态</h2><div class="states">${m.states.map(s=>`<span>${s}</span>`).join(' › ')}</div>${steps}<h2>相关问题</h2>${m.branches.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}`,steps:tab==='steps'?lanePage(m,location.hash.split('/')[2]):'',tables:`<h2>${m.db}<small>${m.tables.length} 张表</small></h2><p>点击表名查看模拟记录和字段详情。</p>${rows(m.tables)}`,test}[tab];
let i=raw.indexOf(m);main.innerHTML=`<div class="wrap reading ${tab==='steps'?'flowWide':''}"><div class="crumb"><a href="#home">模块总览</a>　/　${groups[m.group]}</div><div class="bar">${iconbox(m)}<h1>${m.name}<small>${m.abbr}</small></h1>${mark(m)}</div><p>${m.desc}</p><div class="tabs">${Object.entries(tabs).map(([v,t])=>`<a href="#${m.id}/${v}" class="${v===tab?'selected':''}">${t}</a>`).join('')}</div><a class="modulePreview" href="${goTable(displayKey(m))}">${ico('db',18)}管理表预览 · ${m.tables.length} 张表</a><div class="part">${body}</div><div class="after">${i?`<a href="#${raw[i-1].id}">上一节 · ${raw[i-1].name}</a>`:'<a href="#home">模块总览</a>'}${i<raw.length-1?`<a href="#${raw[i+1].id}">下一节 · ${raw[i+1].name}</a>`:'<a href="#home">返回总览</a>'}</div></div>`}
function render(){
let [id,tab]=location.hash.slice(1).split('/'),m=find(id),prev=current;current=m?id:([...Object.keys(pages),'sources'].includes(id)?id:'home');
let restore=current==="home"&&(find(prev)||prev==="preview");
if(!restore&&current!=='preview'&&!m){filter=0;q=''}
$('nav').innerHTML=Object.entries(pages).map(([k,t])=>`<a href="#${k}" class="${(m?'home':current)===k?'active':''}">${k==='saved'?ico('save',16):''}${t}</a>`).join('');
document.title=(m?.name||pages[current]||'参考资料')+' · 证券业务图谱';
if(current==="preview")preview(tab,...location.hash.slice(1).split("/").slice(2));else if(m)detail(m,tab);else if(current==='flow')pathway(routes[+tab]?+tab:0);else if(current==='db'){main.innerHTML=`<div class="wrap reading"><h1>数据字典<span id="num"></span></h1><p>共 ${[...tableMap.values()].reduce((n,t)=>n+t.columns.length,0).toLocaleString()} 个字段。点击字段说明可查业务键、类型、必填条件、校验规则与示例。表结构为教学设计。</p>${search('输入表名、字段名或业务关键词')}<div id="entries"></div></div>`;dictionary()}
else if(current==='sources'){main.innerHTML=`<div class="wrap reading"><h1>参考资料</h1><p>本手册采用示例系统设计，实际业务需核对最新市场规则、牌照范围和客户协议。</p><div class="part sources"><a href="https://www.hkex.com.hk/Services/Settlement-and-Depository/Settlement?sc_lang=en">香港交易所 · 证券交收与 CCASS</a><a href="https://rulebook.sgx.com/rulebook/92-settlement-basis-and-eligibility-clearing-cdp">新加坡交易所 · 规则 9.2 与 CDP 清算资格</a><a href="https://www.hkex.com.hk/Services/Trading/Securities/Overview/Trading-Mechanism/HKIDR?sc_lang=en">香港交易所 · 投资者识别制度</a><a href="https://www.sfc.hk/en/Rules-and-standards/Account-opening">香港证监会 · 客户开户</a><a href="https://www.mas.gov.sg/-/media/amld-amendments---30-june-2025/mas-notice-sfa04-n02.pdf">新加坡金融管理局 · 资本市场中介反洗钱通知（PDF）</a></div></div>`}
else listPage();
let inp=$('.search input');if(inp){inp.value=q;inp.oninput=()=>{q=inp.value.trim();current==='db'?dictionary():catalog()}}
scrollTo(0,restore?lastScroll:0)
if(tab==='steps'||tab==='common'){
 const [, ,route,point]=location.hash.split('/')
 if(point==='results')$('.outcomes')?.scrollIntoView?.({block:'start'})
 else if(point)$('.focusRow')?.scrollIntoView?.({block:'center'})
 else if(route)$('.laneTitle')?.scrollIntoView?.({block:'start'})
}
}
document.addEventListener('click',e=>{
let t=e.target.closest('button,a');if(!t)return;
if(current==='home'&&t.matches('article a'))lastScroll=scrollY;
let d=t.dataset;if(d.save){let k=d.save;saved=saved.includes(k)?saved.filter(a=>a!==k):saved.concat(k);try{localStorage.atlasBookmarks=JSON.stringify(saved);toast(saved.includes(k)?'已加入我的收藏':'已取消收藏')}catch{toast('浏览器限制存储，收藏仅在本页有效')}if(current==='saved')catalog();else t.outerHTML=mark(find(k))}
if(d.group){filter=+d.group;catalog()}if(d.layout){layout=d.layout;catalog()}if('reset'in d){q='';filter=0;$('.search input').value='';current==='db'?dictionary():catalog()}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&e.target.tagName!=='INPUT'&&$('.search input,#rowQuery')){e.preventDefault();$('.search input,#rowQuery').focus()}});
window.onhashchange=render;history.scrollRestoration='manual';
