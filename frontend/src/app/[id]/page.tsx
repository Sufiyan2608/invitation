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
  // Ensure splash shows for at least 3 seconds
  const [notFound, setNotFound] = useState(false)
  const [language, setLanguage] = useState<'EN' | 'UR'>('EN')
  const router = useRouter()
  const params = useParams()
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : ''


  useEffect(() => {
    const MIN_DELAY = 3000; // 3 seconds

    const fetchGuest = async () => {
      try {
        const res = await axios.get(`/api/guest/${id}`)
        const guestData: Guest = res.data.guest
        if (guestData) {
          setGuest(guestData)
        } else {
          setNotFound(true)
        }
      } catch (err) {
        console.error('Error fetching guest:', err)
        setNotFound(true)
      }
    }

    let cancelled = false

    ;(async () => {
      await Promise.all([
        fetchGuest(),
        new Promise((resolve) => setTimeout(resolve, MIN_DELAY))
      ])
      if (!cancelled) setLoading(false)
    })()

    return () => {
      cancelled = true
    }
  }, [id])

  useEffect(() => {
    if (notFound) {
      router.replace('/')
    }
  }, [notFound, router])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-500 to-pink-500 text-white text-center space-y-6 p-6">
        <h1 className="text-3xl md:text-4xl font-bold animate-pulse"  style={{ fontFamily: 'cursive' }}>Assalamu Alaikum!</h1>
        <p className="text-lg md:text-xl max-w-md">We are preparing your personalised wedding invitation. Please hold on for a moment…</p>
        <div className="h-12 w-12 border-4 border-white border-dashed rounded-full animate-spin"></div>
      </div>
    )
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