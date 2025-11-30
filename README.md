# 🧠 Neurosphere News

全球AI趨勢新聞聚合平台 | Automated Global AI News Aggregator

一個現代化的AI新聞聚合網站，自動抓取並整理來自全球的AI趨勢新聞，提供即時、全面的人工智慧領域資訊。

## ✨ 主要特色

- 🚀 **自動化新聞抓取** - 智能爬蟲自動從多個權威來源獲取最新AI新聞
- 🎯 **分類篩選** - 支援多種AI領域分類（LLM、計算機視覺、機器人、ML研究等）
- 🔍 **強大搜尋** - 快速搜尋新聞標題、摘要和標籤
- 📊 **AI相關性評分** - 每篇新聞都有AI相關性評分，幫助你找到最重要的資訊
- 📱 **響應式設計** - 完美適配各種設備（桌面、平板、手機）
- ⚡ **即時更新** - 一鍵更新最新新聞

## 🛠 技術棧

- **前端框架**: Next.js 14 (React 18)
- **程式語言**: TypeScript
- **樣式**: Tailwind CSS
- **新聞抓取**: Cheerio + Axios
- **日期處理**: date-fns

## 📦 安裝

```bash
# 安裝依賴
npm install

# 執行新聞爬蟲（生成示範數據）
npm run crawl

# 啟動開發伺服器
npm run dev
```

開啟瀏覽器訪問 [http://localhost:3000](http://localhost:3000)

## 🚀 使用方法

### 啟動開發環境

```bash
npm run dev
```

### 執行新聞爬蟲

```bash
npm run crawl
```

### 建置生產版本

```bash
npm run build
npm start
```

## 📂 專案結構

```
neurosphere-news/
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   │   └── news/         # 新聞 API
│   ├── globals.css       # 全局樣式
│   ├── layout.tsx        # 根佈局
│   └── page.tsx          # 首頁
├── components/            # React 組件
│   ├── Header.tsx        # 頁首組件
│   ├── FilterBar.tsx     # 篩選欄組件
│   ├── NewsList.tsx      # 新聞列表組件
│   └── NewsCard.tsx      # 新聞卡片組件
├── lib/                   # 工具函數庫
│   ├── storage.ts        # 數據存儲
│   └── news-sources.ts   # 新聞來源配置
├── scripts/               # 腳本
│   └── crawl-news.ts     # 新聞爬蟲
├── types/                 # TypeScript 類型定義
│   └── news.ts           # 新聞相關類型
└── data/                  # 數據存儲（自動生成）
    └── news.json         # 新聞數據
```

## 🎨 新聞分類

- **LLM** - 大型語言模型
- **計算機視覺** - Computer Vision
- **機器人** - Robotics
- **ML研究** - Machine Learning Research
- **產業新聞** - Industry News
- **AI倫理** - AI Ethics
- **政策法規** - Policy & Regulation
- **新創公司** - Startups
- **通用AI** - General AI

## 🌐 新聞來源

目前配置的新聞來源包括：

- TechCrunch AI
- MIT Technology Review - AI
- VentureBeat AI
- OpenAI Blog
- Google AI Blog
- Anthropic News
- arXiv AI Papers

## 🔧 API 端點

### 獲取新聞
```
GET /api/news?category={category}&search={query}&limit={number}
```

### 執行爬蟲
```
POST /api/news/crawl
```

## 📝 待辦事項

- [ ] 實現真實的新聞爬蟲（目前使用示範數據）
- [ ] 添加 RSS feed 支援
- [ ] 實現新聞收藏功能
- [ ] 添加深色模式
- [ ] 整合 AI 摘要功能
- [ ] 添加電子郵件訂閱
- [ ] 實現多語言支援

## 🤝 貢獻

歡迎提交 Pull Request 或開啟 Issue！

## 📄 授權

MIT License

## 👨‍💻 作者

建立於 2024 年
