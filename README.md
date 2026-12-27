# 证券业务图谱

面向证券产品、开发和测试人员的中文学习网站，覆盖香港与新加坡市场。20 个业务模块和公共审批与审计合计 21 条主流程、76 条分支、90 项异常处理，共 803 个步骤。数据字典包含 202 张逻辑表、2,541 个字段定义及 606 条虚构记录。

[在线浏览](https://mwlking.github.io/securities_tradex/) · [下载最新版本](https://github.com/MWLking/securities_tradex/releases/latest)

## 学习路径

- [出金结果未知](https://mwlking.github.io/securities_tradex/#cash/steps/e2/results) 按银行回执选择四种结果，跳到后续处理岗位。90 项异常共提供 202 种结果，其中 148 种定位到下一步，54 种说明挂起、拒绝或结案条件。

- [泳道图目录](https://mwlking.github.io/securities_tradex/#flow) 可浏览四个跨模块示例及各模块角色交接。步骤较多时选「紧凑列表」。
- [出金与付款](https://mwlking.github.io/securities_tradex/#cash/steps/b1) 第 4 步可进入「出金结果未知」，再点「来源步骤」返回查单前的位置。
- [强平与补款并发](https://mwlking.github.io/securities_tradex/#risk/steps/e4) 展示风险复算、在途委托和停止条件。
- [委托字段](https://mwlking.github.io/securities_tradex/#preview/trade_order/fields) 可检索字段条件，从「关联流程」回到对应步骤。不同表以独立样本展示，联查以记录详情中的关联入口为准。

## 版本维护

1. 在 main 更新 dist 下的网页、页面版本及变更资源的缓存版本和 RELEASE_NOTES.md 中的版本说明。
2. 在同一次提交中递增 VERSION 的版本号，例如 1.2.1。不要带 v 前缀。
3. GitHub Actions 运行测试，创建 v 版本标签、Release、静态站点 ZIP 和 SHA256SUMS.txt，再同步到 gh-pages 分支并启动 Pages 部署。
4. 在 Actions 中核对 Release securities guide 与 Deploy Pages from published branch 两项结果。已发布的标签不覆盖，修订请递增版本号。

## 运行

直接用浏览器打开 `dist/index.html`。项目使用原生 HTML、CSS 和 JavaScript，无需安装依赖或配置数据库。也可以在仓库根目录执行以下命令，然后访问 http://localhost:8000/ 。

```sh
python -m http.server 8000 --directory dist
```

打开「管理表预览」，选择「证券委托交易」，点击 O1001 的详情，再打开关联的三笔成交。可直接访问 `#preview/trade_order` 和 `#preview/trade_execution/order_id/O1001`。收藏仅保存在当前浏览器。

## 维护

| 文件 | 说明 |
| --- | --- |
| dist/index.html、dist/style.css | 页面入口和响应式布局 |
| dist/app.js、dist/harbour.js | 页面路由、搜索、收藏与海港插画 |
| dist/data.js | 业务模块、流程、表名和字段定义 |
| dist/samples.js | 字段中文标签、通用示例及各表专用值 |
| dist/fields.js、dist/model.js | 逐表业务键与规则、扩展字段、类型、条件和关联定义 |
| dist/process.js、dist/decisions.js | 主流程、分支节点、来源步骤、进入条件及异常处置 |
| dist/outcomes.js | 异常核查结果、岗位交接与后续流程定位 |
| dist/lanes.js、dist/lanes.css | 角色泳道、分支导航、表与步骤双向定位及字段布局 |
| dist/preview.js | 表格、排序、筛选、记录详情与关联查询 |
| tests/smoke.cjs | 使用 Node.js 内置模块检查页面渲染、路径可达性、表字段、联查及关键样本金额 |

在根目录执行 `node tests/smoke.cjs`。测试使用模拟 DOM，布局和触摸操作需在浏览器中检查。

## 静态部署

Netlify 的发布目录在 `netlify.toml` 中指定为 `dist`，无需构建命令。其他静态托管平台可直接发布该目录的内容。页面使用 URL 哈希路由。

本项目仅供学习。示例费率、证券、账户及规则均为演示内容，不接入真实交易、银行或托管系统。请勿提交真实客户资料或凭据。
