
import Image from 'next/image'

interface NavbarProps {
  language: 'EN' | 'UR'
  onLanguageToggle: () => void
}

const Navbar = ({ language, onLanguageToggle }: NavbarProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Bismillah */}
          <div className="flex items-center">
            <Image 
              src="/bismillah.png" 
              alt="Bismillah" 
              width={80}
              height={80}
              className="h-20 w-auto object-contain"
            />
          </div>

          {/* Language Toggle Button */}
          <button
            onClick={onLanguageToggle}
            className="px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-gray-800 font-medium hover:bg-white/30 transition-all duration-500 ease-in-out shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {language === 'EN' ? 'اردو' : 'EN'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar 