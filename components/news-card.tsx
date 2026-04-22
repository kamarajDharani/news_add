"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUp, ArrowDown, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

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

interface NewsCardProps {
  news: NewsItem
  language?: "en" | "ta" | "hi"
}

export function NewsCard({ news, language = "en" }: NewsCardProps) {
  const [vote, setVote] = useState<"up" | "down" | null>(null)
  const [voteCount, setVoteCount] = useState(0)
  const [reactions, setReactions] = useState<Record<string, boolean>>({
    like: false,
    love: false,
    wow: false,
    sad: false,
    angry: false,
  })
  const [reactionCounts, setReactionCounts] = useState<Record<string, number>>({
    like: 0,
    love: 0,
    wow: 0,
    sad: 0,
    angry: 0,
  })

  const isPopular = news.views > 1000
  const isLowPriority = news.views < 100

  const handleVote = (type: "up" | "down", e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (vote === type) {
      setVote(null)
      setVoteCount(type === "up" ? voteCount - 1 : voteCount + 1)
    } else {
      const previousVote = vote
      setVote(type)
      if (previousVote === null) {
        setVoteCount(type === "up" ? voteCount + 1 : voteCount - 1)
      } else {
        setVoteCount(type === "up" ? voteCount + 2 : voteCount - 2)
      }
    }
  }

  const handleReaction = (reactionType: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const isActive = reactions[reactionType]
    setReactions((prev) => ({ ...prev, [reactionType]: !isActive }))
    setReactionCounts((prev) => ({
      ...prev,
      [reactionType]: isActive ? prev[reactionType] - 1 : prev[reactionType] + 1,
    }))
  }

  return (
    <Link
      href={`/news/${news._id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition duration-300 hover:shadow-xl hover:scale-105",
        "dark:bg-gray-800 dark:border-gray-700 dark:text-white",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      )}
      tabIndex={0}
    >
      {/* Popularity Indicator */}
      <div className="absolute top-3 right-3 z-10">
        {isPopular && (
          <div className="flex items-center gap-1 rounded-full bg-green-500 px-2 py-1 text-white text-xs font-medium shadow-lg">
            <ArrowUp className="h-3 w-3" />
            <span>Trending</span>
          </div>
        )}
        {isLowPriority && (
          <div className="flex items-center gap-1 rounded-full bg-gray-400 px-2 py-1 text-white text-xs font-medium shadow-lg">
            <ArrowDown className="h-3 w-3" />
            <span>Low</span>
          </div>
        )}
      </div>

      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={news.image}
          alt={news.title[language]}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {/* Category Badge */}
        <span className="w-fit rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-200">
          {news.category}
        </span>

        {/* Title */}
        <h3 className="line-clamp-2 text-lg font-bold text-gray-900 dark:text-white">
          {news.title[language]}
        </h3>

        {/* Description */}
        <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-300">
          {news.content[language]}
        </p>

        {/* Views & Interactions */}
        <div className="mt-auto flex flex-col gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          {/* Top Row: Views with Up/Down Arrows */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Views Count */}
              <div className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
                <Eye className="h-4 w-4" />
                <span className="font-medium">{news.views.toLocaleString()}</span>
              </div>
              
              {/* Up/Down Vote Buttons */}
              <div className="flex items-center gap-1 ml-2 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700">
                <button
                  type="button"
                  onClick={(e) => handleVote("up", e)}
                  className={cn(
                    "flex items-center justify-center w-7 h-7 rounded-full transition-all",
                    vote === "up" 
                      ? "bg-green-500 text-white shadow-sm" 
                      : "hover:bg-green-100 dark:hover:bg-green-900 text-gray-500 dark:text-gray-400"
                  )}
                  aria-label="Upvote"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <span className={cn(
                  "text-sm font-bold min-w-[24px] text-center",
                  voteCount > 0 ? "text-green-600 dark:text-green-400" : voteCount < 0 ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-400"
                )}>
                  {voteCount}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleVote("down", e)}
                  className={cn(
                    "flex items-center justify-center w-7 h-7 rounded-full transition-all",
                    vote === "down" 
                      ? "bg-red-500 text-white shadow-sm" 
                      : "hover:bg-red-100 dark:hover:bg-red-900 text-gray-500 dark:text-gray-400"
                  )}
                  aria-label="Downvote"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Reaction Emojis */}
          <div className="flex items-center gap-1">
            {[
              { key: "like", emoji: "👍", label: "Like" },
              { key: "love", emoji: "❤️", label: "Love" },
              { key: "wow", emoji: "😮", label: "Wow" },
              { key: "sad", emoji: "😢", label: "Sad" },
              { key: "angry", emoji: "😠", label: "Angry" },
            ].map(({ key, emoji, label }) => (
              <button
                key={key}
                type="button"
                onClick={(e) => handleReaction(key, e)}
                className={cn(
                  "flex items-center justify-center gap-1 px-2 py-1.5 rounded-full transition-all text-base",
                  reactions[key]
                    ? "bg-blue-100 dark:bg-blue-900 scale-105 shadow-sm"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105"
                )}
                aria-label={label}
                title={label}
              >
                <span className={cn(
                  "transition-transform text-lg",
                  reactions[key] && "animate-bounce"
                )}>
                  {emoji}
                </span>
                {reactionCounts[key] > 0 && (
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {reactionCounts[key]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
