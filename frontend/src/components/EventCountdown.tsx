'use client'
import { useEffect, useState } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function EventCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const eventDate = new Date('August 17, 2025 19:30:00').getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = eventDate - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="container mx-auto mt-16 text-center pb-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Countdown to Our Special Day</h2>
      <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-4xl mx-auto">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/30 min-w-0">
          <div className="text-lg md:text-3xl font-bold truncate">{timeLeft.days}</div>
          <div className="text-xs md:text-sm truncate">Days</div>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/30 min-w-0">
          <div className="text-lg md:text-3xl font-bold truncate">{timeLeft.hours}</div>
          <div className="text-xs md:text-sm truncate">Hours</div>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/30 min-w-0">
          <div className="text-lg md:text-3xl font-bold truncate">{timeLeft.minutes}</div>
          <div className="text-xs md:text-sm truncate">Minutes</div>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/30 min-w-0">
          <div className="text-lg md:text-3xl font-bold truncate">{timeLeft.seconds}</div>
          <div className="text-xs md:text-sm truncate">Seconds</div>
        </div>
      </div>
      <p className="text-base md:text-lg mt-4">August 17th, 2025 at 7:30 PM</p>
    </div>
  )
} 