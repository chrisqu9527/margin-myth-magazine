# 云主机供稿规范：Grok 股票市场信号 → Margin & Myth（`Markets & Capital` 栏目）

本文档用于打通 `x-invest-radar`（云主机 Grok 采集的美股/中概/宏观/大宗异动信号）与 `margin.chrisqulab.com`（英文深度商业与市场调查站），解决近期站内内容过度偏向 AI/硬科技、缺少股票与投资深度内容的问题。

---

## 一、硬性发稿频率与选题配额（提量 + 纠偏规则）

- **目标日更频率**：**每天 3 批 × 2 篇 = 6 篇/天**（推荐北京时间 **08:30 美股盘后 / 13:30 亚太与中概 / 21:30 美股盘前** 各跑 1 批，与 `x-invest-radar` 的早中晚 Grok 采集节奏对齐）。
- **每批配额**：每次批量 2 篇中，**至少 1 篇** 必须是 `category: "Markets & Capital"`（全天至少 3 篇投资/财报/资本市场文章）；**至多 1 篇** 来自 `AI & Silicon` / `Investigations` / `The Margin` / `Briefings`。
- **防偏科上限**：`AI & Silicon` 占全周总发稿量的比例上限控制在 **≤ 25% ~ 30%**。
- **头版置顶规则**：每批 2 篇中，优先将更具广度与投资含金量的 `Markets & Capital` 或深度调查设为 `featured: true`（决定首页左侧 Cover Story）。

---

## 二、从 Grok 雷达筛选高价值信号的门槛

从 `x-invest-radar` 的 D1 `signals` 表（或云主机 `grok_collector.py` 每日落盘 JSON）中挑选候选信号时，仅保留同时满足以下条件的条目：

1. **信号强度**：`score >= 4`（4~5 星高确信异动）。
2. **信源层级**：`source_tier` 为 `T1`（一线产业链/分析师/机构）或 `T2`（垂直大V/财经媒体），排除纯情绪喊单的 `T3`。
3. **市场范围**：优先 `US_STOCK`（美股财报/估值重定价/资本开支）、`MACRO`（美联储/美债/汇率/大宗商品）、`CN_ASSET`（外资视角中概与港股定价）、`POLYMARKET`（赔率与市场预期背离）。
4. **可核验性（硬红线）**：Grok 抓到的 X 线索只能作为**选题触发器**，正式写成英文长文前，**必须通过公开一手信源二次核验**（SEC 10-K/10-Q/8-K/13F、公司财报新闻稿、Bloomberg/FT/WSJ/CNBC/Reuters 公开报道或交易所数据），严禁只凭单条推文成稿。

---

## 三、英文投资稿写作与合规标准

- **风格定位**：《The Economist》/《FT Weekend》/《Grant's Interest Rate Observer》式的克制财务侦探口吻，围绕「**市场叙事（Myth） vs. 财报与现金流账本（Margin）**」展开。
- **字数与结构**：1,800 ~ 2,500 英文词，包含：
  1. 市场异动与反常识核心张力（为什么股价/利率/估值和主流叙事背离）；
  2. 拆解硬数据与资产负债表/盈利模型（引用具体代码、毛利率、自由现金流、资本开支或估值倍数）；
  3. 正反论证（Steelman Counter-Argument：多空双方最有说服力的逻辑）；
  4. 下一步验证锚点（对齐 `signals.verify_anchor`：未来 1~3 个月盯哪几个财报/宏观指标确认或证伪）。
- **合规声明**：文章结尾保留克制声明（*For informational and research purposes only; not investment advice.*），不做具体买卖点位喊单。

---

## 四、标准 Frontmatter 模板（确保通过 Astro 严格校验）

保存到 `src/content/articles/<slug>.md`：

```yaml
---
title: "The $XX Billion Valuation Gap: Why Wall Street Mispriced ..."
subtitle: "One-sentence analytical dek explaining the capital loop or earnings divergence."
category: "Markets & Capital"
issue: "Issue 01"
pubDate: "YYYY-MM-DD"
readTime: "8 min read"
author: "Margin & Myth Editorial"
featured: true
coverImage: "/images/articles/<slug>.jpg"
coverAlt: "Editorial illustration describing ..."
keyFigures:
  - label: "METRIC 1"
    value: "$14.2B"
    note: "Short verifiable context"
  - label: "METRIC 2"
    value: "28.4%"
    note: "Short verifiable context"
  - label: "METRIC 3"
    value: "14.5x"
    note: "Forward multiple vs. peer median"
sources:
  - "Company Q3 2026 Form 10-Q / Earnings Release (SEC EDGAR)"
  - "Bloomberg / Financial Times / Reuters (Date)"
summary: "2-3 sentence executive takeaway for GEO answer capsule."
faq:
  - q: "What triggered the recent repricing?"
    a: "Concise data-backed answer."
---
```

---

## 五、自动发布链路

云主机将文章 `.md`、配图 `/public/images/articles/<slug>.jpg` 及核查底稿 `editorial_notes/<slug>-fact-sheet.md` 提交到 `draft/YYYY-MM-DD-markets-<slug>` 分支并发起 PR 后：

1. GitHub Actions（`.github/workflows/auto-publish.yml`）自动执行 `npm run build` 校验 Frontmatter；
2. 体检通过后自动 `--squash` 合并至 `main` 并删掉草稿分支；
3. 同一个 Actions 任务立即执行 `wrangler deploy`，**35~50 秒内直接上线**，文章会同步出现在：
   - 首页头版（若 `featured: true` 则置顶为 Cover Story）
   - 首页专属 **`Markets & Capital`** 版块
   - 独立频道页 **`https://margin.chrisqulab.com/markets`**
   - 全站 `/rss.xml`、`/sitemap.xml` 与 `/llms.txt`
