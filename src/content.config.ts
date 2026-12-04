import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 杂志文章内容集合规范：以后自动化脚本只需向 src/content/articles/ 写入符合此 Frontmatter 的 .md 文件即可自动上线
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.enum(['Markets & Capital', 'Investigations', 'The Margin', 'AI & Silicon', 'Briefings']),
    issue: z.string().default('Issue 01'),
    pubDate: z.string(),
    readTime: z.string(),
    author: z.string().default('Margin & Myth Editorial'),
    featured: z.boolean().default(false),
    coverChartType: z.enum(['openai', 'nvidia', 'china_ai', 'none']).default('none'),
    // 专属通俗插画/封面图路径（如 /images/articles/<slug>.jpg），优先于预设图表展示
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    keyFigures: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          note: z.string(),
        })
      )
      .default([]),
    sources: z.array(z.string()).default([]),
    // GEO 可选增强字段：首屏可摘录结论盒与结构化高频问答（向后兼容旧文章）
    summary: z.string().optional(),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { articles };
