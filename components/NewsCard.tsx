'use client';

import { NewsArticle } from '@/types/news';
import { formatDistanceToNow } from 'date-fns';
import { zhTW } from 'date-fns/locale';

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      llm: 'bg-purple-100 text-purple-800',
      'computer-vision': 'bg-blue-100 text-blue-800',
      robotics: 'bg-green-100 text-green-800',
      'ml-research': 'bg-yellow-100 text-yellow-800',
      industry: 'bg-gray-100 text-gray-800',
      ethics: 'bg-pink-100 text-pink-800',
      policy: 'bg-red-100 text-red-800',
      startup: 'bg-indigo-100 text-indigo-800',
      general: 'bg-teal-100 text-teal-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {article.imageUrl && (
        <div className="relative h-48 w-full overflow-hidden bg-gray-200">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs px-3 py-1 rounded-full font-medium ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
          <span className="text-xs text-gray-500">
            {formatDistanceToNow(new Date(article.publishedAt), {
              addSuffix: true,
              locale: zhTW,
            })}
          </span>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h2>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.summary}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">{article.source}</span>
            {article.author && (
              <>
                <span className="text-gray-300">•</span>
                <span className="text-xs text-gray-500">{article.author}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-semibold text-gray-700">{article.aiRelevance}</span>
          </div>
        </div>

        {article.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
