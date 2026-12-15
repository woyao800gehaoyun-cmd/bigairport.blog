export interface NavSubItem {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const primaryNav: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: '2026–2027年机场推荐', href: '/recommend/', desc: '年度精选机场品牌与选购总览' },
      { label: '2026–2027年梯子推荐', href: '/tizi/', desc: '第二核心专题：梯子线路与客户端搭配' },
      { label: '机场选购指南', href: '/articles/airport-recommend-2026-2027/', desc: '从需求出发选对机场服务' },
      { label: '机场品牌对比', href: '/compare/', desc: '多品牌套餐与计费横向对照' },
      { label: '机场套餐指南', href: '/articles/airport-pricing-traffic-guide/', desc: '月付、年付、不限时与流量换算' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/ranking/',
    children: [
      { label: '综合推荐', href: '/ranking/', desc: '编辑推荐序列与透明评述' },
      { label: '月付机场', href: '/ranking/#monthly', desc: '低门槛灵活按月续费方案' },
      { label: '年付机场', href: '/ranking/#annual', desc: '百元级年付小包对比' },
      { label: '中转机场', href: '/articles/transit-airport-guide/', desc: '国内中转入口原理解析' },
      { label: 'BGP机场', href: '/articles/bgp-airport-guide/', desc: '多线BGP智能路由特点' },
      { label: '直连机场', href: '/articles/direct-airport-guide/', desc: '直连线路优缺点与适用场景' },
    ],
  },
  {
    label: '品牌数据库',
    href: '/airports/',
    children: [
      { label: '全部机场品牌', href: '/airports/', desc: '邮票档案式可扩展品牌库' },
      { label: '品牌评测大全', href: '/articles/airport-brands-reviews/', desc: '全品牌深度评测汇总' },
      { label: '品牌横向比较', href: '/compare/', desc: '自选品牌逐项参数对比' },
      { label: '套餐资料总表', href: '/airports/#plans-overview', desc: '实时核验套餐价格与优惠码' },
    ],
  },
  {
    label: '线路图鉴',
    href: '/routes/',
    children: [
      { label: '动态线路地图', href: '/routes/', desc: '交互式概念线路架构图解' },
      { label: '中转线路', href: '/articles/transit-airport-guide/', desc: '公网中转与隧道转发' },
      { label: 'BGP线路', href: '/articles/bgp-airport-guide/', desc: '多线BGP融合接入' },
      { label: '直连线路', href: '/articles/direct-airport-guide/', desc: '无中转直连海外落地' },
      { label: 'IPLC与IEPL线路', href: '/articles/iplc-vs-iepl-guide/', desc: '点对点专线与以太网专线区别' },
      { label: 'IP类型图鉴', href: '/ip-types/', desc: '原生IP、家宽IP、住宅IP与机房IP' },
    ],
  },
  {
    label: '客户端中心',
    href: '/clients/',
    children: [
      { label: '全平台客户端总览', href: '/clients/', desc: '五大系统设备插画导航' },
      { label: 'Windows客户端', href: '/articles/windows-airport-clients/', desc: 'Clash Verge、V2RayN 等' },
      { label: 'Mac客户端', href: '/articles/mac-airport-clients/', desc: 'macOS 桌面代理工具精选' },
      { label: 'Android客户端', href: '/articles/android-airport-clients/', desc: 'v2rayNG 与安卓 Clash' },
      { label: 'iOS客户端', href: '/articles/ios-airport-clients/', desc: 'Shadowrocket、Quantumult X、Stash' },
      { label: 'Linux客户端', href: '/articles/linux-airport-clients/', desc: 'sing-box 与命令行配置' },
    ],
  },
  {
    label: '协议百科',
    href: '/protocols/',
    children: [
      { label: '协议全景图鉴', href: '/protocols/', desc: '主流代理协议对比与演进' },
      { label: 'SS / Shadowsocks', href: '/articles/ss-airport-guide/' },
      { label: 'SSR / ShadowsocksR', href: '/articles/ssr-airport-guide/' },
      { label: 'V2Ray / VMess', href: '/articles/v2ray-airport-guide/' },
      { label: 'VLESS协议', href: '/articles/vless-protocol-guide/' },
      { label: 'Trojan协议', href: '/articles/trojan-airport-guide/' },
      { label: 'sing-box内核', href: '/articles/sing-box-guide/' },
    ],
  },
  {
    label: '使用教程',
    href: '/guides/',
    children: [
      { label: '全部使用教程', href: '/guides/' },
      { label: '机场订阅导入教程', href: '/articles/subscription-import-guide/' },
      { label: 'Clash Verge 教程', href: '/articles/clash-verge-tutorial/' },
      { label: 'V2RayN 教程', href: '/articles/v2rayn-tutorial/' },
      { label: 'Shadowrocket 小火箭', href: '/articles/shadowrocket-tutorial/' },
      { label: 'v2rayNG 安卓教程', href: '/articles/v2rayng-tutorial/' },
    ],
  },
  {
    label: '故障排查',
    href: '/faq/',
    children: [
      { label: '排障中心与FAQ', href: '/faq/' },
      { label: '订阅失效排查', href: '/articles/subscription-failure-troubleshooting/' },
      { label: '节点连接失败排查', href: '/articles/connection-failure-troubleshooting/' },
    ],
  },
];

export const footerComplianceLinks = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '纠错与核验', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
];
