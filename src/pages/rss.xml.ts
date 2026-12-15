import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles')).sort((a, b) =>
    b.data.updatedAt.localeCompare(a.data.updatedAt)
  );
  return rss({
    title: '机场大观｜bigairport.blog',
    description: '2026–2027年机场推荐、梯子推荐、品牌评测、线路图鉴与全平台客户端指南。',
    site: context.site || 'https://bigairport.blog',
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.slug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
