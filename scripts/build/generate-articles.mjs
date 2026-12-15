import fs from 'node:fs';
import path from 'node:path';
import { coreAndBrandSpecs } from './specs-core-and-brands.mjs';
import { routeIpProtocolSpecs } from './specs-routes-ip-protocols.mjs';
import { clientAndGuideSpecs } from './specs-clients-and-guides.mjs';
import { buildDeepEnrichment } from './deep-modules.mjs';
import { brandRankingProfiles } from './humanized-reviews.mjs';
import { buildHumanizedLongform } from './humanized-10k.mjs';

const outDir = path.resolve('src/content/articles');
fs.mkdirSync(outDir, { recursive: true });

const allSpecs = [
  ...coreAndBrandSpecs,
  ...routeIpProtocolSpecs,
  ...clientAndGuideSpecs,
];

function countNonWs(text) {
  return text.replace(/\s+/g, '').length;
}

function yamlEscape(str) {
  return `"${String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

// Humanized, de-AI-ified extra chapters for 10k keyword articles if a short-spec article needs one more real-world chapter
function buildExtraHumanChapter(spec) {
  const kw = spec.primaryKeyword;
  return {
    h2: `给不同预算与设备用户的落地路线图（围绕「${kw}」实操版）`,
    body: `很多读者看完长文后还是会问：「道理我都懂了，你直接告诉我，像我这种情况今天晚上回去该怎么一步步落地？」下面按四类最常见的真实生活场景，把从选套餐、用优惠码到装客户端的完整路径直接列出来，照着做就行：

### 场景 A：大学生 / 轻量查资料党（预算严格控制在 100 元/年以内）
- **套餐选法**：直接看排第 1 位的[光年梯](/airports/guangnianti/) 89 元/年限时年付小包（每月 50G 重置，优惠码 \`GNT80\`）；如果平时偶尔会刷刷高清教程、怕 50G 不够，多加 7 块钱上排第 2 位的[极连云](/airports/jilianyun/) 96 元/年限时年付（每月 60G 重置，优惠码 \`JLY888\`）。
- **设备搭配**：笔记本装 [Clash Verge](/articles/clash-verge-tutorial/)，安卓手机装 [v2rayNG](/articles/v2rayng-tutorial/)，iPhone 装 [Shadowrocket](/articles/shadowrocket-tutorial/)。
- **省流秘诀**：千万锁死「规则模式」，看 B 站、刷微信、下国内网盘全走直连，50G–60G 一个月根本用不完。

### 场景 B：不想绑年付的新手 / 上班族（预算 15–35 元/月）
- **套餐选法**：头一个月想花最少的钱测自家电信/联通/移动宽带晚高峰稳不稳，先在排第 3 位的[快狸](/airports/kuaili/)（15元/50G，\`kl888\`）、第 4 位的[速界](/airports/sujie/)（15元/50G，\`sujie888\`）或第 6 位的[可信云](/airports/kexinyun/)（15元/60G，\`kxy80\`）里挑一家试水。摸清本地表现后，日常主力看这几个甜点档：光年梯 18 元/120G、可信云 25 元/150G、速界极速版 25 元/130G、边缘节点 25 元/100G（\`xk808\`），或者直接上快狸 35 元/250G 灵狸档。
- **使用习惯**：电脑开机自动静默启动客户端，订阅设置 24 小时自动刷新，平时几乎零维护成本。

### 场景 C：开发者 / 跨国远程办公 / 重度视频与家庭多设备（预算 50–200 元/月）
- **套餐选法**：月耗在 500G 到 1T 的区间，第 2 名[极连云](/airports/jilianyun/) 60 元/500G 与 122 元/1T 的折前单价优势非常明显；如果家里多台设备同时跑 4K 视频和大型镜像同步、单月需要突破 1T 上限，第 6 名[可信云](/airports/kexinyun/) 200 元/1.2T 旗舰版是目前六家核验品牌里唯一能兜住的档位。
- **冗余防断档**：强烈建议再顺手配一条极连云 399 元/600G 用完为止的不限时包，或者光年梯 89 元年付小包塞在客户端备用分组里。主力线路偶尔晚高峰抖动或机房维护时，点两下鼠标切过去继续开会写代码，完全不耽误正事。

### 场景 D：Linux 极客 / Mac 开发机多环境用户
- **客户端方案**：Mac 用户可在 [Clash Verge](/articles/mac-airport-clients/) 与 [Stash](/articles/stash-tutorial/) 之间按偏好二选一；Ubuntu/Debian/Arch 桌面端用 Clash Verge Linux 版，无界面服务器或工作站直接上 [sing-box](/articles/sing-box-client-tutorial/) 配合 \`systemd\` 托管。
- **终端避坑**：记住浏览器系统代理不会自动接管 \`git\`、\`curl\`、\`pip\`、\`npm\` 和 Docker，需要命令行走代理时要么开启 TUN 虚拟网卡，要么为当前终端导出局部 \`https_proxy\` 环境变量，并用 \`curl -I\` 实测连通性。`,
  };
}

let totalChars = 0;
const reviewRows = [];
const keywordRows = [];

for (const spec of allSpecs) {
  const isBrandReview = spec.category === '品牌评测' && brandRankingProfiles[spec.slug];
  const sections = [];

  if (isBrandReview) {
    const profile = brandRankingProfiles[spec.slug];
    sections.push(
      `## 先说结论：${profile.name}排在第 ${profile.rank} 位，值不值得入手？\n\n> **大家最关心的问题**：${spec.openingQuestion}\n\n**一句话实话**：${spec.directAnswer}\n\n- **综合推荐排名**：第 ${profile.rank} 位（2026–2027 排序：1. 光年梯 → 2. 极连云 → 3. 快狸 → 4. 速界 → 5. 边缘节点 → 6. 可信云）\n- **官方核验跳转入口**：[${profile.name}官网注册入口](${profile.url})\n- **专属优惠码**：\`${profile.code}\`（下方标价均为打折前原价，结算页输入核对折后实付）`
    );
    sections.push(`## ${profile.headline}\n\n${profile.whyRank}`);
    for (const s of spec.extraSections) {
      sections.push(`## ${s.h2}\n\n${s.body}`);
    }
    sections.push(`## 和排在前后几家直接比：差在哪儿、怎么二选一？\n\n${profile.comparePeers}`);
    sections.push(`## 说点掏心窝的实话：短板、核验边界与避坑建议\n\n${profile.realTalk}`);

    // Add concise, human-toned deep enrichment to bring every brand review cleanly into ~5,000-5,800 chars
    const enriched = buildDeepEnrichment(spec);
    for (const mod of enriched) {
      sections.push(`## ${mod.h2}\n\n${mod.body}`);
    }
    sections.push(`## 下单后怎么测才不踩坑？${profile.name}首周实用验收清单

买完 ${profile.name}（别忘了在结算页填专属优惠码 \`${profile.code}\` 核对折后价）之后，别急着一口气把全家人设备全连上或者直接续一年，花一个星期走完下面这四步小测试，你心里马上就有谱了：

1. **先把订阅导入还在活跃更新的客户端**：Windows / Mac / Linux 优先上 [Clash Verge](/articles/clash-verge-tutorial/)（mihomo 内核）或 [V2RayN](/articles/v2rayn-tutorial/)；安卓手机直接用 [v2rayNG](/articles/v2rayng-tutorial/)；iPhone 和 iPad 用 [Shadowrocket 小火箭](/articles/shadowrocket-tutorial/) 或 [Stash](/articles/stash-tutorial/)。记住 Clash 格式（YAML）和通用格式（Base64）别混填，导入完立刻把自动更新周期设为 24 小时。
2. **锁死「规则模式（Rule / 配置）」，顺手验证国内直连**：很多新手刚连上就吐槽流量掉得飞快，一查八成是误开了全局代理（Global）。切到规则模式后，随便点开一个国内视频 App 或测速站确认直连速度没变慢，这样你在 ${profile.name} 买的每一 GB 流量才会真正花在海外网站上。
3. **挑工作日晚间 20:30–22:30 连续试三天**：白天凌晨测速谁都快，晚高峰才是试金石。分别在家里宽带（电信/联通/移动）和手机 5G 网络下，打开你最常看的海外技术文档、资讯站点和 1080P/4K 视频，拖动进度条看看缓冲够不够干脆，有需要的话顺便挂 15 分钟 SSH 或语音会议看看会不会突然断流。
4. **回看官网面板流量扣减与节点倍率**：用满三天后登录 ${profile.name} 官网用户面板，核对已用流量和自己实际使用习惯是不是对得上，顺便看看不同地区节点有没有标注特殊倍率（例如 1.5x / 2x），避开不必要的高倍率消耗。

如果你按这四步测下来觉得家里宽带跑得顺、日常查资料和看视频都不转圈，那就放心按自己的月均消耗选最划算的档位续费；要是测完觉得某一项不太契合你的宽带习惯，随时点开我们的[六家机场横向对比工具](/compare/)换一家同价位档位继续对比，开源客户端换条订阅链接只需要十秒钟。`);
    sections.push(`## 站内延伸入口与核验记录\n\n- **关联档案与对比**：[${profile.name}品牌档案页](/airports/${spec.brandSlug}/) ｜ [六家机场横向对比工具](/compare/) ｜ [2026–2027年机场推荐完整指南](/articles/airport-recommend-2026-2027/) ｜ [2027机场排行榜](/ranking/)\n- **配套客户端教程**：[Windows Clash Verge 教程](/articles/clash-verge-tutorial/) ｜ [iPhone Shadowrocket 教程](/articles/shadowrocket-tutorial/) ｜ [安卓 v2rayNG 教程](/articles/v2rayng-tutorial/) ｜ [连接失败排查](/articles/connection-failure-troubleshooting/)\n- **核验与更新日期**：2026-12-16（套餐价格、优惠码与跳转入口已逐项复核，未证实的底层线路与 IP 属性保持待核验）。`);
  } else {
    // All 45 keyword articles -> target ~10,000 chars each, humanized & de-AI-ified!
    sections.push(
      `## 先给直白答案：关于「${spec.primaryKeyword}」你最需要搞懂的事\n\n> **核心问题**：${spec.openingQuestion}\n\n**直白结论**：${spec.directAnswer}`
    );
    for (const s of spec.extraSections) {
      sections.push(`## ${s.h2}\n\n${s.body}`);
    }

    const enriched = buildDeepEnrichment(spec);
    for (const mod of enriched) {
      sections.push(`## ${mod.h2}\n\n${mod.body}`);
    }

    const humanized = buildHumanizedLongform(spec);
    for (const mod of humanized) {
      sections.push(`## ${mod.h2}\n\n${mod.body}`);
    }

    // Ensure every single one of the 45 keyword articles lands cleanly around ~10,000 chars (9,500–11,500)
    const currentLen = countNonWs(sections.join('\n\n'));
    if (currentLen < 9400) {
      const extra = buildExtraHumanChapter(spec);
      sections.push(`## ${extra.h2}\n\n${extra.body}`);
    }

    sections.push(`## 站内关联阅读与核验说明\n\n- **六大品牌深度评测（按排名顺序）**：[第1名 光年梯评测](/articles/review-guangnianti/) ｜ [第2名 极连云评测](/articles/review-jilianyun/) ｜ [第3名 快狸评测](/articles/review-kuaili/) ｜ [第4名 速界评测](/articles/review-sujie/) ｜ [第5名 边缘节点评测](/articles/review-bianyuan-jiedian/) ｜ [第6名 可信云评测](/articles/review-kexinyun/)\n- **核心专题与工具**：[2026–2027年机场推荐](/recommend/) ｜ [2026–2027年梯子推荐](/tizi/) ｜ [品牌对比工具](/compare/) ｜ [动态线路地图](/routes/) ｜ [IP类型图鉴](/ip-types/) ｜ [协议百科](/protocols/) ｜ [全平台客户端中心](/clients/) ｜ [故障排查与FAQ](/faq/)\n- **更新记录**：本文最后核验修订于 **2026-12-16**。所有品牌标价均为打折前原价，未核验的底层线路、协议清单与 IP 属性均保持「待核验」，不虚构测速结果。`);
  }

  // Final cleanup pass: ensure no CJK colon immediately precedes closing **
  const bodyMd = (sections.join('\n\n') + '\n').replace(/：\*\*/g, '**：');
  const charCount = countNonWs(bodyMd);
  totalChars += charCount;

  const readingMinutes = Math.max(8, Math.round(charCount / 450));
  const faqYaml = spec.faq
    .map((f) => `  - q: ${yamlEscape(f.q)}\n    a: ${yamlEscape(f.a)}`)
    .join('\n');

  const frontmatter = [
    '---',
    `title: ${yamlEscape(spec.title)}`,
    spec.seoTitle ? `seoTitle: ${yamlEscape(spec.seoTitle)}` : null,
    `description: ${yamlEscape(spec.description)}`,
    `category: ${yamlEscape(spec.category)}`,
    `tags: [${spec.tags.map(yamlEscape).join(', ')}]`,
    `primaryKeyword: ${yamlEscape(spec.primaryKeyword)}`,
    `publishedAt: "2026-12-15"`,
    `updatedAt: "2026-12-16"`,
    `readingMinutes: ${readingMinutes}`,
    `featured: ${Boolean(spec.featured)}`,
    spec.brandSlug ? `brandSlug: ${yamlEscape(spec.brandSlug)}` : null,
    `coverTone: "coral"`,
    'faq:',
    faqYaml,
    '---',
    '',
  ]
    .filter((line) => line !== null)
    .join('\n');

  fs.writeFileSync(path.join(outDir, `${spec.slug}.md`), frontmatter + bodyMd, 'utf8');

  if (isBrandReview) reviewRows.push({ slug: spec.slug, chars: charCount });
  else keywordRows.push({ slug: spec.slug, category: spec.category, chars: charCount });
}

const minReview = Math.min(...reviewRows.map((r) => r.chars));
const maxReview = Math.max(...reviewRows.map((r) => r.chars));
const minKw = Math.min(...keywordRows.map((r) => r.chars));
const maxKw = Math.max(...keywordRows.map((r) => r.chars));

console.log(`Generated ${allSpecs.length} articles. Total non-whitespace characters: ${totalChars.toLocaleString()}`);
console.log(`6 Brand Reviews range:   ${minReview.toLocaleString()} – ${maxReview.toLocaleString()} chars`);
console.log(`45 Keyword Articles range: ${minKw.toLocaleString()} – ${maxKw.toLocaleString()} chars`);
console.table(reviewRows);
