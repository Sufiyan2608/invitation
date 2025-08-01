export default function InvitationVideo() {
  return (
    <div className="flex justify-center lg:justify-end h-screen ">
      <video
        src="/Video.mp4"
        className="w-full max-w-md h-auto object-contain"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  )
} 