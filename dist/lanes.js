// Route IDs (m, b1..., e1...) are stable links within a module.
const flowUrl=(id,route='m')=>(id==='common'?'#flow/common':'#'+id+'/steps')+(route==='m'?'':'/'+route)
const routeUrl=(id,key,index)=>flowUrl(id,key)+(index?(key==='m'?'/m':'')+'/'+index:'')
function parseNode(line){
 const [,role,table,title]=line.match(/^(\S+) (\w+) (.+)$/)
 if(!tableMap.has(table))throw Error('Missing table '+table)
 return {role,table,title}
}
function buildJourneys(){
 const index=new Map()
 let group,i
 for(const line of flowText.trim().split('\n')){
  if(line.startsWith('#')){
   const [id,...title]=line.slice(1).split(' ')
   group={id,main:{key:'m',title:title.join(' '),steps:[]},branches:[],errors:[]}
   index.set(id,group)
  }else if(line.startsWith('+')){
   const [title,...steps]=line.slice(1).split('|')
   group.branches.push({key:'b'+(1+group.branches.length),title,steps:steps.map(text=>{
    const n=parseNode(text)
    const [action,info]=n.title.split('~')
    if(!action||!info)throw Error('Missing action or instructions: '+text)
    return {...n,info,title:action}
   })})
  }else if(line){
   const [step,info,state]=line.split('|')
   group.main.steps.push({...parseNode(step),info,state})
  }
 }
 function origin(g,ref){
  if(ref==='-')return null
  const [key,at]=ref.split('/')
  const parent=key==='m'?g.main:g.branches[Number(key.slice(1))-1]
  const node=parent.steps[at-1]
  if(!node)throw Error(g.id+ref)
  return {key,at:Number(at),label:parent.title+' · '+at+' '+node.title,role:node.role,table:node.table}
 }
 for(const line of branchText.trim().split('\n')){
  if(!line.includes('|')){group=index.get(line);i=0;continue}
  const [ref,trigger,end]=line.split('|')
  Object.assign(group.branches[i++],{from:origin(group,ref),trigger,end})
 }
 const owners={kyc:'复核岗',crm:'审核岗',ams:'账户岗',asset:'资产服务',oms:'交易服务',ems:'运维岗',trade:'对账岗',market:'市场岗',cash:'财务岗',custody:'托管岗',ca:'对账岗',fee:'财务岗',clearing:'复核岗',settlement:'清算岗',recon:'对账岗',gl:'财务主管',statement:'结单岗',risk:'风控主管',mandate:'合规岗',compliance:'合规主管',common:'审计岗'}
 for(const line of (exceptionText.trim()+'\n'+extraExceptions).split('\n')){
  if(!line.includes('|')){group=index.get(line);i=0;continue}
  const {id}=group
  const [title,action]=(id==='common'?commonCases:find(id).branches)[i]
  const [first,stop,end]=line.split('|')
  const [pos,...rest]=first.split(' '), {role,table,title:trigger}=parseNode(rest.join(' '))
  const from=origin(group,exceptionOrigins[id]?.[i+1]||'m/'+pos)
  const related=group.branches[(followUps[id]?.[i]||0)-1]
  group.errors.push({key:'e'+(++i),title,from,trigger,end,related,steps:[
   {role:from.role,table:from.table,title:'识别异常',info:trigger},
   {role,table,title:'受理与控制',info:stop},
   {role,table,title:'核查与处理',info:action},
   {role:owners[id]===role?'复核岗':owners[id],table,title:'复核处理结果',info:end}
  ]})
 }
 for(const line of incidentText.split('\n')){
  const [heading,...parts]=line.split('|')
  const [id,ref,title]=heading.split(' '),g=index.get(id)
  const steps=parts.map((part,i)=>{
   const s=parseNode(part)
   return {...s,info:s.title,title:['识别异常','限制影响','核查原因','恢复或结案'][i]}
  })
  g.errors.push({key:'e'+(g.errors.length+1),title,steps,from:origin(g,ref),trigger:steps[0].info,end:steps.at(-1).info})
 }
 for(const g of index.values()){
  g.routes=[g.main,...g.branches,...g.errors]
  g.search=g.routes.flatMap(r=>[r.title,r.trigger,r.end,...r.steps.flatMap(s=>[s.role,s.table,s.title,s.info,s.state])]).join(' ')
 }
 return index
}
const journeys=buildJourneys()
connectOutcomes(journeys)
const fieldWords=t=>[t.rule,...t.columns.flatMap(c=>[c.label,c.key])].join(' ')
const routeKind=r=>r.key==='m'?'主流程':r.key.startsWith('b')?'分支':'异常'
const detailLink=(id,r,cls='')=>`<a class="${cls}" href="${flowUrl(id,r.key)}"${cls==='isRoute'?' aria-current="page"':''}>${cls==='exception'||cls==='option'?routeKind(r)+' · ':''}${r.title}</a>`
function routeMenu(g,selected){
 return [[g.main],g.branches,g.errors].map((list,i)=>`<div class="choices group${i}"><b>${['主流程','分支流程','异常处理'][i]}${i?' · '+list.length:''}</b><div>${list.map(r=>detailLink(g.id,r,r===selected?'isRoute':'')).join('')}</div></div>`).join('')
}
function roleLane(role){
 if(/^(客户|授权双方|代理人|授权代表)$/.test(role))return '客户与代理'
 if(/^(银行|交易通道|托管商|上游券商|结算机构|监管接口|外汇对手方)$/.test(role))return '外部机构'
 if(/合规|复核|审核|授信|风控岗|主管|审计/.test(role))return '审核与风控'
 if(role!=='客户服务'&&/服务|网关$|任务/.test(role))return '内部系统'
 return '业务运营'
}
function drawLanes(steps,g,r,focus){
 const exact=[...new Set(steps.map(n=>n.role))]
 const grouped=exact.length>6
 const column=n=>grouped?roleLane(n.role):n.role
 const columns=[...new Set(steps.map(column))]
 const n=columns.length,pos=node=>columns.indexOf(column(node))
 const xy=k=>(k+.5)/n*100
 const diagram=steps.map((s,i)=>{
  const t=tableMap.get(s.table),x=pos(s),next=steps[i+1],y=next?pos(next):x
  const forks=g?g.routes.filter(b=>b.from?.key===r.key&&b.from.at===i+1):[]
  const more=s.module?`<a href="${flowUrl(s.module,s.route)}">查看模块泳道 →</a>`:''
  const tip=next?`<div class="connector"><svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><path d="M${xy(x)} 0 V15 H${xy(y)} V28" vector-effect="non-scaling-stroke"/></svg><i style="left:${xy(y)}%"></i></div>`:''
  return `<div class="laneRow${i+1===focus?' focusRow':''}" id="lane-${i+1}">
   <div class="track" style="--axis:${xy(x)}%;--line:${i===0?'50%':0};--span:${!i||!next?'50%':'100%'}"><div class="node" data-step="${i+1}" style="grid-column:${x+1}"><small>${String(i+1).padStart(2,'0')} · ${s.role}</small><strong>${s.title}</strong>${s.state?`<em>${s.state}</em>`:''}</div></div>
   <div class="explain"><div class="narrowTitle"><b>${i+1} · ${s.role}</b>${s.state?`<span>${s.state}</span>`:''}<strong>${s.title}</strong></div><p>${s.info}</p>
    <div class="nodeLinks">${more}<a href="${goTable(s.table)}">${t.label}</a><a href="${goTable(s.table)}/fields">字段 · ${t.columns.length}</a></div>
    ${forks.length?`<div class="forks">${forks.map(f=>detailLink(g.id,f,f.key.startsWith('e')?'exception':'option')).join('')}</div>`:''}
   </div></div>${tip}`
 }).join('')
 return `<div class="lanePanel">
  <input type="checkbox" id="compact"><label for="compact">紧凑列表</label><span class="guide">按编号阅读，点击步骤旁的链接查看分支、异常或字段。</span>
  <div class="laneScroll" tabindex="0" role="region" aria-label="角色泳道图"><div class="laneGrid" style="--cols:${n}">
   <div class="laneHeader"><div class="track">${columns.map(a=>`<b>${a}</b>`).join('')}</div><b>处理要求与关联表</b></div>
   ${diagram}
  </div></div></div>`
}
function lanePage(m,route){
 const g=journeys.get(m.id),r=g.routes.find(a=>a.key===route)||g.main
 const isError=r.key.startsWith('e')
 const focus=Number(location.hash.split('/')[3])
 document.title=r.title+' · '+m.name+' · 证券业务图谱'
 return `<div class="laneBook${isError?' handling':''}">
 ${routeMenu(g,r)}
 <div class="laneTitle"><h2>${r.title}<small>${r.steps.length} 步 · ${new Set(r.steps.map(s=>s.role)).size} 个角色</small></h2>
 ${r.from?`<a class="origin" href="${routeUrl(m.id,r.from.key,r.from.at)}">↩ 来源步骤　${r.from.label}</a>`:''}</div>
 ${r.trigger?`<div class="decision"><b>${isError?'异常触发':'进入条件'}</b><span>${r.trigger}</span><b>${isError?'恢复或结案':'后续去向'}</b><span>${r.end}</span></div>`:''}
 ${isError?`<a class="decisionJump" href="${flowUrl(m.id,r.key)}/results">查看 ${r.results.length} 种核查结果与下一步 ↓</a>`:''}
 ${drawLanes(r.steps,g,r,focus)}
 ${outcomePanel(r)}
 ${r.related?`<div class="nextRoute">相关操作　${detailLink(m.id,r.related)} →</div>`:''}
 <h2>异常处理速查</h2><div class="caseList">${g.errors.map(e=>`<a href="${flowUrl(m.id,e.key)}"><strong>${e.title} ↗</strong><span>${e.trigger}</span><span>${e.steps[1].role} · ${e.steps[1].info}</span><span>${e.end}</span></a>`).join('')}</div>
 </div>`
}
function learningSteps(m){
 const g=journeys.get(m.id)
 return `<a class="laneEntry" href="${flowUrl(m.id)}">${ico('flow',19)}查看角色泳道图 · ${g.branches.length} 条分支 · ${g.errors.length} 项异常 →</a>`
}
function tableRoutes(key){
 let links=[]
 for(const g of journeys.values())for(const r of g.routes){
  r.steps.forEach((s,i)=>{
   if(s.table===key)links.push(`<a href="${routeUrl(g.id,r.key,i+1)}">${routeKind(r)} · ${r.title} · 第 ${i+1} 步 · ${s.role}</a>`)
  })
 }
 return links.length?`<details class="uses"><summary>关联流程 · ${links.length} 个步骤</summary><div class="nodeLinks">${links.join('')}</div></details>`:''
}
