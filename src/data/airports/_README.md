# 机场品牌动态数据库扩展说明

本目录（`src/data/airports/`）存放「机场大观」所有机场品牌的独立 JSON 档案文件。

## 如何新增一个品牌（零代码改动）

1. 在本目录新建 `<brand-slug>.json`，按既有品牌字段填入已核验信息（套餐、注册链接、优惠码、计费方式、核验状态等）。
2. 在 `public/images/brands/<brand-slug>.svg` 放入品牌印章图（或引用通用矢量图）。
3. 运行 `npm run build`，以下位置将自动生成并更新：
   - 首页「2026–2027机场推荐」与「机场品牌档案」
   - `/airports/` 品牌数据库与多维筛选
   - `/airports/<brand-slug>/` 品牌独立详情页
   - `/ranking/` 机场排行榜各计费视角
   - `/compare/` 品牌对比工具
   - `sitemap-index.xml` 与 Pagefind 全站检索索引

## 数据真实性规范

- 未取得可核验证据的线路类型、协议清单与 IP 属性必须标注为 `["待核验"]`。
- `display_order` 与 `promotion_status` 仅用于透明展示合作推广序列，不得伪装成客观测速或延迟排名。
