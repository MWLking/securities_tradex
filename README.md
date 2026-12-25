# 证券业务图谱

面向证券产品、开发和测试人员的中文学习网站，覆盖香港与新加坡市场。20 个业务模块提供主要流程、异常处理、关联表和验收案例。数据字典包含 202 张逻辑表，管理表预览使用 606 条虚构记录。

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
| dist/preview.js | 表格、排序、筛选、记录详情与关联查询 |
| tests/smoke.cjs | 使用 Node.js 内置模块检查页面渲染和联查 |

在根目录执行 `node tests/smoke.cjs`。测试使用模拟 DOM，布局和触摸操作需在浏览器中检查。

## 静态部署

Netlify 的发布目录在 `netlify.toml` 中指定为 `dist`，无需构建命令。其他静态托管平台可直接发布该目录的内容。页面使用 URL 哈希路由。

本项目仅供学习。示例费率、证券、账户及规则均为演示内容，不接入真实交易、银行或托管系统。请勿提交真实客户资料或凭据。
