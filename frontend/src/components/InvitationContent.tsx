interface Guest {
  id: string
  name: string
  mobile_no: string
  address: string
}

interface InvitationContentProps {
  guest: Guest
}

export default function InvitationContent({ guest }: InvitationContentProps) {
  return (
    <div className="text-center lg:text-left">
      <div className="text-4xl lg:text-5xl font-cursive my-8" style={{ fontFamily: 'cursive' }}>
        Dear <br /> {guest.name}
      </div>
      <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        Join Us in a Beautiful Beginning
      </h1>
      <p className="text-xl mb-6">Assalam Alaikum,</p>
      <p className="text-lg mb-8 leading-relaxed">
        You are cordially invited to our Nikah ceremony. Your presence will make our special day even more blessed.
      </p>
      {/* <div className="bg-white/20 backdrop-blur-sm rounded-lg shadow-lg p-6 mb-6 border border-white/30">
        <p className="mb-2"><strong>Guest Name:</strong> {guest.name}</p>
        <p className="mb-2"><strong>Mobile No:</strong> {guest.mobile_no}</p>
        <p className="mb-0"><strong>Address:</strong> {guest.address}</p>
      </div> */}
      <p className="italic text-lg">
        May Allah bless this union and grant us happiness in this life and the hereafter. Ameen.
      </p>
    </div>
  )
} 