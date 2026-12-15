export const routeIpProtocolSpecs = [
  // --- 6 Route Topics ---
  {
    slug: 'transit-airport-guide',
    title: '中转机场完整指南：公网中转原理、晚高峰优势与选购要点',
    seoTitle: '中转机场完整指南：中转线路原理、优缺点与选择方法｜机场大观',
    description: '深度解析中转机场与公网隧道转发的工作机制，说明为何中转能改善晚高峰丢包，并教你辨别优质中转与超售入口的差异。',
    category: '线路图鉴',
    primaryKeyword: '中转机场',
    tags: ['中转机场', '中转线路', '线路图鉴'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4800,
    openingQuestion: '什么是中转机场？为什么很多人在晚高峰从直连换到中转线路后，加载速度与稳定性会明显提升？',
    directAnswer: '中转机场是指在用户本地宽带与海外落地服务器之间，增加一台国内公网入口服务器负责接力转发流量。由于国内机房入口通常拥有比普通家庭宽带更优的跨境上游路由，因此能显著缓解晚高峰普通家宽直连海外时的丢包、抖动和断流问题。',
    extraSections: [
      {
        h2: '一、中转线路的数据转发路径',
        body: `普通直连是「本地宽带 → 运营商国际出口 → 海外落地」，而中转线路则变成「本地宽带 → 国内中转入口（如广东/上海/江苏机房） → 跨境隧道 → 海外落地节点 → 目标网站」。你可以配合本站[交互式动态线路地图](/routes/)直观对比两者路径差异。`,
      },
      {
        h2: '二、中转机场的真实优势与常见隐患',
        body: `- **核心优势**：大幅降低普通家庭宽带在晚高峰（20:00–23:30）的丢包率；入口通常支持端口复用与加密隧道；相比纯 IPLC/IEPL 专线成本低得多，是当前主流月付套餐最常见的架构思路。
- **常见隐患**：公网中转入口依然走公网跨境，一旦入口机房遭遇大规模流量拥塞、路由绕路或运营方严重超售带宽，速度同样会大幅滑坡。`,
      },
      {
        h2: '三、选购与核验中转线路的实用思路',
        body: `不要轻信节点名前缀写着「中转」就以为一定稳。实际验证时应关注三点：第一，先买低价月付档在自家电信/联通/移动宽带晚高峰连续测试三天；第二，观察延迟抖动是否平稳，而非只看凌晨单次测速峰值；第三，优先搭配支持自动测速切换分组的现代客户端（如 [Clash Verge](/articles/clash-verge-tutorial/)）。`,
      },
    ],
    faq: [
      { q: '中转机场和专线机场（IPLC/IEPL）有什么区别？', a: '普通中转的跨境段仍经过公网国际出口，成本较低但极端高峰仍可能波动；IPLC/IEPL 跨境段走私有租用电路，绕开公网拥堵段，稳定性更高但带宽成本贵很多。' },
      { q: '中转机场会增加延迟吗？', a: '物理上多了一跳国内入口，但如果国内入口到海外的路由比你家宽带直连更短、丢包更少，实际体感延迟反而会更低、更顺滑。' },
    ],
  },
  {
    slug: 'bgp-airport-guide',
    title: 'BGP机场完整指南：BGP多线入口是什么？适合哪些网络环境？',
    seoTitle: 'BGP机场是什么？线路特点与选择方法｜机场大观',
    description: '通俗讲透BGP机场与多线BGP融合入口的原理，解析为何电信、联通、移动三网混合用户偏爱BGP线路，以及如何避免被「伪BGP」宣传误导。',
    category: '线路图鉴',
    primaryKeyword: 'BGP机场',
    tags: ['BGP机场', 'BGP线路', '线路图鉴'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4800,
    openingQuestion: 'BGP 机场是什么？它和普通单线中转入口相比，究竟解决了什么痛点？',
    directAnswer: 'BGP（边界网关协议）原本是互联网自治系统之间动态交换路由信息的协议。在机场语境下，「BGP 机场」通常指国内入口机房或海外落地机房同时接入了电信、联通、移动（或多家国际一级运营商）网络，通过 BGP 自动选择较优路径，减少跨网绕路与单线故障。',
    extraSections: [
      {
        h2: '一、多线 BGP 解决的核心痛点：跨网瓶颈',
        body: `如果你家里用的是中国电信宽带，手机卡是中国移动，公司是联通专线，使用「单线移动入口」的中转机场时，电信宽带连到移动入口就容易出现跨网高延迟和晚高峰丢包。多线 BGP 入口把三网融合成统一接入点，电信走电信进、联通走联通进、移动走移动进，大大提升了跨设备、跨网络的一致性。`,
      },
      {
        h2: '二、如何理性看待「BGP」宣传标签？',
        body: `需要注意的是，机房只要接入两家以上上游运营商就可以在字面上自称 BGP，但「三线优质高防 BGP」与「廉价小带宽混合 BGP」的实际体验天差地别。此外，国内入口是 BGP 并不自动保证跨境段就是专线。因此选购时务必结合[BGP线路与普通中转线路区别](/articles/bgp-vs-normal-transit/)，并用自家宽带实测晚高峰表现。`,
      },
    ],
    faq: [
      { q: 'BGP 机场一定比普通中转贵吗？', a: '同等带宽规模下，优质三线 BGP 机房的托管与带宽采购成本确实高于单线机房，因此正规高质量 BGP 入口通常不会以极低廉价长期亏本兜售。' },
      { q: '移动宽带用户有必要专门找 BGP 机场吗？', a: '如果你的移动宽带直连某些单线电信入口延迟偏高，选择多线 BGP 或带移动专属优化入口的服务体验会均衡得多。' },
    ],
  },
  {
    slug: 'direct-airport-guide',
    title: '直连机场完整指南：工作原理、价格优势与晚高峰避坑说明',
    seoTitle: '直连机场完整指南：直连线路优缺点与适用场景｜机场大观',
    description: '客观解析直连机场的端到端传输架构：为什么直连套餐往往最便宜？哪些时段和地区能流畅使用直连？哪些重度场景应当避开？',
    category: '线路图鉴',
    primaryKeyword: '直连机场',
    tags: ['直连机场', '直连线路', '线路图鉴'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4600,
    openingQuestion: '直连机场为什么价格普遍便宜？在 2026–2027 年，普通用户还有必要考虑直连线路吗？',
    directAnswer: '直连机场省去了国内中转服务器与跨境专线租赁费，由你的本地设备直接连接海外落地机房。它的优势是成本低、架构简单、白天非高峰时段若遇优质国际路由延迟可能很低；劣势则是晚高峰高度依赖本地运营商国际出口负载，容易出现丢包和速度骤降。',
    extraSections: [
      {
        h2: '一、直连线路的表现为什么因人而异？',
        body: `直连体验的最大变量是你自己的家庭宽带：部分地区联通或移动在非高峰时段直连日本、新加坡或香港落地节点非常顺畅；但电信普通 163 骨干网在晚间 20:00–23:00 国际出口拥堵严重时，普通直连丢包率可能飙升，导致网页反复加载失败。`,
      },
      {
        h2: '二、直连机场的合理定位',
        body: `直连并非一无是处：对于预算极紧、主要在白天工作时段查文字资料，或者作为低成本备用节点的用户，直连套餐可以显著压低开销。但如果你每天晚上都需要稳定看高清视频或开跨国会议，建议阅读[中转机场与直连机场哪个好](/articles/transit-vs-direct-airport/)，优先考虑中转或更高规格方案。`,
      },
    ],
    faq: [
      { q: '直连机场支持 Clash 和小火箭吗？', a: '支持。直连与中转是底层网络传输路径的区别，与客户端类型无关，只要服务端协议兼容即可正常导入。' },
    ],
  },
  {
    slug: 'iplc-vs-iepl-guide',
    title: 'IPLC与IEPL线路区别：跨境专线原理、成本与防伪辨别指南',
    seoTitle: 'IPLC与IEPL线路区别：专线机场原理解析与选购避坑｜机场大观',
    description: '系统对比IPLC国际私有租用电路与IEPL国际以太网专线的底层封装差异、晚高峰抗拥堵能力、成本门槛以及普通用户如何防范「假专线」营销。',
    category: '线路图鉴',
    primaryKeyword: 'IPLC与IEPL线路区别',
    tags: ['IPLC机场', 'IEPL机场', '专线机场'],
    featured: false,
    readingMinutes: 11,
    targetChars: 4900,
    openingQuestion: 'IPLC 和 IEPL 经常一起出现在专线机场的宣传里，两者在技术上究竟有什么区别？普通用户怎么防止买到「假专线」？',
    directAnswer: 'IPLC（国际私有租用电路）与 IEPL（国际以太网专线）都属于运营商提供的跨境私有专线，流量在境内接入后不经公网国际拥堵出口直达境外机房。两者对终端用户的体感差异极小，核心区别在底层电路形态：IPLC 偏向传统点对点 TDM/SDH 物理电路，IEPL 基于以太网封装，在带宽颗粒度与弹性扩容上更灵活。',
    extraSections: [
      {
        h2: '一、IPLC 与 IEPL 核心维度对照表',
        body: `| 对比维度 | IPLC（国际私有租用电路） | IEPL（国际以太网专线） |
| :--- | :--- | :--- |
| **底层封装** | 传统点对点私有电路（物理/二层） | 基于以太网帧封装的二层私有专线 |
| **跨境路径** | 绕开普通公网国际出口拥堵段 | 绕开普通公网国际出口拥堵段 |
| **扩容弹性** | 传统电路调整颗粒度较固定 | 以太网架构，带宽调整与调度更灵活 |
| **晚高峰表现** | 低延迟、极低抖动、连接连贯 | 低延迟、极低抖动、连接连贯 |
| **成本特征** | 租赁成本高昂，通常按 Mbps 高价计费 | 租赁成本同样高昂，不会白菜价无限量 |`,
      },
      {
        h2: '二、警惕低价「假专线」营销的三个信号',
        body: `1. **价格违背常识**：跨境企业级专线每 Mbps 成本高昂，如果某平台号称「十块钱一个月不限速 1000G 全节点真 IPLC」，务必保持高度警惕。
2. **晚高峰延迟剧烈抖动**：真正的跨境专线晚高峰与凌晨的延迟曲线几乎重合；若晚间延迟暴涨且持续丢包，大概率只是普通公网中转或严重超售入口。
3. **不透明的节点说明**：本站[动态线路地图](/routes/)明确提示，任何未获公开证据核实的品牌都不得轻率贴上专线标签。`,
      },
    ],
    faq: [
      { q: '日常上网查资料必须买 IPLC/IEPL 专线吗？', a: '不必。普通网页、文档检索和常规视频用优质中转或 BGP 已足够顺畅；只有对实时语音、远程桌面、高频交易或极低抖动有刚需时，专线溢价才真正值回票价。' },
    ],
  },
  {
    slug: 'transit-vs-direct-airport',
    title: '中转机场与直连机场哪个好？从晚高峰表现到预算成本全面对比',
    seoTitle: '中转机场和直连机场哪个好？全面对比与选择建议｜机场大观',
    description: '深度对比中转机场与直连机场在晚高峰延迟、丢包率、价格门槛、运维稳定性与适用人群上的核心差异，帮你做出不后悔的选择。',
    category: '线路图鉴',
    primaryKeyword: '中转机场和直连机场哪个好',
    tags: ['中转机场', '直连机场', '线路对比'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4700,
    openingQuestion: '预算有限的情况下，究竟该选便宜的直连机场，还是加一点预算上中转机场？',
    directAnswer: '如果需要在晚上 20:00–23:30 稳定办公、看高清视频或避免频繁切换节点，中转机场的综合体验显著优于普通直连机场；只有在预算极低、主要白天使用且本地宽带国际出口本身较通畅的情况下，直连机场才具备实用价值。',
    extraSections: [
      {
        h2: '一、六维横向对比：中转 vs 直连',
        body: `| 对比维度 | 中转机场 | 直连机场 |
| :--- | :--- | :--- |
| **晚高峰抗拥堵** | 较强（借道国内机房优质上游） | 较弱（直面家宽国际出口拥堵） |
| **跨运营商兼容** | 较好（尤其搭配多线入口时） | 差异极大（强烈受本地宽带影响） |
| **套餐价格区间** | 主流 15–60 元/月或百元级年付 | 往往更低，但性价比取决于能否连上 |
| **长连接稳定性** | 适合 SSH、视频会议、连续下载 | 高峰期易断流重连 |
| **故障排查难度** | 需区分入口故障还是落地故障 | 路径单一，主要是出口拥堵或封锁 |`,
      },
      {
        h2: '二、怎么看待机场测速结果？',
        body: `对比中转与直连时，切忌只看白天单次跑出的 Mbps 峰值。更科学的测速观察指标是**：晚高峰连续 15 分钟的丢包率、TCP 握手延迟（Ping/URL Test 均值与抖动）以及多节点切换后的可用率**。把这三项测准，比看任何宣传语都靠谱。`,
      },
    ],
    faq: [
      { q: '为什么有些直连机场在别人手机上很快，在我家却打不开？', a: '因为直连完全取决于本地宽带运营商的国际路由质量，不同省份的电信、联通、移动去往同一海外机房的路径与丢包率可能相差悬殊。' },
    ],
  },
  {
    slug: 'bgp-vs-normal-transit',
    title: 'BGP线路与普通中转线路区别：三网融合入口真的有必要吗？',
    seoTitle: 'BGP线路与普通中转线路区别：三网适配与选型指南｜机场大观',
    description: '剖析多线BGP融合中转与普通单线公网中转的核心区别，解答家庭多运营商、频繁切换Wi-Fi与5G蜂窝网络场景下的线路选择问题。',
    category: '线路图鉴',
    primaryKeyword: 'BGP线路与普通中转线路区别',
    tags: ['BGP线路', '中转线路', '线路对比'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4600,
    openingQuestion: '同样都是通过国内服务器中转，标榜「BGP 线路」的入口和普通单线中转入口到底差在哪里？',
    directAnswer: '普通单线中转通常只接入单一运营商（例如纯移动或纯电信机房），同网用户快、跨网用户易绕路丢包；而多线 BGP 中转入口同时接入电信、联通、移动多家线路并通过 BGP 智能选路，能让你在公司 Wi-Fi、家里宽带和手机 5G 之间切换时获得更一致的低延迟体验。',
    extraSections: [
      {
        h2: '一、单线中转 vs 多线 BGP 中转对比',
        body: `| 对比维度 | 普通单线中转 | 多线 BGP 中转 |
| :--- | :--- | :--- |
| **接入运营商** | 单一电信/联通/移动 | 三网融合或多线智能路由 |
| **跨网延迟波动** | 跨网访问容易明显升高 | 各网就近接入，波动显著收窄 |
| **单上游故障容灾** | 上游波动即整条入口受影响 | 具备一定 BGP 路由切换冗余 |
| **带宽采购成本** | 相对较低 | 较高 |`,
      },
      {
        h2: '二、什么时候单线中转就够用？',
        body: `如果你只有一台固定台式机、宽带运营商常年不变，且对应单线入口恰好与你家宽带同网，普通单线中转的体验完全可能很流畅。相反，如果你经常出差、在多地多运营商网络间切换，多线 BGP 的省心程度会高出一截。`,
      },
    ],
    faq: [
      { q: '怎么验证一个入口是不是真正的多线 BGP？', a: '可以通过公开的 BGP 路由观察工具（如 bgp.he.net）查询入口 IP 所属 ASN 的上游对等数量，但最终仍应结合自己三网实测延迟做判断。' },
    ],
  },
  // --- 5 IP Topics ---
  {
    slug: 'native-ip-airport-guide',
    title: '原生IP机场指南：定义、WHOIS核验方法与常见误区拆解',
    seoTitle: '原生IP机场推荐与科普：原生IP定义、核验与误区｜机场大观',
    description: '全面科普原生IP的真实定义（IP注册地与机房广播地一致），教你用WHOIS与GeoIP交叉验证，厘清原生IP并不等同于家庭宽带IP。',
    category: 'IP图鉴',
    primaryKeyword: '原生IP机场',
    tags: ['原生IP机场', 'IP图鉴', 'WHOIS核验'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4700,
    openingQuestion: '机场宣传页里常说的「原生 IP」到底是什么意思？它和流媒体解锁、账号风控之间究竟是什么关系？',
    directAnswer: '原生 IP（Native IP）是指该 IP 地址段在区域互联网注册机构（如 APNIC、ARIN、RIPE）登记的归属国家/地区，与当前实际部署服务器并对外广播的物理地区完全一致。它有助于减少地区归属识别错乱，但并不等同于「家庭宽带/住宅 IP」。',
    extraSections: [
      {
        h2: '一、原生 IP 与广播 IP 的区别',
        body: `当某个地区 IPv4 资源紧缺时，机房常会把注册在欧美或其他国家的 IP 段通过 BGP 广播到香港、日本或新加坡服务器使用，这就是「广播 IP」。广播 IP 在部分更新较慢的 GeoIP 库里可能会被误判为原注册国，导致网页默认语言或区域内容错位；原生 IP 则因为登记地与使用地一致，区域识别更准确。`,
      },
      {
        h2: '二、如何自己核验一个节点是不是原生 IP？',
        body: `不要只看节点名称里写着「原生」两个字。你可以连上节点后，查看当前出口 IP，再使用公开 WHOIS 工具查询该 IP 段的 \`country\` 字段，并与当前节点的实际所在地区对照。同时注意：本站[品牌数据库](/airports/)在未取得公开实测证据前，绝不随意给品牌贴上「原生 IP」标签。`,
      },
    ],
    faq: [
      { q: '原生 IP 就一定不会被网站弹验证码吗？', a: '不一定。绝大多数原生 IP 依然属于商业机房数据中心段，如果同时有大量用户共用同一出口访问同一网站，依然可能触发频率风控或人机验证。' },
    ],
  },
  {
    slug: 'home-broadband-ip-guide',
    title: '家宽IP机场指南：家庭宽带IP原理、成本瓶颈与风险提示',
    seoTitle: '家宽IP机场指南：家庭宽带IP特点、核验与使用限制｜机场大观',
    description: '深入讲解家宽IP（家庭宽带IP）与普通机房出口的本质区别，说明为何家宽节点带宽有限、成本高昂，以及多人共享家宽后的风控变化。',
    category: 'IP图鉴',
    primaryKeyword: '家宽IP机场',
    tags: ['家宽IP机场', '家庭宽带IP', 'IP图鉴'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4600,
    openingQuestion: '什么是家宽 IP？为什么很多人都在找家宽 IP 机场，却又经常遇到带宽小、价格贵甚至照样被风控的问题？',
    directAnswer: '家宽 IP 指由海外当地民用宽带运营商直接分配给普通家庭线路的出口地址，ASN 属性通常显示为民用 ISP 而非数据中心。它在部分严格限制机房流量的场景下初始信誉较高，但受限于民用宽带上行带宽小、易掉线且共享污染快，并不适合作为大流量刷视频的主力出口。',
    extraSections: [
      {
        h2: '一、家宽 IP 的真实优势与物理天花板',
        body: `民用宽带的设计初衷是服务单个家庭，并非承载成百上千人的并发代理转发。因此，真实家宽节点往往存在三个客观天花板：上行带宽窄、晚高峰易受本地社区负载影响、且同一出口 IP 一旦被机场几百名用户同时高频访问同一目标站点，很快就会被风控系统标记为异常共享地址。`,
      },
      {
        h2: '二、理性使用家宽与机房出口的组合策略',
        body: `日常查阅资料、看视频、下载文件，完全应该使用高带宽的机房 IP 节点（见[家宽IP与机房IP区别](/articles/home-ip-vs-datacenter-ip/)），稳定又快；只有在特定业务确实需要民用 ISP 出口属性时，才按需核验并独立规划合规方案，切勿迷信廉价共享机场里的「全员家宽」噱头。`,
      },
    ],
    faq: [
      { q: '家宽 IP 和住宅 IP 是完全一样的概念吗？', a: '两者有重叠但不完全等同。家宽强调物理上接入民用家庭宽带线路；住宅 IP 在 IP 情报库中泛指被识别为民用 ISP/Residential 属性的地址段。详情见《原生IP和住宅IP区别》。' },
    ],
  },
  {
    slug: 'residential-ip-airport-guide',
    title: '住宅IP机场指南：Residential IP识别逻辑、双ISP概念与核验方法',
    seoTitle: '住宅IP机场指南：住宅IP定义、识别与避坑｜机场大观',
    description: '解读住宅IP（Residential IP）在主流IP情报库中的分类逻辑，拆解静态住宅与动态住宅的差异，并说明机场共享出口的客观限制。',
    category: 'IP图鉴',
    primaryKeyword: '住宅IP机场',
    tags: ['住宅IP机场', '住宅IP', 'IP图鉴'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4600,
    openingQuestion: '住宅 IP 到底是如何被网站识别出来的？机场标注的「静态住宅 / 双 ISP」应该如何理性看待？',
    directAnswer: '网站通常通过第三方 IP 情报数据库查询访问者的 ASN 类型与 Usage Type（如 ISP、Residential、Hosting/DCH）以及历史滥用分值。所谓住宅 IP，就是被主流情报库归类为民用 ISP 住宅用途的地址段。但在多人共享的公共机场里，住宅 IP 的纯净度依然高度取决于共享人数与滥用控制。',
    extraSections: [
      {
        h2: '一、静态住宅（ISP）与动态住宅的区别',
        body: `- **静态住宅 / ISP 代理**：IP 地址长期固定，由商业机房向民用 ISP 租赁地址段并广播，兼顾机房级稳定性与 ISP 属性标注（常见所谓「双 ISP」指路由 ASN 与地址归属均为 ISP 类型）。
- **动态住宅**：来自真实民用宽带拨号池，地址会周期性更换，带宽与连接稳定性通常不如静态机房承载的 ISP 地址。`,
      },
      {
        h2: '二、不要把「住宅 IP」当成万能免死金牌',
        body: `目标平台的风控模型远不止看 IP 类型一项，还会综合浏览器指纹、Cookie 一致性、请求频率与账号历史行为。即使出口显示为 Residential，只要同一地址在短时间内出现大量异常并发请求，同样会触发验证。延伸阅读：[原生IP和住宅IP区别](/articles/native-ip-vs-residential-ip/)。`,
      },
    ],
    faq: [
      { q: '普通人日常上网需要专门花高价买住宅 IP 机场吗？', a: '绝大多数日常网页浏览、开发文档检索和常规办公使用普通高质量机房节点即可，无需为住宅 IP 概念支付不必要的高额溢价。' },
    ],
  },
  {
    slug: 'native-ip-vs-residential-ip',
    title: '原生IP和住宅IP区别：一文厘清最容易混淆的两大IP概念',
    seoTitle: '原生IP和住宅IP区别：定义、应用场景与核验对照｜机场大观',
    description: '很多用户把原生IP和住宅IP混为一谈。本文用清晰矩阵拆解两者的判定维度、交集关系与真实使用边界。',
    category: 'IP图鉴',
    primaryKeyword: '原生IP和住宅IP区别',
    tags: ['原生IP和住宅IP区别', '原生IP', '住宅IP'],
    featured: false,
    readingMinutes: 9,
    targetChars: 4500,
    openingQuestion: '原生 IP 和住宅 IP 究竟有什么区别？一个 IP 可以同时是原生 IP 又不是住宅 IP 吗？',
    directAnswer: '完全可以，因为它们衡量的是两个完全不同的维度：「原生 IP」看的是**地理位置一致性**（注册国家 = 实际使用国家），而「住宅 IP」看的是**使用者属性分类**（民用 ISP 宽带 vs 商业数据中心机房）。绝大多数机场里的「原生 IP」其实是「机房原生 IP」，并不是住宅 IP。',
    extraSections: [
      {
        h2: '一、原生 IP vs 住宅 IP 核心维度对照表',
        body: `| 对比维度 | 原生 IP（Native IP） | 住宅 IP（Residential IP） |
| :--- | :--- | :--- |
| **判定标准** | RIR 注册国家与实际部署国家一致 | ASN 与情报库归类为民用 ISP / Residential |
| **常见载体** | 商业机房服务器（最常见）或民用宽带 | 民用家庭宽带或商业托管 ISP 段 |
| **核心作用** | 避免地区归属识别错乱 | 降低纯数据中心段风控拦截概率 |
| **相互关系** | 可能是机房 IP，也可能是住宅 IP | 多数为原生，少数跨区广播则非原生 |`,
      },
      {
        h2: '二、选购时避免文字游戏的检查方法',
        body: `看到宣传语时，直接拆分两个问题去核实：第一，「它的注册地和机房地一致吗？」（决定是否原生）；第二，「它的 ASN 类型是 Hosting 还是 ISP？」（决定是机房还是住宅/ISP）。理清这两个坐标，就不会再被营销话术绕晕。更多图解见[IP 类型图鉴](/ip-types/)。`,
      },
    ],
    faq: [
      { q: '日常使用选原生机房 IP 就够了吗？', a: '对 90% 以上的普通上网、查资料和常规视频需求来说，带宽充裕、延迟稳定的优质机房节点（无论原生或广播）已经完全够用。' },
    ],
  },
  {
    slug: 'home-ip-vs-datacenter-ip',
    title: '家宽IP与机房IP区别：带宽、延迟、稳定性与风控全面对比',
    seoTitle: '家宽IP和机房IP区别：数据中心IP特点与选型指南｜机场大观',
    description: '全面对比家宽IP（家庭宽带IP）与机房IP（数据中心IP）在带宽上限、在线稳定性、维护成本与风控属性上的差异。',
    category: 'IP图鉴',
    primaryKeyword: '家宽IP和机房IP区别',
    tags: ['家宽IP和机房IP区别', '机房IP机场', '数据中心IP'],
    featured: false,
    readingMinutes: 9,
    targetChars: 4500,
    openingQuestion: '为什么几乎所有主流机场的常规高速节点用的都是机房 IP（数据中心 IP），而不是家宽 IP？',
    directAnswer: '机房 IP 部署在拥有冗余电源、多线 BGP 光纤和 1Gbps–10Gbps 大端口的商业数据中心内，具备极高的在线率、低抖动与低成本大流量承载能力；家宽 IP 虽具民用 ISP 属性，但在带宽规模、持续在线率和并发承载力上远逊于商业机房。',
    extraSections: [
      {
        h2: '一、家宽 IP 与机房 IP 六项核心对比',
        body: `| 对比维度 | 机房 IP（Datacenter / Hosting） | 家宽 IP（Home Broadband） |
| :--- | :--- | :--- |
| **带宽与并发** | 千兆/万兆商用口，轻松承载高并发 | 民用宽带上行受限，多用户共用易拥堵 |
| **在线稳定性** | 商业机房 SLA 保障，全年极少断电断网 | 易受民用线路重启、动态换 IP 影响 |
| **ASN 属性** | Hosting / Data Center | 民用 ISP |
| **单 GB 成本** | 低，适合大流量视频与日常主力 | 高，运维稀缺 |
| **风控触发率** | 极少数严风控平台可能要求额外验证 | 初始信任度高，但共享滥用后同样降权 |`,
      },
      {
        h2: '二、给普通用户的务实结论',
        body: `不要妖魔化「机房 IP」。你日常流畅观看高清视频、秒开 GitHub、稳定远程协作，背后靠的正是商业机房的高带宽与 BGP 网络。只有当你明确知道某个目标平台拒绝数据中心段时，才需要单独评估合规的 ISP/家宽方案。`,
      },
    ],
    faq: [
      { q: '如何查看当前节点是不是机房 IP？', a: '连接节点后使用任意公开 IP 归属与 ASN 查询工具，如果 Usage Type 显示 Hosting / Data Center 或归属知名云厂商/IDC，即为标准机房 IP。' },
    ],
  },
  // --- 7 Protocol Topics ---
  {
    slug: 'ss-airport-guide',
    title: 'SS机场指南：Shadowsocks协议演进、AEAD/2022加密与客户端兼容',
    seoTitle: 'SS机场指南：Shadowsocks协议原理与客户端配置｜机场大观',
    description: '系统介绍SS（Shadowsocks）机场协议的发展脉络，重点解析现代AEAD与Shadowsocks 2022加密套件的性能优势及全平台客户端支持情况。',
    category: '协议百科',
    primaryKeyword: 'SS机场',
    tags: ['SS机场', 'Shadowsocks机场', '协议百科'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4700,
    openingQuestion: '诞生超过十年的 Shadowsocks（SS）协议在 2026–2027 年过时了吗？为什么许多中转和专线机场依然在使用 SS？',
    directAnswer: '现代 Shadowsocks（采用 AEAD 或 Shadowsocks 2022 加密套件）并没有过时。它以极低的加解密 CPU 开销、优秀的移动端省电表现和近乎 100% 的全平台客户端覆盖率，在配合加密隧道中转或专线传输时依然是效率极高的主力协议之一。',
    extraSections: [
      {
        h2: '一、从旧流加密到 AEAD 与 Shadowsocks 2022',
        body: `早期的 RC4-MD5 等旧流加密方式因安全缺陷早已淘汰。如今主流机场广泛采用 \`aes-128-gcm\`、\`aes-256-gcm\`、\`chacha20-ietf-poly1305\` 等 AEAD 套件，或新一代具备更严格防重放校验的 \`2022-blake3-aes-128-gcm\`（Shadowsocks 2022）。使用 SS 2022 时需确保客户端内核已升级至 mihomo 或 sing-box。`,
      },
      {
        h2: '二、SS 协议的优缺点与适配客户端',
        body: `- **优势**：协议头极简、吞吐效率高、老旧路由器和低功耗手机也能轻松跑满带宽。
- **局限**：如果直接暴露在复杂公网环境下且缺乏外层伪装或隧道转发，抗主动探测能力不如带标准 TLS 握手的 Trojan 或 VLESS Reality。
- **适配客户端**：[Clash Verge](/articles/clash-verge-tutorial/)、[Shadowrocket](/articles/shadowrocket-tutorial/)、[v2rayNG](/articles/v2rayng-tutorial/)、[V2RayN](/articles/v2rayn-tutorial/)、[sing-box](/articles/sing-box-guide/) 全部原生支持。`,
      },
    ],
    faq: [
      { q: '为什么老版本客户端导入 SS 2022 节点会报错？', a: 'Shadowsocks 2022 是较新的协议规范，需要 mihomo (Clash Meta)、sing-box 或新版 Shadowrocket / v2rayNG 内核才能解析，升级客户端即可解决。' },
    ],
  },
  {
    slug: 'ssr-airport-guide',
    title: 'SSR机场指南：ShadowsocksR历史定位、与SS的区别及迁移建议',
    seoTitle: 'SSR机场指南：ShadowsocksR与SS区别及2026–2027迁移建议｜机场大观',
    description: '客观梳理SSR（ShadowsocksR）协议的历史背景、与原版SS的核心差异，以及为何2026–2027年建议逐步迁移至现代协议与活跃内核。',
    category: '协议百科',
    primaryKeyword: 'SSR机场',
    tags: ['SSR机场', 'ShadowsocksR机场', 'SS和SSR区别'],
    featured: false,
    readingMinutes: 9,
    targetChars: 4400,
    openingQuestion: 'SSR（ShadowsocksR）和 SS 有什么区别？2026–2027 年还有必要专门寻找 SSR 机场吗？',
    directAnswer: 'SSR 是早期在原版 SS 基础上增加协议插件（protocol）与流量混淆（obfs）的衍生分支。但 SSR 上游代码库早已停止维护多年，如今主流机场与现代客户端（如 sing-box）已逐步弱化或不再推荐 SSR。除非你有无法升级的古董硬件，否则建议直接选用支持 SS(AEAD/2022)、Trojan、VMess 或 VLESS 的现代服务。',
    extraSections: [
      {
        h2: '一、SS 与 SSR 的核心区别对照',
        body: `| 对比维度 | SS (Shadowsocks) | SSR (ShadowsocksR) |
| :--- | :--- | :--- |
| **维护状态** | 社区与现代内核（mihomo/sing-box）持续迭代至 SS 2022 | 上游项目早已停止活跃维护 |
| **扩展机制** | 通过 SIP003 插件或外层中转隧道扩展 | 内置 protocol 与 obfs 混淆参数 |
| **新客户端兼容** | 全平台原生支持 | 部分新一代内核（如 sing-box）已移除或弱化支持 |`,
      },
      {
        h2: '二、老用户如何平滑迁移？',
        body: `如果你手里还在用多年前的粉色小飞机 SSR 客户端，建议尽快升级到 [Clash Verge](/articles/clash-verge-tutorial/)、[V2RayN](/articles/v2rayn-tutorial/) 或 [v2rayNG](/articles/v2rayng-tutorial/)，并从机场官网面板获取新版 Clash 或通用订阅链接。完整协议对比见[常见机场代理协议比较](/articles/proxy-protocols-comparison/)。`,
      },
    ],
    faq: [
      { q: '旧的 SSR 订阅链接能直接导入 Clash Verge 吗？', a: 'mihomo 内核对部分历史 SSR 参数仍保留一定兼容，但更稳妥的做法是在机场官网面板直接复制 Clash YAML 订阅地址。' },
    ],
  },
  {
    slug: 'v2ray-airport-guide',
    title: 'V2Ray机场指南：VMess协议原理、传输层组合与系统时间校准要点',
    seoTitle: 'V2Ray机场指南：VMess协议原理与订阅配置｜机场大观',
    description: '深入解析V2Ray与VMess协议的多传输层设计（WS/gRPC/TLS），说明为何VMess强依赖设备系统时间准确，以及全平台订阅使用方法。',
    category: '协议百科',
    primaryKeyword: 'V2Ray机场',
    tags: ['V2Ray机场', 'VMess机场', 'V2Ray订阅'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4800,
    openingQuestion: 'V2Ray 机场和 VMess 协议是什么关系？为什么有时候本地电脑时间不准就会导致 V2Ray 节点全部连不上？',
    directAnswer: 'V2Ray 是模块化代理平台生态的名称，而 VMess 是其最具代表性的核心加密传输协议。VMess 支持灵活组合 TCP、WebSocket（WS）、gRPC 与 TLS，生态极其成熟；同时它内置基于时间戳的动态认证机制，因此客户端与服务器系统时间偏差通常不能超过 60–90 秒。',
    extraSections: [
      {
        h2: '一、VMess + WS + TLS 为什么能流行多年？',
        body: `VMess 把「协议认证」与「底层传输载体」解耦：服务端可以把 VMess 流量封装在标准 WebSocket 和 HTTPS TLS 通道里，既能穿透常规防火墙与企业网关，又能配合 CDN 进行流量转发。这也是 V2Ray 生态在多平台客户端里拥有极高普及率的重要原因。`,
      },
      {
        h2: '二、使用 V2Ray / VMess 机场必看的三项注意',
        body: `1. **开启系统自动同步时间**：Windows 双系统用户切回 Windows 后常出现 8 小时时差，会导致 VMess 握手全部被服务端拒绝，遇到节点集体超时先看右下角时间！
2. **区分订阅格式**：V2RayN / v2rayNG 通常使用 Base64 编码的通用订阅，而 Clash Verge 使用 YAML 配置，不要混填。
3. **关注演进方向**：Xray 与 sing-box 生态已推出更精简的 [VLESS 协议](/articles/vless-protocol-guide/)，去掉了双重加密开销。`,
      },
    ],
    faq: [
      { q: 'V2RayN 和 v2rayNG 只能用 VMess 节点吗？', a: '不是。现代 V2RayN 与 v2rayNG 都支持 Xray / sing-box 内核，除 VMess 外同样完整支持 VLESS、Trojan、Shadowsocks 等主流协议。' },
    ],
  },
  {
    slug: 'trojan-airport-guide',
    title: 'Trojan机场指南：HTTPS流量模仿原理与V2Ray对比解析',
    seoTitle: 'Trojan机场指南：Trojan与V2Ray区别及使用优势｜机场大观',
    description: '详解Trojan协议如何直接复用标准TLS通道模仿常规HTTPS网站访问，对比Trojan与VMess的性能差异与全平台客户端兼容表现。',
    category: '协议百科',
    primaryKeyword: 'Trojan机场',
    tags: ['Trojan机场', 'Trojan和V2Ray区别', '协议百科'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4700,
    openingQuestion: 'Trojan 协议为什么能在众多代理协议中脱颖而出？它和 V2Ray (VMess) 相比有哪些明显优点？',
    directAnswer: 'Trojan 的核心设计哲学是「不发明新特征，而是直接融入互联网最普遍的 HTTPS 流量」。它依靠标准 TLS 加密，验证通过则转发代理流量，遇到非法主动探测则回落展示正常网页，兼具低加密冗余、高速度与极佳的穿透稳定性。',
    extraSections: [
      {
        h2: '一、Trojan 与 V2Ray (VMess) 的核心差异',
        body: `| 对比维度 | Trojan | V2Ray (VMess + TLS) |
| :--- | :--- | :--- |
| **加密层数** | 仅依赖外层标准 TLS，无冗余双重加密 | VMess 内层加密 + 外层 TLS，存在一定双重开销 |
| **时间敏感度** | 不像 VMess 那样严苛依赖秒级时间同步 | 强依赖设备系统时间准确 |
| **抗主动探测** | 内建回落（Fallback）机制，行为贴近正规站点 | 依赖配置与传输层组合 |
| **客户端支持** | Clash Verge、Shadowrocket、V2RayN、sing-box 全支持 | 全平台成熟支持 |`,
      },
      {
        h2: '二、使用 Trojan 节点的实操建议',
        body: `对普通用户而言，你无需手动配置复杂的证书参数，只需从机场面板导入订阅即可自动识别 Trojan 节点。如果遇到个别节点 TLS 证书握手异常，先检查客户端内核是否为最新版本，避免老旧客户端不支持 TLS 1.3 或 uTLS 指纹模拟。`,
      },
    ],
    faq: [
      { q: 'Trojan 协议在手机上耗电高吗？', a: '由于省去了内层冗余加解密且现代手机芯片均内置 AES/TLS 硬件加速，Trojan 在移动端的能效表现非常均衡。' },
    ],
  },
  {
    slug: 'vless-protocol-guide',
    title: 'VLESS协议指南：无冗余加密、XTLS Reality与现代内核适配',
    seoTitle: 'VLESS协议指南：VLESS特点、Reality原理与客户端要求｜机场大观',
    description: '深入浅出讲解VLESS协议如何消除VMess双重加密负担，介绍VLESS + Reality的免证书伪装思路以及对Clash Meta与sing-box内核的版本要求。',
    category: '协议百科',
    primaryKeyword: 'VLESS协议',
    tags: ['VLESS机场', 'VLESS协议', '协议百科'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4700,
    openingQuestion: 'VLESS 和 VMess 名字只差一个字母，为什么 2026–2027 年越来越多新节点开始采用 VLESS？',
    directAnswer: 'VLESS 是由 Xray / V2Ray 社区演进出的轻量无状态协议，核心改进是「去掉协议本身多余的加解密负担，把安全交给外层 TLS 或 Reality」，同时不再强依赖严格的时间戳校验，在性能、延迟与抗探测能力之间取得了更好的平衡。',
    extraSections: [
      {
        h2: '一、VLESS + Reality 带来的变化',
        body: `传统 TLS 代理需要服务端自行准备域名并维护 SSL 证书；而 VLESS 搭配 Reality 技术后，可在握手阶段借用真实目标站点的 TLS 指纹特征，消除常见证书链特征暴露，对复杂公网环境的适应性明显提升。`,
      },
      {
        h2: '二、客户端兼容性注意事项',
        body: `因为 VLESS（尤其是搭配 Reality 与 uTLS 时）属于较新规范，早年已停更的旧版 Clash for Windows 原版内核无法解析这类节点，往往表现为「导入报错」或「节点不显示」。务必升级到内置 mihomo 内核的 [Clash Verge](/articles/clash-verge-tutorial/)、新版 [V2RayN](/articles/v2rayn-tutorial/)、[v2rayNG](/articles/v2rayng-tutorial/)、[Shadowrocket](/articles/shadowrocket-tutorial/) 或 [sing-box](/articles/sing-box-guide/)。`,
      },
    ],
    faq: [
      { q: 'VLESS 没有内置加密，是不是不安全？', a: '安全前提是它必须运行在加密传输层（如 TLS 或 Reality）之上。正规机场配置的 VLESS 节点均启用 TLS/Reality 加密，通信内容全程受保护。' },
    ],
  },
  {
    slug: 'sing-box-guide',
    title: 'sing-box完整指南：新一代统一代理内核架构、协议支持与生态演进',
    seoTitle: 'sing-box完整指南：sing-box机场适配与全平台生态解析｜机场大观',
    description: '全面介绍sing-box通用代理平台内核的架构优势、多协议原生支持（SS/VMess/VLESS/Trojan/Hysteria2）、内存控制表现以及与Clash生态的区别。',
    category: '协议百科',
    primaryKeyword: 'sing-box机场',
    tags: ['sing-box机场', 'sing-box', '协议百科'],
    featured: false,
    readingMinutes: 11,
    targetChars: 5000,
    openingQuestion: 'sing-box 究竟是一个客户端还是一个协议？为什么 2026–2027 年 Linux、安卓与苹果生态都在加速拥抱 sing-box？',
    directAnswer: 'sing-box 不是单一协议，而是新一代高性能**通用代理平台内核**。它用一套统一的 Go 语言代码库原生整合了 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard 等几乎全部主流协议，内存占用克制、配置结构严谨，已经成为多平台客户端的重要底座。',
    extraSections: [
      {
        h2: '一、sing-box 相比传统内核的核心优势',
        body: `1. **全协议一站式兼容**：过去可能需要同时装好几个内核才能用齐所有新协议，sing-box 原生支持主流 TCP 与 QUIC/UDP 新协议。
2. **极佳的内存与资源控制**：在 Linux 软路由、树莓派、安卓与 iOS（Network Extension 有严格内存上限）上，sing-box 的低内存占用表现尤为突出。
3. **规则集二进制优化（SRS）**：采用编译后的二进制规则集（\`.srs\`），加载庞大分流规则的速度更快、耗内存更少。`,
      },
      {
        h2: '二、普通用户如何使用 sing-box 机场订阅？',
        body: `sing-box 原生使用严格校验的 JSON 配置文件，与传统 Clash YAML 语法不同。普通用户可以通过三种方式轻松使用：第一，直接复制机场面板提供的 sing-box 专属订阅链接；第二，使用支持自动转换的 GUI 客户端（如支持 sing-box 内核的 V2RayN、Hiddify 或官方 SFI/SFA/SFM）；第三，参考本站[sing-box 客户端实操教程](/articles/sing-box-client-tutorial/)在 Linux 上以服务方式运行。`,
      },
    ],
    faq: [
      { q: 'Clash 订阅链接能直接粘贴进原版 sing-box 吗？', a: '不能直接当 JSON 配置运行，需要机场面板提供 sing-box 格式订阅，或通过支持多格式解析的客户端/订阅转换工具生成标准 JSON。' },
    ],
  },
  {
    slug: 'proxy-protocols-comparison',
    title: '常见机场代理协议比较：SS、SSR、VMess、VLESS、Trojan与sing-box全景对照',
    seoTitle: '常见机场代理协议比较：2026–2027选型对照表｜机场大观',
    description: '一文横向对比SS、SSR、V2Ray/VMess、VLESS、Trojan与sing-box内核的加密效率、抗探测能力、时间敏感度与客户端生态。',
    category: '协议百科',
    primaryKeyword: '机场协议比较',
    tags: ['机场协议比较', '协议百科', 'Trojan和V2Ray区别'],
    featured: false,
    readingMinutes: 11,
    targetChars: 5100,
    openingQuestion: '面对 SS、SSR、VMess、VLESS、Trojan、Hysteria2 这些密密麻麻的协议简称，普通用户该怎么看懂它们各自的强项？',
    directAnswer: '对终端用户来说，不需要自己写协议代码，只需记住一条选型规律：日常优先选采用 **SS (AEAD/2022)、Trojan 或 VLESS** 的现代节点，并确保本地客户端升级到 **mihomo (Clash Meta)** 或 **sing-box** 内核，就能通吃绝大多数 2026–2027 年主流机场订阅，彻底告别协议不兼容报错。',
    extraSections: [
      {
        h2: '一、2026–2027 主流代理协议全景对照表',
        body: `| 协议 / 内核 | 加密与伪装特点 | 性能开销 | 时间同步要求 | 当前生态推荐度 |
| :--- | :--- | :--- | :--- | :--- |
| **SS (AEAD / 2022)** | 轻量对称加密，常搭配隧道/专线 | 极低 | 低（2022 需基本准确） | ★★★★★（高效常青） |
| **SSR** | 历史混淆分支，上游已停更 | 低 | 低 | ★☆☆☆☆（不建议新选） |
| **VMess (V2Ray)** | 动态认证 + 多传输层（WS/gRPC/TLS） | 中等 | **高（误差须 < 90s）** | ★★★★☆（成熟通用） |
| **VLESS** | 轻量无冗余加密 + TLS / Reality | 低 | 低 | ★★★★★（现代主力） |
| **Trojan** | 标准 TLS 通道模仿 HTTPS | 低 | 低 | ★★★★★（稳健通用） |
| **sing-box (内核)** | 统一承载上述全部协议 + QUIC 新协议 | 极低内存 | 视具体协议而定 | ★★★★★（未来底座） |`,
      },
      {
        h2: '二、为什么「客户端内核版本」往往比纠结协议更重要？',
        body: `很多用户以为「机场节点挂了」，其实是因为电脑上还装着三年前停止维护的旧客户端，无法识别机场新增的 VLESS Reality 或 SS 2022 节点。保持客户端内核更新，就等于一次性拿到了所有现代协议的通行证。可前往[客户端中心](/clients/)查看各平台最新推荐工具。`,
      },
    ],
    faq: [
      { q: '同一家机场的订阅里可以同时包含多种协议吗？', a: '完全可以。许多机场会在同一个订阅里混合提供 SS、Trojan、VMess 或 VLESS 节点，使用 mihomo 或 sing-box 内核的客户端会自动无缝识别切换。' },
    ],
  },
];
