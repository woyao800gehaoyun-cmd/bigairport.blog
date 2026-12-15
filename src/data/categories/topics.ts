export interface RouteConcept {
  id: string;
  name: string;
  tag: string;
  summary: string;
  structure: string;
  scenarios: string;
  pros: string[];
  cons: string[];
  verificationNote: string;
  articleHref: string;
  nodeCoords: { x: number; y: number };
}

export const routeConcepts: RouteConcept[] = [
  {
    id: 'transit',
    name: '中转线路',
    tag: '公网隧道转发',
    summary: '在用户本地宽带与海外落地机之间增加国内入口服务器，通过端口转发或加密隧道接力传输流量。',
    structure: '用户设备 → 国内中转入口（移动/联通/电信） → 跨境链路 → 海外落地节点 → 目标站点',
    scenarios: '日常网页浏览、开发文档检索、常规流媒体观看，以及晚高峰本地宽带直连丢包较严重的家庭网络环境。',
    pros: ['相比普通直连可显著改善晚高峰丢包与抖动', '运维成本相对专线更低，常见于主流月付套餐', '入口可按运营商优化接入路径'],
    cons: ['中转入口仍经过公网，极端波动期可能受入口拥塞影响', '增加一跳设备，若入口带宽超售反而拖慢速度'],
    verificationNote: '概念说明：单凭节点名称标注「中转」无法证明实际转发路径，需结合本地路由追踪与长期丢包观察判断。',
    articleHref: '/articles/transit-airport-guide/',
    nodeCoords: { x: 245, y: 125 },
  },
  {
    id: 'bgp',
    name: 'BGP线路',
    tag: '多线智能选路',
    summary: '入口或落地机房接入多家运营商网络，通过边界网关协议（BGP）动态选择较优路由，减少跨网绕路。',
    structure: '用户设备（电信/联通/移动） → 多线BGP融合入口 → 智能选路出口 → 海外落地节点',
    scenarios: '电信、联通、移动三网混合使用，或经常在公司宽带、家庭Wi-Fi与手机蜂窝网络间切换的多设备用户。',
    pros: ['三网接入兼容性好，减少跨网瓶颈', '单一上游故障时具备一定路由切换能力', '延迟表现通常较单线公网入口更均衡'],
    cons: ['「BGP」常被营销泛化，不同机房上游质量差异很大', '高品质多线BGP带宽成本较高'],
    verificationNote: '概念说明：机房是否具备多上游BGP接入可通过公开ASN对等互联信息辅助核验，但具体跨境段质量仍受上游路由影响。',
    articleHref: '/articles/bgp-airport-guide/',
    nodeCoords: { x: 430, y: 80 },
  },
  {
    id: 'direct',
    name: '直连线路',
    tag: '端到端直连落地',
    summary: '用户设备不经过国内中转服务器，直接向海外落地节点发起连接，路径最短、结构最简单。',
    structure: '用户设备 → 本地运营商国际出口 → 海外落地节点 → 目标站点',
    scenarios: '预算极其有限、轻度查资料、所在地区运营商国际出口质量较好（如部分优化线路时段）的场景。',
    pros: ['架构简单，无中转跳点维护成本，套餐通常较便宜', '非高峰时段若遇优质国际路由，延迟可能很低'],
    cons: ['晚高峰极易受到国际出口拥塞影响，丢包与断流明显', '对不同地区、不同运营商的表现差异极大'],
    verificationNote: '概念说明：直连体验高度依赖用户所在省份与宽带运营商的国际出口负载，不建议仅凭他人测速图直接判断。',
    articleHref: '/articles/direct-airport-guide/',
    nodeCoords: { x: 210, y: 245 },
  },
  {
    id: 'iplc',
    name: 'IPLC专线',
    tag: '国际私有租用电路',
    summary: '点对点物理或二层私有电路，流量在境内入口进入专线通道后直达境外落地机房，不经公网国际出口拥堵段。',
    structure: '用户设备 → 境内接入点 → 点对点私有专线（IPLC） → 境外落地机房 → 目标站点',
    scenarios: '对延迟稳定性和连续在线要求较高的远程协作、跨国会议、低抖动交互类应用。',
    pros: ['绕开普通公网国际出口拥堵，晚高峰延迟与丢包更稳', '路径固定、抖动小，交互响应干脆'],
    cons: ['带宽租赁成本高，通常单价更高或流量配额偏紧', '部分低价宣传存在「假专线」混标风险，需谨慎甄别'],
    verificationNote: '概念说明：本图仅用于解释 IPLC 通信原理，不代表本站数据库内任何品牌已核验使用 IPLC 专线。',
    articleHref: '/articles/iplc-vs-iepl-guide/',
    nodeCoords: { x: 640, y: 120 },
  },
  {
    id: 'iepl',
    name: 'IEPL专线',
    tag: '国际以太网专线',
    summary: '基于以太网封装的国际私有专线服务，与 IPLC 同属跨境专线范畴，但带宽颗粒度调整和弹性扩容通常更灵活。',
    structure: '用户设备 → 境内BGP/入口 → 以太网专线（IEPL） → 境外节点集群 → 目标站点',
    scenarios: '需要兼顾低延迟稳定性与弹性突发带宽的多地区高频使用场景。',
    pros: ['同样避开公网国际出口高峰拥塞，连接连贯性好', '以太网封装便于机房侧灵活调度与扩容'],
    cons: ['成本高于普通公网中转与直连', '普通用户难以仅靠单次测速百分百区分真伪，需要长期观察'],
    verificationNote: '概念说明：IEPL 属于传输层概念，具体服务商是否真实采购 IEPL 需以可核验技术资料为准。',
    articleHref: '/articles/iplc-vs-iepl-guide/',
    nodeCoords: { x: 750, y: 225 },
  },
];

export interface IpTypeConcept {
  id: string;
  name: string;
  enName: string;
  tag: string;
  definition: string;
  verifyMethod: string;
  limits: string;
  href: string;
}

export const ipTypeConcepts: IpTypeConcept[] = [
  {
    id: 'native',
    name: '原生IP',
    enName: 'Native IP',
    tag: '注册地与机房地一致',
    definition: 'IP 地址在区域互联网注册机构（如 APNIC、ARIN、RIPE）的登记归属国家/地区，与当前实际广播和部署服务器的地理位置一致。',
    verifyMethod: '可通过 WHOIS 查询 IP 所属自治系统（ASN）和注册国家，再与 GeoIP 数据库及实际路由位置交叉比对。',
    limits: '原生IP并不等同于「家庭宽带IP」，机房原生IP依然可能被部分风控严格的服务识别为数据中心段。',
    href: '/articles/native-ip-airport-guide/',
  },
  {
    id: 'home-broadband',
    name: '家宽IP',
    enName: 'Home Broadband IP',
    tag: '本地家庭宽带出口',
    definition: '通常指由当地民用宽带运营商（ISP）直接分配给家庭或个人宽带线路的出口 IP，ASN 属性多归类为民用 ISP。',
    verifyMethod: '可结合 IP 属性库查询 ASN 类型（ISP vs Hosting）、反向 DNS（rDNS）特征以及实际网络延迟特征综合判断。',
    limits: '上游家庭宽带普遍带宽有限、上行波动大且运维成本高，多用户共享同一家宽出口后反而可能触发风控。',
    href: '/articles/home-broadband-ip-guide/',
  },
  {
    id: 'residential',
    name: '住宅IP',
    enName: 'Residential IP',
    tag: '民用ISP属性段',
    definition: '归属于民用互联网服务提供商（ISP）并被主流 IP 情报库识别为 Residential 类型的地址段，常用于降低部分平台风控误判。',
    verifyMethod: '查看多个权威 IP 情报库的 Usage Type（ISP / Residential / DCH）与风控分值，注意不同数据库更新存在滞后。',
    limits: '市场上常见「双ISP」「静态住宅」等概念混用，共享人数过多同样会导致地址信誉下降；切勿轻信无核验标签。',
    href: '/articles/residential-ip-airport-guide/',
  },
  {
    id: 'datacenter',
    name: '机房IP',
    enName: 'Datacenter / Hosting IP',
    tag: '数据中心高带宽主力',
    definition: '由云服务商或商业机房（IDC）持有的商业数据中心 IP，是绝大多数常规机场节点的主力出口类型。',
    verifyMethod: 'WHOIS 与 IP 情报库通常明确标注为 Hosting / Data Center / Commercial，ASN 归属云厂商或 IDC 企业。',
    limits: '带宽充裕、延迟低、稳定性高，但在面对极少数严格限制数据中心流量的网站时，可能需要额外验证或换用其他出口。',
    href: '/articles/home-ip-vs-datacenter-ip/',
  },
];

export interface ProtocolConcept {
  id: string;
  name: string;
  era: string;
  badge: string;
  summary: string;
  pros: string;
  cons: string;
  href: string;
}

export const protocolConcepts: ProtocolConcept[] = [
  {
    id: 'ss',
    name: 'SS (Shadowsocks)',
    era: '经典轻量加密',
    badge: '高效率',
    summary: '诞生最早的主流轻量级代理协议之一，现代 AEAD / 2022 加密套件在性能与低开销方面表现优秀。',
    pros: '客户端覆盖极广、CPU 占用低、移动端省电',
    cons: '若配合不当的旧加密方式或裸奔公网直连，抗特征识别能力有限',
    href: '/articles/ss-airport-guide/',
  },
  {
    id: 'ssr',
    name: 'SSR (ShadowsocksR)',
    era: '历史兼容分支',
    badge: '已趋维护态',
    summary: '早期在 SS 基础上增加混淆与协议插件的衍生分支，目前主流生态已逐步转向现代内核与协议。',
    pros: '部分老旧客户端或历史系统仍有留存兼容',
    cons: '上游早已停止活跃维护，新客户端支持度逐步萎缩',
    href: '/articles/ssr-airport-guide/',
  },
  {
    id: 'v2ray',
    name: 'V2Ray / VMess',
    era: '多传输层架构',
    badge: '生态成熟',
    summary: 'V2Ray 生态的核心加密传输协议，支持 WebSocket、gRPC、TLS 等多种组合，适配复杂网络环境。',
    pros: '传输层组合灵活、全平台客户端成熟、社区资料丰富',
    cons: '强依赖本地系统时间准确，双重加解密开销略高于轻量协议',
    href: '/articles/v2ray-airport-guide/',
  },
  {
    id: 'vless',
    name: 'VLESS',
    era: '新一代精简协议',
    badge: '低开销',
    summary: 'Xray / V2Ray 演进出的轻量无内置加密协议，依赖外层 TLS / Reality 提供安全与伪装能力。',
    pros: '去除冗余加密，配合 TLS / Reality 时性能与抗探测能力均衡',
    cons: '需要较新版本的客户端内核（如 mihomo、sing-box、Xray）支持',
    href: '/articles/vless-protocol-guide/',
  },
  {
    id: 'trojan',
    name: 'Trojan',
    era: 'HTTPS 流量模仿',
    badge: '稳定通用',
    summary: '直接复用标准 TLS 加密通道并模拟常规 HTTPS 网站握手特征，兼顾速度与兼容性。',
    pros: 'TLS 握手自然、穿透力强、主流机场与客户端广泛支持',
    cons: '依赖服务端正确配置证书与域名，纯传输层开销略高于裸 SS',
    href: '/articles/trojan-airport-guide/',
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    era: '现代统一内核',
    badge: '跨平台新核心',
    summary: '新一代高性能通用代理平台内核，原生整合 SS、VMess、VLESS、Trojan、Hysteria2、TUIC 等多协议。',
    pros: '架构统一、内存控制优秀、JSON 配置清晰、Linux 与移动端适配活跃',
    cons: '配置语法与传统 Clash YAML 不同，新手需要熟悉订阅转换或专用客户端',
    href: '/articles/sing-box-guide/',
  },
];

export interface ClientPlatform {
  id: string;
  name: string;
  label: string;
  tools: string[];
  summary: string;
  highlight: string;
  guideHref: string;
  subLinks: { label: string; href: string }[];
}

export const clientPlatforms: ClientPlatform[] = [
  {
    id: 'windows',
    name: 'Windows',
    label: '桌面主力系统',
    tools: ['Clash Verge', 'Clash Meta (mihomo)', 'V2RayN', 'Clash for Windows (历史兼容)'],
    summary: 'Windows 桌面端客户端选择最丰富，适合采用图形化规则分流工具管理多条机场订阅。',
    highlight: '推荐优先考虑持续维护的 Clash Verge（mihomo 内核）或轻量经典的 V2RayN。',
    guideHref: '/articles/windows-airport-clients/',
    subLinks: [
      { label: 'Windows机场客户端指南', href: '/articles/windows-airport-clients/' },
      { label: 'Clash Verge 完整教程', href: '/articles/clash-verge-tutorial/' },
      { label: 'V2RayN 使用教程', href: '/articles/v2rayn-tutorial/' },
      { label: 'Clash Meta 教程', href: '/articles/clash-meta-tutorial/' },
    ],
  },
  {
    id: 'mac',
    name: 'Mac',
    label: 'macOS 桌面生态',
    tools: ['Clash Verge (macOS)', 'Stash for Mac', 'V2RayU / sing-box'],
    summary: 'macOS 支持系统代理与 TUN 全局虚拟网卡模式，兼顾终端命令行开发与日常浏览器分流。',
    highlight: 'Apple Silicon (M系列) 与 Intel 芯片请注意下载对应架构安装包，并按需授权网络扩展。',
    guideHref: '/articles/mac-airport-clients/',
    subLinks: [
      { label: 'Mac机场客户端指南', href: '/articles/mac-airport-clients/' },
      { label: 'macOS客户端选择指南', href: '/articles/macos-proxy-client-choice/' },
      { label: 'Clash 订阅导入教程', href: '/articles/clash-subscription-import/' },
    ],
  },
  {
    id: 'android',
    name: 'Android',
    label: '安卓移动设备',
    tools: ['v2rayNG', 'Clash Meta for Android', 'sing-box (SFA)'],
    summary: '安卓端支持分应用代理，可精确指定哪些 App 走代理、哪些国内应用直连，省电且灵活。',
    highlight: '新手推荐先上手 v2rayNG（订阅导入直观），熟悉规则分流后可尝试 Clash Meta。',
    guideHref: '/articles/android-airport-clients/',
    subLinks: [
      { label: 'Android机场客户端指南', href: '/articles/android-airport-clients/' },
      { label: 'v2rayNG 使用教程', href: '/articles/v2rayng-tutorial/' },
      { label: '机场订阅导入完整教程', href: '/articles/subscription-import-guide/' },
    ],
  },
  {
    id: 'ios',
    name: 'iOS',
    label: 'iPhone / iPad',
    tools: ['Shadowrocket (小火箭)', 'Quantumult X', 'Stash'],
    summary: 'iOS 客户端统一通过系统 VPN 网络扩展接管流量，需使用非国区 Apple ID 在 App Store 获取正版应用。',
    highlight: 'Shadowrocket 覆盖面最广、教程最多；Quantumult X 擅长脚本重写；Stash 贴近 Clash 规则习惯。',
    guideHref: '/articles/ios-airport-clients/',
    subLinks: [
      { label: 'iOS机场客户端指南', href: '/articles/ios-airport-clients/' },
      { label: 'Shadowrocket 小火箭教程', href: '/articles/shadowrocket-tutorial/' },
      { label: 'Quantumult X 教程', href: '/articles/quantumult-x-tutorial/' },
      { label: 'Stash 使用教程', href: '/articles/stash-tutorial/' },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    label: '工作站与服务器',
    tools: ['sing-box', 'mihomo (Clash Meta)', 'Clash Verge Linux'],
    summary: 'Linux 既支持桌面图形界面客户端，也适合通过 systemd 守护进程与 TUN/混合端口服务整机命令行。',
    highlight: '开发者推荐 sing-box 或 mihomo，结合环境变量与透明分流可顺畅配合 Git、Docker 与包管理器。',
    guideHref: '/articles/linux-airport-clients/',
    subLinks: [
      { label: 'Linux机场客户端指南', href: '/articles/linux-airport-clients/' },
      { label: 'sing-box 客户端教程', href: '/articles/sing-box-client-tutorial/' },
      { label: 'sing-box 完整指南', href: '/articles/sing-box-guide/' },
    ],
  },
];
