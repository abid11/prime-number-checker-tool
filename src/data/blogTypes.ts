export interface BlogSection {
  heading: string;
  paragraphs: string[];
  tips?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  sections: BlogSection[];
  relatedSlugs: string[];
}
