export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content?: string;
  url: string;
  source: string;
  author?: string;
  publishedAt: string;
  imageUrl?: string;
  category: NewsCategory;
  tags: string[];
  aiRelevance: number; // 0-100 score
}

export type NewsCategory =
  | 'llm'
  | 'computer-vision'
  | 'robotics'
  | 'ml-research'
  | 'industry'
  | 'ethics'
  | 'policy'
  | 'startup'
  | 'general';

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  rssUrl?: string;
  selectors?: {
    title?: string;
    content?: string;
    date?: string;
    author?: string;
  };
}

export const NEWS_CATEGORIES: { value: NewsCategory; label: string; labelZh: string }[] = [
  { value: 'llm', label: 'Large Language Models', labelZh: '大型語言模型' },
  { value: 'computer-vision', label: 'Computer Vision', labelZh: '計算機視覺' },
  { value: 'robotics', label: 'Robotics', labelZh: '機器人' },
  { value: 'ml-research', label: 'ML Research', labelZh: '機器學習研究' },
  { value: 'industry', label: 'Industry News', labelZh: '產業新聞' },
  { value: 'ethics', label: 'AI Ethics', labelZh: 'AI倫理' },
  { value: 'policy', label: 'Policy & Regulation', labelZh: '政策法規' },
  { value: 'startup', label: 'Startups', labelZh: '新創公司' },
  { value: 'general', label: 'General AI', labelZh: '通用AI' },
];
