import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      '核心指南',
      '品牌评测',
      '线路图鉴',
      'IP图鉴',
      '协议百科',
      'Windows客户端',
      'Mac客户端',
      'Android客户端',
      'iOS客户端',
      'Linux客户端',
      '使用与排障',
    ]),
    tags: z.array(z.string()).default([]),
    primaryKeyword: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number().default(12),
    featured: z.boolean().default(false),
    brandSlug: z.string().optional(),
    coverTone: z.enum(['coral', 'gray', 'pearl', 'deep']).default('coral'),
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
