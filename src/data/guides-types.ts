export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
  tip?: string;
}

export interface GuideArticle {
  slug: string;
  image: string;
  imageAlt: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  readingTimeMin: number;
  updatedAt: string;
  intro: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  relatedLinks: Array<{ label: string; href: string }>;
}
