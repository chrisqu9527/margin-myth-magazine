import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 转义 XML 特殊字符
function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// 零依赖生成标准 RSS 2.0 订阅源，供新闻聚合器与 AI 情报抓取
export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://margin.chrisqulab.com').replace(/\/$/, '');
  const articles = await getCollection('articles');
  const sorted = [...articles].sort((a, b) => b.data.pubDate.localeCompare(a.data.pubDate));

  const itemsXml = sorted
    .map((article) => {
      const link = `${baseUrl}/articles/${article.id}`;
      const pubDateRfc = new Date(`${article.data.pubDate}T08:00:00Z`).toUTCString();
      const desc = article.data.summary || article.data.subtitle;
      return `    <item>
      <title>${escapeXml(article.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDateRfc}</pubDate>
      <category>${escapeXml(article.data.category)}</category>
      <description>${escapeXml(desc)}</description>
    </item>`;
    })
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Margin &amp; Myth</title>
    <link>${baseUrl}</link>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Independent business investigations, financial forensics, and market narratives.</description>
    <language>en-us</language>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
