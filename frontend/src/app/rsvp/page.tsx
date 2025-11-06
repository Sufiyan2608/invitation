// src/app/rsvp/page.tsx
'use client'

import { useState } from 'react'

const RsvpPage = () => {
  const [name, setName] = useState('')
  const [attending, setAttending] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`RSVP submitted! Name: ${name}, Attending: ${attending}`)
  }
//to be stashed 
  return (
    <div className="px-6 py-12 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-8">RSVP</h1>
      <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="mb-4">
          <label htmlFor="name" className="block text-lg">Name:</label>
          <input
            type="text"
            id="name"
            className="w-full px-4 py-2 border rounded-md"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="attending" className="block text-lg">Will you attend?</label>
          <input
            type="checkbox"
            id="attending"
            checked={attending}
            onChange={() => setAttending(!attending)}
            className="mr-2"
          />
          <span className="text-lg">Yes, I will be there!</span>
        </div>
        <button type="submit" className="mt-4 w-full px-6 py-3 bg-pink-500 text-white rounded-full hover:bg-pink-400">Submit</button>
      </form>
    </div>
  )
}

export default RsvpPage
