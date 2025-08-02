'use client'
import { useState } from 'react'
import { translations } from '@/lib/translations'

interface ThankYouSectionProps {
  language: 'EN' | 'UR'
}

export default function ThankYouSection({ language }: ThankYouSectionProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleHeartClick = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 1000)
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white">{translations[language].thankYou}</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-pink-400 mx-auto rounded-full mb-4"></div>
        <p className="text-lg text-white/80">{translations[language].thankYouSubtitle}</p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Main Thank You Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl mb-8">
          <div className="text-center">
            <div className="relative inline-block mb-6">
              <div 
                className={`text-6xl cursor-pointer transition-all duration-500 ${isAnimating ? 'scale-125 animate-pulse' : 'hover:scale-110'}`}
                onClick={handleHeartClick}
              >
                💝
              </div>
              {isAnimating && (
                <div className="absolute -top-4 -right-4 text-2xl animate-bounce">
                  ✨
                </div>
              )}
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-6">{translations[language].heartfeltThankYou}</h3>
            
            <div className="space-y-6 text-lg text-white/90 leading-relaxed">
              <p>
                &ldquo;{translations[language].gratitudeMessage1}&rdquo;
              </p>
              
              <p>
                &ldquo;{translations[language].gratitudeMessage2}&rdquo;
              </p>
              
              <p>
                &ldquo;{translations[language].gratitudeMessage3}&rdquo;
              </p>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-xl font-semibold text-white mb-2">{translations[language].withLoveGratitude}</p>
              <p className="text-lg text-white/80">{translations[language].familyName}</p>
            </div>
          </div>
        </div>

        {/* Blessings Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-teal-400/20 to-pink-400/20 rounded-xl p-6 border border-white/20 text-center">
            <div className="text-4xl mb-4">🙏</div>
            <h4 className="text-xl font-semibold text-white mb-2">{translations[language].prayers}</h4>
            <p className="text-white/80">{translations[language].prayersDesc}</p>
          </div>
          
          <div className="bg-gradient-to-br from-pink-400/20 to-purple-400/20 rounded-xl p-6 border border-white/20 text-center">
            <div className="text-4xl mb-4">💕</div>
            <h4 className="text-xl font-semibold text-white mb-2">{translations[language].love}</h4>
            <p className="text-white/80">{translations[language].loveDesc}</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-400/20 to-teal-400/20 rounded-xl p-6 border border-white/20 text-center">
            <div className="text-4xl mb-4">🌟</div>
            <h4 className="text-xl font-semibold text-white mb-2">{translations[language].memories}</h4>
            <p className="text-white/80">{translations[language].memoriesDesc}</p>
          </div>
        </div>

        {/* Special Message */}
        <div className="bg-gradient-to-r from-teal-400/20 to-pink-400/20 rounded-2xl p-8 border border-white/20">
          <div className="text-center">
            <div className="flex justify-center space-x-4 mb-6">
              <span className="text-3xl">🌙</span>
              <span className="text-3xl">✨</span>
              <span className="text-3xl">🌙</span>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4">{translations[language].specialPrayer}</h3>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <p className="text-lg text-white/90 leading-relaxed italic">
                &ldquo;رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا&rdquo;
              </p>
              <p className="text-white/80 mt-4">
                &ldquo;{translations[language].prayerTranslation}&rdquo;
              </p>
              <p className="text-sm text-white/60 mt-2">{translations[language].prayerReference}</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center space-x-4 text-white/60">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/60"></div>
            <span className="text-sm">❁ ❁ ❁</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/60"></div>
          </div>
        </div>

        {/* Floating Hearts Animation */}
        {/* <div className="fixed bottom-4 right-4 pointer-events-none">
          <div className="flex space-x-2">
            <div className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>💖</div>
            <div className="text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>💝</div>
            <div className="text-2xl animate-bounce" style={{ animationDelay: '1s' }}>💕</div>
          </div>
        </div> */}
      </div>
    </div>
  )
} 