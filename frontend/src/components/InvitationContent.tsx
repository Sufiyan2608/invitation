import { translations } from '@/lib/translations'

interface Guest {
  id: string
  name: string
  mobile_no: string
  address: string
}

interface InvitationContentProps {
  guest: Guest
  language: 'EN' | 'UR'
}

export default function InvitationContent({ guest, language }: InvitationContentProps) {
  return (
    <div className="text-center lg:text-left">
      <div className="text-4xl lg:text-5xl font-cursive my-8" style={{ fontFamily: 'cursive' }}>
        {/* {translations[language].dear} */}
         <br /> {guest.name}
      </div>
      <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        {translations[language].title}
      </h1>
      <p className="text-xl mb-6">{translations[language].greeting}</p>
      <p className="text-lg mb-8 leading-relaxed">
        {translations[language].invitationText}
      </p>
      {/* <div className="bg-white/20 backdrop-blur-sm rounded-lg shadow-lg p-6 mb-6 border border-white/30">
        <p className="mb-2"><strong>Guest Name:</strong> {guest.name}</p>
        <p className="mb-2"><strong>Mobile No:</strong> {guest.mobile_no}</p>
        <p className="mb-0"><strong>Address:</strong> {guest.address}</p>
      </div> */}
      <p className="italic text-lg">
        {translations[language].blessing}
      </p>
    </div>
  )
} 