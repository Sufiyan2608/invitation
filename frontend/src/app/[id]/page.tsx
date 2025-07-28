'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import SplashCursor from '@/components/reactbits/splashcursor'
import Navbar from '@/components/Navbar'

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
      <div className="pt-16 min-h-screen flex items-center justify-center text-white p-6">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
            {/* <SplashCursor/> */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Join Us in a Beautiful Beginning
            </h1>
            <div className="text-4xl lg:text-5xl font-cursive mb-8" style={{ fontFamily: 'cursive' }}>
              {guest.name}
            </div>
            <p className="text-xl mb-6">Assalam Alaikum,</p>
            <p className="text-lg mb-8 leading-relaxed">
              You are cordially invited to our Nikah ceremony. Your presence will make our special day even more blessed.
            </p>
            {/* <div className="bg-white/20 backdrop-blur-sm rounded-lg shadow-lg p-6 mb-6 border border-white/30">
              <p className="mb-2"><strong>Guest Name:</strong> {guest.name}</p>
              <p className="mb-2"><strong>Mobile No:</strong> {guest.mobile_no}</p>
              <p className="mb-0"><strong>Address:</strong> {guest.address}</p>
            </div> */}
            <p className="italic text-lg">May Allah bless this union and grant us happiness in this life and the hereafter. Ameen.</p>
          </div>
          
          {/* Right Side - Image */}
          <div className="flex justify-center lg:justify-end h-screen">
            <img 
              src="/heroimage.png" 
              alt="Muslim Couple" 
              className="w-full max-w-md h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  )
} 