import { NewsArticle } from '@/types/news';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const NEWS_FILE = path.join(DATA_DIR, 'news.json');

export async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

export async function loadNews(): Promise<NewsArticle[]> {
  try {
    await ensureDataDir();
    const data = await fs.readFile(NEWS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // Return empty array if file doesn't exist
    return [];
  }
}

export async function saveNews(articles: NewsArticle[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(NEWS_FILE, JSON.stringify(articles, null, 2), 'utf-8');
}

export async function addNews(newArticles: NewsArticle[]): Promise<void> {
  const existing = await loadNews();
  const existingIds = new Set(existing.map(a => a.id));

  const uniqueNew = newArticles.filter(a => !existingIds.has(a.id));
  const combined = [...uniqueNew, ...existing].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  await saveNews(combined);
}
