// 按表声明业务键、约束及扩展字段，问号表示非必填。
const schemaText=`kyc_application|application_id|同实体同一申请只开一个主账户。补件保留申请号，户型变更重签协议。|entity_id region:居住地:香港/新加坡/香港 source_channel:申请渠道:APP/PC/柜台 open_mode:核身方式:视频/现场/认证副本 market account_purpose:开户目的:长期投资/日常交易/企业投资 fund_source:资金来源:薪酬/储蓄/经营收入 turnover_band:预计年交易额:50万以下/50至100万/100万以上 aml_grade:洗钱风险:低/中/待评估 request_no submitted_at review_due missing_items:待补材料:—/住址证明/—? opened_account:已开账户:A1001/—/—? reject_reason
kyc_document|application_id file_id version|同材料保留所有版本，复核只取当前生效版本。|country_code issued_date expiry_date storage_ref file_hash verified_by verified_at doc_state:材料状态:通过/待补件/待审
kyc_verification|provider request_no|回调匹配原请求，过期挑战需重新发起。|application_id verification_id:核验编号:VF01/VF02/VF03 method:核验渠道:证件识别/活体核验/人工见证 face_score:比对分值:96/81/46 proof_ref requested_at confirmed_at failure_code
customer_tax_residency|customer_id country_code version|允许多地声明。无税号时必填当地适用原因及证明。|version tin_type:税号类型:个人/个人/企业 tin_missing:无税号原因:—? crs_state:CRS声明:已签署/待更新/已签署 fatca_class:FATCA分类:非美个人/待核实/机构待分类 signed_at review_date
customer_risk_profile|customer_id version|评分对应问卷版本，适当性结论与反洗钱等级单列。|survey_id:问卷版本:Q3/Q3/Q4 experience_years:投资年数:5/2/10 target:投资目标:增值/稳健/流动性 horizon:投资期限:长期/中期/短期 loss_band:可承受损失:10%/5%/20% product_scope effective_from expiry_date
kyc_review_task|task_id|初审和复审不可同人，退回时列明需重核字段。|task_id stage:审核环节:复审/初审/合规复核 assigned_at review_due decided_at reject_reason proof_ref
customer_agreement|customer_id agreement_type agreement_version|签署后冻结原文摘要。撤回或重签需独立留痕。|agreement_type:协议类型:客户协议/风险披露/授权书 language sign_method:签署方式:电子签/面签/机构盖章 checksum effective_from expires_at revoked_at
customer_bcan_mapping|entity_id bcan version|按适用的识别制度校验客户资料映射和回执状态，未确认时检查方向限制。|entity_id version cid_version:身份资料版本:3/2/1 consent_at effective_from submission_id confirmed_at failure_code
customer|customer_id|档案编号稳定，个人和机构资料按客户类型分表。|display_name:客户简称:林某/方某/远溪示例 contact_mask:联系电话:••81/••02/••16 email_mask:电子邮箱:a***@example.org/b***@example.org/c***@example.org language region_code:常住地区:HK/SG/HK segment:服务分层:零售/零售/机构 manager_id:客户经理:RM01/RM02/RM03 risk_level review_date client_state:客户状态:有效/复核中/受限
customer_person|customer_id|法定姓名与证件保持一致，别名作为辅助检索条件。|latin_name:证件英文名:LIN-X/FANG-M/CHEN-Y alias:曾用名:—/示例别名/—? birth_country:出生地:HK/SG/CN resident_status:居留身份:永久居民/公民/居民 pep_flag:政治公众人物:否/待核/否 identity_id
customer_corporate|customer_id|按注册地与登记号查重，核验企业存续和签字人授权。|country_code founded_date:成立日期:2011-08-15/2017-05-09/2010-12-01 legal_form:组织形式:有限公司/私人有限公司/股份公司 industry:主营行业:软件/物流/商贸 director_ref:董事名册:DIR1/DIR2/DIR3 signing_rule:签章规则:单签/双签/董事会决议 proof_ref review_date
customer_identity|identity_id|只展示掩码。证件指纹用于授权查重，换证另增版本。|identity_id document_type country_code issued_date primary_flag verified_at version proof_ref
customer_address|customer_id address_type version|同用途主地址生效区间不可重叠，寄送取生成日有效版本。|country_code city:城市:香港/新加坡/香港 street_mask:详细地址:示例街••/示例路••/示例道•• postal_code:邮编:—/••1234/—? primary_flag proof_ref effective_from expires_at
customer_beneficial_owner|customer_id owner_id version|区分直接、间接及实际控制关系，沿股权路径检查循环。|version control_type:控制类型:直接/间接/协议控制 path_ref:股权路径:P01/P02/P03 nationality verified_at effective_from expires_at
customer_employment|customer_id version|职业及收入来源变化触发尽调重评。|version occupation:职业:工程师/主管/采购员 industry_code:行业:软件/物流/商贸 wealth_source:财富来源:薪金/投资收入/经营收入 currency related_party:关联从业:否/否/是 effective_from
customer_bank_account|bank_account_id|账户归属及币种验证通过后方可出金，换绑不覆盖付款快照。|bank_id currency holder_name:户名掩码:林某/方某/远溪示例 name_match:同名校验:通过/待核/通过 bank_branch:分行号:001/002/003 payout_rail:出金线路:本地转账/跨境汇款/本地转账 verified_at primary_flag effective_from expires_at
legal_entity|entity_id|按经营实体隔离资产和账套，禁止跨实体直接抵销。|legal_name:主体名称:甲示例券商/乙示例券商/丙示例券商 base_currency timezone book_id product_scope effective_from expiry_date
brokerage_account|account_id|按申请号幂等建户。当前状态、市场权限和限制须合并校验。|application_id base_currency open_date:开户日期:2025-03-01/2025-07-02/2026-01-05 account_state:账户状态:正常/受限/正常 settlement_model:交收模式:现金/融资/现金 plan_id risk_level manager_code:服务人员:RM01/RM02/RM03 close_date:销户日:—? external_account_no
cash_account|cash_account_id|同一主账户每币种一个默认现金子账；冻结与账面余额分列。|entity_id bank_account_id primary_flag overdraft:透支许可:否/是/否 effective_from account_flag:子账状态:启用/受限/启用
custody_account|custody_account_id|只有匹配托管人、市场及库位的持仓可以合并展示。|market location_id external_account_no custody_mode:托管模式:综合/独立/综合 segregation:隔离类型:客户/客户/客户 effective_from
account_permission|account_id market permission_type product_type channel|授权在生效期内且无更高优先级限制时有效。|product_type channel allow_flag:允许操作:是/否/是 effective_from expires_at approval_id
account_restriction|restriction_id|同一账户多个限制叠加，解除单个原因不能恢复其他受限权限。|restriction_id:限制编号:R01/R02/R03 market instrument_id? source effective_from expires_at approval_id released_at
external_account_mapping|external_system external_account_no entity_id|外部账号必须指向唯一有效的内部账户。|entity_id market request_no sync_status:同步状态:成功/待确认/成功 confirmed_at failure_code
account_status_history|account_id event_id|旧状态与当前状态匹配才更新，事件按生效时间排序。|event_id reason operator_id approval_id effective_at version
account_close_application|application_id|未交收、欠款、挂单和未派权益归零后才允许销户。|submitted_at reason pending_orders:未结委托数:0/1/0 unpaid_amount:欠款金额:0.00/0.00/800.00 pending_rights:待派权益数:0/1/0 approval_id closed_at
cash_balance|account_id currency|逐币计算。示例可提为已交收减应付、委托占用、出金冻结和其他受限，最低为零；可交易另计授信与允许复用的应收。|cash_account_id available_cash:可用现金:38008.00/12300.50/82000.00 withdrawable_cash:可提余额:38008.00/12300.50/82000.00 credit_room:剩余授信:0.00/60000.00/0.00 buying_power:购买力:38008.00/72300.50/82000.00 loan accrued_interest:应计利息:0.00/2.74/0.00 watermark valuation_time rule_version
cash_ledger_entry|ledger_entry_id|按业务事件和分录行号去重，期初加有符号发生额等于期末。|ledger_entry_id cash_account_id biz_type biz_no balance_before:变动前:40000.00/10800.50/81000.00 balance_after:变动后:50000.00/12800.50/86000.00 value_date posting_date reversal_ref
security_position|account_id instrument_id location_id|可卖按本例已交收减待交、卖出占用和独立冻结，待收未计入；可转还要排除不可交付数量。|location_id custody_account_id currency transfer_hold_qty:转出冻结:0/0/100 restricted_qty:限制股数:0/0/0 economic_qty:经济股数:3000/1000/800 available_sell_qty:可卖股数:2000/900/700 transferable_qty:可转股数:2000/900/700 average_cost:平均成本:9.60/2.90/7.30 last_price market_value valuation_time
security_ledger_entry|ledger_entry_id|变动按库位和证券逐笔留痕。冲回须关联原流水。|ledger_entry_id location_id biz_type biz_no before_qty:期初股数:1000/1400/0 after_qty:期末股数:2000/1200/800 posting_date reversal_ref
position_lot|lot_id|原始批次数量减已处置与转出量为剩余量，成本调整不修改原交易。|account_id instrument_id currency trade_date remaining_qty cost_method:成本法:加权/先进先出/加权 source_type
cash_reservation|reservation_id|初始预占加补占等于已消耗、已释放及剩余之和，剩余不可为负。|account_id currency purpose:占用用途:买单/换汇/买单 initial_amount:初始预占:10015.00/200.00/4000.00 consumed_amount:已消耗:9992.00/0.00/0.00 released_amount:已释放:23.00/0.00/0.00 expires_at released_at
security_reservation|reservation_id|按订单与库位锁定证券，实际成交消耗数量，撤单确认释放余量。|account_id instrument_id location_id initial_qty:申请预占:300/300/500 used_qty:已消耗:300/200/0 released_qty:已释放:0/0/0 expires_at
asset_freeze_record|freeze_id|金额与证券数量按资产类型互斥，解除须指向原冻结号。|account_id currency? instrument_id? freeze_qty:冻结股数:—/100/—? biz_no approval_id effective_at released_at
asset_snapshot|account_id valuation_time version|同一时点汇总原币折算金额。负债包含已确认融资，避免重复扣息。|version base_currency cash_total:折算现金:39963.00/13442.50/86000.00 market_value debt_total:总负债:0.00/0.00/0.00 rate_time watermark
position_snapshot|account_id instrument_id biz_date version|保留日终持仓，不得用当前持仓倒推历史结单。|version settled_qty pending_receive_qty pending_deliver_qty last_price currency market_value
asset_valuation_detail|account_id instrument_id valuation_time|原币市值按数量乘有效价计算，折算时明确汇率方向。|account_id quantity currency base_currency valuation_time quote_time provider stale_flag
pnl_daily|account_id biz_date currency|转入、出金等外部现金流从投资收益剔除，已实现和浮盈分别列示。|currency opening_nav:期初净值:69940.00/16280.50/91892.10 net_flow:净流入:0.00/0.00/0.00 fee_amount net_asset valuation_time
trade_order|order_id|同账户客户请求号唯一。有效总量等于累计成交、撤销和剩余之和。限价不符最小档位则拒单。|request_no market currency channel order_type:委托类型:限价/限价/限价 tif:有效期策略:DAY/DAY/DAY session_type product_type filled_qty:累计成交:1000/200/0 cancelled_qty:已撤股数:0/0/0 leaves_qty:剩余挂单:0/100/500 avg_fill_price:成交均价:9.977/3.21/—? gross_amount estimated_amount reservation_id channel_id external_order_no trade_date submitted_at accepted_at expiry_time mandate_id? reject_reason
order_version|order_id version|只有改成确认后新版生效。原价量及外部单号链保留。|external_order_no source effective_at operator_id reason
order_status_log|order_id event_id|按序号推进状态，迟到回报不应将终态退回已接单。|sequence_no source effective_at msg_id reason
order_cancel_request|cancel_id|撤单请求不释放占用，按撤成实际数量释放。|request_no request_qty:申请撤量:500/100/500 cancelled_qty:确认撤量:500/0/0 submitted_at external_order_no confirmed_at reject_reason
order_amend_request|amend_id|新总量不得小于累计成交，拒改仅退本次增量预占。|version previous_price:原委托价:9.90/3.25/7.80 previous_qty:原委托量:800/400/500 extra_hold:补充冻结:2080.00/0.00/100.00 submitted_at confirmed_at reject_reason
order_validation_log|order_id rule_code rule_version event_id|保存校验时输入与阈值，任一阻断项未通过都不能送出。|rule_version event_id actual_value:实际值:10000/300/500 threshold response_mode:处置:放行/复核/拒绝 failure_code
conditional_order|condition_id|触发条件与子单独立。触发后仍需重新验价、验资和校验账户权限。|condition_id account_id instrument_id side price quantity trigger_source:触发价格源:成交价/买一/卖一 effective_from status
order_trigger_log|condition_id trigger_time|同一触发轮次只创建一个子单，失败保留原因。|last_price quote_time event_id result failure_code
trade_channel|channel_id|按市场和参与者控制通道开关与流量上限，隔离故障会话。|participant_no product_scope capacity:每秒上限:100/80/60 backup_code:备用线路:GW03/—/GW01? connection_status
gateway_config|channel_id version|配置仅存密钥引用，不落明文。变更须有生效版本和回退版本。|version heartbeat_sec:心跳秒数:30/15/30 timeout_sec:超时秒数:10/8/10 effective_from approval_id
route_rule|rule_id|按市场、产品、账户及方向过滤后按优先级选择可用通道。|rule_id entity_id product_type side effective_from expires_at
route_rule_version|rule_id version|同一策略生效区间不重叠。已报单锁定原路由。|expires_at approval_id operator_id reason checksum
route_decision_log|order_id event_id|记录候选和实际命中通道，故障切换必须查明原单。|event_id rule_id priority selected_reason:选中原因:首选/合规限制/备用线路 connection_status effective_at
external_order_mapping|channel_id trade_date external_order_no|改单链保留每个外部编号，不能仅以外部编号跨通道匹配。|trade_date session_id version request_no confirmed_at
gateway_message_log|session_id direction sequence_no|按方向分别维护序号。重放标识和原报文摘要用于核对。|session_id channel_id msg_id replay_flag:重发标志:否/否/是 checksum received_at
gateway_session|session_id|每个会话维护独立收发水位，缺口未补时限制新报。|channel_id trade_date send_seq:发送序号:201/251/301 recv_seq:接收序号:198/230/297 connected_at
gateway_recovery_task|task_id|从最后连续序号恢复，只有缺失区间全部补齐后才允许关闭。|task_id session_id retry_count operator_id started_at closed_at
execution_report|channel_id trade_date msg_id|原报文不可修改，以通道、业务日和消息号识别重发，成交另去重。|trade_date session_id sequence_no exec_id received_at checksum
trade_execution|trade_id|按通道、交易日、外部执行号去重。逐笔成交金额等于数量乘成交价，更正另记。|account_id instrument_id channel_id market currency side gross_amount trade_date executed_at settlement_date exec_type:执行类型:部分成交/部分成交/全部成交 cumulative_qty:累计数量:300/700/1000 leaves_qty:剩余数量:700/300/0 fee_amount confirm_status
trade_correction|correction_id|必须有原成交与更正凭证，更正后重算受影响的账务和清算义务。|correction_id:更正编号:TC01/TC02/TC03 new_qty? new_price? approval_id proof_ref effective_at
trade_confirmation|trade_id version|按成交与确认版本发送，失败可补投但不重复生成成交。|version account_id channel file_id delivery_status retry_count
trade_daily_summary|account_id trade_date currency|按客户及币种归集有效成交，更正撤销后的金额单独复算。|currency trade_count:成交笔数:3/1/0 buy_amount:买入金额:9977.00/0.00/0.00 sell_total:卖出金额:0.00/642.00/0.00 fee_amount watermark
exchange|exchange_id|交易和业务日期按场所本地时区解释，交易所与托管机构分开维护。|exchange_name:场所简称:联交所/新交所/联交所 country_code base_currency effective_from
market|market_id|市场标识稳定，交易日历与交收日历独立引用。|market_name:市场名称:香港主板/新加坡主板/香港创业板 timezone calendar_code:日历:HK/SG/HK product_scope
instrument|instrument_id|同市场的代码只在上市有效期内唯一。代码复用需另建上市记录。|security_name:证券简称:示例科技/示例物流/示例商贸 product_type exchange_id lot_size trade_status list_date:上市日:2010-01-11/2014-02-03/2018-05-02 delist_date:退市日:—? settlement_ccy:交收币种:HKD/SGD/HKD
instrument_identifier|provider external_code market effective_from|按交易日期匹配有效映射，重叠区间拒绝发布。|market effective_from expires_at version approval_id
instrument_trade_rule|instrument_id effective_from|股数须满足当前交易单位，非整手走获准的碎股渠道。|market product_type min_qty:最小委托股数:100/100/500 max_qty:最大委托股数:50000/60000/30000 odd_lot:碎股可用:是/是/否 effective_from
tick_size_rule|tick_rule_id price_from|价格区间左闭右开，同档位中价格按最小变动单位递增。|tick_rule_id market currency effective_from version
market_session|market_id biz_date session_type start_time|按本地时区判断允许申报、撤单及改单的不同窗口。|biz_date timezone allow_submit:允许申报:是/是/否 allow_cancel:允许撤单:否/是/否 allow_amend:允许改单:否/是/否
market_calendar|market_id biz_date|休市日与非交收日分别标记，临时变更必须保留版本。|settle_day:可交收:是/是/是 half_day:半日市:否/否/否 timezone version source
currency_calendar|currency biz_date|银行营业日同时匹配币种及结算地区，错过截点按渠道规则排期。|country_code cutoff_at timezone source version
instrument_status_history|instrument_id effective_at|停复牌在生效时点切换，记录有效期和适用范围。|market reason expires_at proof_ref operator_id
market_quote|instrument_id provider sequence_no|按行情源和序号识别陈旧消息，缺失盘口留空。|provider sequence_no currency bid_qty:买一量:1200/400/—? ask_qty:卖一量:800/500/—? volume_qty:累计成交量:120000/88000/0 trade_status received_at stale_flag
daily_price|instrument_id biz_date version|区分未复权收盘与复权参考价格。估值必须带价格来源。|version currency open_price:开盘价:9.90/3.20/8.00 high_price:最高价:10.02/3.30/8.00 low_price:最低价:9.88/3.12/8.00 provider
fx_rate|base_currency quote_currency rate_time provider|一单位基准币可换的报价币数量，禁止方向倒置或使用过期值。|provider bid_rate:买入汇率:0.1723/5.798/7.798 ask_rate:卖出汇率:0.1725/5.802/7.802 expires_at stale_flag
bank|bank_id|银行识别代码与地区共同定位收付款机构，按渠道维护支持币种。|bank_name:银行简称:示例银行甲/示例银行乙/示例银行丙 swift_code:汇款识别码:TESTHK01/TESTSG02/TESTHK03 currency cutoff_at
broker_bank_account|bank_account_id|客户与自有资金按账户用途隔离，记账时匹配实体及币种。|bank_id account_no_cipher gl_account_id effective_from expires_at
deposit_application|deposit_id|客户报备不增加余额，实到金额通过银行流水匹配后才入账。|currency bank_account_id source_channel reference_no payer_mask:汇款人:林某/方某/待查 declared_at matched_amount booked_amount:已入账额:10000.00/0.00/0.00 status operator_id proof_ref value_date journal_id? reject_reason
withdrawal_application|withdrawal_id|同一幂等号仅冻结一次，银行终态未知时不解冻、不重复付款。|currency source_channel request_no freeze_id payout_amount:银行付款额:2000.00/1000.00/5000.00 bank_fee:出金手续费:0.00/0.00/0.00 hold_amount:原冻结金额:2000.00/1000.00/5000.00 beneficiary_mask:收款户名:林某/方某/远溪示例 submitted_at approval_id payment_id status confirmed_at failure_code idempotency_key
bank_transaction|bank_account_id reference_no value_date|按银行账户、参考号和起息日去重。未认领金额不得转到任意客户。|transaction_id currency direction payer_mask:对方户名:林某/方某/待查 bank_note:汇款附言:DEP001/DEP002/—? received_at matched_amount file_id
bank_transaction_match|transaction_id deposit_id|同笔流水累计分配金额不得超过实到额，撤销认领须反向记录。|currency match_method:匹配方法:同名附言/人工核准/凭证核验 match_score operator_id confirmed_at
unidentified_fund|transaction_id|按银行流水保留未分配余额，已分配及退回金额不得重复认领。|currency amount received_at owner_id review_due reason
payment_instruction|payment_id|按原出金申请和付款尝试号跟踪，前次结果未知不得重发。|bank_account_id currency amount channel submitted_at confirmed_at status retry_count idempotency_key
payment_callback|payment_id message_id|核对原指令的金额、收款人和银行状态。终态冲突须人工复核。|external_ref amount currency received_at failure_code checksum
internal_cash_transfer|transfer_id|源和目标不得相同，核验同实体授权，扣增两边原子提交。|transfer_id entity_id currency requested_at approval_id journal_id status
fx_order|fx_order_id|报价必须未过期，买入金额为卖出金额乘合同汇率再按币种舍入。|fx_order_id:换汇单号:FX01/FX02/FX03 account_id quote_id buy_amount:买入金额:999.92/5800.00/15600.00 value_date submitted_at status
fx_quote|quote_id|记录报价方向和卖出金额上限，过期后客户须重新确认。|sell_currency buy_currency quote_time provider max_amount
cash_refund|refund_id|累计退回与不可退款费用合计不超原付款。按退回流水唯一入账。|refund_id:退款编号:RF01/RF02/RF03 transaction_id currency approval_id journal_id value_date
cash_adjustment|adjustment_id|按有符号金额生成新分录。经办人与复核人必须不同。|adjustment_id:调整编号:AD01/AD02/AD03 currency reason operator_id proof_ref journal_id
custodian|custodian_id|同托管商可有不同市场与参与者号，按协议约定托管范围。|entity_id custody_name:托管方:示例甲/示例乙/示例丙 cutoff_at effective_from
custody_location|location_id|以实际库位区分自营、客户及担保品库存，不跨库位直接抵销。|market entity_id fund_type position_kind:库存属性:自由/担保/在途
security_transfer_order|transfer_id|转入按实际交付入账，转出先冻券。方向与交付账户必须一致。|market custodian_id counterparty:对方参与者:CP01/CP02/CP03 external_account_no settlement_mode settlement_date source_channel submitted_at approval_id fee_amount currency reject_reason
security_transfer_detail|transfer_id instrument_id location_id|申请量等于已交付、已撤销及待处理量合计。|location_id confirmed_qty pending_qty:待处理股数:300/0/200 cancelled_qty:已撤股数:0/0/0 freeze_id? cost_price
security_transfer_instruction|instruction_id|收付双方、证券和日期齐备才能送出。对方未匹配时不可提前记券。|transfer_id instrument_id requested_qty settlement_mode participant_no submitted_at status
security_transfer_confirmation|instruction_id external_ref|按托管交付批号去重，最后一批后核销未完成数量。|external_ref instrument_id settlement_date confirmed_at remaining_qty
custody_position|location_id instrument_id biz_date|区分自由、质押及其他受限库存，客户分户合计与外部库存同截点核对。|biz_date pledged_qty restricted_qty:其他受限:0/100/0 file_id watermark
security_pledge|pledge_id|质押数量不得超过可质押量，未确认解押不得恢复转出。|pledge_id:质押号:PG01/PG02/PG03 location_id agreement_version effective_from released_at approval_id
transfer_cost_basis|transfer_id instrument_id version|未核定成本保留空值，补录成本不得改变入账股数。|instrument_id version currency quantity proof_ref verified_by
security_inventory_snapshot|custody_location_id instrument_id biz_date version|固定托管时点和版本，以外部文件与客户分账同时核对。|version settled_qty pledged_qty file_id valuation_time
corporate_action_event|event_id|登记日、除权日和实际派发日分开，公告更正按新版本处理。|market currency ex_date:除权日:2026-03-13/2026-03-16/2026-03-17 pay_date:派发日:2026-03-31/2026-04-02/2026-04-03 deadline version source proof_ref status
corporate_action_option|event_id option_code|选项指定每股基数、现金或证券单位以及默认处理。每事件最多一个默认项。|currency primary_flag deadline min_qty:最小选择数量:1/1/100 rounding
ca_eligible_position|event_id account_id location_id|权益基数需包含登记时点适用的未交收权益调整。|location_id record_date settled_qty entitlement_delta:权益调整股数:0/0/0 version
ca_entitlement|entitlement_id|税费前后金额分列；股数与不足一股的零碎权益分别处理。|entitlement_id currency option_code eligible_qty tax_amount:预扣税:0.00/0.00/0.00 service_charge:服务费:0.00/0.00/0.00 fractional_qty:零碎股:0/0/0 version
ca_customer_election|event_id account_id version|截止前只采纳最后一次有效选择，需付款的选择先核验资金。|version requested_qty submitted_at reservation_id? status
ca_instruction|instruction_id|申报数量与已确认客户选择合计一致，外部拒收需在截止前纠正。|instruction_id option_code quantity submitted_at external_ref confirmed_at
ca_distribution|entitlement_id batch_id|累计实发不可重复，差额补发必须引用原权益。|batch_id currency value_date journal_id confirmed_at
ca_adjustment|event_id account_id version|新旧权益之差单独审批，不覆盖原派发记录。|version entitlement_id adjustment_amount qty_delta currency approval_id
fee_item|fee_item_id|区分代收项目和自有收入，按费用项目映射会计科目。|fee_item_id currency gl_account_id side effective_from
fee_plan|plan_id|套餐按客户层级、市场、产品和生效区间匹配。|entity_id product_type effective_from expires_at approval_id
fee_rule|rule_id|先按计费单位汇总，再按费率、上下限和舍入规则确认最终金额。|rule_id plan_id currency side charge_unit:计费单位:每委托/每成交/每日 basis:计费基数:成交金额/成交金额/股数 rounding scale_digits:小数位:2/2/2
fee_rule_version|rule_id version|计费后仍可按历史时点命中原版，禁止同条件重叠生效。|expires_at approval_id operator_id reason
fee_tier|rule_id range_start|同一规则阶梯连续且互斥，明确采用分段或整笔费率。|rule_id currency tier_mode:阶梯算法:分段/分段/整笔 effective_from
account_fee_plan|account_id plan_id effective_from|个性化覆盖须记录批准人和有效期，结束后回落默认套餐。|market priority effective_from expires_at approval_id
fee_estimate|order_id fee_item_id version|保留预估使用的价格、数量、币种和规则版本，成交后对比实收。|fee_item_id price quantity currency rule_version version
trade_fee_detail|fee_id|按成交关联计费单位，明细之和等于订单实收，尾差由指定明细承担。|fee_id order_id currency gross_amount fee_code rounding journal_id
service_fee_order|fee_id|与转仓、托管或认购业务单关联，明确何时扣收及失败退费。|fee_id account_id currency fee_item_id value_date status
fee_adjustment|adjustment_id|退款不能超出累计实收净额。补收关联原费用和审批单。|adjustment_id:调费编号:FA01/FA02/FA03 account_id currency reason approval_id journal_id
interest_rate_rule|rule_id version|基准日数及利率按币种分段取值，利率百分数计算前除以一百。|rule_id version effective_from expires_at rounding
interest_accrual|account_id biz_date currency rule_id|计息本金乘年利率乘计息天数再除以年基准天数，每日每规则只记一次。|currency rule_id annual_rate day_count_basis day_count:计息天数:1/1/1 journal_id
clearing_batch|batch_id|市场、实体、交易日和批次版本锁定输入，补批须关联原批。|version watermark file_id trade_count:成交笔数:3/5/7 status started_at closed_at
clearing_trade_detail|batch_id trade_id|买入净付为成交额加应付费，卖出净收为成交额减应付费。|account_id instrument_id currency side fill_qty fill_price settlement_date net_amount:净付金额:2989.49/3998.00/3004.51
client_settlement_obligation|obligation_id|以客户视角记应收为正、应付为负。金额和股数按分配明细分别核销。|obligation_id batch_id instrument_id currency trade_date settlement_date settlement_mode confirmed_qty confirmed_amount status
market_net_obligation|net_id|参与者、市场、证券、币种、交收日和净额组一致才可抵销。|net_id:净额编号:NT01/NT02/NT03 batch_id market currency settlement_date net_group:净额组:CNS/CDP/CNS
settlement_external_file|file_id|控制总数、摘要和业务日期均通过后才允许进入清算批次。|market version received_at line_count:文件行数:100/200/300 status
settlement_calendar_rule|rule_id version|优先使用具体产品的交收日历，再核对币种银行假日和临时公告。|rule_id version calendar_code:市场日历:HK/SG/HK effective_from expires_at
settlement_instruction|instruction_id|有对价与无对价指令分开处理，外部结果未知时维持未决。|participant_id market currency direction external_ref submitted_at cutoff_at status
settlement_instruction_detail|instruction_id obligation_id|同一义务可拆到多条指令，累计分配不得超出原应交。|obligation_id currency location_id confirmed_qty confirmed_amount
settlement_confirmation|instruction_id external_ref|按外部唯一确认号累加，核实交收模式和资金证券两端的实际结果。|external_ref instrument_id currency settlement_date confirmed_at status
settlement_fail_record|obligation_id instruction_id version|原到期日保留，未交数量和待付金额延续跟踪到下一次处理。|instruction_id version settlement_date remaining_amount owner_id review_due
settlement_adjustment|original_obligation_id version|修正须关联原义务及对手确认，金额和证券变动均为有符号差额。|version qty_delta adjustment_amount currency approval_id external_ref
recon_rule|rule_id version|明确匹配键、金额容差、差异方向与合并策略。股数差异单独核对。|rule_id version currency effective_from approval_id
recon_batch|batch_id|固定来源、账务截止点及规则版本，复跑生成新版本。|rule_id version watermark started_at closed_at
recon_source_file|batch_id file_hash|同批文件摘要去重，替换文件保留原件和重跑记录。|file_id received_at version line_count:输入行数:100/250/300
recon_result|batch_id internal_ref external_ref|以内部及外部原始编号追溯，单边差异允许一端为空。|batch_id rule_id recon_type currency confirmed_at
recon_difference|difference_id|差额为外部减内部。区分币种金额、股数与时点，差异不可直接抹账。|difference_id batch_id internal_ref external_ref diff_value:差额:5000.00/-100/100 diff_unit:差异单位:HKD/股/股 status
recon_case|case_id|每项差异关联责任岗、处理时限与关闭证据，逾期升级。|case_id assigned_at review_due resolution:解决方式:待查/核实中/跨日已匹配 closed_at
recon_case_log|case_id event_id|按时间追加调查、附件、审批及复查结果。|event_id operator_id proof_ref effective_at
recon_adjustment_request|case_id approval_id|复核前只能提出调整，过账后复跑对账才能结案。|currency adjustment_amount qty_delta operator_id journal_id status
gl_book|book_id|一个账套限定法律实体和记账本位币，期间独立关闭。|timezone period_id effective_from approval_id
gl_account|gl_account_id|科目代码在账套内唯一，明确正常余额方向和是否允许明细过账。|gl_account_id book_id normal_side:余额方向:借/贷/贷 leaf_flag:可过账:是/是/是 effective_from
journal_header|journal_id|同一账套同一业务事件只过账一次，必须属于开放期间。|period_id biz_date event_type status operator_id approval_id
journal_line|journal_id line_no|每行只填借或贷一侧正金额。凭证借贷总额按本位币相等。|line_no:分录行号:1/2/3 account_id fx_rate base_currency posting_date
posting_rule|rule_id version|事件类型与业务方向决定科目组。过账后保留历史映射。|rule_id version book_id currency effective_from approval_id
ledger_balance|book_id gl_account_id currency period_id|按科目余额方向滚动期初与借贷发生额，不跨币种相加。|period_id opening_balance:期初余额:40000.00/8015.00/3985.00 debit_total credit_total watermark
accounting_period|book_id period_id|同账套期间不重叠。关账先检查未过账和未解释差异。|book_id operator_id approval_id closed_at
journal_reversal|reversal_journal_id|冲正指向原凭证，保留原币种和反向金额，避免重复冲销。|book_id posting_date reason approval_id
daily_trial_balance|biz_date book_id gl_account_id currency|按账套及日期汇总借贷发生额，借贷差为零还需核对子账。|book_id currency batch_id watermark
statement_template|entity_id template_type language version|发布时间决定可用版本，已生成文件保留旧版引用。|effective_from expires_at file_id approval_id
statement_batch|batch_id|按周期、实体和类型防重，失败账户允许单独重跑。|entity_id template_type period eligible_count:应出户数:80/90/120 success_count:成功户数:80/89/115 started_at closed_at
account_statement|statement_id|同账户同期间同类型只保留一个当前有效版本，旧版可追溯。|batch_id template_type base_currency opening_nav:期初净值:65000.00/15000.00/81000.00 net_asset status issued_at
statement_cash_detail|statement_id ledger_entry_id|按资金流水逐笔列示原币和起息日，期初加净流水等于期末。|account_id currency value_date biz_no posting_date
statement_position_detail|statement_id instrument_id location_id|按库位列示已交收、在途和经济股数，价格须带估值时间。|location_id settled_qty pending_receive_qty pending_deliver_qty last_price market_value currency
statement_trade_detail|statement_id trade_id|更正后的有效成交与确认单一致，逐笔保留成交及交收日期。|order_id trade_date settlement_date side instrument_id fill_price fill_qty gross_amount currency
statement_fee_detail|statement_id fee_id|与实际扣收明细核对，退费单列，避免重复计入净额。|fee_item_id fee_code actual_amount currency trade_id
statement_file|file_id|文件内容与摘要一一对应，重发不得生成不同内容的同版本文件。|storage_ref version language issued_at protection:文件保护:加密/加密/加密
statement_delivery_log|statement_id message_id|保留各次发送结果。发送失败重投原文件，内容修订生成新版本。|message_id file_id submitted_at confirmed_at retry_count failure_code
statement_revision|original_statement_id new_version|记录替代关系、修订原因和审批证据，已送达时通知客户。|statement_id operator_id approval_id issued_at
risk_rule|rule_id|明确规则约束对象、触发动作和检查阶段，例外须另行授权。|rule_id market product_type stage:检查阶段:盘中/交易前/盘中 priority
risk_rule_version|rule_id version|阈值为示例配置，需结合比较方向、观察周期和有效版本解释。|version comparator:比较方式:大于等于/大于/大于等于 window_sec:观察秒数:60/30/60 expires_at approval_id
margin_account|account_id|授信额和购买力分别维护，过期额度不能用于新增风险。|currency used_credit:已用额度:10000.00/20000.00/50000.00 available_credit:可用额度:90000.00/60000.00/0.00 effective_from expiry_date approval_id
margin_loan|loan_id|按借款批次跟踪本金、已偿还和利息，禁止重复计入融资负债。|loan_id:借款号:L01/L02/L03 value_date annual_rate day_count_basis interest_amount repaid_amount:累计还款:0.00/0.00/0.00
collateral_rule|instrument_id rule_version|按市值乘认可比例，再应用集中度上限、流动性限制和适用币种折扣。|rule_version currency concentration_cap:集中度上限:30%/20%/10% effective_from expires_at approval_id
risk_snapshot|account_id valuation_time version|简化缺口为融资负债超过认可抵押价值部分，处置仍取决于授权、时效与政策。|valuation_time version currency interest_amount shortfall_amount buying_power rule_version stale_flag
risk_event|event_id|账户、规则和观察窗口去重，保留触发值与快照，规则变更不能覆盖历史。|event_id rule_version threshold actual_ratio:触发值:87%/56%/93% valuation_time status owner_id
margin_call|margin_call_id|追缴单保留初始缺口、已确认补足、最新缺口和期限；入金申请不算补足。|margin_call_id event_id currency original_gap:原始缺口:3000.00/3000.00/5000.00 covered_amount:确认补足:3000.00/1000.00/0.00 issued_at owner_id status
margin_call_notification|margin_call_id message_id|渠道受理和客户送达分开记，未送达需要升级。|message_id submitted_at confirmed_at retry_count failure_code evidence_id
liquidation_plan|plan_id|执行前复核最新风险、账户授权和在途指令，达到停止条件后不再新增强平。|margin_call_id rule_version shortfall_amount target_amount:批准处置上限:0.00/2500.00/5500.00 stop_rule:停止依据:缺口消除/重新审批/恢复政策指标 valuation_time approval_id expires_at
liquidation_order|plan_id order_id|仅关联获批计划，按实际成交和在途量复算，禁止重复处置同一股数。|requested_qty fill_qty price status submitted_at confirmed_at reject_reason
risk_exception_approval|approval_id|每次豁免限定账户、金额、依据及有效期，到期自动恢复标准规则。|approval_id reason limit_amount effective_from expires_at evidence_id
stress_test_result|scenario_id valuation_time entity_id|区分情景假设和真实风险，记录基准快照及价格冲击幅度。|entity_id valuation_time currency shock_ratio:价格冲击:-20%/-20%/-20% rule_version
debt_collection_case|case_id|仅按已核定欠款追偿，回款逐笔核销，未决争议单独跟进。|case_id currency owner_id review_due recovered_amount:累计回款:0.00/1000.00/500.00 proof_ref
asset_mandate|mandate_id|授权按双方、期限、服务类别和审批范围生效，撤销后不得新增操作。|agreement_version effective_from expires_at approval_id revocation_ref:撤销凭证:—/—/RV03?
mandate_scope|mandate_id account_id permission_type market|授权范围与账户权限取交集，交易授权不自动包含出金权。|market product_type currency daily_limit:单日上限:200000.00/100000.00/80000.00 effective_from expires_at
mandate_document|mandate_id file_id|核验签署人身份和签名证据，保留签署版本及文件摘要。|agent_id agreement_version evidence_id checksum
mandate_approval|mandate_id version|缺乏资格或证明材料时不得激活，拒绝需登记原因。|version proof_ref decided_at reject_reason
mandate_operation_log|mandate_id event_id|按操作时点绑定授权版本、实际操作人和业务结果。|event_id account_id permission_type version result effective_at
mandate_revoke_record|mandate_id revoked_at|以生效时间区分在途与新请求，处理在途单须留证据。|operator_id effective_at pending_count:在途笔数:1/0/2 evidence_id
portfolio|portfolio_id|独立登记组合归属、估值基准和约束范围。|account_id risk_level net_asset valuation_time effective_from
portfolio_constraint|portfolio_id constraint_type version|检查交易后占比和约束有效期，超限按已批准动作处理。|version comparator:比较方式:不超过/不超过/不超过 effective_from expires_at approval_id
compliance_rule|rule_id version|规则按实体、风险场景及观察期配置，限制可见范围。|entity_id risk_level window_days:观察天数:7/30/1 effective_from approval_id
compliance_alert|alert_id|记录规则版本和触发依据，同一来源事件合并重复告警。|event_id rule_version risk_level owner_id review_due status
compliance_case|case_id|调查人和复核人分离，结案须有关联证据及书面决定。|assigned_at risk_level reviewer_id review_due decision closed_at
aml_customer_risk|customer_id version|独立评估客户、地区、渠道和资金背景，记录重评触发条件。|version country_code score source_channel reason reviewer_id
sanctions_screening_result|request_no|名单同名仅产生待查线索，最终结论须核对额外身份资料。|request_no list_version:名单版本:V21/V22/V22 match_keys reviewer_id evidence_id confirmed_at
suitability_assessment|customer_id product_type version|按产品风险和客户资料版本评估，超期或资料变化触发重新评估。|version risk_level score assessed_at expiry_date reason
regulatory_report|report_id version|锁定数据截止点、报告类型和审核人，更正必须保留原版本。|version report_type:报表类型:持仓/资金/交易 watermark reviewer_id file_id checksum
regulatory_submission|submission_id|提交并不等于受理。以回执判定最终状态，重报引用前次编号。|version submitted_at external_ref confirmed_at failure_code retry_count
customer_complaint|case_id|保留客户原诉求、争议业务编号、答复期限及解决证据。|channel biz_ref category:争议类型:交易/收费/出金 owner_id review_due outcome:处置结论:待查/已解释/已更正 closed_at
employee_dealing_declaration|employee_id account_id declared_at|申报覆盖关联账户及利益关系，审查结果由独立人员确认。|instrument_id side quantity reviewer_id decision evidence_id
compliance_case_evidence|case_id file_id|证据绑定来源和采集时间，调阅与导出必须按案件权限留痕。|source checksum operator_id received_at access_class:访问等级:案件组/合规主管/受限
sys_role|role_id|经办和复核职责按冲突角色分离，停用角色不再授予权限。|entity_id role_scope:职责:经办/复核/查询 effective_from expires_at
sys_permission|permission_id|页面展示权限与后端操作授权分别检查，敏感导出需额外审批。|resource:权限对象:客户资料/清算批次/调查案件 access_class:数据范围:脱敏/本机构/案件组 approval_flag:需审批:否/否/是 version
sys_user_role|user_id role_id entity_id|同一用户同一实体不得并持冲突角色，临时授权到期收回。|entity_id effective_from expires_at approval_id
sys_data_scope|role_id entity_id market|按实体、市场和对象范围过滤查询与导出。|market product_type access_class:可见范围:本组/本实体/获批案件 effective_from
approval_instance|instance_id|同业务对象的同一修改版本仅有一个在途审批。|biz_type operator_id version submitted_at status proof_ref
approval_task|task_id|复核人与经办人不得相同，审批前检查对象版本未变化。|task_id operator_id decision assigned_at review_due decided_at
operation_audit_log|event_id|追加记录，不直接保存明文敏感数据。通过追踪号还原变更。|event_id biz_no entity_id effective_at result checksum
business_event|event_id|事件号全局唯一，携带来源业务号和事件版本供下游消费。|biz_no entity_id version effective_at trace_id
event_outbox|event_id topic|业务变更与待发事件同事务保存，确认后停止重试。|topic:消息主题:cash/trade/report retry_count submitted_at confirmed_at failure_code
event_inbox|event_id consumer|先检测消费键，成功处理和去重标记同事务提交。|received_at confirmed_at result retry_count
idempotency_record|entity_id idempotency_key|同键同参数复用历史结果，同键异参数拒绝执行。|entity_id checksum result expires_at
file_metadata|file_id|保存独立存储引用、文件摘要和访问标签，下载时重新校验授权。|storage_ref mime:文件类型:PDF/CSV/JSON bytes:字节数:12340/8200/6100 received_at
batch_job|job_id|调度按时区和业务日历执行，依赖任务未完成不可提前启动。|timezone schedule:执行时点:18:00/19:00/20:00 dependency:前置任务:成交核对/清算/对账 retry_limit:重试上限:3/2/1
batch_job_execution|job_id biz_date version|断点续跑须核对输入摘要和最后一次成功写入水位。|version started_at closed_at watermark retry_count failure_code
notification_task|task_id|按业务事件、接收对象与渠道去重，发送失败只重试未送达部分。|event_id customer_id message_id submitted_at retry_count failure_code`
