import type { BlogPost } from './blogTypes';
import { BLOG_POSTS_PART_1 } from './blogPostsPart1';
import { BLOG_POSTS_PART_2 } from './blogPostsPart2';

export type { BlogPost, BlogSection } from './blogTypes';

export const BLOG_POSTS: BlogPost[] = [
  ...BLOG_POSTS_PART_1,
  ...BLOG_POSTS_PART_2,
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
