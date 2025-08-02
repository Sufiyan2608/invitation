'use client'
import { useState } from 'react'
import SplashCursor from '@/components/reactbits/splashcursor'
import Navbar from '@/components/Navbar'
import InvitationLayout from '@/components/InvitationLayout'
import EventDetails from '@/components/EventDetails'
import QuranHadithSection from '@/components/QuranHadithSection'
import LocationMap from '@/components/LocationMap'
import InviteeSection from '@/components/InviteeSection'
import ThankYouSection from '@/components/ThankYouSection'

interface Guest {
  id: string
  name: string
  mobile_no: string
  address: string
}

export default function HomePage() {
  const [language, setLanguage] = useState<'EN' | 'UR'>('EN')

  // Create an empty guest object for the home page
  const guest: Guest = {
    id: '',
    name: '',
    mobile_no: '',
    address: ''
  }

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'UR' : 'EN')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-pink-500">
      <Navbar language={language} onLanguageToggle={toggleLanguage} />
      <SplashCursor/>
      <InvitationLayout guest={guest} language={language} />
      <EventDetails language={language} />
      <QuranHadithSection language={language} />
      <InviteeSection language={language} />
      <LocationMap language={language} />
      <ThankYouSection language={language} />
    </div>
  )
}
