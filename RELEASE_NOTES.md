## 证券业务图谱 v1.1.0

[在线浏览](https://mwlking.github.io/securities_tradex/) · [泳道图目录](https://mwlking.github.io/securities_tradex/#flow) · [字段字典](https://mwlking.github.io/securities_tradex/#db)

- 20 个证券业务模块及公共审批与审计共提供 21 条主流程、76 条分支和 90 项异常处理，共 803 个步骤。另有 4 张跨模块场景图。
- 可从节点进入相关分支，按角色追踪处理顺序，查看触发条件、恢复或结案要求。点击来源步骤可回到原路径定位。
- 202 张逻辑表共展示 2,541 个字段定义，包含中文名、英文标识、建议类型、必填条件、业务键、校验规则和模拟值。可从表反查相关流程。
- 保留 606 条模拟记录，补充成交、清算、付款回执关联查询及异常验收练习。

### 推荐练习

1. [出金指令与银行回执](https://mwlking.github.io/securities_tradex/#cash/steps/b1)　定位第 4 步，查看付款结果未知时如何保留冻结、查单及对账。
2. [撤单遇到成交](https://mwlking.github.io/securities_tradex/#oms/steps/e1)　检查新增成交与释放余量的先后顺序。
3. [强平与补款并发](https://mwlking.github.io/securities_tradex/#risk/steps/e4)　检查在途单、缺口复算和撤单确认。
4. [委托字段](https://mwlking.github.io/securities_tradex/#preview/trade_order/fields)　切换到记录预览，打开 O1001 并核对三笔成交。

下载 securities-tradex-v1.1.0.zip 并解压，打开 index.html 即可离线浏览。示例流程、规则和表结构仅供学习，不接入真实账户、支付或下单系统。
