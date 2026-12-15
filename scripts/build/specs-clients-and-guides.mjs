export const clientAndGuideSpecs = [
  // --- 6 Windows Topics ---
  {
    slug: 'windows-airport-clients',
    title: 'Windows机场客户端指南：2026–2027主力工具对比与选型',
    seoTitle: 'Windows机场客户端指南：Clash Verge与V2RayN推荐｜机场大观',
    description: '全面盘点Windows平台主流机场客户端（Clash Verge、Clash Meta、V2RayN与CFW历史兼容说明），对比系统代理与TUN模式差异。',
    category: 'Windows客户端',
    primaryKeyword: 'Windows机场',
    tags: ['Windows机场', 'Windows机场客户端', 'Clash Verge', 'V2RayN'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4200,
    openingQuestion: '在 Windows 10 / Windows 11 电脑上使用机场订阅，2026–2027 年应该优先安装哪一款客户端？',
    directAnswer: '2026–2027 年 Windows 桌面端最稳妥的两大主力是 **Clash Verge（内置 mihomo/Clash Meta 内核）** 与 **V2RayN（支持 Xray 与 sing-box 内核）**。如果你看重现代化图形界面、直观的规则分流与一键 TUN 虚拟网卡，首选 Clash Verge；如果偏好极简轻量、习惯直接复制 V2Ray/通用订阅并频繁查看实时流量与路由日志，V2RayN 非常顺手。',
    extraSections: [
      {
        h2: '一、Windows 主流机场客户端横向对比',
        body: `| 客户端名称 | 核心引擎 | 订阅格式 | TUN 虚拟网卡 | 维护状态 | 推荐人群 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge** | mihomo (Clash Meta) | Clash YAML | 支持（服务模式） | 活跃维护 | 绝大多数日常办公与多设备用户 |
| **V2RayN** | Xray / sing-box | Base64 / 通用 / 单节点 | 支持 | 活跃维护 | 偏好轻量简洁、习惯 V2Ray 生态的用户 |
| **Clash for Windows** | 原版 Clash（旧） | 旧版 Clash YAML | 支持 | **已停止维护** | 仅限历史存量迁移，不建议新装 |`,
      },
      {
        h2: '二、系统代理模式 vs TUN 模式怎么选？',
        body: `Windows 端新手最常困惑「系统代理」和「TUN 模式」的区别：
- **系统代理（System Proxy）**：只接管遵循 Windows 系统代理设置的浏览器（Chrome、Edge 等）与部分桌面应用，资源占用极低，适合 80% 的日常上网。
- **TUN 虚拟网卡模式**：在系统底层创建虚拟网卡接管几乎所有 TCP/UDP 流量（包括命令行 Git、Docker、终端工具与不走系统代理的软件），需要在 Clash Verge 中先安装服务模式再开启。`,
      },
    ],
    faq: [
      { q: 'Windows 电脑同时装了 Clash Verge 和 V2RayN 会冲突吗？', a: '安装本身不冲突，但切勿同时开启两者的系统代理或 TUN 模式，否则会出现本地监听端口抢占和回环断网，每次只运行一个客户端即可。' },
    ],
  },
  {
    slug: 'clash-airport-recommend',
    title: 'Clash机场推荐指南：什么是Clash订阅？如何挑选兼容机场？',
    seoTitle: 'Clash机场推荐指南：Clash订阅格式与2026–2027核验品牌｜机场大观',
    description: '解释Clash订阅（YAML配置）的工作机制，说明为何选择支持mihomo/Clash Meta标准的机场更省心，并汇总核验品牌对接建议。',
    category: 'Windows客户端',
    primaryKeyword: 'Clash机场',
    tags: ['Clash机场', 'Clash订阅', 'Windows客户端'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4000,
    openingQuestion: '所谓「Clash 机场」到底是什么意思？机场和 Clash 客户端之间是什么关系？',
    directAnswer: 'Clash 本身是开源规则代理软件生态（现已由 mihomo / Clash Meta 内核延续），而「Clash 机场」指官网后台直接提供标准 Clash YAML 订阅链接的机场服务商。用户只需复制一条链接粘贴进 Clash Verge 或 Stash，就能自动获得节点列表与分流规则，无需手动逐条填参数。',
    extraSections: [
      {
        h2: '一、Clash 订阅比传统单节点导入方便在哪里？',
        body: `传统方式需要逐个扫码或复制节点链接，一旦机场更换中转入口 IP，你就得全部删掉重加；而 Clash 订阅是一份完整的 YAML 配置文件，包含全部节点、策略组（自动测速、故障转移、流媒体分组）与国内外分流规则。机场维护更新后，你在客户端点一下「更新订阅」即可全量同步。`,
      },
      {
        h2: '二、2026–2027 年核验品牌 Clash 对接说明',
        body: `本站[机场品牌数据库](/airports/)收录的六家核验品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）均以 Clash Verge、Shadowrocket、V2RayN 等主流通用客户端为常见适配目标（具体订阅格式以各品牌官网实时面板为准）。导入操作请直接参考[Clash 订阅导入教程](/articles/clash-subscription-import/)。`,
      },
    ],
    faq: [
      { q: '买机场时官网同时给出 Clash 订阅和通用订阅，选哪个？', a: '如果你在 Windows/Mac 上使用 Clash Verge 或在 iOS 上用 Stash，直接复制 Clash 订阅链接；如果在 V2RayN、v2rayNG 或 Shadowrocket 中使用，则复制通用订阅链接。' },
    ],
  },
  {
    slug: 'clash-verge-tutorial',
    title: 'Clash Verge完整教程：安装、导入订阅、规则分流与TUN模式配置',
    seoTitle: 'Clash Verge完整教程：Windows/Mac机场订阅配置指南｜机场大观',
    description: '手把手讲解Clash Verge（Rev）从官方获取、导入机场订阅、开启规则模式与服务模式TUN虚拟网卡的全流程图文逻辑。',
    category: 'Windows客户端',
    primaryKeyword: 'Clash Verge机场',
    tags: ['Clash Verge机场', 'Clash Verge教程', 'Windows客户端'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4200,
    openingQuestion: '新手第一次安装 Clash Verge，从下载到成功连上机场节点需要哪几个关键步骤？',
    directAnswer: 'Clash Verge 的标准上手只需四步：第一，从官方开源发布页下载对应系统安装包并完成安装；第二，在「订阅（Profiles）」页粘贴机场提供的 Clash 订阅链接并点击导入；第三，在「代理（Proxies）」页确认处于「规则（Rule）」模式并选定延迟较低的节点；第四，在「设置（Settings）」打开「系统代理」开关。',
    extraSections: [
      {
        h2: '一、标准四步上手流程',
        body: `1. **确认内核为 mihomo (Clash Meta)**：在 Clash Verge 设置页的「Clash 内核」栏确认已启用 \`mihomo\`，确保完美兼容 VLESS、Trojan、SS 2022 等新协议。
2. **导入订阅并设定自动更新**：粘贴订阅 URL 后点击「导入」，右键新建好的配置文件选择「编辑信息」，可将更新间隔设为 24 小时，保持节点与流量信息自动同步。
3. **规则模式选节点**：点击左侧「代理」，顶部选择「规则」，点击延迟测试按钮（闪电图标），优先挑选绿色低延迟且倍率合理的节点。
4. **开启系统代理或 TUN 模式**：日常浏览器上网开启「系统代理」即可；若需让命令行终端或游戏/桌面客户端全局走代理，请先点击「服务模式」安装系统服务，再开启「TUN 模式」。`,
      },
      {
        h2: '二、Clash Verge 常见小问题速解',
        body: `- **导入提示 YAML 解析失败**：大概率复制了 Base64 通用订阅而非 Clash 专属订阅，回到机场官网确认复制「Clash 订阅链接」。
- **关闭软件后浏览器无法上网**：如果异常闪退未自动取消系统代理，打开 Windows「设置 → 网络和 Internet → 代理」，手动关闭「使用代理服务器」即可瞬间恢复。`,
      },
    ],
    faq: [
      { q: 'Clash Verge 和以前的 Clash for Windows 有什么区别？', a: 'Clash for Windows 已停止维护且默认旧内核不支持 VLESS Reality 等新协议；Clash Verge（Rev）由社区持续活跃维护，默认搭载现代 mihomo 内核，安全性与兼容性全面领先。' },
    ],
  },
  {
    slug: 'clash-meta-tutorial',
    title: 'Clash Meta（mihomo）使用教程：现代内核特性、协议支持与规则进阶',
    seoTitle: 'Clash Meta使用教程：mihomo内核特性与配置进阶｜机场大观',
    description: '深度介绍Clash Meta（现更名mihomo）内核相比原版Clash的核心升级，涵盖VLESS/Reality/Hysteria2支持、GeoSite规则与进阶配置。',
    category: 'Windows客户端',
    primaryKeyword: 'Clash Meta机场',
    tags: ['Clash Meta机场', 'mihomo', 'Clash教程'],
    featured: false,
    readingMinutes: 10,
    targetChars: 3900,
    openingQuestion: '为什么现在几乎所有新教程都要求使用 Clash Meta（mihomo）内核，而不是老版 Clash？',
    directAnswer: 'Clash Meta（官方现名 mihomo）是开源社区在原版 Clash 基础上深度演进的现代核心，全面补齐了对 **VLESS、XTLS Reality、Hysteria2、TUIC、Shadowsocks 2022、WireGuard** 以及高性能 **GeoSite / MRS 规则集** 的原生支持，已经成为 Clash Verge、FlClash、Clash Meta for Android 等跨平台工具的共同引擎。',
    extraSections: [
      {
        h2: '一、mihomo 内核带来的四大实用升级',
        body: `1. **新协议全面通吃**：彻底告别老客户端导入新机场订阅后节点丢失或报错的问题。
2. **更精准的 DNS 防泄露与 Fake-IP**：内置增强 DNS 模块，降低海外域名解析污染概率。
3. **客户端 Sniffer 域名嗅探**：在 TUN 模式下可根据 TLS SNI 与 HTTP Host 重新还原真实域名，避免某些应用直连 IP 绕过分流规则。
4. **MRS 二进制规则集**：内存占用比传统海量文本规则大幅降低，启动速度更快。`,
      },
    ],
    faq: [
      { q: '普通用户需要自己单独下载 mihomo 命令行程序吗？', a: '不需要。安装 Clash Verge（Windows/Mac/Linux）或 Clash Meta for Android 时，图形界面已经内置打包好了 mihomo 内核，直接图形化操作即可。' },
    ],
  },
  {
    slug: 'clash-for-windows-compatibility',
    title: 'Clash for Windows历史版本与兼容指南：为什么建议迁移？',
    seoTitle: 'Clash for Windows历史版本与兼容指南：安全迁移至Clash Verge｜机场大观',
    description: '说明Clash for Windows停更后的协议兼容瓶颈与安全风险，手把手教你无损将现有订阅与自定义规则迁移至Clash Verge。',
    category: 'Windows客户端',
    primaryKeyword: 'Clash for Windows机场',
    tags: ['Clash for Windows机场', 'CFW迁移', 'Windows客户端'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3700,
    openingQuestion: '电脑里还在用几年前的 Clash for Windows，能继续用吗？遇到新机场订阅报错怎么办？',
    directAnswer: 'Clash for Windows 早在数年前就已正式停止维护。如果机场仅提供传统 SS/VMess/Trojan 节点，老版本虽可能暂时勉强运行，但一旦机场升级到 VLESS Reality、SS 2022 或新规则语法，CFW 会直接报错且存在未修复的 Electron 安全漏洞。最稳妥的方案是花 3 分钟平滑迁移到 [Clash Verge](/articles/clash-verge-tutorial/)。',
    extraSections: [
      {
        h2: '一、三分钟无损迁移清单',
        body: `1. 在旧版 CFW 的 Profiles 页面记录或直接前往机场官网重新复制最新的 Clash 订阅 URL。
2. 关闭 CFW 的「System Proxy」与「Start with Windows」，彻底退出并卸载旧版软件。
3. 安装新版 Clash Verge，粘贴订阅链接并启用规则模式即可无缝衔接，整个过程无需重新购买任何套餐。`,
      },
    ],
    faq: [
      { q: '网上搜到的所谓「Clash for Windows 2026 最新破解汉化版」能下载吗？', a: '千万不要下载！原作者已永久停更，网络上打着最新 CFW 旗号的非官方打包程序极高概率携带木马或劫持模块。' },
    ],
  },
  {
    slug: 'v2rayn-tutorial',
    title: 'V2RayN机场使用教程：下载、订阅导入、多内核切换与路由设置',
    seoTitle: 'V2RayN机场使用教程：Windows轻量客户端完整配置｜机场大观',
    description: '详述Windows经典轻量客户端V2RayN的订阅添加、Xray与sing-box双内核切换、清除系统代理及分流规则设置方法。',
    category: 'Windows客户端',
    primaryKeyword: 'V2RayN机场',
    tags: ['V2RayN机场', 'V2RayN订阅', 'Windows客户端'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4000,
    openingQuestion: '喜欢极简无花哨界面的 Windows 用户，如何用 V2RayN 快速导入机场订阅并稳定运行？',
    directAnswer: 'V2RayN 是 Windows 上口碑极佳的轻量级开源图形外壳，支持自由切换 Xray-core 与 sing-box 内核。只需在「订阅分组」里填入机场通用订阅地址、点击「更新全部订阅（不通过代理）」、选中延迟最低的节点并把底部系统代理设为「自动配置系统代理」与「绕过大陆（V4）」路由即可。',
    extraSections: [
      {
        h2: '一、V2RayN 标准配置步骤',
        body: `1. **获取完整运行包**：从官方开源仓库下载包含核心文件（\`v2rayN-windows-64-With-Core.zip\`）的压缩包，解压到纯英文路径目录（例如 \`D:\\Tools\\v2rayN\`）。
2. **添加订阅分组**：顶部菜单选择「订阅分组 → 订阅分组设置 → 添加」，填入备注名称和机场通用订阅链接（Base64 格式），保存后点击「订阅分组 → 更新全部订阅」。
3. **测试真连接延迟**：按 \`Ctrl+A\` 全选节点，右键选择「测试服务器真连接延迟」，选中绿色数值最低的节点并按回车设为活动服务器。
4. **开启分流与系统代理**：软件底部状态栏将系统代理设为「自动配置系统代理」，路由模式设为「绕过大陆（V4）」。`,
      },
    ],
    faq: [
      { q: 'V2RayN 提示缺少 .NET Desktop Runtime 无法启动怎么办？', a: 'V2RayN 依赖微软官方 .NET Desktop Runtime（通常为 .NET 8），按弹窗提示前往微软官网安装对应版本的桌面运行时即可正常打开。' },
    ],
  },
  // --- 2 Mac Topics ---
  {
    slug: 'mac-airport-clients',
    title: 'Mac机场客户端指南：Apple Silicon与Intel芯片全适配方案',
    seoTitle: 'Mac机场客户端指南：macOS代理客户端与订阅教程｜机场大观',
    description: '专为macOS用户整理的机场客户端配置指南：区分M系列芯片与Intel芯片安装包，详解Clash Verge与Stash在Mac上的系统代理与终端配置。',
    category: 'Mac客户端',
    primaryKeyword: 'Mac机场',
    tags: ['Mac机场', 'macOS机场', 'Mac Clash客户端'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4100,
    openingQuestion: '在 MacBook（M1/M2/M3/M4 或 Intel）上使用机场，应该装哪款软件？如何让终端命令行也顺畅走代理？',
    directAnswer: 'macOS 用户首选开源免费的 **Clash Verge（macOS 版）** 或原生体验精致的 **Stash for Mac**。下载时务必区分芯片架构：Apple Silicon（M1–M4）选 \`aarch64 / arm64\` 安装包，老款 Intel Mac 选 \`x64\` 安装包；如需让终端 \`git\`、\`brew\`、\`npm\` 走代理，开启 TUN 模式或在终端导出 HTTP 代理环境变量即可。',
    extraSections: [
      {
        h2: '一、macOS 安装开源客户端常见「已损坏」提示怎么处理？',
        body: `由于部分开源客户端未向苹果支付商业公证年费，首次拖入「应用程序」打开时 macOS Gatekeeper 可能提示无法验证开发者。请先确认文件来自官方开源 Release 页面，再在「系统设置 → 隐私与安全性」底部点击「仍要打开」即可正常启动。`,
      },
      {
        h2: '二、让 macOS 终端命令行顺畅配合代理',
        body: `在 Clash Verge 默认混合端口（通常为 \`7897\` 或 \`7890\`）运行时，如果你不想全局开启 TUN 模式，可以在 \`~/.zshrc\` 中按需添加快捷函数，临时为当前终端窗口开启代理：
\`\`\`bash
export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897
\`\`\`
用完后新开终端或 \`unset\` 即可恢复直连，既干净又不干扰其他桌面软件。`,
      },
    ],
    faq: [
      { q: 'Mac 上使用系统代理和增强模式（TUN）哪个更省电？', a: '日常仅使用 Safari/Chrome 浏览器时，「系统代理」最省电；需要使用终端、Docker 或非浏览器桌面软件时再临时打开 TUN 虚拟网卡。' },
    ],
  },
  {
    slug: 'macos-proxy-client-choice',
    title: 'macOS代理客户端选择指南：免费开源与付费原生工具横向评测',
    seoTitle: 'macOS代理客户端选择指南：Clash Verge、Stash与sing-box对比｜机场大观',
    description: '深度对比macOS平台主流代理客户端的UI质感、内存占用、订阅兼容性与价格成本，帮Mac用户快速锁定最顺手的一款。',
    category: 'Mac客户端',
    primaryKeyword: 'macOS代理客户端选择',
    tags: ['macOS代理客户端', 'Mac机场客户端', 'Mac V2Ray客户端'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3800,
    openingQuestion: 'macOS 上有 Clash Verge、Stash、sing-box (SFM)、V2RayU 等多种工具，付费原生软件和免费开源工具到底值不值得折腾？',
    directAnswer: '如果你追求零成本、全协议紧跟社区最新迭代且与 Windows 保持一致操作习惯，免费开源的 **Clash Verge** 是最稳妥的起点；如果你非常看重 macOS 原生界面美学、极低内存占用以及 iPhone/iPad/Mac 三端 iCloud 同步配置，付费原生的 **Stash** 会带来非常省心的体验。',
    extraSections: [
      {
        h2: '一、macOS 四大客户端核心对比',
        body: `| 客户端 | 授权方式 | 核心架构 | 亮点与适用场景 |
| :--- | :--- | :--- | :--- |
| **Clash Verge** | 免费开源 | mihomo | 跨平台一致、功能全、社区更新极快 |
| **Stash for Mac** | 买断付费 | 原生 Swift / 类 Clash | 贴合苹果生态美学、支持 iCloud 同步 |
| **sing-box (SFM)** | 免费开源 | sing-box | 苹果原生 Network Extension、极省内存 |
| **V2RayU** | 免费开源 | V2Ray/Xray | 轻量状态栏工具，适合习惯 V2Ray 订阅的老用户 |`,
      },
    ],
    faq: [
      { q: 'iOS 上买过 Stash 或小火箭，Mac 上能直接装吗？', a: '配备 Apple Silicon (M 系列芯片) 的 Mac 支持在 App Store 中直接安装兼容的 iPad/iOS 版应用，具体以对应软件在 App Store 的跨平台授权说明为准。' },
    ],
  },
  // --- 2 Android Topics ---
  {
    slug: 'android-airport-clients',
    title: 'Android机场客户端指南：安卓梯子工具选型与分应用代理技巧',
    seoTitle: 'Android机场客户端指南：安卓梯子推荐工具与v2rayNG配置｜机场大观',
    description: '面向安卓手机与平板用户的机场客户端指南：对比v2rayNG、Clash Meta for Android与sing-box (SFA)，详解分应用代理与后台保活设置。',
    category: 'Android客户端',
    primaryKeyword: 'Android机场',
    tags: ['Android机场', '安卓机场', '安卓梯子推荐'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4000,
    openingQuestion: '在华为、小米、OPPO、vivo、三星等安卓手机上用机场订阅，哪款客户端最省电、最不容易被后台杀掉？',
    directAnswer: '安卓平台最稳健的两大开源主力是 **v2rayNG**（轻量、导入极简、对绝大多数通用订阅开箱即用）和 **Clash Meta for Android**（原生支持 Clash YAML 订阅与精细规则分流）。配合安卓独有的「分应用代理」功能，把国内高频 App 排除在代理之外，既省电又能避免支付与定位异常。',
    extraSections: [
      {
        h2: '一、安卓三大开源客户端选型对照',
        body: `| 客户端 | 支持订阅格式 | 优点 | 适合人群 |
| :--- | :--- | :--- | :--- |
| **v2rayNG** | Base64 通用 / 单节点 | 体积小、启动快、兼容性极强 | 安卓新手与追求极致简洁的用户 |
| **Clash Meta for Android** | Clash YAML | 策略组与自动测速丰富、支持新协议 | 电脑也在用 Clash 的跨平台用户 |
| **sing-box (SFA)** | sing-box JSON | 内存控制出色、支持最新 QUIC 协议 | 进阶玩家与极客用户 |`,
      },
      {
        h2: '二、安卓端必做的两项优化：分应用代理 + 电池无限制',
        body: `1. **开启分应用代理（绕过模式）**：在客户端设置中启用分应用代理并勾选「绕过模式」，把微信、支付宝、手机银行、地图导航与国内外卖软件勾选进去，让它们 100% 直连本地网络。
2. **关闭电池优化限制**：国产安卓系统后台查杀较严，建议在手机「应用管理 → 耗电管理」中将代理客户端设为「允许后台高耗电 / 无限制」，并在最近任务界面向下锁定卡片。`,
      },
    ],
    faq: [
      { q: '安卓手机安装包应该从哪里下载最安全？', a: '优先从软件作者官方 GitHub Releases 或 Google Play 商店获取，切勿在来路不明的第三方下载站随意安装被二次打包的 APK。' },
    ],
  },
  {
    slug: 'v2rayng-tutorial',
    title: 'v2rayNG使用教程：订阅添加、分流路由与延迟测试完整步骤',
    seoTitle: 'v2rayNG使用教程：安卓v2rayNG订阅导入与配置指南｜机场大观',
    description: '手把手讲解安卓端v2rayNG添加机场订阅分组、更新节点列表、切换绕过局域网及大陆地址路由以及真连接测速的完整步骤。',
    category: 'Android客户端',
    primaryKeyword: 'v2rayNG机场',
    tags: ['v2rayNG机场', 'v2rayNG订阅', 'Android客户端'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3800,
    openingQuestion: '第一次在安卓手机上用 v2rayNG，如何正确添加机场订阅并避免把国内流量也算进套餐消耗？',
    directAnswer: '打开 v2rayNG → 左上角菜单进入「订阅分组设置」→ 点右上角加号填入备注与机场通用订阅链接 → 返回主界面点右上角三点选择「更新订阅」→ 在「设置 → 路由设置」中选择「绕过局域网及大陆地址」→ 选中绿色低延迟节点并点击右下角「V」图标启动连接。',
    extraSections: [
      {
        h2: '一、v2rayNG 新手避坑三要点',
        body: `1. **不要复制错格式**：v2rayNG 需要的是机场面板里的「通用订阅 / V2Ray 订阅」，如果误粘贴了 Clash YAML 订阅，更新后会提示节点为空。
2. **看真连接延迟而非纯 TCP Ping**：点击右上角「测试全部配置真连接」，显示毫秒数且不为 \`-1\` 的节点才是当前真实可连通的节点。
3. **及时更新 GeoIP / GeoSite**：在左侧菜单「资产文件」中偶尔点击更新，能保证国内新域名持续准确直连。`,
      },
    ],
    faq: [
      { q: 'v2rayNG 连接后左上角出现钥匙图标但打不开网页怎么办？', a: '先点击右上角测速确认所选节点是否有有效真连接返回值；若全部返回 -1，请检查手机时间是否为自动同步，并确认套餐流量未耗尽。' },
    ],
  },
  // --- 4 iOS Topics ---
  {
    slug: 'ios-airport-clients',
    title: 'iOS机场客户端指南：iPhone与iPad正版工具对比与选型',
    seoTitle: 'iOS机场客户端指南：小火箭、Quantumult X与Stash对比｜机场大观',
    description: '全面对比iPhone/iPad三大主流正版代理客户端Shadowrocket、Quantumult X与Stash的售价定位、上手难度与订阅适配特点。',
    category: 'iOS客户端',
    primaryKeyword: 'iOS机场',
    tags: ['iOS机场', 'iPhone机场', '苹果机场客户端'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4100,
    openingQuestion: '在 iPhone 和 iPad 上使用机场，Shadowrocket（小火箭）、Quantumult X 和 Stash 三款热门应用应该怎么选？',
    directAnswer: '三款工具均需通过非国区 Apple ID 在官方 App Store 购买正版。如果你想要**价格最亲民、教程最多、开箱最省心**，选 **Shadowrocket（小火箭）**；如果你习惯电脑端 Clash YAML 配置与策略组逻辑，选 **Stash**；如果你热衷深度分流规则、MITM 脚本与高度自定义玩法，选 **Quantumult X**。',
    extraSections: [
      {
        h2: '一、iOS 三大主力客户端横向对比',
        body: `| 客户端名称 | 上手难度 | 订阅兼容特点 | 核心优势 |
| :--- | :--- | :--- | :--- |
| **Shadowrocket（小火箭）** | 极低（新手友好） | 通吃通用订阅、单节点、二维码 | 价格亲民、全协议更新极快、几乎所有机场一键支持 |
| **Stash** | 较低（Clash 风格） | 原生兼容 Clash YAML 配置 | 与桌面端 Clash Verge 体验一致、支持规则集与覆写 |
| **Quantumult X** | 中高（进阶向） | 需对应 QX 订阅或内置解析器 | 规则重写、脚本生态与 UI 定制能力极强 |`,
      },
      {
        h2: '二、iOS 苹果账号安全提醒',
        body: `获取非国区 App Store 应用时，**切记只在「App Store 商店内部」切换登录账号，绝对不要在手机「系统设置 → iCloud」里登录任何他人共享 Apple ID**，以免触发设备锁死或通讯录照片泄露。长远来看，注册并维护一个属于自己的独立外区 Apple ID 是最安全的做法。`,
      },
    ],
    faq: [
      { q: 'iPhone 上有没有完全免费的机场客户端？', a: 'App Store 外区也有开源免费的 sing-box (SFI) 等工具，但对新手而言配置 JSON 的门槛较高；若希望扫码或粘贴链接即用，正版 Shadowrocket 仍是综合门槛最低的选择。' },
    ],
  },
  {
    slug: 'shadowrocket-tutorial',
    title: 'Shadowrocket小火箭完整教程：订阅导入、配置模式与自动更新',
    seoTitle: 'Shadowrocket机场怎么选？iPhone小火箭完整教程｜机场大观',
    description: '详述iPhone/iPad上Shadowrocket（小火箭）添加机场订阅、开启「配置」智能分流模式、测试延迟与开启打开时自动更新的完整实操步骤。',
    category: 'iOS客户端',
    primaryKeyword: 'Shadowrocket机场',
    tags: ['Shadowrocket机场', '小火箭机场', 'iOS客户端'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4200,
    openingQuestion: '在 iPhone 上装好 Shadowrocket（小火箭）之后，怎样正确导入机场订阅并设置分流，才能做到国内快、海外稳？',
    directAnswer: '打开 Shadowrocket → 点击右上角「+」→ 类型选择「Subscribe」→ 在 URL 栏粘贴机场通用订阅链接并填写备注后保存 → 在首页将「全局路由」设为「配置（Config）」→ 点「连通性测试」选中低延迟节点 → 打开顶部开关并允许添加系统 VPN 配置即可。',
    extraSections: [
      {
        h2: '一、小火箭必改的两个实用设置',
        body: `1. **全局路由选「配置」而非「代理」**：选「代理」会让全部国内 App 绕道海外并疯狂消耗流量；选「配置」才会按规则自动识别国内直连、海外走节点。
2. **开启订阅自动更新**：进入底部「设置 → 订阅」，打开「打开时更新」与「自动后台更新」，这样机场调整入口 IP 后你无需每次手动刷新。
3. **测试方法改为 CONNECT**：在「设置 → 延迟测试方法」中选择 \`CONNECT\`，比默认 ICMP Ping 更能真实反映节点是否真正连通。`,
      },
    ],
    faq: [
      { q: '小火箭订阅导入流程和排查详见哪里？', a: '可进一步查看本站专项指南《Shadowrocket 订阅导入教程》（/articles/shadowrocket-subscription-import/）与《订阅失效排查》（/articles/subscription-failure-troubleshooting/）。' },
    ],
  },
  {
    slug: 'quantumult-x-tutorial',
    title: 'Quantumult X使用教程：节点订阅、分流规则与日常维护指南',
    seoTitle: 'Quantumult X使用教程：iOS圈X订阅配置与分流指南｜机场大观',
    description: '系统介绍iOS进阶代理工具Quantumult X（圈X）的节点资源添加、分流规则配置以及日常节点更新与排障方法。',
    category: 'iOS客户端',
    primaryKeyword: 'Quantumult X机场',
    tags: ['Quantumult X机场', 'iOS客户端', '分流规则'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3700,
    openingQuestion: 'Quantumult X（圈 X）为什么深受苹果进阶用户喜爱？新手上手圈 X 最容易卡在哪一步？',
    directAnswer: 'Quantumult X 以极高的分流自由度、策略组可视化切换与脚本重写生态著称。新手最容易卡在「把普通 Clash YAML 订阅直接填进节点资源导致解析为空」：在圈 X 中添加订阅时，必须使用机场提供的 **Quantumult X 专用订阅链接**，或在资源解析器正确启用后再执行更新。',
    extraSections: [
      {
        h2: '一、Quantumult X 基础三步启用',
        body: `1. 点击右下角风车图标进入设置 → 「节点 → 引用（订阅）」→ 添加机场提供的 QX 节点订阅链接并保存更新。
2. 在「分流 → 引用」中确保已启用主流国内外分流规则，将运行模式保持在「规则分流」（彩色图标，而非全蓝全局或全灰直连）。
3. 返回主界面点击风车开启 VPN，按需在策略组中切换常用地区节点。`,
      },
    ],
    faq: [
      { q: '日常只用看网页和视频，有必要专门买 Quantumult X 吗？', a: '如果不需要脚本重写和去广告规则折腾，Shadowrocket 或 Stash 往往上手更快、配置维护成本更低。' },
    ],
  },
  {
    slug: 'stash-tutorial',
    title: 'Stash使用教程：在iPhone与Mac上无缝延用Clash订阅与规则',
    seoTitle: 'Stash使用教程：iOS/macOS Clash生态客户端配置指南｜机场大观',
    description: '详述Stash客户端导入Clash YAML机场订阅、使用覆写（Override）定制规则以及与桌面端Clash Verge保持一致体验的方法。',
    category: 'iOS客户端',
    primaryKeyword: 'Stash机场',
    tags: ['Stash机场', 'iOS客户端', 'Clash生态'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3700,
    openingQuestion: '如果你在电脑上习惯了 Clash Verge，在 iPhone 和 iPad 上怎样原汁原味地继续使用同一条 Clash 订阅？',
    directAnswer: 'Stash 是苹果生态中对 Clash YAML 规范兼容最原生的代表工具之一。你无需做任何格式转换，直接把机场官网的 **Clash 订阅链接**粘贴到 Stash 的「配置文件 → 从 URL 下载」中，策略组、自动测速与规则集就能原样运行。',
    extraSections: [
      {
        h2: '一、Stash 核心上手与覆写功能',
        body: `Stash 的「覆写（Override）」功能允许你在不破坏机场原始订阅的前提下，额外叠加自己的自定义分流规则（例如强制某个工作域名直连或走特定地区节点）。即使机场日后刷新了原始订阅，你的自定义覆写依然自动生效，维护体验非常顺滑。`,
      },
    ],
    faq: [
      { q: 'Stash 支持 iCloud 在 iPhone、iPad 和 Mac 之间同步配置吗？', a: '支持。开启 iCloud 同步后，在一台苹果设备导入的配置文件和自定义覆写可自动同步至同一账号下的其他设备。' },
    ],
  },
  // --- 2 Linux Topics ---
  {
    slug: 'linux-airport-clients',
    title: 'Linux机场客户端指南：桌面图形化与命令行代理完整方案',
    seoTitle: 'Linux机场客户端指南：Ubuntu/Debian/Arch代理配置教程｜机场大观',
    description: '覆盖Linux桌面端与无界面服务器场景：介绍Clash Verge Linux版、sing-box与mihomo守护进程配置，以及终端Git/Docker走代理的实用方法。',
    category: 'Linux客户端',
    primaryKeyword: 'Linux机场',
    tags: ['Linux机场', 'Linux机场客户端', 'Linux代理配置'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4200,
    openingQuestion: '在 Ubuntu、Debian、Fedora 或 Arch Linux 上使用机场订阅，桌面用户和纯命令行服务器分别该选什么方案？',
    directAnswer: '带图形界面的 Linux 桌面用户（GNOME / KDE）直接安装 **Clash Verge Linux 版（.deb / .rpm / AppImage）** 最省事；纯终端开发工作站或无桌面服务器则推荐使用 **sing-box** 或 **mihomo** 配合 \`systemd\` 服务运行，并通过混合端口或 TUN 模式为 Git、Docker、pip、apt 提供稳定代理。',
    extraSections: [
      {
        h2: '一、Linux 两大场景选型建议',
        body: `- **桌面端（Ubuntu / Arch / Fedora Desktop）**：Clash Verge 提供原生 Linux 安装包，界面和 Windows/Mac 完全一致，支持自动设置 GNOME/KDE 系统代理。
- **服务器 / 终端工作站**：推荐使用 [sing-box 客户端教程](/articles/sing-box-client-tutorial/) 中的无界面服务方案，内存占用极低，重启系统后自动拉起。`,
      },
      {
        h2: '二、Linux 终端与 Docker 代理速查',
        body: `开启本地混合代理端口（如 \`127.0.0.1:7897\`）后，可在 shell 中快速验证连通性：
\`\`\`bash
export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897
curl -I https://github.com
\`\`\`
若需让 Docker 拉取镜像走代理，请在 \`/etc/systemd/system/docker.service.d/http-proxy.conf\` 中为 Docker Daemon 配置 \`HTTP_PROXY\` 与 \`HTTPS_PROXY\` 后执行 \`systemctl daemon-reload && systemctl restart docker\`。`,
      },
    ],
    faq: [
      { q: '为什么在 Linux 桌面开了系统代理，终端里 git clone 还是超时？', a: 'Linux 桌面环境的「系统代理」通常只影响浏览器，不会自动注入到所有命令行进程。你需要为终端导出 http_proxy/https_proxy 环境变量，或在客户端开启 TUN 模式。' },
    ],
  },
  {
    slug: 'sing-box-client-tutorial',
    title: 'sing-box客户端教程：JSON配置结构、systemd守护与跨平台上手',
    seoTitle: 'sing-box客户端教程：Linux与多平台部署实操指南｜机场大观',
    description: '手把手讲解sing-box在Linux及移动端的安装验证、核心config.json结构解析、systemd常驻守护以及配置语法校验命令。',
    category: 'Linux客户端',
    primaryKeyword: 'sing-box客户端教程',
    tags: ['sing-box', 'Linux客户端', '配置教程'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4000,
    openingQuestion: '想在 Linux 机器或跨平台设备上稳定运行 sing-box，核心配置与日常排错命令有哪些？',
    directAnswer: 'sing-box 的核心工作流非常清爽：准备符合规范的 \`config.json\`（可由机场 sing-box 订阅直接拉取或转换生成）→ 执行 \`sing-box check -c config.json\` 校验语法 → 使用 \`systemctl enable --now sing-box\` 托管为后台常驻服务。',
    extraSections: [
      {
        h2: '一、三条最常用的 sing-box 运维命令',
        body: `\`\`\`bash
# 1. 查看版本与已编译特性
sing-box version

# 2. 启动前严格校验 JSON 配置文件语法
sing-box check -c /etc/sing-box/config.json

# 3. 实时查看 systemd 运行日志排错
journalctl -u sing-box -f --no-pager
\`\`\`
养成每次改完配置先跑 \`sing-box check\` 的习惯，可以在重启服务前立刻发现多余逗号或过期字段，避免服务中断。更多内核原理请读[sing-box 完整指南](/articles/sing-box-guide/)。`,
      },
    ],
    faq: [
      { q: 'sing-box 版本升级后旧配置报字段废弃警告怎么办？', a: 'sing-box 迭代较快，跨大版本升级前请查阅官方 Migration 文档或使用机场最新生成的 sing-box 订阅模板，确保字段与当前内核版本匹配。' },
    ],
  },
  // --- 5 Usage & Troubleshooting Topics ---
  {
    slug: 'subscription-import-guide',
    title: '机场订阅导入完整教程：一文搞定全平台订阅格式与导入方法',
    seoTitle: '机场订阅导入完整教程：Clash、V2Ray与小火箭导入步骤｜机场大观',
    description: '新手必读的机场订阅导入总览：彻底搞清Clash YAML、V2Ray Base64与sing-box JSON三种订阅格式的区别及五大平台导入步骤。',
    category: '使用与排障',
    primaryKeyword: '机场订阅导入',
    tags: ['机场订阅导入', '机场订阅', '使用教程'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4100,
    openingQuestion: '买完机场套餐后，官网面板里有一堆「一键导入」「复制 Clash 订阅」「复制通用订阅」，到底该点哪一个？',
    directAnswer: '核心原则只有一条**：客户端和订阅格式一一对应**。Clash Verge / Clash Meta / Stash 使用 **Clash 订阅（YAML）**；V2RayN / v2rayNG / Shadowrocket 使用 **通用订阅（Base64）**；原生 sing-box 使用 **sing-box 订阅（JSON）**。选对对应格式复制粘贴即可一次成功。',
    extraSections: [
      {
        h2: '一、全平台订阅格式速查表',
        body: `| 客户端名称 | 适用系统 | 应复制的订阅格式 | 专项教程 |
| :--- | :--- | :--- | :--- |
| **Clash Verge** | Windows / Mac / Linux | Clash 订阅（YAML） | [Clash 订阅导入教程](/articles/clash-subscription-import/) |
| **V2RayN / v2rayNG** | Windows / Android | 通用订阅（Base64） | [V2RayN 教程](/articles/v2rayn-tutorial/) / [v2rayNG 教程](/articles/v2rayng-tutorial/) |
| **Shadowrocket** | iOS (iPhone / iPad) | 通用订阅 / 扫码导入 | [小火箭订阅导入教程](/articles/shadowrocket-subscription-import/) |
| **Stash** | iOS / Mac | Clash 订阅（YAML） | [Stash 教程](/articles/stash-tutorial/) |
| **sing-box** | Linux / 全平台 | sing-box JSON 订阅 | [sing-box 教程](/articles/sing-box-client-tutorial/) |`,
      },
    ],
    faq: [
      { q: '为什么点官网的「一键导入」按钮没有反应？', a: '部分浏览器或系统未注册客户端的 URL Scheme 协议头，此时不必纠结一键导入，直接点「复制订阅链接」再手动粘贴到客户端订阅栏里，成功率几乎 100%。' },
    ],
  },
  {
    slug: 'clash-subscription-import',
    title: 'Clash订阅导入教程：手动粘贴、定时更新与YAML报错修复',
    seoTitle: 'Clash订阅导入教程：Clash Verge导入与自动更新配置｜机场大观',
    description: '专注Clash生态的订阅导入实操指南：演示手动粘贴URL、设置自动刷新周期，并排查常见YAML格式错误与代理超时。',
    category: '使用与排障',
    primaryKeyword: 'Clash订阅导入',
    tags: ['Clash订阅', 'Clash Verge', '订阅教程'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3600,
    openingQuestion: '在 Clash Verge 中导入机场订阅时，怎样设置才能既一次导入成功，又保证以后节点变动时自动刷新？',
    directAnswer: '在机场用户面板点击「复制 Clash 订阅链接」→ 打开 Clash Verge 左侧「订阅」→ 粘贴链接到顶部输入框并点击「导入」→ 选中新生成的配置卡片 → 右键「编辑信息」将自动更新间隔设置为 1440 分钟（24 小时），即可完成导入与长期自动维护。',
    extraSections: [
      {
        h2: '一、Clash 导入失败最常见的三个原因',
        body: `1. **格式不匹配**：误复制了 V2Ray Base64 链接导致 YAML 解析失败。
2. **订阅域名在本地被干扰**：可在官网面板寻找「备用订阅域名」，或暂时借用手机热点完成首次拉取。
3. **链接首尾带空格或换行**：粘贴后检查开头必须严格为 \`https://\`，不能夹杂中文说明文字。`,
      },
    ],
    faq: [
      { q: '每次导入新订阅后需要重新测速选节点吗？', a: '新导入后默认会选中配置里预设的首个或自动测速组，建议点一下延迟测试按钮确认当前地区节点响应正常。' },
    ],
  },
  {
    slug: 'shadowrocket-subscription-import',
    title: 'Shadowrocket订阅导入教程：扫码、手动粘贴与更新失败处理',
    seoTitle: 'Shadowrocket订阅导入教程：iPhone小火箭添加节点步骤｜机场大观',
    description: '详述iPhone/iPad上Shadowrocket（小火箭）通过扫描二维码或手动粘贴URL导入机场订阅的步骤，附节点为空排查法。',
    category: '使用与排障',
    primaryKeyword: 'Shadowrocket订阅导入',
    tags: ['Shadowrocket订阅', '小火箭订阅', 'iOS教程'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3600,
    openingQuestion: '在 iPhone 小火箭里导入机场订阅，扫码和手动复制链接哪种更稳妥？导入后列表为空怎么办？',
    directAnswer: '手动复制机场面板的「通用订阅 / 小火箭订阅」链接，在小火箭右上角点「+」→ 类型选「Subscribe」→ 粘贴到 URL 栏保存，是最不受网页弹窗拦截影响的稳妥方式；若导入后节点为空，先确认是否误复制了 Clash YAML 链接或套餐是否已过期。',
    extraSections: [
      {
        h2: '一、小火箭订阅更新优化设置',
        body: `进入小火箭底部「设置 → 订阅」：开启「打开时更新」并视需要打开「按延迟排序」，以后机场新增或替换节点时，只要打开一次 App 就能自动同步最新可用节点列表。`,
      },
    ],
    faq: [
      { q: '小火箭可以同时导入两家不同机场的订阅吗？', a: '完全可以。重复点击右上角「+」添加第二条 Subscribe 订阅并填写不同备注，首页会自动分组展示，方便主力与备用一键切换。' },
    ],
  },
  {
    slug: 'connection-failure-troubleshooting',
    title: '机场连接失败排查：节点全部超时、有信号上不了网的七步定位法',
    seoTitle: '机场连接失败排查：节点超时与无法上网完整修复清单｜机场大观',
    description: '按概率从高到低梳理机场节点连接失败的七大常见原因：系统时间偏差、内核版本过旧、订阅过期、DNS污染与代理冲突。',
    category: '使用与排障',
    primaryKeyword: '机场连接失败',
    tags: ['机场连接失败', '故障排查', '节点超时'],
    featured: false,
    readingMinutes: 10,
    targetChars: 4200,
    openingQuestion: '明明本地宽带能正常打开国内网站，但打开机场客户端后所有节点都超时（Timeout）或者网页一直转圈，该怎么一步步查？',
    directAnswer: '按照「1. 看套餐流量与到期日 → 2. 校准系统时间 → 3. 更新机场订阅 → 4. 检查客户端内核版本 → 5. 关闭重复代理/杀毒拦截 → 6. 切换测试不同地区节点 → 7. 核对官网维护公告」的七步顺序排查，90% 以上的连接故障都能在三分钟内精准定位。',
    extraSections: [
      {
        h2: '一、七步快速排障对照表',
        body: `| 排查步骤 | 典型故障现象 | 修复动作 |
| :--- | :--- | :--- |
| **1. 核对套餐状态** | 突然全部节点不可用 | 登录机场官网确认剩余流量 > 0 且未到期 |
| **2. 校准设备时间** | VMess 节点集体超时 | 打开系统「自动设置时间」并立即同步 |
| **3. 刷新订阅地址** | 节点停留在旧 IP | 在客户端点击更新订阅获取最新入口 |
| **4. 升级客户端内核** | 新协议节点无法握手 | 升级至 mihomo / sing-box 最新版 |
| **5. 排查代理冲突** | 浏览器报错 ERR_PROXY | 关掉浏览器多余代理插件与其他 VPN 软件 |
| **6. 切换网络验证** | 仅公司/校园 Wi-Fi 不通 | 切手机 4G/5G 热点交叉验证是否局域网封端口 |
| **7. 查阅官方公告** | 特定地区节点大面积维护 | 登录面板看运维公告或临时切备用机场 |`,
      },
    ],
    faq: [
      { q: '为什么家里 Wi-Fi 连不上机场，切手机 5G 流量却秒连？', a: '这通常说明机场节点本身是正常的，问题出在家庭路由器 DNS、光猫防火墙或本地宽带运营商对该入口 IP 的临时路由波动，可尝试重启路由器或切换其他入口节点。' },
    ],
  },
  {
    slug: 'subscription-failure-troubleshooting',
    title: '机场订阅失效排查：更新报错、403/404与节点空白修复指南',
    seoTitle: '机场订阅失效排查：订阅链接无法更新与重置方法｜机场大观',
    description: '针对机场订阅链接更新失败、提示403/404/Timeout或导入后节点空白的问题，提供从格式核对到备用域名与重置订阅的完整方案。',
    category: '使用与排障',
    primaryKeyword: '机场订阅失效',
    tags: ['机场订阅失效', '订阅更新失败', '故障排查'],
    featured: false,
    readingMinutes: 9,
    targetChars: 3900,
    openingQuestion: '客户端点击「更新订阅」时提示请求超时、HTTP 403/404 或解析失败，是机场跑路了还是本地设置出了问题？',
    directAnswer: '订阅更新失败绝大多数时候并不是服务中断，而是以下四种常见原因：第一，订阅拉取域名在当前本地网络直连受阻；第二，你在官网误触了「重置订阅链接」导致旧 URL 作废；第三，订阅格式与客户端不匹配；第四，套餐已过期或被触发异常分享保护。',
    extraSections: [
      {
        h2: '一、按报错类型对症修复',
        body: `- **Timeout / Connection Reset（连接超时）**：开启客户端已有可用节点后再点击「通过代理更新订阅」，或切换手机流量热点更新，亦可在官网查看是否发布了最新备用订阅域名。
- **HTTP 403 / 404 / Token Invalid**：说明旧订阅令牌已失效（常见于套餐到期或重置过订阅），重新登录机场官网面板复制全新订阅地址覆盖导入即可。
- **解析错误 / 节点为空**：核对是否将 Clash 链接填入了 V2RayN/小火箭，或反之。`,
      },
    ],
    faq: [
      { q: '重置机场订阅链接会清空我的剩余流量吗？', a: '不会。重置订阅只会作废旧的订阅地址并生成新的随机令牌 URL，你的套餐有效期和剩余流量不受任何影响。' },
    ],
  },
];
