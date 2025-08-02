'use client'
import { useState } from 'react'
import { translations } from '@/lib/translations'

interface LocationMapProps {
  className?: string
  language: 'EN' | 'UR'
}

export default function LocationMap({ className = '', language }: LocationMapProps) {
  const [showMap, setShowMap] = useState(true)

  const handleNavigate = () => {
    window.open('https://maps.google.com/?q=Prince+Lawns+Nanded', '_blank')
  }

  const handleShowMap = () => {
    setShowMap(true)
  }

  return (
    <div className={`container mx-auto px-6 py-16 ${className}`}>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white">{translations[language].venueLocation}</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-pink-400 mx-auto rounded-full mb-4"></div>
        <p className="text-lg text-white/80">{translations[language].findYourWay}</p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Map */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="text-2xl font-bold mb-2">Interactive Map</h3>
            </div>
            
            <div className="relative">
              {!showMap ? (
                <div 
                  className="bg-gradient-to-br from-teal-500/20 to-pink-500/20 rounded-xl p-8 border-2 border-dashed border-white/30 cursor-pointer hover:border-white/50 transition-all duration-300"
                  onClick={handleShowMap}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <p className="text-lg font-semibold mb-2">Click to Load Map</p>
                    <p className="text-sm text-white/70">Interactive Google Maps view</p>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.403690645705!2d77.34706249999999!3d19.177562500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd1d7bac5af1d2b%3A0xc73ef53f6ea70d03!2sPrince%20Lawns!5e0!3m2!1sen!2sin!4v1754012839792!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl"
                  />
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={handleNavigate}
                      className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm font-semibold hover:bg-white/30 transition-all duration-500 ease-in-out border border-white/30"
                    >
                      Navigate
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Contact Details */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-3xl font-bold mb-2 text-white">Contact Details</h3>
              <p className="text-lg text-white/80">Get in touch with the family</p>
            </div>
            
            <div className="space-y-6">
                {/* Abdul Razzak (Groom's Father) */}
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center space-x-4">
                  {/* <div className="text-2xl">👨‍🦳</div> */}
                  <div>
                    <p className="font-semibold text-white text-lg">Abdul Razzak (Groom's Father)</p>
                    <p className="text-sm text-white/80">+91 9860362842</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919860362842"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  title="Chat on WhatsApp"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </a>
              </div>
              
              {/* Awes Faizan (Groom's Brother) */}
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center space-x-4">
                  {/* <div className="text-2xl">👨‍🦱</div> */}
                  <div>
                    <p className="font-semibold text-white text-lg">Awes Faizan (Groom's Brother)</p>
                    <p className="text-sm text-white/80">+91 9860064548</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919860064548"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  title="Chat on WhatsApp"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </a>
              </div>
              {/* Sufiyan (Groom) */}
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center space-x-4">
                  {/* <div className="text-2xl">👰‍♂️</div> */}
                  <div>
                    <p className="font-semibold text-white text-lg">Abuzaid Sufiyan (Groom)</p>
                    <p className="text-sm text-white/80">+91 8421540115</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/918421540115"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  title="Chat on WhatsApp"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Button */}
        <div className="text-center mt-8">
          <button
            onClick={handleNavigate}
            className="bg-gradient-to-r from-teal-500 to-pink-500 hover:from-teal-600 hover:to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-500 ease-in-out transform hover:scale-105"
          >
            Get Directions
          </button>
        </div>
      </div>
    </div>
  )
} 