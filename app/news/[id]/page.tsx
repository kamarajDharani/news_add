"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { useState, useEffect } from "react"
import { ArrowLeft, ArrowUp, ArrowDown } from "lucide-react"

// Sample news data (in real app, fetch from API)
const sampleNews = [
  {
    _id: "1",
    title: {
      en: "Breaking: Major Tech Company Announces Revolutionary AI Product",
      ta: "முக்கிய செய்தி: பெரிய தொழில்நுட்ப நிறுவனம் புரட்சிகர AI தயாரிப்பை அறிவித்தது"
    },
    content: {
      en: "A leading technology company has unveiled its latest artificial intelligence product that promises to transform how we interact with digital devices. The announcement has sent shockwaves through the industry.\n\nThe new AI system features advanced natural language processing capabilities, allowing users to communicate with their devices in a more intuitive and human-like manner. Industry experts predict this could revolutionize everything from customer service to creative content generation.\n\nThe company's CEO stated that this represents years of research and development, with a team of over 500 engineers working on the project. Early beta testers have reported significant improvements in productivity and user experience.",
      ta: "ஒரு முன்னணி தொழில்நுட்ப நிறுவனம் தனது சமீபத்திய செயற்கை நுண்ணறிவு தயாரிப்பை வெளியிட்டுள்ளது, இது டிஜிட்டல் சாதனங்களுடன் நாம் எவ்வாறு தொடர்பு கொள்கிறோம் என்பதை மாற்றும் என்று உறுதியளிக்கிறது.\n\nபுதிய AI அமைப்பு மேம்பட்ட இயற்கை மொழி செயலாக்க திறன்களைக் கொண்டுள்ளது, பயனர்கள் தங்கள் சாதனங்களுடன் மிகவும் உள்ளுணர்வு மற்றும் மனித போன்ற முறையில் தொடர்பு கொள்ள அனுமதிக்கிறது."
    },
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop",
    category: "Technology",
    views: 5420
  },
  {
    _id: "2",
    title: {
      en: "Global Climate Summit Reaches Historic Agreement",
      ta: "உலகளாவிய காலநிலை உச்சிமாநாடு வரலாற்று ஒப்பந்தத்தை எட்டியது"
    },
    content: {
      en: "World leaders have come together to sign a landmark climate agreement that sets ambitious targets for reducing carbon emissions over the next decade.\n\nThe agreement includes commitments from over 190 countries to achieve net-zero emissions by 2050, with interim targets set for 2030 and 2040. Developing nations will receive financial support to transition to renewable energy sources.\n\nEnvironmental activists have praised the agreement while noting that implementation will be crucial for its success.",
      ta: "அடுத்த பத்தாண்டுகளில் கார்பன் உமிழ்வுகளைக் குறைப்பதற்கான லட்சிய இலக்குகளை நிர்ணயிக்கும் ஒரு முக்கிய காலநிலை ஒப்பந்தத்தில் உலகத் தலைவர்கள் கையெழுத்திட்டனர்."
    },
    image: "https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=1200&h=800&fit=crop",
    category: "Politics",
    views: 3200
  },
  {
    _id: "3",
    title: {
      en: "Local Sports Team Wins Championship",
      ta: "உள்ளூர் விளையாட்டு அணி சாம்பியன்ஷிப்பை வென்றது"
    },
    content: {
      en: "In an exciting final match, the local team secured their first championship title in over a decade, bringing joy to thousands of fans.",
      ta: "ஒரு உற்சாகமான இறுதிப் போட்டியில், உள்ளூர் அணி பத்தாண்டுகளுக்கும் மேலாக தங்கள் முதல் சாம்பியன்ஷிப் பட்டத்தை வென்றது."
    },
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=800&fit=crop",
    category: "Sports",
    views: 1850
  },
  {
    _id: "4",
    title: {
      en: "New Study Reveals Benefits of Mediterranean Diet",
      ta: "புதிய ஆய்வு மத்தியதரைக்கடல் உணவின் நன்மைகளை வெளிப்படுத்துகிறது"
    },
    content: {
      en: "Researchers have found that following a Mediterranean diet can significantly reduce the risk of heart disease and improve overall longevity.",
      ta: "மத்தியதரைக்கடல் உணவைப் பின்பற்றுவது இதய நோய் அபாயத்தை கணிசமாகக் குறைக்கும் என்று ஆராய்ச்சியாளர்கள் கண்டறிந்துள்ளனர்."
    },
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=800&fit=crop",
    category: "Health",
    views: 920
  },
  {
    _id: "5",
    title: {
      en: "Stock Markets Hit Record Highs Amid Economic Optimism",
      ta: "பொருளாதார நம்பிக்கையின் மத்தியில் பங்குச் சந்தைகள் சாதனை உயரத்தை எட்டின"
    },
    content: {
      en: "Global stock markets have reached unprecedented levels as investors show confidence in economic recovery and corporate earnings.",
      ta: "முதலீட்டாளர்கள் பொருளாதார மீட்சி மற்றும் நிறுவன வருவாயில் நம்பிக்கை காட்டுவதால் உலகளாவிய பங்குச் சந்தைகள் முன்னெப்போதும் இல்லாத அளவுக்கு உயர்ந்துள்ளன."
    },
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=800&fit=crop",
    category: "Business",
    views: 2100
  },
  {
    _id: "6",
    title: {
      en: "Community Garden Project Launches in Downtown",
      ta: "நகர மையத்தில் சமூக தோட்ட திட்டம் தொடங்கியது"
    },
    content: {
      en: "A new community garden initiative aims to bring residents together while promoting sustainable urban agriculture in the heart of the city.",
      ta: "ஒரு புதிய சமூக தோட்ட முன்முயற்சி, நகரத்தின் மையத்தில் நிலையான நகர்ப்புற விவசாயத்தை ஊக்குவிக்கும் அதே வேளையில் குடியிருப்பாளர்களை ஒன்றிணைக்க முயற்சிக்கிறது."
    },
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=800&fit=crop",
    category: "Community",
    views: 45
  },
  {
    _id: "7",
    title: {
      en: "New Art Exhibition Opens at City Museum",
      ta: "நகர அருங்காட்சியகத்தில் புதிய கலை கண்காட்சி திறப்பு"
    },
    content: {
      en: "The city museum welcomes visitors to explore a stunning collection of contemporary art from emerging artists around the world.",
      ta: "உலகெங்கிலும் உள்ள வளர்ந்து வரும் கலைஞர்களின் அற்புதமான சமகால கலை தொகுப்பை ஆராய நகர அருங்காட்சியகம் பார்வையாளர்களை வரவேற்கிறது."
    },
    image: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=1200&h=800&fit=crop",
    category: "Arts",
    views: 78
  },
  {
    _id: "8",
    title: {
      en: "Electric Vehicle Sales Surge as Prices Drop",
      ta: "விலை குறைவதால் மின்சார வாகன விற்பனை அதிகரிப்பு"
    },
    content: {
      en: "Electric vehicle manufacturers report record sales figures as battery technology improvements lead to more affordable pricing for consumers.",
      ta: "பேட்டரி தொழில்நுட்ப மேம்பாடுகள் நுகர்வோருக்கு மிகவும் மலிவான விலையை கொண்டுவருவதால் மின்சார வாகன உற்பத்தியாளர்கள் சாதனை விற்பனை எண்களை தெரிவிக்கின்றனர்."
    },
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&h=800&fit=crop",
    category: "Technology",
    views: 1560
  }
]

export default function NewsDetailPage() {
  const params = useParams()
  const [language, setLanguage] = useState<"en" | "ta">("en")

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as "en" | "ta" | null
    if (savedLang) {
      setLanguage(savedLang)
    }
  }, [])

  const news = sampleNews.find((item) => item._id === params.id)

  if (!news) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {language === "en" ? "News not found" : "செய்தி கிடைக்கவில்லை"}
          </h1>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:underline dark:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === "en" ? "Back to home" : "முகப்புக்கு திரும்பு"}
          </Link>
        </div>
      </div>
    )
  }

  const isPopular = news.views > 1000
  const isLowPriority = news.views < 100

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>{language === "en" ? "Back" : "பின்செல்"}</span>
          </Link>
        </div>
      </header>

      {/* Article */}
      <article className="mx-auto max-w-4xl px-4 py-8">
        {/* Category & Popularity */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-200">
            {news.category}
          </span>
          {isPopular && (
            <span className="flex items-center gap-1 rounded-full bg-green-500 px-3 py-1 text-sm text-white">
              <ArrowUp className="h-4 w-4" />
              {language === "en" ? "Trending" : "பிரபலமான"}
            </span>
          )}
          {isLowPriority && (
            <span className="flex items-center gap-1 rounded-full bg-gray-400 px-3 py-1 text-sm text-white">
              <ArrowDown className="h-4 w-4" />
              {language === "en" ? "Low Priority" : "குறைந்த முன்னுரிமை"}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="mb-6 text-3xl font-bold leading-tight text-gray-900 dark:text-white md:text-4xl">
          {news.title[language]}
        </h1>

        {/* Views */}
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          {isPopular ? (
            <ArrowUp className="h-4 w-4 text-green-500" />
          ) : isLowPriority ? (
            <ArrowDown className="h-4 w-4 text-gray-400" />
          ) : null}
          {news.views.toLocaleString()} {language === "en" ? "views" : "பார்வைகள்"}
        </div>

        {/* Image */}
        <div className="mb-8 overflow-hidden rounded-xl">
          <img
            src={news.image}
            alt={news.title[language]}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none dark:prose-invert">
          {news.content[language].split("\n\n").map((paragraph, index) => (
            <p key={index} className="mb-4 text-gray-700 dark:text-gray-300">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  )
}
