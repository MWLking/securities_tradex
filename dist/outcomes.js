// Each line is keyed by exception id. A result can lead to another step,
// or to a specific holding/closure instruction. URLs are built from known route IDs.
const outcomesText=`kyc
e1|补件齐全 m/3|仍缺材料且未逾期 b2/1|补件逾期 关闭申请并保留原版本
e2|复核排除命中 m/5|无法排除命中 compliance/b1/2
e3|已有账户且归属一致 ams/m/5|确认未创建且具备重试条件 m/8|状态未知 保留原请求号，禁止重复建账
e4|身份复验通过 m/4|仍可更换核身方式 m/3|超过允许次数 转人工裁决，未批准不激活
crm
e1|换证资料齐全 b1/3|仍未取得有效证件 维持受影响业务的限制并跟进
e2|全部相关方通过复筛 m/5|出现新增命中 compliance/b1/1
e3|确认同一人 关联原客户，保留合并依据|确认不同人 b3/1|身份未定 暂缓建档或合并
e4|证明同一持有人 b2/3|证明不足 驳回变更并通知，保留原收款账户
ams
e1|获准减仓 oms/b1/2|收到新增买单 拒绝并记录限制依据
e2|仍有在途业务 b3/2|证券资金及权益全部结清 b3/4
e3|市场条件已满足 m/6|缺少适用的港股识别资料 kyc/b3/2|缺少客户协议 暂停该市场开通，保留现有权限
e4|已确认唯一映射 m/6|外部仍有冲突 暂停该市场并向上游核实
asset
e1|已取得有效报价 m/4|主行情源仍不可用 b3/2
e2|剩余委托仍有效 b1/3|撤成回报已确认 b1/4
e3|款项已交收 m/2|未交收且不可提 拒绝本次出金并提示可提余额
e4|完全重复 返回原解冻结果，不改余额|存在未解余额且要部分解冻 b2/3
oms
e1|撤成且仍有余量 b2/4|累计已全部成交 m/8|撤单被拒 保持剩余委托有效并继续接收回报
e2|确认上游接单 m/6|确认上游拒绝 m/8|回报序列有缺口 ems/b1/2|仍不确定 保持预占，按原委托号继续查询
e3|补占已成功 b3/3|补占未成功 拒绝改单，保留原有效委托
e4|客户调整后重新提交 m/2|客户放弃 终止拒单，确认没有残留预占
e5|可卖量足够且客户重新提交 b1/2|仍然不足 保留拒单记录，不影响原挂单
e6|同轮已有子单 返回原子单，不再生成|子单已发且状态未知 e2/1|新的合法触发轮次 b4/2
ems
e1|在途已核清且会话已恢复 m/2|回报仍不连续 b1/2
e2|缺口已补齐且去重完成 b1/4|序号仍然缺失 继续挂起受影响的回报，升级通道支持
e3|有效映射已确认 m/4|映射未生效 kyc/b3/2
e4|未发出且有获准备用线路 m/2|已发出但状态不明 oms/e2/1|未发出且无可用线路 拒单，释放本单对应预占
trade
e1|同编号同内容 复用原成交，不重复清算|同编号不同内容 b2/3
e2|重算完成且涉及结单修订 statement/b2/2|清算批次已锁定 clearing/b1/1|复核无差异 归档原成交与更正凭证
e3|归属核准且确未入账 m/3|仍无法匹配 b2/2
e4|有效成交总量核实完毕 m/4|已入账且需冲回 b1/1|仍存在超量 暂停自动结转，记录未决差异
market
e1|仍在停牌期间 b1/2|复牌生效且报价已核实 b1/4
e2|新旧代码映射核实 m/3|历史持仓仍重复 recon/b2/1
e3|有效行情源已恢复 m/5|仍缺乏有效价格 asset/b3/2
e4|客户按正确档位重新提交 oms/m/2|档位配置有误 b3/2
cash
e1|客户及资金归属明确 m/4|归属不明 b5/2|已获准退回 b5/4
e2|银行已确认足额扣款 b1/6|银行明确未执行且已批准取消 b4/3|结果仍未明确 b2/2|扣款金额与付款指令不符 e6/1
e3|退汇已核准且未记账 b3/4|重复退汇凭证 返回原处理结果，不重复入账|金额或手续费有争议 b3/2
e4|双方均未记账且信息已纠正 b7/1|仅一端入账 recon/m/4
e5|原记录已完整入账 m/6|同号异值 recon/m/5
e6|有最终扣款凭证且金额核符 b1/6|支付状态仍未确认 b2/2|已证实存在金额差异 recon/m/4
e7|原请求未发出且报价已刷新 b6/1|原交易已确认成交 b6/4|执行状态未知 保留冻结，按原交易编号核实
custody
e1|成本已补齐并核实 asset/m/5|尚无成本凭证 保留持仓数量，标记成本及盈亏待定
e2|原指令已确认取消且要重提 m/4|对方已交付 m/5|外部状态未明 保持冻结，禁止重复提交
e3|剩余撤回已确认 b2/4|撤回期间又有实交 b2/1
e4|已收到核实后的实交回报 m/5|库位仍有差异 recon/b2/1
ca
e1|截止前已补足资金 b1/3|截止时仍不足 按公告和协议处理有效选择，通知客户
e2|现金替代款已收到 m/4|按公告核销碎股 b2/4
e3|差额已复核并批准 b3/4|实收与应发仍不符 e4/1
e4|补款已核实 m/5|仍未补齐 单列应收差额，保留未派清单
fee
e1|订单总费用已核平 m/5|分摊含重复最低收费 m/4
e2|历史版本已确认 m/2|已扣费用需要修正 b2/1
e3|每日利息核对一致 b1/4|还款起息时间变化 b1/2
e4|还有可退余额且申请已修订 b2/3|无剩余可退额 拒绝退款并列明历史已退金额
clearing
e1|确属原批之外的有效成交 b1/2|原批已包含该笔 保留重复标志，不重复生成交收义务
e2|输入版本未变且断点可核实 b2/3|文件或规则已变 暂停续跑，重新确定获批批次范围
e3|重算净额一致 m/6|逐笔成交仍有价量差异 recon/b3/1
e4|完整文件与控制数一致 m/3|重传后仍不完整 暂停该批次并向上游追索
settlement
e1|补交安排已经确认 b2/3|仍有资金或证券缺口 b2/2
e2|累计已交足额 m/5|仍有未交数量 b1/3|累计数量超出原指令 暂停核销并核查重复确认
e3|适用日期已重算 m/2|原指令已经送出 先核对外部状态，再按渠道规则处理变更
e4|重复且内容一致 复用已核销结果，不重复扣款记券|同号异值 recon/m/4
recon
e1|下一批已匹配 m/7|超过预计消除日 m/5
e2|内部漏记且凭证已核实 m/6|外部更正已收到 m/7|暂缺凭证 保留差异，不允许直接补账
e3|相同来源与内容 复用原有效批次|内容发生变化 m/2
e4|重新匹配成功 关闭原工单并关联调整凭证|仍未平且已超期 m/5
gl
e1|记账规则修订获批 m/4|试算仍不平 b1/2
e2|相同事件且内容一致 返回原凭证号，禁止再记账|同号但业务内容不同 recon/m/5
e3|调整账期已获批准 b2/3|尚未获得审批 禁止回写关账期，保留待审单
e4|总分核对和试算均一致 m/6|仍有未解释差异 recon/m/4
statement
e1|更正已复核且新版本生效 b2/4|新旧差异尚未核准 b2/3
e2|文件正确且收件渠道已核实 b2/4|发现文件内容错误 e1/1
e3|符合出单条件 m/2|按适用规则无需出单 记录本期排除理由和核验依据
e4|修正后账务核对通过 m/4|总分账仍有差异 gl/e4/1
risk
e1|补款已到账 b2/3|只有客户入金通知 保持跟踪，不按未到账资金解除限制
e2|已有未决处置单 b3/2|没有可处置证券 b3/4
e3|已有获准替代价格 m/3|异常价格尚未获准 b4/2
e4|复算满足停止条件 b1/5|仍有风险且需调整处置范围 b1/1|撤单结果未明 跟踪在途订单，避免重复处置
e5|欠款已清并复核 完成追偿，保存还款凭证|余额尚未结清 b1/6
mandate
e1|请求发生在撤销生效后 拒绝新增操作并通知双方|撤销前已有在途委托 b1/3
e2|须重新申请扩大授权 m/1|不再扩权 保留拒绝记录，核实未占额度
e3|其他限制已解除 m/5|账户冻结仍有效 继续暂停受影响的授权操作
e4|授权约束已获准调整 b3/3|拟交易后仍超限 拒绝本次操作，保存估值和限制版本
compliance
e1|独立复核排除误报 b1/4|匹配仍无法排除 m/4
e2|证据充分可提请决定 m/5|关键材料缺失 m/4
e3|修订已通过独立复核 b3/4|再次被退回 b3/2
e4|复评通过 b4/4|信息仍不完整 维持准入限制，记录待补资料
common
e1|已指定独立且有权限人员 m/3|没有合格人员 保持待审并通知授权负责人
e2|经办人接受新版本并重提 m/1|申请已失效 终止旧申请，保留冲突快照
e3|事件内容完全一致 返回原消费结果，核验无重复影响|异值事件需人工核查 b1/3
e4|重新取得有效授权 b4/1|授权仍然无效 保持下载阻断并保存审计记录`
function connectOutcomes(groups) {
 let g
 for (const line of outcomesText.trim().split('\n')) {
  if (!line.includes('|')) { g=groups.get(line); continue }
  const [key,...entries]=line.split('|')
  const route=g.errors.find(r=>r.key===key)
  if (!route||route.results) throw Error('Invalid exception '+g.id+'/'+key)
  route.results=entries.map(entry=>{
   const split=entry.indexOf(' '), when=entry.slice(0,split), to=entry.slice(split+1)
   if (!to.includes('/')) return {when,action:to}
   const path=to.split('/'),id=path.length===3?path.shift():g.id
   const [dest,num]=path, target=groups.get(id).routes.find(r=>r.key===dest),step=target.steps[+num-1]
   if (!step) throw Error(g.id+'/'+key+' → '+to)
   return {when,href:routeUrl(id,dest,num),action:target.title+' · 第 '+num+' 步',role:step.role,task:dest.startsWith("e")?step.info:step.title}
  })
  g.search+=' '+route.results.map(x=>x.when+' '+x.action).join(' ')
 }
}
function outcomePanel(r) {
 if (!r.results) return ''
 return `<section class="outcomes"><h3>核查结果与下一步</h3><div>${r.results.map(({when,href,action,role,task})=>
  href?`<a href="${href}"><strong>${when}</strong><span>${role} · ${task}</span><b>${action} →</b></a>`:
       `<div><strong>${when}</strong><span>${action}</span></div>`
 ).join('')}</div></section>`
}
