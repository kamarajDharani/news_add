"use client"

import { useState, useEffect } from "react"
import { NewsList } from "@/components/news-list"
import { LanguageSwitcher } from "@/components/language-switcher"

// Sample news data
const sampleNews = [
  {
    _id: "1",
    title: {
      en: "Breaking: Major Tech Company Announces Revolutionary AI Product",
      hi: "ब्रेकिंग: बड़ी टेक कंपनी ने क्रांतिकारी AI उत्पाद की घोषणा की",
      ta: "முக்கிய செய்தி: பெரிய தொழில்நுட்ப நிறுவனம் புரட்சிகர AI தயாரிப்பை அறிவித்தது"
    },
    content: {
      en: "A leading technology company has unveiled its latest artificial intelligence product that promises to transform how we interact with digital devices. The announcement has sent shockwaves through the industry.",
      hi: "एक प्रमुख प्रौद्योगिकी कंपनी ने अपना नवीनतम कृत्रिम बुद्धिमत्ता उत्पाद पेश किया है जो डिजिटल उपकरणों के साथ हमारी बातचीत के तरीके को बदलने का वादा करता है।",
      ta: "ஒரு முன்னணி தொழில்நுட்ப நிறுவனம் தனது சமீபத்திய செயற்கை நுண்ணறிவு தயாரிப்பை வெளியிட்டுள்ளது, இது டிஜிட்டல் சாதனங்களுடன் நாம் எவ்வாறு தொடர்பு கொள்கிறோம் என்பதை மாற்றும் என்று உறுதியளிக்கிறது."
    },
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    category: "Technology",
    views: 5420
  },
  {
    _id: "2",
    title: {
      en: "Global Climate Summit Reaches Historic Agreement",
      hi: "वैश्विक जलवायु शिखर सम्मेलन ने ऐतिहासिक समझौता किया",
      ta: "உலகளாவிய காலநிலை உச்சிமாநாடு வரலாற்று ஒப்பந்தத்தை எட்டியது"
    },
    content: {
      en: "World leaders have come together to sign a landmark climate agreement that sets ambitious targets for reducing carbon emissions over the next decade.",
      hi: "विश्व नेताओं ने एक ऐतिहासिक जलवायु समझौते पर हस्ताक्षर किए हैं जो अगले दशक में कार्बन उत्सर्जन को कम करने के लिए महत्वाकांक्षी लक्ष्य निर्धारित करता है।",
      ta: "அடுத்த பத்தாண்டுகளில் கார்பன் உமிழ்வுகளைக் குறைப்பதற்கான லட்சிய இலக்குகளை நிர்ணயிக்கும் ஒரு முக்கிய காலநிலை ஒப்பந்தத்தில் உலகத் தலைவர்கள் கையெழுத்திட்டனர்."
    },
    image: "https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800&h=600&fit=crop",
    category: "Politics",
    views: 3200
  },
  {
    _id: "3",
    title: {
      en: "Local Sports Team Wins Championship",
      hi: "स्थानीय खेल टीम ने चैंपियनशिप जीती",
      ta: "உள்ளூர் விளையாட்டு அணி சாம்பியன்ஷிப்பை வென்றது"
    },
    content: {
      en: "In an exciting final match, the local team secured their first championship title in over a decade, bringing joy to thousands of fans.",
      hi: "एक रोमांचक फाइनल मैच में, स्थानीय टीम ने एक दशक से अधिक समय में अपना पहला चैंपियनशिप खिताब हासिल किया।",
      ta: "ஒரு உற்சாகமான இறுதிப் போட்டியில், உள்ளூர் அணி பத்தாண்டுகளுக்கும் மேலாக தங்கள் முதல் சாம்பியன்ஷிப் பட்டத்தை வென்றது."
    },
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
    category: "Sports",
    views: 1850
  },
  {
    _id: "4",
    title: {
      en: "New Study Reveals Benefits of Mediterranean Diet",
      hi: "नए अध्ययन में भूमध्यसागरीय आहार के लाभ सामने आए",
      ta: "புதிய ஆய்வு மத்தியதரைக்கடல் உணவின் நன்மைகளை வெளிப்படுத்துகிறது"
    },
    content: {
      en: "Researchers have found that following a Mediterranean diet can significantly reduce the risk of heart disease and improve overall longevity.",
      hi: "शोधकर्ताओं ने पाया है कि भूमध्यसागरीय आहार का पालन करने से हृदय रोग का खतरा काफी कम हो सकता है।",
      ta: "மத்தியதரைக்கடல் உணவைப் பின்பற்றுவது இதய நோய் அபாயத்தை கணிசமாகக் குறைக்கும் என்று ஆராய்ச்சியாளர்கள் கண்டறிந்துள்ளனர்."
    },
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=600&fit=crop",
    category: "Health",
    views: 920
  },
  {
    _id: "5",
    title: {
      en: "Stock Markets Hit Record Highs Amid Economic Optimism",
      hi: "आर्थिक आशावाद के बीच शेयर बाजार ने रिकॉर्ड ऊंचाई छुई",
      ta: "பொருளாதார நம்பிக்கையின் மத்தியில் பங்குச் சந்தைகள் சாதனை உயரத்தை எட்டின"
    },
    content: {
      en: "Global stock markets have reached unprecedented levels as investors show confidence in economic recovery and corporate earnings.",
      hi: "वैश्विक शेयर बाजार अभूतपूर्व स्तर पर पहुंच गए हैं क्योंकि निवेशक आर्थिक सुधार में विश्वास दिखा रहे हैं।",
      ta: "முதலீட்டாளர்கள் பொருளாதார மீட்சி மற்றும் நிறுவன வருவாயில் நம்பிக்கை காட்டுவதால் உலகளாவிய பங்குச் சந்தைகள் முன்னெப்போதும் இல்லாத அளவுக்கு உயர்ந்துள்ளன."
    },
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop",
    category: "Business",
    views: 2100
  },
  {
    _id: "6",
    title: {
      en: "Community Garden Project Launches in Downtown",
      hi: "डाउनटाउन में सामुदायिक बगीचा परियोजना शुरू",
      ta: "நகர மையத்தில் சமூக தோட்ட திட்டம் தொடங்கியது"
    },
    content: {
      en: "A new community garden initiative aims to bring residents together while promoting sustainable urban agriculture in the heart of the city.",
      hi: "एक नई सामुदायिक बगीचा पहल का उद्देश्य शहर के केंद्र में टिकाऊ शहरी कृषि को बढ़ावा देते हुए निवासियों को एक साथ लाना है।",
      ta: "ஒரு புதிய சமூக தோட்ட முன்முயற்சி, நகரத்தின் மையத்தில் நிலையான நகர்ப்புற விவசாயத்தை ஊக்குவிக்கும் அதே வேளையில் குடியிருப்பாளர்களை ஒன்றிணைக்க முயற்சிக்கிறது."
    },
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop",
    category: "Community",
    views: 45
  },
  {
    _id: "7",
    title: {
      en: "New Art Exhibition Opens at City Museum",
      hi: "सिटी म्यूजियम में नई कला प्रदर्शनी खुली",
      ta: "நகர அருங்காட்சியகத்தில் புதிய கலை கண்காட்சி திறப்பு"
    },
    content: {
      en: "The city museum welcomes visitors to explore a stunning collection of contemporary art from emerging artists around the world.",
      hi: "सिटी म्यूजियम दुनिया भर के उभरते कलाकारों की समकालीन कला के शानदार संग्रह का पता लगाने के लिए आगंतुकों का स्वागत करता है।",
      ta: "உலகெங்கிலும் உள்ள வளர்ந்து வரும் கலைஞர்களின் அற்புதமான சமகால கலை தொகுப்பை ஆராய நகர அருங்காட்சியகம் பார்வையாளர்களை வரவேற்கிறது."
    },
    image: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&h=600&fit=crop",
    category: "Arts",
    views: 78
  },
  {
    _id: "8",
    title: {
      en: "Electric Vehicle Sales Surge as Prices Drop",
      hi: "कीमतें गिरने से इलेक्ट्रिक वाहनों की बिक्री में उछाल",
      ta: "விலை குறைவதால் மின்சார வாகன விற்பனை அதிகரிப்பு"
    },
    content: {
      en: "Electric vehicle manufacturers report record sales figures as battery technology improvements lead to more affordable pricing for consumers.",
      hi: "इलेक्ट्रिक वाहन निर्माताओं ने रिकॉर्ड बिक्री के आंकड़े दर्ज किए क्योंकि बैटरी प्रौद्योगिकी में सुधार से उपभोक्ताओं के लिए किफायती मूल्य निर्धारण हो रहा है।",
      ta: "பேட்டரி தொழில்நுட்ப மேம்பாடுகள் நுகர்வோருக்கு மிகவும் மலிவான விலையை கொண்டுவருவதால் மின்சார வாகன உற்பத்தியாளர்கள் சாதனை விற்பனை எண்களை தெரிவிக்கின்றனர்."
    },
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop",
    category: "Technology",
    views: 1560
  }
]

export default function Home() {
  const [language, setLanguage] = useState<"en" | "ta" | "hi">("en")

  // Load language preference from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("language") as "en" | "ta" | "hi" | null
    if (savedLang) {
      setLanguage(savedLang)
    }
  }, [])

  // Save language preference to localStorage
  const handleLanguageChange = (lang: "en" | "ta" | "hi") => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {language === "en" ? "News Portal" : language === "hi" ? "समाचार पोर्टल" : "செய்தி போர்டல்"}
          </h1>
          <LanguageSwitcher language={language} onLanguageChange={handleLanguageChange} />
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Legend */}
        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            {language === "en" ? "Popularity:" : language === "hi" ? "लोकप्रियता:" : "பிரபலம்:"}
          </span>
          <div className="flex items-center gap-1">
            <span className="flex items-center gap-1 rounded-full bg-green-500 px-2 py-0.5 text-xs text-white">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              {language === "en" ? "Trending (1000+ views)" : language === "hi" ? "ट्रेंडिंग (1000+ व्यूज)" : "பிரபலமான (1000+ பார்வைகள்)"}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="flex items-center gap-1 rounded-full bg-gray-400 px-2 py-0.5 text-xs text-white">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              {language === "en" ? "Low Priority (<100 views)" : language === "hi" ? "कम प्राथमिकता (<100 व्यूज)" : "குறைந்த முன்னுரிமை (<100 பார்வைகள்)"}
            </span>
          </div>
        </div>

        {/* News Grid */}
        <NewsList news={sampleNews} language={language} />
      </div>
    </main>
  )
}
