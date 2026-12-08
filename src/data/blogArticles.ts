import {blogArticlesPart1, type BlogArticle} from './blogArticlesPart1';
import {blogArticlesPart2} from './blogArticlesPart2';

export type {BlogArticle, ArticleSection, ArticleFaq} from './blogArticlesPart1';

export const BLOG_ARTICLES: BlogArticle[] = [
  ...blogArticlesPart1,
  ...blogArticlesPart2,
];

export function countArticleWords(article: BlogArticle): number {
  const parts: string[] = [
    article.title,
    article.excerpt,
    ...article.introduction,
    ...article.conclusion,
  ];

  for (const section of article.sections) {
    parts.push(section.heading);
    parts.push(...section.paragraphs);
    if (section.bullets) {
      parts.push(...section.bullets);
    }
    if (section.subsections) {
      for (const sub of section.subsections) {
        parts.push(sub.subheading);
        parts.push(...sub.paragraphs);
        if (sub.bullets) {
          parts.push(...sub.bullets);
        }
      }
    }
  }

  for (const faq of article.faqs) {
    parts.push(faq.question, faq.answer);
  }

  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
