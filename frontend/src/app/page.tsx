// src/app/page.tsx
'use client'
import axios from 'axios'
import SplashCursor from '@/components/reactbits/splashcursor'
import Link from 'next/link'
import { useState } from 'react'

const api = axios.create({
  baseURL: '', // relative to the current domain
})

const HomePage = () => {
  const [apiMessage, setApiMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchApiMessage = async () => {
    setLoading(true)
    setApiMessage(null)
    try {
      const res = await api.get('/api/guest')
      setApiMessage(res.data.message)
    } catch (err) {
      console.error('Error fetching message:', err)
      setApiMessage('Error fetching message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-teal-500 to-pink-500 text-white">
      <SplashCursor/>
      <h1 className="text-4xl font-bold">We are Getting Married!</h1>
      <p className="text-xl mt-4">Join us in celebrating our love on [Wedding Date]</p>
      <Link className="mt-6 px-6 py-3 bg-pink-700 rounded-full hover:bg-pink-600" href="/details">
        View Wedding Details
      </Link>
      <button
        onClick={fetchApiMessage}
        className="mt-8 px-6 py-3 bg-white text-pink-700 rounded-full hover:bg-pink-100 font-semibold"
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Fetch Guest Message'}
      </button>
      {apiMessage && (
        <div className="mt-4 px-4 py-2 bg-pink-800 rounded text-white">
          {apiMessage}
        </div>
      )}
    </div>
  )
}

export default HomePage
