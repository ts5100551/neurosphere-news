import { NextRequest, NextResponse } from 'next/server';
import { loadNews } from '@/lib/storage';
import { NewsCategory } from '@/types/news';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category') as NewsCategory | null;
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '50');

    let articles = await loadNews();

    // Filter by category
    if (category && category !== 'all') {
      articles = articles.filter(article => article.category === category);
    }

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      articles = articles.filter(
        article =>
          article.title.toLowerCase().includes(searchLower) ||
          article.summary.toLowerCase().includes(searchLower) ||
          article.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Limit results
    articles = articles.slice(0, limit);

    return NextResponse.json({
      success: true,
      count: articles.length,
      articles,
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch news' },
      { status: 500 }
    );
  }
}
