// src/app/page.tsx
import SplashCursor from '@/components/reactbits/splashcursor'
import Link from 'next/link'

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-teal-500 to-pink-500 text-white">
      <SplashCursor/>
      <h1 className="text-4xl font-bold">We are Getting Married!</h1>
      <p className="text-xl mt-4">Join us in celebrating our love on [Wedding Date]</p>
      <Link className="mt-6 px-6 py-3 bg-pink-700 rounded-full hover:bg-pink-600" href="/details">
        View Wedding Details
      </Link>
    </div>
  )
}

export default HomePage
