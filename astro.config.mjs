import { defineConfig } from 'astro/config';

// Astro 核心配置：默认纯静态输出（dist/），可直接免费部署到 Cloudflare Pages / Vercel / Netlify
export default defineConfig({
  site: 'https://margin.chrisqulab.com',
  output: 'static',
});
