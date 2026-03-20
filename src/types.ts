export type Category = 'Entertainment' | 'Lifestyle' | 'Gaming' | 'Casino' | 'Business' | 'Travel';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  image: string;
  author: string;
  date: string;
  readTime: string;
  sponsored?: boolean;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
