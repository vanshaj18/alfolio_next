export interface Post {
  slug: string;
  title: string;
  date: string;
  description?: string;
  content: string;
  tags?: string[];
  categories?: string[];
  author?: string;
  meta?: string;
  comments?: boolean;
  layout?: string;
}

export interface News {
  slug: string;
  title: string;
  date: string;
  content: string;
  inline?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  img?: string;
  redirect?: string;
  github?: string;
  github_stars?: string;
  importance?: number;
  category?: string;
}

export interface Publication {
  key: string;
  title: string;
  author: string[];
  year: number;
  journal?: string;
  booktitle?: string;
  abstract?: string;
  pdf?: string;
  html?: string;
  arxiv?: string;
  code?: string;
  bibtex?: string;
  bibtex_show?: boolean;
  abbr?: string;
  type?: string;
}

export interface Page {
  slug: string;
  title: string;
  description?: string;
  content: string;
  nav?: boolean;
  permalink?: string;
  profile?: {
    align?: "left" | "right";
    image?: string;
    address?: string;
  };
  news?: boolean;
  selected_papers?: boolean;
  social?: boolean;
  subtitle?: string;
}
