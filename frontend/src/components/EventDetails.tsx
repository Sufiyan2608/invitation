'use client'
import { useState } from 'react'
import { 
  Sunrise, 
  Sun, 
  CloudSun, 
  Sunset, 
  Moon,
  MapPin,
  Clock,
  Heart,
  Utensils,
  ExternalLink
} from 'lucide-react'
import EventCountdown from './EventCountdown'
import { translations } from '@/lib/translations'

interface PrayerTime {
  name: string
  time: string
  icon: string
}

interface EventDetailsProps {
  className?: string
  language: 'EN' | 'UR'
}

export default function EventDetails({ className = '', language }: EventDetailsProps) {
  const [activeTab, setActiveTab] = useState<'walima' | 'venue' | 'prayers'>('walima')

  const prayerTimes: PrayerTime[] = [
    { name: 'Fajr', time: '5:30 AM', icon: 'Sunrise' },
    { name: 'Dhuhr', time: '1:30 PM', icon: 'Sun' },
    { name: 'Asr', time: '4:45 PM', icon: 'CloudSun' },
    { name: 'Maghrib', time: '7:15 PM', icon: 'Sunset' },
    { name: 'Isha', time: '8:45 PM', icon: 'Moon' }
  ]

  return (
    <div className={`container mx-auto px-6 py-16 ${className}`}>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white">{translations[language].eventDetails}</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-pink-400 mx-auto rounded-full"></div>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        {/* Ensures tabs stay on one line and can scroll horizontally on very small screens */}
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20 flex flex-nowrap overflow-x-auto whitespace-nowrap max-w-full">
          <button
            onClick={() => setActiveTab('walima')}
            className={`px-6 py-3 rounded-full transition-all duration-500 ease-in-out w-1/2 sm:w-auto ${
              activeTab === 'walima'
                ? 'bg-white/20 text-white shadow-lg scale-105'
                : 'text-white/80 hover:text-white'
            }`}
          >
             Walima
          </button>
          <button
            onClick={() => setActiveTab('venue')}
            className={`px-6 py-3 rounded-full transition-all duration-500 ease-in-out w-1/2 sm:w-auto ${
              activeTab === 'venue'
                ? 'bg-white/20 text-white shadow-lg scale-105'
                : 'text-white/80 hover:text-white'
            }`}
          >
             Venue
          </button>
          <button
            onClick={() => setActiveTab('prayers')}
            className={`px-6 py-3 rounded-full transition-all duration-500 ease-in-out hidden sm:inline-flex ${
              activeTab === 'prayers'
                ? 'bg-white/20 text-white shadow-lg scale-105'
                : 'text-white/80 hover:text-white'
            }`}
          >
             Prayer Times
          </button>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-4xl mx-auto">
        {activeTab === 'walima' && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <Heart className="w-16 h-16 text-pink-300" />
              </div>
              <h3 className="text-3xl font-bold mb-2">Walima Ceremony</h3>
              <p className="text-lg text-white/80">Join us for the blessed feast</p>
            </div>
            
            {/* <div className="grid md:grid-cols-2 gap-8"> */}
              <div className="text-center">
                {/* <div className="bg-white/20 rounded-xl p-6 border border-white/30">
                  <div className="text-4xl mb-3">📅</div>
                  <h4 className="text-xl font-semibold mb-2">Date & Time</h4>
                  <p className="text-2xl font-bold text-teal-300">August 17th, 2025</p>
                  <p className="text-xl text-pink-300">7:30 PM Onwards</p>
                </div> */}
                <EventCountdown/>
              </div>
              
              {/* <div className="text-center">
                <div className="bg-white/20 rounded-xl p-6 border border-white/30">
                  <div className="text-4xl mb-3">🎉</div>
                  <h4 className="text-xl font-semibold mb-2">Program</h4>
                  <p className="text-lg">Welcome & Dua</p>
                  <p className="text-lg">Dinner Service</p>
                  <p className="text-lg">Blessings & Celebrations</p>
                </div>
              </div> */}
            {/* </div> */}
          </div>
        )}

        {activeTab === 'venue' && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                {/* <MapPin className="w-16 h-16 text-teal-300" /> */}
                <Utensils className="w-16 h-16 text-pink-300" />
              </div>
              <h3 className="text-3xl font-bold mb-2">Venue Details</h3>
              <p className="text-lg text-white/80">A beautiful space for our celebration</p>
            </div>
            
            <a 
              href="https://maps.google.com/?q=Prince+Lawns+Nanded+Maharashtra+India" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block cursor-pointer"
            >
              <div className="text-center group">
                <div className="bg-white/20 rounded-xl p-6 border border-white/30 hover:bg-white/30 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="flex justify-center mb-3">
                    <MapPin className="w-10 h-10 text-pink-300" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">Location</h4>
                  <p className="text-lg font-semibold">Prince Lawns</p>
                  <p className="text-sm text-white/80 mb-3">Nanded, Maharashtra, India</p>
                  <div className="flex items-center justify-center text-pink-300 text-sm">
                    <span className="mr-2">View on Map</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        )}

        {activeTab === 'prayers' && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <Clock className="w-16 h-16 text-teal-300" />
              </div>
              <h3 className="text-3xl font-bold mb-2">Prayer Times</h3>
              <p className="text-lg text-white/80">Blessed moments for spiritual connection</p>
            </div>
            
            <div className="grid md:grid-cols-5 gap-4">
              {prayerTimes.map((prayer, index) => {
                const iconMap = {
                  'Sunrise': Sunrise,
                  'Sun': Sun,
                  'CloudSun': CloudSun,
                  'Sunset': Sunset,
                  'Moon': Moon
                }
                const IconComponent = iconMap[prayer.icon as keyof typeof iconMap]
                
                return (
                  <div key={index} className="text-center">
                    <div className="bg-white/20 rounded-xl p-4 border border-white/30 hover:bg-white/30 transition-all duration-300">
                      <div className="flex justify-center mb-2">
                        <IconComponent className="w-8 h-8 text-teal-300" />
                      </div>
                      <h4 className="text-lg font-semibold mb-1">{prayer.name}</h4>
                      <p className="text-xl font-bold text-teal-300">{prayer.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            
            <div className="text-center mt-8">
              <div className="bg-gradient-to-r from-teal-400/20 to-pink-400/20 rounded-xl p-6 border border-white/30">
                <p className="text-lg font-semibold mb-2">Special Note</p>
                <p className="text-sm text-white/80">
                  Prayer facilities will be available throughout the event. 
                  Separate areas provided for men and women.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
} 