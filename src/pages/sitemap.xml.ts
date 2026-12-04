import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 动态生成全站 XML Sitemap，确保每次发新稿自动同步最新 URL 与更新时间
export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://margin.chrisqulab.com').replace(/\/$/, '');
  const articles = await getCollection('articles');
  const sorted = [...articles].sort((a, b) => b.data.pubDate.localeCompare(a.data.pubDate));
  const latestDate = sorted[0]?.data.pubDate || new Date().toISOString().slice(0, 10);

  const staticPages = [
    { loc: `${baseUrl}/`, lastmod: latestDate, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/markets`, lastmod: latestDate, changefreq: 'daily', priority: '0.9' },
    { loc: `${baseUrl}/about`, lastmod: latestDate, changefreq: 'monthly', priority: '0.6' },
  ];

  const articleUrls = sorted.map((a) => ({
    loc: `${baseUrl}/articles/${a.id}`,
    lastmod: a.data.pubDate,
    changefreq: 'monthly',
    priority: '0.9',
  }));

  const entries = [...staticPages, ...articleUrls]
    .map(
      (item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
