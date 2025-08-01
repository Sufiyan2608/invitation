import InvitationContent from './InvitationContent'
import InvitationVideo from './InvitationVideo'

interface Guest {
  id: string
  name: string
  mobile_no: string
  address: string
}

interface InvitationLayoutProps {
  guest: Guest
}

export default function InvitationLayout({ guest }: InvitationLayoutProps) {
  return (
    <div className="pt-16 min-h-screen flex items-center justify-center text-white p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Text Content */}
        <InvitationContent guest={guest} />
        
        {/* Right Side - Video */}
        <InvitationVideo />
      </div>
    </div>
  )
} 