export type Locale = "ta" | "en" | "si";

export type CategorySlug =
  | "sri-lanka"
  | "world"
  | "cinema"
  | "sports"
  | "politics"
  | "business"
  | "technology"
  | "education"
  | "health";

export type LocalizedText = Record<Locale, string>;

export type Article = {
  id: string;
  title: LocalizedText;
  slug: string;
  description: LocalizedText;
  content: LocalizedText;
  category: CategorySlug;
  tags: string[];
  image: string;
  publishDate: string;
  author: string;
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
  breaking: boolean;
  trending: boolean;
  video?: boolean;
};

export type Category = {
  slug: CategorySlug;
  label: LocalizedText;
  description: LocalizedText;
};

export type NewsComment = {
  id: string;
  articleId: string;
  parentId?: string;
  userName: string;
  avatar: string;
  text: string;
  timestamp: string;
  likes: number;
  hidden?: boolean;
  approved?: boolean;
  reported?: boolean;
};
