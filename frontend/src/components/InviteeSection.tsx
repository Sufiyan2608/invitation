'use client'
import { useState } from 'react'
import Image from 'next/image'
import { translations } from '@/lib/translations'

interface Invitee {
  name: string
  age: number
  photo: string
  message: string
  emoji: string
  color: string
}

interface InviteeSectionProps {
  language: 'EN' | 'UR'
}

export default function InviteeSection({ language }: InviteeSectionProps) {
  const [activeInvitee, setActiveInvitee] = useState(0)

  const invitees: Invitee[] = [
    {
      name: "Aaira Ghaziya",
      age: 7,
      photo: "/aaira_new.jpeg", // You'll need to add these photos to public folder
      message: "I'm so excited for the wedding! I can't wait to see the beautiful bride and groom. I promise to be the best flower girl ever! 🌸",
      emoji: "👸",
      color: "from-pink-400 to-purple-400"
    },
    {
      name: "Mohammad Ehan",
      age: 6,
      photo: "/ehan_new.jpeg",
      // message: "I'm going to wear my best clothes and dance at the wedding! I love my uncle and aunt so much! 💃",
      message: "My mom says I look like a prince. I say it’s because it’s a royal wedding! 👑✨",
      emoji: "🕺",
      color: "from-blue-400 to-teal-400"
    },
    {
      name: "Manha Fatima",
      age: 4,
      photo: "/manha_new.jpeg",
      message: "I want to help decorate and make everything beautiful! I'm going to be so happy at the wedding! ✨",
      emoji: "🎀",
      color: "from-purple-400 to-pink-400"
    },
    {
      name: "Hamdan",
      age: 2,
      photo: "/hamdan_new.jpeg",
      // message: "I'm going to play with all the other kids and have so much fun! I can't wait for the party! 🎈",
      message: "I talk little-little… but I shout big-big! Let’s go party! 🥳🗣️",
      emoji: "🎈",
      color: "from-green-400 to-blue-400"
    },
    {
      name: "Daniyal",
      age: 0.2,
      photo: "/daniyal_new.jpeg",
      // message: "I'm the youngest but I'm going to be the cutest guest! I love everyone and I'm so excited! 🥰",
      message: "Goo goo ga ga... Wait, I don’t talk yet! But I’ll be there stealing hearts with my tiny smile and chubby cheeks! 🍼💕",
      emoji: "🥰",
      color: "from-yellow-400 to-orange-400"
    }
  ]

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white">{translations[language].ourLittleBlessings}</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-pink-400 mx-auto rounded-full mb-4"></div>
        <p className="text-lg text-white/80">{translations[language].meetAdorable}</p>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Main Invitee Display */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl mb-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Photo Section */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className={`w-48 h-48 rounded-full bg-gradient-to-br ${invitees[activeInvitee].color} p-1 mx-auto mb-4`}>
                  <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-6xl">
                      <Image 
                        src={invitees[activeInvitee].photo} 
                        alt={invitees[activeInvitee].name} 
                        width={192}
                        height={96}
                        className="w-full h-1/2 object-cover rounded-full" 
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-teal-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Age {invitees[activeInvitee].age}
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white my-2">{invitees[activeInvitee].name}</h3>
              <p className="text-white/80">Our precious {invitees[activeInvitee].age}-year-old blessing</p>
            </div>

            {/* Message Section */}
            <div className="text-center lg:text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl mb-4">{invitees[activeInvitee].emoji}</div>
                <p className="text-lg text-white/90 leading-relaxed italic">
                  &ldquo;{invitees[activeInvitee].message}&rdquo;
                </p>
                <div className="mt-4 text-sm text-white/60">
                  — {invitees[activeInvitee].name}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invitee Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {invitees.map((invitee, index) => (
            <button
              key={index}
              onClick={() => setActiveInvitee(index)}
              className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 border transition-all duration-500 ease-in-out hover:scale-105 ${
                activeInvitee === index
                  ? 'border-white/50 bg-white/20 shadow-lg scale-105'
                  : 'border-white/20 hover:border-white/40'
              }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${invitee.color} p-0.5 mx-auto mb-2`}>
                  <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-xl">
                      <Image 
                        src={invitee.photo} 
                        alt={invitee.name} 
                        width={48}
                        height={48}
                        className="w-full h-12 object-cover rounded-full" 
                      />
                    </div>
                  </div>
                </div>
                <p className="text-sm font-semibold text-white">{invitee.name}</p>
                <p className="text-xs text-white/60">Age {invitee.age}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Special Message */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-teal-400/20 to-pink-400/20 rounded-2xl p-8 border border-white/20">
            <div className="text-4xl mb-4">💝</div>
            <h3 className="text-2xl font-bold text-white mb-4">A Message from Our Little Ones</h3>
            <p className="text-lg text-white/90 leading-relaxed">
              &ldquo;We are so excited to be part of this beautiful celebration! 
              We promise to be the most adorable and well-behaved guests. 
              We can&apos;t wait to see our uncle and aunt start their beautiful journey together! 
              May Allah bless them with happiness and love forever! 💕&rdquo;
            </p>
            <div className="flex justify-center space-x-2 mt-6">
              <span className="text-2xl">👧</span>
              <span className="text-2xl">👶</span>
              <span className="text-2xl">👦</span>
              <span className="text-2xl">👶</span>
              <span className="text-2xl">👶</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 