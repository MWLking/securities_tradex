const flowText=`#kyc 个人线上开户
客户 kyc_application 创建申请|选择签约实体、常住地区和现金或保证金账户。按渠道请求号查询未结申请，重复点击返回原进度。|草稿
开户服务 kyc_document 收齐证明|对照客户类型和居住地的材料清单，检查证件双面、地址证明、签发地及有效期，保存原件摘要和版本。|待核身
核身服务 kyc_verification 确认身份|按获准开户方式核对证件姓名、出生日期与核身证据。回调仅接受匹配请求号且尚未完成的结果。|待尽调
合规岗 customer_tax_residency 核实税务与资金来源|逐地核对税收居民声明、税号或缺失原因，检查职业、预计交易和资金来源能否相互解释。|待评估
合规岗 customer_risk_profile 评估风险|核对产品经验、损失承受能力与名单筛查结果，区分客户洗钱风险与产品适当性。未决命中转人工。|待签约
客户 customer_agreement 签署协议|按实体、语言、账户类型展示协议及风险披露。签署时绑定材料版本、签署时间和证据编号。|待复核
复核岗 kyc_review_task 独立复核|核对签署范围及核身结论，标明审批人、依据和补件项。只允许当前任务的一次结论生效。|审批通过
账户服务 brokerage_account 开立并通知|以申请号幂等建账，等待必要的账户和权限回执。完成后回写账户编号并通知，失败仅补跑缺失步骤。|已开户
+机构开户|授权代表 customer_corporate 登记公司注册地、登记号码、董事及董事会决议|尽调岗 customer_beneficial_owner 逐层追溯直接和间接控制人并核实代表授权期限|合规岗 sanctions_screening_result 对机构、最终受益人和授权代表分别筛查，未决命中保持待审|复核岗 kyc_review_task 关联授权文件及尽调结论，全部通过才允许签约建账
+补件与驳回|审核岗 kyc_review_task 列出缺失项、补件期限及客户可见原因|客户 kyc_document 上传新版本并保留原材料，变更身份信息须重做核身|审核岗 kyc_verification 重新比对并作出决定，过期未补关闭申请|开户服务 kyc_application 驳回时不得创建可交易账户，保留再次申请关联号
+港股识别资料变更|客户服务 customer_identity 核实证件变更及资料使用依据|报送岗 customer_bcan_mapping 对适用客户维护 BCAN 与身份资料映射版本|报送岗 regulatory_submission 校验回执，拒收时修正重报并关联前次批号|权限服务 account_permission 按适用规则检查买卖方向，只有满足所需识别条件才放行
#crm 客户建档与变更
客户服务 customer 识别客户|按签约实体和身份标识去重，同名保留不同编号。区分个人、机构与关联人。|建档中
资料岗 customer_identity 核验证件|记录证件种类、签发地区、到期日期和加密引用，使用脱敏摘要比对存量记录。|已核证
客户 customer_address 验证联系资料|区分住宅、注册地址及通讯地址，检查证明日期和送达方式，验证手机与邮箱。|待复核
审核岗 customer_employment 审核背景|核对雇主、职业、收入区间、资金来源及关联利益，标记需增强调查的变化。|已复核
客户服务 customer 发布资料版本|登记生效时间和复核期限，同步投递、结单与适当性服务，不覆盖过去已出具文件。|有效
+证件到期及换证|定时任务 customer_identity 按到期日提前筛出待更新客户|客户 customer_identity 提交新证件并重新验证身份，保留旧证件失效时间|合规岗 aml_customer_risk 复核国籍或居住地变化并触发相关报送|账户岗 account_restriction 仅解除由本次到期触发的限制，其他冻结保留
+收款银行变更|客户 customer_bank_account 二次验证后提交币种、银行及本人账户证明|财务岗 customer_bank_account 比对户名、账户有效性和可用支付渠道|复核岗 approval_task 确认启用时间并通知原联系方式，旧账户停用|支付岗 withdrawal_application 重新审核未发送的付款请求，已发指令不得替换受益人
+个人资料核实|客户 customer_person 填写证件姓名、出生日期和适用的其他姓名|资料岗 customer_identity 按证件类型和签发地核对有效号码，同名不同号不得直接合并|审核岗 customer_person 比对姓名顺序及曾用名，冲突时请求补证|客户服务 customer 通过后更新客户主档并通知账户服务同步
#ams 开立多币种交易账户
账户岗 legal_entity 选择实体|核对协议签约方、服务市场、产品与托管范围。每个实体独立记账。|已选实体
账户服务 brokerage_account 建立主账户|按已通过的开户申请分配唯一账户，设置结算基币、账户类型和客户归属。|待激活
资金服务 cash_account 建立币种子账|按主账户和获准币种逐一建账，检查零余额和首笔流水起点。|已建子账
托管岗 custody_account 分配托管账户|关联市场、托管机构和库存位置，核实综合托管或独立托管模式。|待同步
接口服务 external_account_mapping 确认外部开户|保存上游账户及回执，结果未知时查询原请求，禁止新建第二个映射。|已同步
权限岗 account_permission 开通交易|按市场、产品、方向和渠道赋权，检查计费方案、风险策略和账户限制。|正常
+现金升级保证金|客户 brokerage_account 提交类型变更和融资补充协议|授信岗 margin_account 核定额度、到期日与抵押范围|清算岗 client_settlement_obligation 查在途交易并确认切换时点和负债归属|权限岗 account_status_history 新策略生效后核对购买力，失败保留原权限
+限制与解除|风控岗 account_restriction 记录来源、原因、方向、期限及是否影响在途单|交易岗 trade_order 依规则决定是否撤销存量单，保留回报|复核岗 approval_task 核实解除依据与批准范围|权限服务 account_permission 合并仍有效的其他限制，复测买入、卖出和出金
+销户|账户岗 account_close_application 锁定新增业务并登记申请|运营岗 trade_order 清理挂单，检查未交收、未派权益及在途转仓|财务岗 cash_balance 结清债息、费用、余款和证券，逐币逐券复核|账户岗 account_status_history 注销外部权限并生成末次结单，历史资料可追溯
#asset 资产估值与可用量
账务服务 cash_ledger_entry 固定计算截点|读取同一实体、账户、币种和流水水位。先校验期初加净变动是否等于期末。|已取数
资金服务 cash_balance 区分资金口径|拆分已交收、待收待付、委托占用、出金冻结和其他限制。同一笔占用只扣一次。|已核资
持仓服务 security_position 计算经济持仓|已交收加待收减待交付。可卖再按政策纳入合格待收并扣除预占和冻结，可转出另算。|已核券
估值服务 asset_valuation_detail 匹配报价|按上市标识取价格和时间，再按原币到基币的汇率换算。记录价格来源及陈旧标识。|已估值
盈亏服务 pnl_daily 计算已实现与浮动盈亏|按选定成本法分摊卖出成本，扣减适用费用。转入缺成本标为待补，避免全额计盈利。|已计损益
日终任务 asset_snapshot 发布快照|核对净资产等于资产减负债。同步前台和结单，保留估值时点及重算版本。|已发布
+部分成交与释放|交易服务 cash_reservation 初始预占按限价及预估费用建立|成交服务 trade_execution 按成交编号结转已成交金额和数量|账务服务 cash_balance 转入未交收应付，保留未成交所需金额|交易服务 cash_reservation 收到撤成后仅释放余款，核对预占明细之和
+冻结与解冻|运营岗 asset_freeze_record 登记冻结依据、币种或证券、金额或数量|资产服务 security_position 对可用部分加锁，检查与卖单预占是否重叠|复核岗 approval_task 逐笔批准全部或部分解冻|账务服务 asset_freeze_record 仅释放原冻结的未解余额，重复通知不增加可用量
+行情或汇率失效|行情服务 market_quote 核验估值时点与最后有效报价的间隔|估值服务 fx_rate 查找批准的备用价格或汇率并保留来源|风控岗 risk_snapshot 缺少有效替代时暂停依赖该值的自动决策|日终岗 asset_snapshot 补数重算并比较新旧净资产差异
+历史持仓查询|客户 brokerage_account 选择已授权账户、日期、市场和币种|权限服务 sys_data_scope 核验账户归属以及可查看的实体范围|持仓服务 position_snapshot 按业务日和版本读取已交收与在途量，未生成时提示待结转|估值服务 asset_valuation_detail 匹配当时的价格与币种，缺价标记估值不可用|运营岗 security_ledger_entry 争议时以昨日余额和当日逐笔变动还原差异
#oms 限价买入
客户 trade_order 录入买单|选择市场、账户、证券、价格、数量和有效期。客户端请求号用于网络重试去重。|待校验
交易服务 order_validation_log 校验交易资格|复核账户方向权限、授权范围、停牌、时段、最小价差及整手或碎股通道。|规则通过
计费服务 fee_estimate 估算最大支出|限价乘股数加适用费用，按币种和费率版本保存预估。报价已过期则重新确认。|待预占
资产服务 cash_reservation 锁定购买力|在同一事务内比较余额版本、登记预占和待发送事件。余额不足时整笔拒绝，不能部分冻结。|待报送
路由服务 external_order_mapping 报送市场|绑定外部订单号及通道。未确定是否接单前保留占用，通过查单恢复。|已报送
回报服务 order_status_log 确认接单|按回报序列更新状态。若成交先于接单回报，后到的接单消息不得覆盖成交。|已接单
成交服务 trade_execution 分次成交|每个有效成交号仅入账一次，更新累计数量、均价和未交收应付，剩余有效数量继续预占。|部分成交
交易服务 trade_order 核对终态|核对有效委托量等于成交量、撤销量和剩余量之和，结转实收费用并释放多余预占。|全部成交
+卖出委托|客户 trade_order 选择卖出方向并确认持仓所属账户和市场|持仓服务 security_reservation 检查冻结、质押、在途交付和本次可卖量，原子预占可卖证券|回报服务 trade_execution 每笔成交消耗对应股数，登记待交付证券和应收净额|交收岗 settlement_confirmation 按实际回报核销，按账户政策更新可提现资金
+部分成交后撤单|客户 order_cancel_request 对剩余有效数量申请撤单，尚未释放占用|回报服务 trade_execution 撤单中继续接受新增成交，累计成交从四百股变为五百股|交易服务 order_status_log 收到撤成后仅撤未成交的五百股，撤拒时恢复有效单|资产服务 cash_reservation 释放已撤数量的剩余预占，核对已成交部分未被冲回
+改单与拒改|客户 order_amend_request 传入原单版本和新价格、新总量，新总量不能低于累计成交|风控服务 order_validation_log 重新验价验量，加价先补占，降价暂不释放|接口服务 order_version 收到改成才切换有效版本，拒改保留原单并退回增量|交易岗 trade_order 核实改单途中到达的成交归属，必要时查单校正
+条件委托触发|客户 conditional_order 设置触发标的、比较方向、价格、失效时间和子单参数|行情服务 market_quote 使用有效行情检查穿越条件，停牌或陈旧报价暂停触发|条件服务 order_trigger_log 按条件编号和触发轮次只生成一个子单请求|交易服务 trade_order 重新校验余额和权限，触发成功与报单成功分别记录
+收市失效|日终任务 market_session 按订单有效期筛选当日单并暂停自动重报|交易岗 external_order_mapping 核对上游终态及缺失回报，跨日单单独保留|资产服务 security_reservation 对确认失效的卖单解冻余量，买单对应释放余款|交易岗 order_status_log 生成失效事件并核对未完结订单清单
#ems 交易通道选路
网关岗 gateway_session 校验会话|核对交易日、心跳、发送与接收序列。断线或停用的会话不得参与选路。|会话可用
路由服务 route_rule 筛选通道|按签约实体、市场、账户类型、产品、委托类型过滤，排除超限或暂停通道。|候选已确定
路由服务 route_decision_log 固定路由决策|在候选集内按优先级和批准策略选取，记录命中版本及未选原因。|已选路
网关 external_order_mapping 建立映射|保存内部单、外部客户单号和通道键，检查原单识别字段与代理身份。|待发送
网关 gateway_message_log 发送并回写|按协议转换价格和数量，登记序号及时间，收到回执后路由至原订单。|已确认
+断线与序列恢复|网关 gateway_session 暂停新报并保存最后连续序号|运维岗 gateway_recovery_task 请求缺失区间重放，区分历史重发与新消息|回报服务 execution_report 按消息及成交业务键去重，逐单核对在途状态|交易岗 route_decision_log 仅对确定未受理且允许重发的请求重新选路
+通道配置变更|运营岗 route_rule_version 起草策略，列出市场、账户、时段和备用线路|复核岗 approval_task 校验冲突、优先级和生效日，回放典型订单|网关岗 trade_channel 先验证会话再发布新版本，原单撤改沿用原映射|运维岗 route_decision_log 比较拒单和超时情况，异常时恢复上个有效版本
+网关配置验证|网关岗 gateway_config 指定环境、接口版本、凭据引用和备用端点|复核岗 approval_task 检查环境隔离、访问范围及回退版本|网关 gateway_session 用测试会话验证登录、心跳和序号协商|运维岗 gateway_message_log 核验申请与回执成对，失败恢复旧版并记录验证结果
#trade 成交确认与归集
网关 execution_report 接收执行回报|记录原始消息、成交号、业务日期、通道和序列。校验重发与更正标志。|已接收
交易服务 external_order_mapping 匹配内部委托|比对外部单号、证券、方向及账户，匹配失败进入待认领队列。|已匹配
成交服务 trade_execution 登记有效成交|以市场成交业务键去重，计算成交价乘成交量，禁止重复扣减持仓。|已登记
交易服务 trade_order 更新累计值|累计金额除累计数量得成交均价，按有效版本更新剩余量，零成交时均价留空。|已汇总
账务服务 trade_confirmation 下发确认|将成交事件推送资产、费用及清算，独立记录接收结果和待重试项。|已确认
+成交撤销或更正|运营岗 trade_correction 核验上游授权凭证和原成交号，锁定更正版本|账务服务 journal_reversal 反向冲回原记账影响，保留原始凭证|清算岗 clearing_trade_detail 按新成交重算费用与交收差额，已交收时发起调整|结单岗 statement_revision 重新核对客户明细并生成可追溯更正版
+重复或孤立回报|网关 execution_report 判定原报文重放或同号异值|运营岗 external_order_mapping 查找历史改单链和跨日通道映射|复核岗 trade_confirmation 同号异值挂起复核，完全重复直接重用结果|对账岗 trade_daily_summary 对比上游成交总笔数及成交金额
#market 证券建档与行情发布
主数据岗 exchange 确认交易场所|维护市场识别码、时区、营业日期及交易会话。|场所就绪
主数据岗 instrument 登记上市记录|绑定上市市场、证券代码、品种、币种及上市日，独立保存内部证券编号。|待映射
行情岗 instrument_identifier 映射供应商|核实同一市场下供应商代码有效区间，代码变更保留历史。|已映射
交易岗 instrument_trade_rule 设置交易规则|加载每手股数、碎股渠道、报价档位和时段，检查区间无重叠或空档。|可交易
行情服务 market_quote 发布快照|检查来源、时间戳、序列与市场状态。区分最新成交、买卖盘和日终收盘价。|已发布
+停牌与复牌|市场岗 instrument_status_history 登记公告、生效时间及状态范围|交易服务 trade_order 阻止不允许的新单并查询存量单由上游如何处理|估值岗 daily_price 记录最后有效价格和估值依据|市场岗 market_session 复牌前确认交易阶段及有效报价，逐项恢复权限
+临时休市与半日市|运营岗 market_calendar 校对市场公告，更新交易和交收开关|运营岗 market_session 单独调整竞价、连续交易和收盘时点|清算岗 currency_calendar 核对结算币种银行日，重排到期指令|复核岗 settlement_instruction 比对变更前后交收日及受影响订单
+报价档位调整|市场岗 market 确认交易场所、报价币种及本地时区|产品岗 tick_size_rule 登记价格区间与变动单位，逐段排查重叠和空档|复核岗 instrument_trade_rule 检查边界价、非整档价及生效中的挂单|交易服务 order_validation_log 用市场和证券适用版本复测，记录拒单原因
#cash 银行入金与认领
客户 deposit_application 创建入金通知|选择本人账户、币种和汇款银行，取得收款资料与唯一附言。通知本身不增加余额。|待到账
银行 bank_transaction 返回到账流水|提交收款户、银行流水号、金额、起息日及付款方资料。检查文件完整性和重复流水。|已到账
匹配服务 bank_transaction_match 认领来款|比对币种、户名、附言和未分配金额；同一流水可分配总额不能超过实到金额。|已匹配
合规岗 compliance_alert 审查来款|核验付款人关系及来源，需人工调查时锁定认领结果，暂停客户入账。|审核通过
资金服务 cash_ledger_entry 正式入账|按匹配号生成客户流水与对应分录，核实入账前后余额差额，重放按原流水返回。|已入账
财务岗 recon_result 银行核对|核对银行金额、客户入账、待认领和退回金额。发送到账通知，保留账务凭证。|已对账
+出金与付款|客户 withdrawal_application 选择已验证本人银行账户，输入币种、金额和费用承担方式并二次验证|资金服务 asset_freeze_record 按可提金额及预计费用原子冻结，保留申请号，余额不足立即拒绝|复核岗 approval_task 比对收款户快照、资金来源、频率及账户限制，双人核准|支付岗 payment_instruction 生成唯一付款号并发送，提交成功仅代表银行受理|银行 payment_callback 返回最终扣款凭证，核对币种、金额和付款号|账务服务 cash_ledger_entry 消耗对应冻结并记账一次，通知客户，等待银行日终核对
+付款结果未知|支付岗 payment_instruction 请求超时转待查证，保留原冻结和外部请求号，禁止盲目重发|银行 payment_callback 按原指令查单或提供最终对账单，未查明继续挂账|财务岗 recon_case 已扣款转成功，明确未执行才允许解冻或重新审批，冲突升级处理|账务服务 cash_balance 核对冻结净变动与实际扣款，关闭工单
+银行退汇|银行 bank_transaction 提供退回流水、原付款号、实际退回金额与退汇费|财务岗 cash_refund 核对原出金已扣账，检查退款累计不超可退额|复核岗 approval_task 确认费用归属，按退回流水唯一键授权入账|账务服务 cash_ledger_entry 生成关联反向流水，记录净退额并通知，不复用已消耗冻结
+出金拒绝或撤回|客户 withdrawal_application 未发送前申请撤回，审核拒绝时写明理由|支付岗 payment_instruction 确认不存在已发未决指令，已发送时先向银行核查|资金服务 asset_freeze_record 按原冻结编号释放剩余金额并保留历史|客服岗 notification_task 告知结果，复核可提金额已恢复且无扣账
+来款未认领或非同名|匹配服务 unidentified_fund 暂挂至待认领池，客户可用余额不变|客户 deposit_application 补交付款凭证及关系证明|合规岗 compliance_case 核实付款人和资金归属，决定认领或按原路径退回|财务岗 bank_transaction_match 获批后按实到金额匹配，退回分支另跟进银行回执
+换汇|客户 fx_quote 确认卖出币种、买入币种、报价方向和截止时间|资金服务 fx_order 检查报价未过期，锁定卖出金额；过期返回重新报价|外汇对手方 fx_order 回传成交汇率和双方金额，结果不明保持冻结待核实|账务服务 cash_ledger_entry 同一业务号生成两币种分录并记录点差和尾差
+内部划拨|客户 internal_cash_transfer 选取获准的源账户和目标账户并确认币种|账户岗 account_permission 复核实体、权属、限额及冻结，禁止未经授权跨实体调拨|资金服务 cash_ledger_entry 有序锁定两账户，扣增成对提交，失败全部回滚|财务岗 recon_result 按划拨号验证同币种合计净变动为零
+收付账户配置|财务岗 bank 核对银行地区、识别代码、支持币种和渠道|出纳岗 broker_bank_account 指定账户用途及归属实体，区分客户资金和自有资金|复核岗 approval_task 核对开户证明和生效时间，排除同一经办人|支付岗 bank_transaction 比对受控验证流水与银行户号，失败停用该路径
+资金调账与冲正|财务岗 recon_difference 追溯原交易、银行凭证及已入账金额|经办岗 cash_adjustment 填写原业务号、差额方向、币种及调整原因，检查是否已补记|复核岗 approval_task 独立重算可调整上限，拒绝无凭证或重复调整|账务服务 cash_ledger_entry 登记新流水并保留原流水，按影响重算余额与可提额|对账岗 recon_result 重跑原对账日与当前日，关联调整凭证并核对净影响
#custody 证券转出
客户 security_transfer_order 登记转仓|填写目标参与者、收方账户、市场、交付方式及预定日期。|已申请
托管岗 security_transfer_detail 检查可转数量|核实同名或批准的转移依据，逐券扣除在途卖出、质押、冻结和未交收部分。|已核券
资产服务 asset_freeze_record 预留证券|按申请和证券行锁定可交付数量，另核实转出费用，避免重复卖出。|已冻结
托管岗 security_transfer_instruction 提交交付指令|向外部托管商发送双方参与者编号、证券、数量、对价和交收日。|待匹配
托管商 security_transfer_confirmation 确认实际交付|按外部交付批号逐次确认，超出剩余数量或重复编号转差异核查。|已交付
账务服务 security_ledger_entry 扣减库存|同步消耗冻结、减少相应持仓批次和外部库存。与托管余额核对后通知客户。|已转出
+证券转入|客户 security_transfer_order 提交原券商、持有人、证券及预计股数|托管岗 security_transfer_instruction 核对外部转出信息并匹配收券指令|托管商 security_transfer_confirmation 确认实际交付，未收到不得增加可卖持仓|账务服务 security_ledger_entry 仅按实到量入账，未确认部分保持在途|客户服务 transfer_cost_basis 收集原始成本和币种，缺失时标记待补
+部分交付与撤回|托管商 security_transfer_confirmation 报送本批交付及剩余未交付数|资产服务 security_ledger_entry 已交部分记账，剩余保持冻结|客户 security_transfer_order 仅对未交付部分申请撤回|托管岗 security_transfer_instruction 确认撤回成功后解冻余量，若又有交付先扣除
+质押与解除|授信岗 security_pledge 核对合同、可质押证券、数量和到期日|资产服务 asset_freeze_record 冻结相应数量，禁止重复转仓或重复计入担保|托管商 custody_position 确认质押登记或解押，记录凭证|风控岗 risk_snapshot 解押前复算风险，满足条件后释放对应受限量
+托管库位盘点|托管岗 custodian 确认托管协议、市场与参与者编号|运营岗 custody_location 区分客户、自有与担保品库位并定位内部子账|托管商 security_inventory_snapshot 按截点提供已交付数量及受限数量|对账服务 custody_position 对齐已交收口径，检查库位调整与冻结明细|对账岗 recon_difference 对不符证券列明差额、责任人及处理时限
#ca 现金股息派发
公司行动岗 corporate_action_event 登记公告|复核发行人、证券、除权日、权益登记日、派发日、每股金额与币种，保存公告版本。|已公告
托管商 ca_eligible_position 确认权益基础|核对登记时点托管量和待交收权益调整，排除不合资格头寸。|基数确认
权益服务 ca_entitlement 计算应发|按合资格数量乘每股股息得毛额，分别记录预扣税、费用、净额与尾差。|待收款
财务岗 bank_transaction 核实实收|按事件、币种及到账日期核对实际入款，差额单列，不能无依据分摊。|已到账
权益服务 ca_distribution 逐户分配|按权益编号和派发批次幂等入账，校验客户合计和剩余尾差等于可分派额。|已派发
对账岗 recon_result 完成核对|核查未发、退回、收费及税费明细。向客户出具权益通知并更新结单。|已完成
+供股与选择|运营岗 corporate_action_option 设置选项、认购比例、价格、默认选择和客户截止日|客户 ca_customer_election 在截止前提交数量，变更时以最新确认版本为准|资金服务 cash_reservation 核对可用资金并锁定认购款，不足时按协议处理|托管岗 ca_instruction 汇总提交及核对获配回报|账务服务 ca_distribution 按实配记券，退还未获配对应资金
+送股拆股合股|公司行动岗 corporate_action_event 核实换股比例、旧新代码和生效日期|权益服务 ca_eligible_position 固定股数及未结订单清单，按公告处理在途权益|账务服务 position_lot 按比例调整数量和单位成本，零碎部分保留独立记录|对账岗 custody_position 新旧证券数量、总成本及现金代替款分别核实
+公告更正|托管商 corporate_action_event 提供新公告及原版本引用|运营岗 ca_adjustment 计算重算权益与已派发金额之差并说明原因|复核岗 approval_task 审批补派或追收范围，保留原记录|账务服务 ca_distribution 只记差额并触发结单修订
#fee 交易费用确认
产品岗 fee_plan 确定套餐|按签约实体、客户等级、市场、产品及生效时点选择已审批方案。|已匹配
计费服务 fee_rule_version 固定计费条件|区分收费方向、按委托或成交聚合、费率版本、上下限及舍入单位。|已定版
计费服务 fee_estimate 估算与预占|按可能成交金额预估费用，返回费用构成和币种，支持下单资金检查。|已预估
计费服务 trade_fee_detail 分配费用|按计费单位累计成交，应用最低额和舍入，再将尾差落到约定明细，禁重复计最低费。|已确认
账务服务 cash_ledger_entry 扣收与分账|分离自有佣金和代收应付，核对预估与实收差额并释放多余部分。|已扣收
财务岗 statement_fee_detail 核对客户费用|按费用项追溯成交与记账凭证，逐币种核对结单及外部账单。|已核对
+融资逐日计息|财务岗 interest_rate_rule 确认币种、阶梯、日数基准和利率生效区间|计息服务 margin_loan 读取当日计息本金及还款起息时间|计息服务 interest_accrual 分段按本金乘年利率乘实际天数除基准天数，按日去重|财务岗 journal_header 核对累计应计与已扣收金额，只结转差额
+补收与退费|客服岗 fee_adjustment 关联原费用、争议理由与申请金额|计费服务 fee_rule_version 用历史版本复算并检查累计可退余额|复核岗 approval_task 核实客户、币种、金额和调整方向|账务服务 cash_ledger_entry 生成补收或退费分录并同步结单
+阶梯费率与优惠|产品岗 fee_item 区分代收和自有收入，确认适用市场及会计科目|计费岗 fee_rule 确定订单或成交维度、计费基数、上下限及舍入顺序|计费岗 fee_tier 定义分段或整笔计费，验证阶梯连续和临界值|复核岗 account_fee_plan 核对覆盖范围及优惠失效日，测试到期回退|计费服务 fee_rule_version 锁定获批版本，用多次成交验证最低收费只按约定维度计算
+非交易收费|运营岗 service_fee_order 登记来源业务号、计费期间及服务状态|计费服务 fee_rule 校验免收条件及收费频率，排查重复计费|财务岗 service_fee_order 核实扣款币种及可用余额，余额不足标记待收|账务服务 cash_ledger_entry 扣费后生成流水，失败不重复消耗余额
#clearing 日终成交清算
清算岗 clearing_batch 固定批次|按实体、市场、交易日及批次版本锁定成交截止水位，确认更正及撤销已纳入。|待清算
上游券商 settlement_external_file 发送清算文件|核验文件业务日期、完整性、摘要、笔数和金额控制总数。|文件通过
清算服务 clearing_trade_detail 逐笔计算|从成交价量计算毛额，关联实收费用和币种，按买卖方向确定资金和证券符号。|明细已生成
清算服务 client_settlement_obligation 建立客户义务|按客户、证券、币种、交收日拆分待收待付，保留逐笔成交分配关系。|客户清算完成
清算服务 market_net_obligation 汇总外部净额|仅在相同合资格净额组内抵销，分离客户收费与外部结算款，记录对手方。|待核对
复核岗 settlement_instruction 下发交收|核实外部净头寸、舍入差额与客户明细控制数。未解释差异冻结相关范围。|已锁定
+盘后更正与补批|交易岗 trade_correction 识别原批次及变更成交|清算岗 clearing_batch 新建补批并锁定原批次版本|清算服务 clearing_trade_detail 重算差额，不重复计入原毛额|交收岗 settlement_adjustment 已发指令先确认状态，再补交或冲回
+清算中断续跑|运维岗 batch_job_execution 保存最后成功分片和失败原因|清算岗 clearing_batch 检查输入文件摘要与规则版本均未变化|清算服务 client_settlement_obligation 按批次和成交业务键跳过已提交明细|复核岗 market_net_obligation 重新校验笔数、金额及净股数后放行
#settlement 到期资金与证券交收
交收服务 settlement_calendar_rule 推算日期|匹配市场、产品、交易类型与结算币种。按适用交易及银行日历计算，不能直接加自然日。|已排期
交收岗 settlement_instruction_detail 备付检查|按参与者、证券、币种、方向及批次核对库存和银行备付。识别缺券和缺款。|已备付
交收岗 settlement_instruction 提交交收|核对收付双方、对价、交收方式与截止时间，保留外部引用和报文版本。|已提交
结算机构 settlement_confirmation 确认交付|识别本次确认号，分别记录资金和股数，按适用交收方式核对两边是否满足核销条件。|已确认
账务服务 client_settlement_obligation 核销义务|只核销本次分配的已确认数量和金额，从待交收转到已交收，未交足保留余额。|已核销
对账岗 custody_position 交收后核对|将客户库存、参与者托管库存与银行实际流水分别核对，更新可转出和可提口径。|已交收
+部分交收|结算机构 settlement_confirmation 返回交付批号、实交数量与金额|交收服务 settlement_instruction_detail 以指令行累计校验，禁止累计大于指令量|清算岗 settlement_fail_record 对未交量保留原到期日及后续安排|账务服务 security_ledger_entry 仅入实收股数，多批合计足额后关闭
+缺券或缺款|交收岗 settlement_fail_record 登记短缺数量、原因、责任方与最晚处理点|资金岗 cash_balance 核查备付来源，缺券则由托管岗校核可交付库存|结算机构 settlement_instruction 返回下一批、延期或适用的替代处理结果|复核岗 settlement_adjustment 依据回执核销差额并单独确认相关费用
+非交易证券交付|托管岗 security_transfer_instruction 关联来源转仓单、对手方与指定日期|交收岗 settlement_instruction 复核有无对价，按指令区分 DVP 与 FOP|托管商 settlement_confirmation 匹配交付凭证，不凭内部申请直接记券|账务服务 security_ledger_entry 按实交扣增证券，涉及对价时另核资金
#recon 日终多方对账
对账岗 recon_batch 固定对账范围|选择银行、托管、成交或总账口径，固定法律实体、账务时点、币种和文件版本。|待导入
对账服务 recon_source_file 验证来源|检查日期、摘要、行数和汇总控制数，重复文件不生成新差异。|已校验
对账服务 recon_rule 标准化匹配|统一证券代码、借贷方向、时区和金额精度。先精确匹配，再对约定组合做汇总匹配。|匹配中
对账服务 recon_difference 定位差异|区分单边、金额、数量和跨日差异，记录内外原值与差额，不能跨账户相抵。|存在差异
调查岗 recon_case 分派工单|保存凭证、调查意见、责任人及截止日期。时间性差异设置下批复查日期。|调查中
复核岗 recon_adjustment_request 审批调整|区分内部漏记、外部错误或时间差。仅凭证支持的内部错误生成补记或冲正。|待复核
对账岗 recon_result 重新匹配|使用更正后版本复跑，核实差额及未决数，挂接原工单和新凭证后关闭。|已关闭
+银行有账内部无账|财务岗 bank_transaction 核对银行收付方向、流水号和起息日|出纳岗 unidentified_fund 检查待认领池、退汇及重复文件|复核岗 recon_adjustment_request 认领后补记或登记跨日待查，禁止无凭证改账|对账服务 recon_result 将原差异与新增流水重新配对
+托管数量不符|托管岗 custody_position 对齐证券代码、库位与已交收口径|清算岗 settlement_confirmation 核查部分交收、转仓和权益派发|复核岗 recon_case_log 标明外部更正或内部补账依据|对账服务 recon_result 逐券逐库位重跑，未清差异留在工单
+成交价量不符|交易岗 execution_report 还原通道和交易日的成交序列|对账岗 trade_execution 对比原始成交、更正与撤销链|清算岗 trade_correction 经复核修正费用及交收义务|结单岗 statement_revision 对已出具文件触发修订
#gl 业务事件到财务日结
账务服务 gl_book 定位账套|按法律实体、基币和会计期间选择账套，关账期不得直接写入。|待过账
会计岗 posting_rule 确定借贷科目|匹配事件、币种、业务方向与有效版本，分开客户资金、自有资金和代收项目。|规则匹配
账务服务 journal_header 建立凭证|对账套和业务事件去重，记录业务日、记账日、摘要和来源系统。|草稿
账务服务 journal_line 展开分录|校验每行借贷互斥，按记账本位币平衡，跨币交易保留原币和汇率。|待校验
财务岗 daily_trial_balance 试算与核对|校验借方总额等于贷方总额，复核各科目期初、发生额、期末及对应子账。|已平衡
财务主管 accounting_period 关账|确认未过账凭证、未决差异和审批例外，锁定账期并保存结转记录。|已关账
+分录不平|账务服务 journal_line 阻止部分分录过账，记录差额及币种|会计岗 posting_rule 核实舍入、科目配置与汇兑差额|复核岗 approval_task 审批新规则版本并重算原事件|财务岗 daily_trial_balance 借贷平衡且子账一致后允许过账
+跨期冲正|会计岗 journal_header 追溯原凭证及关账期间|财务主管 approval_task 复核调整依据和允许记账期间|账务服务 journal_reversal 按原币原科目反向登记，再创建正确凭证|对账岗 ledger_balance 校验原凭证、冲正和重记的净影响
+新增会计科目|会计岗 gl_account 指定账套、正常余额方向及是否允许明细记账|财务主管 posting_rule 核对业务事件、借贷两侧和适用币种|账务服务 journal_line 试算正常业务与反向冲正，禁止向汇总节点过账|复核岗 approval_task 核准生效范围，未通过沿用旧规则
#statement 月结单生成与送达
结单岗 statement_batch 确定应出单账户|按实体、期间及适用规则筛选，包含无成交但存在资产或费用变动的账户。|已选户
结单服务 statement_template 选择模板|按语言、结单类型、版本及生效日确认必要披露内容和收件方式。|已定版
结单服务 statement_cash_detail 汇总账务|取已锁定期间快照，逐币核对期初加期间变动等于期末，单列在途款。|资金已核
结单服务 statement_position_detail 核对证券|逐券核对期初、买卖交收、转仓、权益和期末，补列成交与费用明细。|证券已核
复核岗 statement_file 生成成品|校验总额、账户标识、页数和文件摘要，敏感内容按渠道脱敏。|已生成
投递服务 statement_delivery_log 送达归档|仅向验证过的渠道投递，记录回执、失败原因与重试次数，归档实际发送版本。|已投递
+成交确认单|成交服务 trade_confirmation 读取已确认成交与交易方向|结单服务 statement_trade_detail 按账户列示成交时间、价格、股数和交收日|计费岗 statement_fee_detail 列明费用项并核对净应收付|投递服务 statement_delivery_log 按适用期限发送，保留可追溯回执
+结单重发与更正|客户服务 account_statement 核实客户身份、期间和原版本|结单岗 statement_revision 内容错误创建新版本，单纯未收到则复用原文件|复核岗 statement_file 比对差异和摘要，错误版本标记已替代|投递服务 statement_delivery_log 记录补发原因及新回执，原记录保留
#risk 保证金监测与追缴
授信岗 margin_account 确定额度|确认有效协议、审批额度、期限、关联客户及允许融资币种。|授信有效
风控服务 collateral_rule 核实担保品|读取可抵押清单、认可比例、集中度及流动性上限，检查价格和汇率时效。|已核抵押
风控服务 risk_snapshot 计算风险敞口|分别列示负债、利息、折后抵押价值、在途风险及缺口，绑定政策版本。|已估值
风控岗 risk_event 判断处置级别|按批准规则区分提醒、限制新增风险和追缴。异常报价转人工复核。|预警
风控岗 margin_call 发起追缴|登记追缴币种、金额、截止时间和可接受补救方式，避免同一风险重复追缴。|待补足
通知服务 margin_call_notification 留存送达证据|按约定渠道发送并记录送达或失败，未送达按政策升级联系。|持续监控
风控岗 risk_snapshot 到期复算|以确认到账和有效成交重算，满足解除条件才解除对应限制，仍有缺口转处置复核。|复核完成
+强平审批与执行|风控岗 liquidation_plan 核对合约授权、追缴记录和最新风险快照，排除冻结或停牌证券|复核岗 approval_task 核准处置范围、数量上限、有效时间及停止条件|交易岗 liquidation_order 按批准计划逐笔提交并关联原风控事件，避免重复占用|交易通道 trade_execution 回传实际成交，拒单或部分成交仍保留剩余风险|风控服务 risk_snapshot 每笔回报后复算，满足停止条件则撤销剩余可撤单并核实回执|清算岗 debt_collection_case 交收后复核余额，有欠款才转追偿并留存处置记录
+补款或自主减仓|客户 deposit_application 提交补款或主动卖出，申请本身不解除限制|银行 bank_transaction 确认实际到账，卖出则核对真实成交|风控服务 risk_snapshot 合并未决强平单复算当前敞口|风控岗 margin_call 全额满足则结案，部分满足仅更新剩余缺口
+停牌及强平拒单|交易通道 liquidation_order 回传停牌、数量受限或拒单原因|交易岗 trade_order 核对是否仍有在途成交，禁止盲目重报|风控岗 liquidation_plan 重新评估可处理资产，超原授权重新审批|管理岗 risk_exception_approval 记录未处置风险、后续监控时点和批准依据
+价格异常与策略例外|行情服务 market_quote 识别过时、缺失或异常跳变报价|风控岗 stress_test_result 使用批准的替代估值及压力情景测算影响|管理岗 risk_exception_approval 审查偏离政策理由、补救措施、范围和失效时间|风控服务 risk_event 有效报价恢复或例外到期后重新执行风险规则
+风险规则发布|风控岗 risk_rule 定义检查范围、触发方向、监测阶段及处置动作|风控主管 risk_rule_version 核实版本、比较符号、观察窗口和有效日期|风控服务 risk_snapshot 用边界值和历史样本回放，对比预警及追缴账户变化|复核岗 approval_task 检查误触发与回退方案，获批后定时生效
#mandate 代客交易授权
客户 asset_mandate 发起委托|核实委托人及代理人身份、服务资质、协议类型和授权期限。|待签署
业务岗 mandate_scope 限定权限|明确账户、市场、证券、方向、单笔与累计限额，资金划拨需独立授权依据。|已定范围
授权双方 mandate_document 完成签署|保存签署证据和协议版本，核实机构签字权限及共同签署要求。|待审批
合规岗 mandate_approval 复核生效|检查授权边界、利益冲突和生效条件，记录决定及审批依据。|生效
代理人 mandate_operation_log 代客操作|校验代理身份、授权版本、额度和账户限制，按实际操作人记录请求。|待执行
交易服务 trade_order 执行并通知|按客户账户执行正常交易校验，关联授权编号和订单，回执通知约定接收方。|已留痕
+撤销与在途操作|客户 mandate_revoke_record 确认撤销范围及生效时间|权限服务 mandate_scope 阻止生效后新增请求，使旧授权缓存失效|交易岗 trade_order 排查已报及未报订单，按协议处理存量单|合规岗 mandate_operation_log 核对撤销时间前后的操作轨迹并通知双方
+越权与超额|代理人 mandate_operation_log 提交超范围指令，记录实际身份及请求内容|权限服务 mandate_scope 核验剩余额度、有效期和产品范围，拒绝越权操作|合规岗 compliance_alert 调查反复越权，必要时暂停授权|客户服务 notification_task 通知委托人，核对未生成委托和资产预占
+组合委托限制|客户 portfolio 指定账户、投资范围、组合基准和计价币种|授权岗 portfolio_constraint 登记单券比例上限、禁投范围和有效期间|风控服务 security_position 合并已有仓位与未成交单，按拟交易后市值测算|权限服务 mandate_operation_log 核验授权人与代理人权限，保存约束版本、计算结果及拒绝原因
#compliance 告警调查与监管报送
监控服务 compliance_rule 载入监控方案|核实实体、适用客户、指标、观察窗口、阈值版本和启停日期。|规则有效
监控服务 compliance_alert 产生告警|将异常资金、交易或资料变动与来源事件绑定，合并重复告警并设置紧急度。|待分派
合规岗 compliance_case 分派调查|检查利益冲突和可见范围，登记调查负责人及完成期限。|调查中
调查岗 compliance_case_evidence 核对证据|调取客户背景、授权文件、资金路径和相关成交，保留原始资料引用与调查依据。|待复核
合规主管 regulatory_report 决定处置|根据调查结果记录排除、持续观察、适用限制或报送决定，限制敏感案件访问。|已决定
报送岗 regulatory_submission 跟踪回执|对需报送事项记录渠道、报告版本及回执，拒收更正重报，按批准条件归档。|已归档
+名单疑似命中|筛查服务 sanctions_screening_result 保存名单版本和匹配字段，禁止按姓名自动结论|尽调岗 customer_identity 核对证件、出生日期、其他身份和关联人|合规岗 aml_customer_risk 区分误报、待补资料和确认命中，评估业务限制|复核岗 compliance_case 保存依据并安排持续筛查
+客户投诉|客户 customer_complaint 提供争议订单或流水、问题及诉求|客服岗 compliance_case_evidence 保存历史回报、录音引用和当时适用规则|复核岗 compliance_case 核实责任与修复方案，涉及补款另走审批|客服岗 customer_complaint 记录答复日期、送达及复议结果，追踪根因整改
+报送退回|监管接口 regulatory_submission 返回错误码及不合格字段|报送岗 regulatory_report 冻结退回版本并定位源数据，重新校验总数|合规主管 approval_task 独立复核修订内容及期限|报送岗 regulatory_submission 使用新版本关联原回执重报，收到接受确认再关闭
+适当性评估|客户 customer_risk_profile 更新投资经验、财务状况、承受能力和目的|业务岗 suitability_assessment 对照产品风险与客户资料版本，识别风险错配|合规岗 suitability_assessment 复核资料时效及适用的准入限制，记录依据|权限服务 account_permission 仅开通获准范围，资料变化时重新触发评估
+员工交易申报|员工 employee_dealing_declaration 申报账户关系、证券、方向及拟交易时间|合规岗 compliance_rule 核对受限清单和内部政策中的事前审批要求|复核岗 employee_dealing_declaration 排除利益冲突后确认决定及批准有效期|审计岗 compliance_case_evidence 对照实际成交与批准范围，超期或超额转调查
#common 后台双人审批与审计
经办岗 approval_instance 提交受控变更|保存变更前后值、业务号、原因及版本，检查数据范围。|待分派
权限服务 sys_user_role 筛选复核人|按有效角色和法律实体匹配，排除经办人本人。|已分派
复核岗 approval_task 复核原始证据|对比当前版本和申请时快照，版本冲突退回重提。|已批准
业务服务 business_event 应用变更|将审批结果、业务变更和待发事件一并登记，重复执行只返回原结果。|已执行
审计岗 operation_audit_log 核验追踪链|按追踪号还原操作人、审批人、时间、对象和结果。|已归档
+事件重投|发布服务 event_outbox 查找未确认的消息和重试次数|消费服务 event_inbox 以事件与消费者联合去重|运维岗 batch_job_execution 超限转人工处理并保留失败上下文|审计岗 operation_audit_log 复核重放不产生重复业务变动
+批次恢复|调度服务 batch_job 固定业务日和输入版本|运维岗 batch_job_execution 记录失败分区及断点|复核岗 approval_task 复核续跑范围与前置依赖|调度服务 batch_job_execution 从成功水位继续，核对输出控制数
+权限授予与回收|权限岗 sys_role 选择岗位并排查相互冲突的角色|权限岗 sys_permission 区分只读、变更、审批和导出，在服务端核验|复核岗 sys_data_scope 核验可访问的实体、市场与客户范围，缺少明确授权则拒绝|权限服务 sys_user_role 刷新用户角色关联，撤销时同步清除旧授权缓存|审计岗 operation_audit_log 用授权内外样本复核访问结果，保留批准轨迹
+受控文件导出|经办岗 sys_data_scope 选择用途和业务范围，按权限排除未授权客户|权限服务 idempotency_record 按请求键与条件摘要校验重复请求，异参拒绝|复核岗 approval_task 核对字段脱敏、接收范围及有效期限|业务服务 file_metadata 生成受控文件并记录存储索引、摘要及到期时间|审计岗 operation_audit_log 下载时重新核验权限及文件状态，记录访问结果`
const exceptionText=`kyc
2 材料岗 kyc_document 缺少必需页或证明已过期|暂停核身并列明缺页|新材料版本齐全后重回核身，逾期关闭
4 合规岗 sanctions_screening_result 客户或受益人命中名单候选|限制案件可见范围，暂停自动放行|复核排除后继续评估，否则移交调查
8 接口岗 external_account_mapping 建账后未收到有效回执|保留原申请，查询上游开户号|已有账户则补映射，确认未建才重试
crm
2 资料岗 customer_identity 证件有效期已到|标记待换证，保留历史身份链|核身复核成功后恢复对应业务
4 尽调岗 customer_beneficial_owner 持有人或控制权出现变动|冻结未审批的权限变更，核实新关系|所有相关方复筛通过后切换生效版本
1 资料岗 customer 姓名相同而身份标识不一致|禁止自动合并账户和资产|确认不同人后分别建档，同人则关联原客户
ams
6 风控岗 account_restriction 账户存在仅限卖出标识|拒绝新增买单，保留获准的减仓能力|验证买入被拒、允许范围内的卖出可报
6 清算岗 account_close_application 提交销户仍有待交收或未派权益|停止新增业务，列明剩余项目|零持仓零负债且无未决权益后才确认销户
6 权限岗 account_permission 申请新市场但缺少协议或识别资料|现有市场权限保持不变|单市场测试通过后发布增量权限
asset
4 估值岗 market_quote 价格时间超过策略阈值|阻止异常价直接驱动强平|补取有效价并重算受影响快照
2 交易岗 cash_reservation 预占仍按原单全额保留|比对成交和剩余有效委托|核实已成交待付与未成交预占无重叠
3 资金岗 cash_balance 把未收卖出款申请提现|冻结前重新计算可提额度|不满足政策则拒绝，交收后重新计算
oms
7 交易岗 order_cancel_request 撤单确认之前收到新成交|保留原冻结，接纳有效成交|按回报重新算撤量，禁止负剩余
5 网关岗 external_order_mapping 发送后无回执且查询未定|锁定外部单号，禁止切换通道双报|查到订单则恢复，确认拒绝再释放
3 交易岗 order_amend_request 提价导致购买力不足|原单仍生效，禁止先改后补占|补占成功才报改，拒改只释放新增占用
ems
1 网关岗 gateway_session 心跳丢失超过允许窗口|隔离通道并登记未确认报单|恢复会话且查清在途单后开放
5 网关岗 gateway_recovery_task 实收序号大于期望序号|保留后续消息，登记缺口区间|按序重放至连续水位，重复成交不入账
4 报送岗 customer_bcan_mapping 适用订单缺少有效标识|阻止不满足条件的报文外发|修正映射并核对回执后重新校验
trade
1 网关岗 execution_report 同通道同一执行编号再次到达|保留原文和首次处理结果|内容一致直接去重，不同则进入更正复核
3 交易岗 trade_correction 上游撤销或更正已确认成交|暂停相关清算明细及未发结单|新旧金额、费用和交收差额逐项核平
2 交易岗 external_order_mapping 无法定位内部订单|交易留在待认领区，不按相似账户分配|核准归属后补记一次，未明则保持挂起
market
5 市场岗 instrument_status_history 收到停牌或复牌通知|分开检查新单与存量单的处理政策|根据实际生效时段恢复允许的交易
3 主数据岗 instrument_identifier 代码切换日仍收到旧代码|保留历史映射，隔离含糊报价|按生效区间回放后同一持仓无重复
5 行情岗 daily_price 最新价为空或来源离线|暂停依赖该价格的自动计算|替代价须留依据，正常源恢复后复核
cash
3 财务岗 unidentified_fund 无附言或付款人不一致|单列待认领金额，禁止增加购买力|认领或原路退回后清理未分配余额
4 支付岗 payment_instruction 银行已受理但无最终扣账结果|维持原冻结，禁止重复发款|成功扣账或明确失败解冻，未明继续挂起
6 出纳岗 cash_refund 已扣账付款发生银行退回|核对原付款号、实退金额、手续费|按退汇流水唯一入账并通知客户
2 账户岗 internal_cash_transfer 目标账户权属或币种不匹配|拒绝跨主体或未经批准的划转|验证两端均未记账，修正后重新申请
custody
2 成本岗 transfer_cost_basis 已收券但缺乏原始买价|持仓数量照实登记，盈亏标记待补|核准成本后重新计算盈亏，股数保持不变
4 托管岗 security_transfer_instruction 收付方交收要素不一致|保留冻结并比对参与者、数量、日期|原指令确认取消后再发，防双交付
5 托管岗 security_transfer_confirmation 客户撤回时外部已部分交付|只对未交付部分申请取消|确认已交量加解冻量等于原申请量
ca
3 权益岗 ca_customer_election 有效期内认购资金不足|通知补款，不能将未确认选择当作已申报|截止前确认有效数量，逾期按公告和协议处理
3 权益岗 ca_entitlement 按比例计算出现不足整股部分|单列整数股和零碎权益，暂缓尾差分配|按公告核销碎股或现金代替款
4 权益岗 ca_adjustment 托管商修正每股金额或登记基数|冻结旧版未执行批次，定位已发权益|重算差额复核，总数与实收一致
fee
4 计费岗 trade_fee_detail 同一委托出现多次成交|按收费单位归集，禁止重复计收最低佣金|验证分摊合计等于最终应收费
2 产品岗 fee_rule_version 交易和清算跨越调价生效点|锁定适用业务时点的版本|重算历史单费用保持一致
5 财务岗 interest_accrual 同日还款与利率变动并存|按起息和生效时刻拆分本金区间|每日分段计息无重复、无遗漏
clearing
1 清算岗 clearing_batch 水位锁定后又收到有效成交|不改原批，创建关联补批|补批交易与原批合计与外部总数一致
4 运维岗 batch_job_execution 客户义务生成中断|冻结已提交水位，核对输入版本|完成断点续跑，原有义务无重复
5 清算岗 market_net_obligation 市场净额与明细合计不符|暂停该净额组交收，检查分组维度|核对抵销、费用和尾差后重新放行
settlement
4 交收岗 settlement_fail_record 确认交付失败或短缺|不核销未完成的客户义务|补交或其他获准处理确认后结清
4 交收岗 settlement_confirmation 回报数量小于指令数量|只分配已确认交付数量和金额|剩余量持续在途，累计达到指令量后关闭
1 交收岗 currency_calendar 预定交收日结算币种银行休假|检查市场和结算币种共同营业日|重算适用日期，同步指令及客户通知
recon
4 对账岗 recon_difference 银行和内部记账截止点不同|登记跨日未达项及预计匹配日|次日复核，逾期未消转调查
4 对账岗 recon_case 外部独有流水|查待认领和漏记，禁止无证调整|补记后差额归零或取得外部更正
2 文件岗 recon_source_file 相同来源与业务日再次上传|摘要相同跳过，不同则转版本复核|同一输入只能有一个有效处理批次
gl
4 会计岗 journal_line 借贷合计不等|整张凭证拒绝，不允许部分入账|修复规则并重试，科目总额重核
3 账务岗 journal_header 收到相同业务事件|读取原凭证及已处理摘要|完全一致返回原凭证号，冲突升级调查
1 财务岗 accounting_period 需调整已关账期业务|保留原始账期，不直接回写|在获准期间冲正重记并建立双向引用
statement
5 结单岗 statement_revision 已发布文件存在漏项|标记旧版待替代，锁定修订范围|新旧版差异获批后重发并可追溯
6 客服岗 statement_delivery_log 收件渠道拒收或投递超时|标记失败，核验客户收件信息|重试同一文件或经核准切换渠道
1 结单岗 statement_batch 无成交但存在余额或权益派发|按结单规则判断纳入范围|核对账户清单，防遗漏非交易变动
risk
7 风控岗 margin_call 处置中收到补款通知|先核实到账，重新计算并检查未成交处置单|已满足停止条件则撤余单，未满足只更新缺口
2 风控岗 liquidation_order 计划处置证券停牌|核实外部订单状态，禁止重复下单|保留风险敞口并升级计划复核
2 风控岗 risk_snapshot 行情跳变或过期|标记风险快照待核，暂停依赖错误数据的执行|替代报价获准后重估，保留复核过程
mandate
5 授权岗 mandate_revoke_record 撤销与下单并发|按服务器生效时间核验实际受理顺序|生效后请求被拒，生效前在途单单列
5 权限岗 mandate_scope 累计额度将被突破|拒绝超额请求，余额占用保持不变|核实未产生订单，授权扩额另走审批
6 合规岗 account_restriction 账户出现新增限制|账户限制优先，挂起受影响授权|解除后再核授权有效期和剩余额度
compliance
3 尽调岗 sanctions_screening_result 名单同名但其他信息不匹配|收集第二标识及关联证据|双人复核后排除或升级，留存依据
4 合规岗 compliance_case 资金路径异常且无法解释|限定可见岗位并保存必要证据|按调查结论升级、报送或持续观察
6 报送岗 regulatory_submission 监管接口拒收|保留错误码、原批次和截止时间|修正后经复核重报，以接受回执结案`
