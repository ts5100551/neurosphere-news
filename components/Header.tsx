'use client';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">🧠 Neurosphere News</h1>
            <p className="text-blue-100 text-lg">全球AI趨勢新聞聚合平台</p>
            <p className="text-blue-200 text-sm mt-1">
              Automated Global AI Trends News Aggregator
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-blue-200">即時追蹤</div>
              <div className="text-2xl font-bold">AI 動態</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
