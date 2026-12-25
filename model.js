// Field definitions, example values and business constraints are kept separate.
defineFields(`
reject_reason 拒绝原因 — — 资料不完整
issued_date 签发日 2024-01-10 2025-03-21 2023-04-30
storage_ref 存储引用 OBJ01 OBJ02 OBJ03
verified_by 核验人 OP08 OP09 OP11
proof_ref 凭证索引 PR01 PR02 PR03
failure_code 异常代码 — — ERR_03
product_scope 产品范围 股票 股票及ETF ETF
identity_id 身份资料号 ID01 ID02 ID03
primary_flag 是否首选 是 否 是
watermark 流水水位 W0101 W0102 W0103
reversal_ref 冲正关联号 — — RV003
stale_flag 行情过期 否 否 是
retry_count 重试次数 0 1 2
source_channel 申请渠道 APP PC 柜台
rounding 舍入方式 四舍五入 进位 舍尾
buying_power 购买力 38008.00 72300.50 82000.00
`)
for(const [k,n] of Object.entries({submitted_at:'提交时间',review_due:'处理期限',verified_at:'核验时间',requested_at:'请求时间',assigned_at:'分派时间',decided_at:'决定时间',consent_at:'同意时间',released_at:'解除时间',closed_at:'关闭时间',accepted_at:'受理时间',received_at:'接收时间',connected_at:'连接时间',started_at:'开始时间',executed_at:'成交时间',cutoff_at:'截止时间',issued_at:'发出时间',assessed_at:'评估时间',created_at:'创建时间',updated_at:'更新时间'})){
 const time=({submitted_at:'09:10',review_due:'18:00',accepted_at:'09:20',executed_at:'10:12',closed_at:'17:00',created_at:'09:00',updated_at:'17:10',cutoff_at:'16:00'})[k]||'10:00'
 sampleFields[k]={label:n,vals:days.map(d=>d+' '+time)}
}
const overrides={
 kyc_document:{verified_at:['2026-03-16 09:35','2026-03-17 09:35','—'],verified_by:'OP08 OP09 —'},
 kyc_review_task:{decision:'通过 待补件 待审核',reject_reason:'— — —',decided_at:['2026-03-16 10:10','2026-03-17 10:10','—']},
 order_version:{source:'APP PC 柜台',reason:'客户改单 新建委托 客户改单',effective_at:days.map(d=>d+' 09:22')},
 order_status_log:{source:'网关回报 网关回报 交易路由',reason:'全部成交 部分成交 送出待确认'},
 cash_ledger_entry:{biz_type:'客户入金 内部划入 退回款项',biz_no:'DEP001 TRF002 RT003',journal_id:'JV101 JV102 JV103',reversal_ref:'— — —'},
 asset_snapshot:{base_currency:'HKD SGD HKD',cash_total:'40008.00 33442.50 86000.00',debt_total:'0.00 20000.00 0.00',net_asset:'70008.00 16652.50 92400.00'},
 account_statement:{base_currency:'HKD SGD HKD',net_asset:'70008.00 16652.50 92400.00',template_type:'月结单 月结单 月结单',issued_at:['2026-04-01 10:00','—','—'],created_at:Array(3).fill('2026-04-01 08:00'),updated_at:Array(3).fill('2026-04-01 10:00')},
 fee_item:{gl_account_id:'5101 5102 2202'},
 journal_header:{event_type:'资金划转及收费 交易收费 融资计息'},

 legal_entity:{entity_id:'HK01 SG01 HK02',base_currency:'HKD SGD HKD'},
 brokerage_account:{base_currency:'HKD SGD HKD'},
 market:{market_code:'HK SG GEM'},exchange:{mic_code:'XHKG XSES XHKG'},
 customer_person:{customer_id:'C1001 C1002 C1004'},customer_corporate:{customer_id:'C1005 C1006 C1003'},
 customer_beneficial_owner:{customer_id:'C1003 C1005 C1006'},
 cash_balance:{unsettled_payable:'9992.00 0.00 0.00',loan:'0.00 20000.00 0.00'},
 cash_reservation:{released_at:['2026-03-16 10:12:09','—','—'],order_id:'O1001 — O1003'},security_reservation:{order_id:'O2001 O1002 O2003'},
 trade_order:{gross_amount:'9977.00 642.00 0.00',channel:'APP PC 柜台',reject_reason:'— — —',mandate_id:'— — —',accepted_at:['2026-03-16 09:20','2026-03-17 09:20','—'],reservation_id:'RS001 RS002 RS003',session_type:'连续交易 连续交易 连续交易'},
 trade_execution:{confirm_status:'已确认 已确认 已确认',account_id:'A1001 A1001 A1001',instrument_id:'HK-0801 HK-0801 HK-0801',channel_id:'GW01 GW01 GW01',side:'买入 买入 买入',market:'香港 香港 香港',currency:'HKD HKD HKD',trade_date:'2026-03-16 2026-03-16 2026-03-16',settlement_date:'2026-03-18 2026-03-18 2026-03-18',executed_at:['2026-03-16 10:12:01','2026-03-16 10:12:06','2026-03-16 10:12:08']},
 clearing_trade_detail:{batch_id:'BT001 BT001 BT001'},
 trade_fee_detail:{rounding:'四舍五入 四舍五入 四舍五入',journal_id:'JV201 JV201 JV201',order_id:'O1001 O1001 O1001',fee_code:'COMM COMM COMM',fee_item_id:'FI001 FI001 FI001',currency:'HKD HKD HKD',rule_version:'V3 V3 V3'},
 trade_confirmation:{confirm_status:'已确认 已确认 已确认',confirmed_at:Array(3).fill('2026-03-16 10:21'),account_id:'A1001 A1001 A1001'},trade_daily_summary:{fee_amount:'15.00 0.00 0.00'},
 statement_trade_detail:{order_id:'O1001 O1001 O1001',statement_id:'ST001 ST001 ST001'},
 statement_fee_detail:{statement_id:'ST001 ST001 ST001',currency:'HKD HKD HKD',actual_amount:'4.49 6.00 4.51',fee_code:'COMM COMM COMM',fee_item_id:'FI001 FI001 FI001'},
 client_settlement_obligation:{trade_id:'T1001 T1002 T1003',account_id:'A1001 A1001 A1001',instrument_id:'HK-0801 HK-0801 HK-0801',currency:'HKD HKD HKD',batch_id:'BT001 BT001 BT001',cash_due:'-2989.49 -3998.00 -3004.51',security_due:'300 400 300',confirmed_qty:'300 400 300',confirmed_amount:'2989.49 3998.00 3004.51',settlement_mode:'DVP DVP DVP',status:'已交收 已交收 已交收',trade_date:'2026-03-16 2026-03-16 2026-03-16',settlement_date:'2026-03-18 2026-03-18 2026-03-18'},
 security_position:{market_value:'30000.00 3210.00 6400.00'},
 asset_valuation_detail:{provider:'行情源A 行情源B 行情源A',quantity:'3000 1000 800',base_currency:'HKD HKD HKD'},
 position_snapshot:{quantity:'3000 1000 800'},
 position_lot:{remaining_qty:'700 100 500'},
 security_transfer_confirmation:{remaining_qty:'300 0 200'},
 asset_freeze_record:{amount:'2000.00 — 5000.00',instrument_id:'— SG-0802 —',currency:'HKD — HKD'},
 withdrawal_application:{idempotency_key:'WD-001 WD-002 WD-003',amount:'2000.00 1000.00 5000.00',status:'已付款 银行处理中 已拒绝',payment_id:'PAY001 PAY002 —',confirmed_at:['2026-03-16 10:21','—','—']},
 payment_instruction:{confirmed_at:['2026-03-16 10:21','—','2026-03-18 15:12'],idempotency_key:'PAY-001 PAY-002 PAY-003',amount:'2000.00 1000.00 5000.00',withdrawal_id:'WD001 WD002 WD004',channel:'银行接口 银行文件 银行接口',status:'已付款 待查证 已失败'},
 payment_callback:{amount:'2000.00 1000.00 5000.00'},
 deposit_application:{status:'已入账 待复核 待认领',matched_amount:'10000.00 2000.00 0.00',journal_id:'JV101 — —',reject_reason:'— — —'},
 bank_transaction:{direction:'收款 收款 收款',matched_amount:'10000.00 2000.00 0.00'},
 bank_transaction_match:{deposit_id:'DEP001 DEP002 DEP004',transaction_id:'TX001 TX002 TX004'},
 recon_case_log:{action:'认领 核实 关闭'},
 margin_call:{shortfall_amount:'0.00 2000.00 5000.00'},
 risk_snapshot:{valuation_time:days.map(d=>d+' 16:10'),buying_power:'0.00 0.00 0.00',shortfall_amount:'0.00 2000.00 5000.00'},
 daily_trial_balance:{biz_date:'2026-03-16 2026-03-16 2026-03-16',currency:'HKD HKD HKD',book_id:'BK001 BK001 BK001',gl_account_id:'1001 2201 5101'},
 journal_line:{account_id:'A1001 A1001 A1001',posting_date:'2026-03-16 2026-03-16 2026-03-16',base_currency:'HKD HKD HKD',fx_rate:'1.0000 1.0000 1.0000'},
 gl_account:{gl_account_id:'1001 2201 5101',book_id:'BK001 BK001 BK001'},
 settlement_instruction_detail:{quantity:'1000 300 800'},
 settlement_fail_record:{remaining_qty:'500 100 200'},
 order_cancel_request:{status:'已撤销 待确认 已拒绝'},order_amend_request:{status:'已改成 待确认 已拒绝'},
 kyc_application:{reject_reason:'— — —'},
 order_validation_log:{threshold:'12000 300 400'},
 approval_task:{decision:'通过 待复核 退回'},
 customer_address:{postal_code:'— ••1234 —'}
}
for(const k of ['trade_execution','trade_fee_detail','trade_confirmation','clearing_trade_detail','client_settlement_obligation','statement_trade_detail','statement_fee_detail','journal_line']){
 const date=k.startsWith('statement_')?'2026-04-01':'2026-03-16'
 overrides[k].created_at=Array(3).fill(date+' 09:00')
 overrides[k].updated_at=Array(3).fill((k==='client_settlement_obligation'?'2026-03-18':date)+' 17:10')
}
for(const t of ['clearing_trade_detail','statement_trade_detail'])
 for(const k of ['account_id','instrument_id','currency','side','trade_date','settlement_date'])overrides[t][k]=overrides.trade_execution[k];
const constraints={
 order_id:'一笔委托可产生多笔成交。改单保留原委托号，委托版本递增。',
 external_order_no:'按交易通道和交易日限定唯一性。结果未知时用它查询原单。',
 price:'报价币种每股单价，限价须大于零且符合当时价格档位。市价类指令按类型决定是否允许空值。',
 quantity:'使用约定数量单位，委托数量大于零并匹配整手或碎股规则。余额快照允许零。',
 filled_qty:'所有有效成交股数累计，撤销或更正后重算。',
 leaves_qty:'有效总股数减累计成交和确认撤销量。不得为负。',
 cancelled_qty:'只累计已获上游确认撤销的数量，不含申请中的数量。',
 avg_fill_price:'累计有效成交金额 ÷ 累计成交量。零成交时留空，不提前舍入。',
 fill_qty:'本次回报的增量股数，不是累计成交股数。',
 exec_id:'外部成交号。按通道和交易日去重，重放不得再次记账。',
 gross_amount:'成交价乘成交股数的合计，未扣佣金、税费。',
 fee_amount:'对应业务币种的实际费额。按规则版本、计费单位及尾差处理复算。',
 cash_due:'应收为正，支付为负。客户买入应付包括由客户承担的费用。',
 security_due:'应收证券记正数，应交付记负数，实际交付后逐次核销。',
 settlement_date:'依据市场、产品和币种的适用交收日历推算，不能直接加自然日。',
 trade_date:'以场所业务日归属成交，跨午夜回报仍保留原交易日。',
 value_date:'按银行或渠道确认的起息日，不与系统收到报文时间混用。',
 withdrawal_hold:'仅计未终结的出金冻结。银行状态未知时保留，付款或确认失败后核销。',
 available_cash:'本例为已交收扣除未付与各项独立冻结，不含融资额度。',
 buying_power:'现金及按政策可使用的额度合计，受实时授信和证券限制约束。',
 withdrawable_cash:'结算后可提余额扣除待付、冻结及其他保留款，不含尚未到账的授信。',
 economic_qty:'已交收数量加待收减待交付，挂单不直接改变经济持仓。',
 confirmed_qty:'以外部确认批次的实交数量记账，不允许超量核销。',
 outstanding_amount:'应收欠款减去已确认归还部分，未到账款不得扣减。',
 idempotency_key:'相同作用域和请求内容重用原结果，同键异参拒绝并报警。',
 rule_version:'按业务生效时点确定并固化，历史重算不得直接取当前最新版。',
 match_score:'模型评分用于筛选。保留模型或名单版本，不能直接用作最终认定。',
 version:'同一业务对象内递增；写入时比对旧值，冲突先重新读取。',
 shortfall_amount:'按最新有效快照和政策计算，低于零按零计，不直接据此自动下单。',
 deadline:'按约定时区判定截止时间，超时转复核并保存通知记录。',
 approved_at:'以最终审批结果为准，不能早于申请时间。',
 trace_id:'贯穿请求、消息、回执和凭证，用于端到端排查。',
 fx_rate:'每单位原币折算的目标币数量，必须大于零并带估值时点。',
 biz_event_id:'绑定上游业务事件，重复消费应返回原凭证。',
 journal_id:'同一凭证可含多条分录；按本位币汇总必须借贷平衡。',
 reviewed_at:'记录复核真正完成时间，待复核为空。',
 debit:'借方本币或原币金额，非负且不可与同一行贷方同时为正。',
 credit:'贷方金额与借方互斥，借贷双方在同一账套核平。',
 external_ref:'由对手方回传，须与来源系统及原始请求共同定位。'
}
const fk={
 account_id:'brokerage_account',customer_id:'customer',entity_id:'legal_entity',instrument_id:'instrument',order_id:'trade_order',trade_id:'trade_execution',journal_id:'journal_header',channel_id:'trade_channel',custodian_id:'custodian',location_id:'custody_location',cash_account_id:'cash_account',deposit_id:'deposit_application',withdrawal_id:'withdrawal_application',transaction_id:'bank_transaction',payment_id:'payment_instruction',fee_item_id:'fee_item',fee_id:'trade_fee_detail',statement_id:'account_statement',book_id:'gl_book',margin_call_id:'margin_call',case_id:'recon_case',mandate_id:'asset_mandate',file_id:'file_metadata',bank_id:'bank',market_id:'market',exchange_id:'exchange',obligation_id:'client_settlement_obligation',entitlement_id:'ca_entitlement',role_id:'sys_role',job_id:'batch_job',portfolio_id:'portfolio',quote_id:'fx_quote',gl_account_id:'gl_account',instance_id:'approval_instance',freeze_id:'asset_freeze_record',session_id:'gateway_session'
}
function reference(m,t,k){
 const map={application_id:m.id==='kyc'?'kyc_application':null,case_id:m.id==='compliance'?'compliance_case':'recon_case',plan_id:m.id==='risk'?'liquidation_plan':'fee_plan',transfer_id:m.id==='custody'?'security_transfer_order':null,event_id:m.id==='ca'?'corporate_action_event':m.id==='risk'?'risk_event':'business_event',instruction_id:m.id==='custody'?'security_transfer_instruction':'settlement_instruction',bank_account_id:['bank_transaction','payment_instruction'].includes(t)?'broker_bank_account':'customer_bank_account',batch_id:({statement:'statement_batch',recon:'recon_batch',clearing:'clearing_batch'})[m.id]}
 let dest=map[k]||fk[k];return dest===t?null:dest
}
const when={failure_code:'失败或拒绝时',reject_reason:'审核或请求被拒时',closed_at:'关闭时',released_at:'解除冻结时',expires_at:'设有期限时',confirmed_at:'取得确认后',revoked_at:'撤销生效后',accepted_at:'收到受理回执时',avg_fill_price:'累计成交大于零时',reversal_ref:'冲正时',mandate_id:'代理提交时',opened_account:'开户成功后',missing_items:'要求补件时',tin_missing:'未提供税号时',payment_id:'已生成付款指令时',journal_id:'完成记账后',freeze_qty:'按股冻结时',delist_date:'发生退市时',bid:'存在买盘时',ask:'存在卖盘时',bid_qty:'存在买盘时',ask_qty:'存在卖盘时',decided_at:'已作决定时',verified_at:'核验结束后',actual_amount:'结算确认时',external_order_no:'已分配外部编号时',proof_ref:'须提交凭证时',cost_price:'已核实成本时'}
function describe(c,t,m){
 const k=c.key,vals=c.vals.filter(v=>v!=='—'),v=vals[0]||'',key=t.keys.includes(k);
 let type='varchar(128)',rule='',target=reference(m,t.key,k),cond=c.optional||vals.length<3||['failure_code','reject_reason','closed_at','released_at','expires_at','confirmed_at','revoked_at','accepted_at','reversal_ref','decided_at','verified_at'].includes(k);
 const sensitive=/cipher|mask|^name$|^birth_date$|^bcan$|^latin_name$|^account_no$|raw_payload|credential_ref|^tax_id|^alias$|^employer$/.test(k);
 if(t.key==='corporate_action_option'&&k==='rate'){type='varchar(32)';rule='示例合并展示每股权益数值和单位。计量时须按现金或股份拆分单位。'}
 else if(sensitive){rule='前台脱敏，按角色授权访问。导出须审计，敏感原值不得进入普通日志。';type=k==='birth_date'?'date':'varchar(512)'}
 else if(/(_id|_no|_ref|_key)$/.test(k)&&k!=='line_no'&&k!=='sequence_no'){type='varchar(64)';rule=target?'关联 '+target+'，核对归属及业务时点。':'保留来源系统原始标识及前导零，同一对象重试不另发号。'}
 else if(/_at$|_time$|_due$|^deadline$|^last_heartbeat$/.test(k)&&!['start_time','end_time','cash_due','security_due'].includes(k)){type='timestamptz';rule='存储带时区的时间戳，按业务所在时区展示，示例为 UTC+8。'}
 else if(/_date$|^effective_from$/.test(k)){type='date';rule='按业务日历记录日期。有效期起日不得晚于止日。'}
 else if(/^\d\d:\d\d/.test(v)){type='time';rule='结合市场本地时区及当日会话判断。'}
 else if(/currency|_ccy/.test(k)){type='char(3)';rule='使用三位大写币种代码，不同币种不得未经换算直接汇总。'}
 else if(vals.length&&vals.every(x=>x==='是'||x==='否')){type='boolean';rule='是或否；未采集时不得默认为否。'}
 else if(/%$/.test(v)){type='numeric(18,10)';rule='界面显示百分数，入库存小数。例 60% 存为 0.6。'}
 else if(/qty|^quantity$|^security_due$|^lot_size$/.test(k)){type='numeric(24,8)';rule=/delta|net_qty|security_due/.test(k)?'以股为单位，增加为正、减少为负。':'按股记录，数量非负，精度及交易单位按证券规则校验。'}
 else if(/price|rate|^bid$|^ask$|tick_size|unit_cost/.test(k)&&/^\d/.test(v)){type='numeric(28,10)';rule='按报价方向和有效精度保存，交易价格须满足适用价档。'}
 else if(/amount|cash|payable|receivable|balance|fee$|^credit$|^debit$|_total$|loan$|principal|_pnl|buying_power|market_value|_asset$|_hold$|_gap$|credit_limit|collateral_value|^limit$|exposure|_loss$|credit_room|opening_nav|net_flow|_interest$|^available_credit$|^used_credit$|_charge$/.test(k)||/^[-+]?\d+\.\d+$/.test(v)){type='numeric(28,8)';rule='按业务原币或指定估值币种计量，结算时按币种精度和舍入规则处理。'}
 else if(/^\d+$/.test(v)&&!/_code|_no|^account/.test(k)){type='integer';rule='以整数记录，计数不得为负，按业务版本复核。'}
 else if(/status|_flag|stage|_type|direction|^side$|^tif$|decision|_state|result|_level|^market$|channel|^cycle$|_mode/.test(k))rule='示例取值为 '+[...new Set(vals)].join('、')+'。按有效业务配置校验。'
 else rule=c.label+'随'+t.label+'保存，按原始凭证或生效配置核对。'
 const specific=t.key==='asset_freeze_record'?{amount:'按金额冻结时',currency:'按金额冻结时',instrument_id:'按股冻结时'}:t.key==='recon_result'?{internal_ref:'存在内部记录时',external_ref:'存在外部记录时'}:{};
 if(k==='channel'&&['trade_order','payment_instruction'].includes(t.key))c.label=t.key==='trade_order'?'委托渠道':'付款渠道'
 if(k==='estimated_amount'&&t.key==='trade_order')c.label='预估费用'
 let need=key?'业务键':specific[k]||((cond||k==='price'&&t.key==='trade_order')?(k==='price'?'限价委托时':when[k]||'可选'):'必填');
 return {...c,type,need,target,sensitive,rule:sensitive?rule:constraints[k]||rule}
}
const specs=new Map(schemaText.split('\n').map(line=>{
 const [k,keys,rule,fields]=line.split('|');return [k,{keys:keys.split(' '),rule,fields:fields.split(' ')}]
}))
function expand(t,m){
 let a=sampleTable(t),spec=specs.get(a.key);
 if(!spec)throw Error(a.key);
 a.keys=spec.keys;a.rule=spec.rule;a.m=m;a.core=a.columns.length
 const cols=new Map(a.columns.map(c=>[c.key,c]))
 for(let token of [...spec.fields,'created_at','updated_at','trace_id']){
  let [key,label,...rest]=token.replace(/\?$/,'').split(':'),vals=rest.join(':').split('/');
  if(label){if(vals.length===1)vals=Array(3).fill(vals[0]);cols.set(key,{key,label,vals,optional:token.endsWith('?')})}
  else if(!cols.has(key))cols.set(key,{key,...(customFields[a.key+'.'+key]||sampleFields[key]),optional:token.endsWith('?')})
 }
 a.columns=[...cols.values()].map(c=>{
  const o=overrides[a.key]?.[c.key];if(o)c.vals=Array.isArray(o)?o:o.split(' ');
  if(!c.vals||c.vals.length!==3)throw Error(a.key+'.'+c.key)
  return describe(c,a,m)
 })
 a.records=[0,1,2].map(i=>a.columns.map(c=>c.vals[i]))
 return a
}
