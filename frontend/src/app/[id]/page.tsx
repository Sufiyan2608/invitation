'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

interface Guest {
  id: string
  name: string
  mobile_no: string
  address: string
  relation: string
  invite_code: string
}

interface Props {
  params: { id: string }
}

export default function GuestInvitationPage({ params }: Props) {
  const [guest, setGuest] = useState<Guest | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const fetchGuest = async () => {
      try {
        const res = await axios.get('/api/guest')
        const guests: Guest[] = res.data.guests
        const found = guests.find(g => g.id === params.id)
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
  }, [params.id])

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

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-200 to-blue-200 text-gray-800 p-6">
      <h1 className="text-3xl font-bold mb-4">Bismillah-ir-Rahman-ir-Rahim</h1>
      <p className="mb-2">Assalamu Alaikum {guest.relation} {guest.name},</p>
      <p className="mb-4">You are cordially invited to our Nikah ceremony. Your presence will make our special day even more blessed.</p>
      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <p><strong>Guest Name:</strong> {guest.name}</p>
        <p><strong>Mobile No:</strong> {guest.mobile_no}</p>
        <p><strong>Address:</strong> {guest.address}</p>
        <p><strong>Invite Code:</strong> {guest.invite_code}</p>
      </div>
      <p className="italic">May Allah bless this union and grant us happiness in this life and the hereafter. Ameen.</p>
    </div>
  )
} 