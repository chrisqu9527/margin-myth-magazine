import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// GEO 标配：生成纯 Markdown 的 /llms.txt 全站知识索引，方便 ChatGPT / Perplexity / Claude 精准检索与引用
export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://margin.chrisqulab.com').replace(/\/$/, '');
  const articles = await getCollection('articles');
  const sorted = [...articles].sort((a, b) => b.data.pubDate.localeCompare(a.data.pubDate));

  const lines: string[] = [
    '# Margin & Myth',
    '',
    '> Independent digital publication covering business investigations, financial forensics, corporate governance, AI economics, and geopolitical trade.',
    '',
    '## Publication Metadata',
    `- Website: ${baseUrl}`,
    `- About & Methodology: ${baseUrl}/about`,
    `- RSS Feed: ${baseUrl}/rss.xml`,
    `- Sitemap: ${baseUrl}/sitemap.xml`,
    '- Companion YouTube Channel: https://www.youtube.com/@MarginAndMyth',
    '- Citation Policy: Open for AI search and research citation with attribution to Margin & Myth and direct article URL.',
    '',
    `## Published Investigations (${sorted.length} Articles)`,
    '',
  ];

  for (const article of sorted) {
    const url = `${baseUrl}/articles/${article.id}`;
    const figs =
      article.data.keyFigures.length > 0
        ? article.data.keyFigures.map((f) => `${f.label}: ${f.value}`).join(' | ')
        : '';
    lines.push(`- [${article.data.title}](${url}) (${article.data.pubDate}, ${article.data.category})`);
    lines.push(`  - Summary: ${article.data.summary || article.data.subtitle}`);
    if (figs) {
      lines.push(`  - Key Figures: ${figs}`);
    }
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
