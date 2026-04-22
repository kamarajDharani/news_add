"use client"

import { cn } from "@/lib/utils"

interface LanguageSwitcherProps {
  language: "en" | "ta" | "hi"
  onLanguageChange: (lang: "en" | "ta" | "hi") => void
}

export function LanguageSwitcher({ language, onLanguageChange }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-gray-100 p-1 dark:bg-gray-800">
      <button
        onClick={() => onLanguageChange("en")}
        className={cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
          language === "en"
            ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        )}
      >
        English
      </button>
      <button
        onClick={() => onLanguageChange("hi")}
        className={cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
          language === "hi"
            ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        )}
      >
        हिंदी
      </button>
      <button
        onClick={() => onLanguageChange("ta")}
        className={cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
          language === "ta"
            ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        )}
      >
        தமிழ்
      </button>
    </div>
  )
}
