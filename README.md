# Margin & Myth — 独立英文商业调查杂志（Astro 静态站点）

这是一套专为“自动内容工厂 + 线上数字杂志”设计的独立站模板，复刻《The Economist》《FT Weekend》《Monocle》的克制编辑部质感。

## 日常自动化发文方式（极简）
只需要往 `src/content/articles/` 目录里放入一篇带标准 Frontmatter 的 `.md` 文章并推送到 GitHub，接入 Cloudflare Pages / Vercel / Netlify 后 **30 秒自动编译上线**，服务器成本为 `$0`。

## 本地运行与构建
```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 生成纯静态文件到 dist/
```
