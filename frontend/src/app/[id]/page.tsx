'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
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

export default function GuestInvitationPage() {
  const [guest, setGuest] = useState<Guest | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [language, setLanguage] = useState<'EN' | 'UR'>('EN')
  const router = useRouter()
  const params = useParams()
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : ''


  useEffect(() => {
    const fetchGuest = async () => {
      try {
        const res = await axios.get('/api/guest')
        const guests: Guest[] = res.data.guests
        const found = guests.find(g => g.id === id)
        if (found) {
          setGuest(found)
        } else {
          setNotFound(true)
        }
      } catch (err) {
        console.error('Error fetching guest:', err)
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    fetchGuest()
  }, [id])

  useEffect(() => {
    if (notFound) {
      router.replace('/')
    }
  }, [notFound, router])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }
  if (!guest) {
    return null
  }

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'UR' : 'EN')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-pink-500">
      <Navbar language={language} onLanguageToggle={toggleLanguage} />
      <SplashCursor/>
      <InvitationLayout guest={guest} language={language} />
      {/* <EventCountdown/> */}
      <EventDetails language={language} />
      <QuranHadithSection language={language} />
      <InviteeSection language={language} />
      <LocationMap language={language} />
      <ThankYouSection language={language} />
      
    </div>
  )
} 