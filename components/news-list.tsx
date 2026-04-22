"use client"

import { NewsCard } from "./news-card"

interface NewsItem {
  _id: string
  title: {
    en: string
    hi: string
    ta: string
  }
  content: {
    en: string
    hi: string
    ta: string
  }
  image: string
  category: string
  views: number
}

interface NewsListProps {
  news: NewsItem[]
  language?: "en" | "ta" | "hi"
}

export function NewsList({ news, language = "en" }: NewsListProps) {
  // Sort news: popular first, low priority at bottom
  const sortedNews = [...news].sort((a, b) => b.views - a.views)

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {sortedNews.map((item) => (
        <NewsCard key={item._id} news={item} language={language} />
      ))}
    </div>
  )
}
