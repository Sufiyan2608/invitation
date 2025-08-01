'use client'
import { useState } from 'react'
import { translations } from '@/lib/translations'

interface LocationMapProps {
  className?: string
  language: 'EN' | 'UR'
}

export default function LocationMap({ className = '', language }: LocationMapProps) {
  const [showMap, setShowMap] = useState(true)
  
  const venueDetails = {
    name: "Prince Lawns",
    address: "Nanded, Maharashtra, India",
    coordinates: "19.1775625,77.3470625",
    googleMapsUrl: "https://maps.app.goo.gl/Nc9QqyeedacwzJ8N8"
  }

  const handleNavigate = () => {
    window.open(venueDetails.googleMapsUrl, '_blank')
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
        {/* <div className="grid lg:grid-cols-2 gap-8"> */}
          {/* Left Side - Map */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="text-2xl font-bold mb-2">Interactive Map</h3>
              {/* <p className="text-white/80">Click to view on Google Maps</p> */}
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

          {/* Right Side - Venue Details */}
          {/* <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">🕌</div>
              <h3 className="text-2xl font-bold mb-2">Venue Details</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🏛️</div>
                <div>
                  <p className="font-semibold text-white">{venueDetails.name}</p>
                  <p className="text-sm text-white/80">{venueDetails.address}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🕐</div>
                <div>
                  <p className="font-semibold text-white">Event Time</p>
                  <p className="text-sm text-white/80">August 17th, 2025 at 7:30 PM</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🚗</div>
                <div>
                  <p className="font-semibold text-white">Parking</p>
                  <p className="text-sm text-white/80">Free parking available on premises</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">📍</div>
                <div>
                  <p className="font-semibold text-white">Location</p>
                  <p className="text-sm text-white/80">Nanded, Maharashtra, India</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🎉</div>
                <div>
                  <p className="font-semibold text-white">Capacity</p>
                  <p className="text-sm text-white/80">Large venue with separate areas</p>
                </div>
              </div>
              

            </div>
          </div> */}
        {/* </div> */}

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