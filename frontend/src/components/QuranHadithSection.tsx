'use client'
import { useEffect, useState } from 'react'
import { translations } from '@/lib/translations'

interface Verse {
  text: string
  reference: string
  translation: string
  type: 'quran' | 'hadith'
}

interface QuranHadithSectionProps {
  language: 'EN' | 'UR'
}

export default function QuranHadithSection({ language }: QuranHadithSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const verses: Verse[] = [
    {
      text: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      reference: "Surah Ar-Rum 30:21",
      translation: "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.",
      type: 'quran'
    },
    {
      text: "إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ",
      reference: "Sahih Muslim",
      translation: "Indeed, Allah is beautiful and He loves beauty.",
      type: 'hadith'
    },
    {
      text: "النِّكَاحُ سُنَّتِي فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي",
      reference: "Sahih Bukhari & Muslim",
      translation: "Marriage is my Sunnah. Whoever turns away from my Sunnah is not from me.",
      type: 'hadith'
    },
    {
      text: "وَلَقَدْ أَرْسَلْنَا رُسُلًا مِّن قَبْلِكَ وَجَعَلْنَا لَهُمْ أَزْوَاجًا وَذُرِّيَّةً",
      reference: "Surah Ar-Ra'd 13:38",
      translation: "And We have already sent messengers before you and assigned to them wives and descendants.",
      type: 'quran'
    },
    {
      text: "إِذَا تَزَوَّجَ الرَّجُلُ فَقَدْ أَكْمَلَ نِصْفَ دِينِهِ فَلْيَتَّقِ اللَّهَ فِي النِّصْفِ الْبَاقِي",
      reference: "Al-Bayhaqi",
      translation: "When a man gets married, he has completed half of his religion, so let him fear Allah regarding the remaining half.",
      type: 'hadith'
    },
    {
      text: "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
      reference: "Surah Al-Furqan 25:74",
      translation: "And those who say: 'Our Lord, grant us from among our spouses and offspring comfort to our eyes.'",
      type: 'quran'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % verses.length)
        setIsVisible(true)
      }, 500)
    }, 8000) // Change every 8 seconds

    return () => clearInterval(interval)
  }, [verses.length])

  const currentVerse = verses[currentIndex]

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white">{translations[language].divineWisdom}</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-pink-400 mx-auto rounded-full mb-4"></div>
        <p className="text-lg text-white/80">{translations[language].blessedVerses}</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
          {/* Arabic Text */}
          <div className="text-center mb-8">
            <div className={`transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'}`}>
              <div className="text-3xl md:text-4xl font-arabic mb-6 leading-relaxed text-white">
                {currentVerse.text}
              </div>
            </div>
          </div>

          {/* Reference Badge */}
          <div className="text-center mb-6">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold transition-all duration-700 ease-in-out ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            } ${
              currentVerse.type === 'quran' 
                ? 'bg-teal-500/20 text-teal-300 border border-teal-400/30' 
                : 'bg-pink-500/20 text-pink-300 border border-pink-400/30'
            }`}>
              {currentVerse.type === 'quran' ? '📖 Quran' : '📚 Hadith'} • {currentVerse.reference}
            </span>
          </div>

          {/* English Translation */}
          <div className="text-center mb-8">
            <div className={`transition-all duration-700 ease-in-out delay-300 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed italic">
                &ldquo;{currentVerse.translation}&rdquo;
              </p>
            </div>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center space-x-2">
            {verses.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsVisible(false)
                  setTimeout(() => {
                    setCurrentIndex(index)
                    setIsVisible(true)
                  }, 500)
                }}
                className={`w-3 h-3 rounded-full transition-all duration-500 ease-in-out ${
                  index === currentIndex 
                    ? 'bg-white scale-125' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center space-x-4 text-white/60">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/60"></div>
            <span className="text-sm">❁ ❁ ❁</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/60"></div>
          </div>
        </div>
      </div>
    </div>
  )
} 