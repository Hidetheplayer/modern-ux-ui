import { Menu, X } from "lucide-react"
import { useState } from "react"

const Navbar = () => {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false)
  return (
    <nav className="fixed top-0 w-full transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
          {/* logo + name */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="rounded-full overflow-hidden">
              <img src="/logo.png" alt="CodeFlow" className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"/>
            </div>
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-400">Flow</span>
            </span>
          </div>
          {/* nav link */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base">Features</a>
            <a href="#pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">Pricing</a>
            <a href="#testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base">Testimonials</a>
          </div>

          <button 
            className="md:hidden p-2 text-gray-300 hover:text-white cursor-pointer"
            onClick={() => setMobileMenuIsOpen(prev => !prev)}
            >
            {
              mobileMenuIsOpen ? <X /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            }
          </button>
        </div>
      </div>
      { 
        mobileMenuIsOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300">
            <div className="px-4 py-4 sm:py-6 sm:space-y-3 space-y-3">
              <a 
                href="#features" 
                className="text-gray-300 hover:text-white text-sm lg:text-base block"
                onClick={() => setMobileMenuIsOpen(prev => !prev)}
              >
                Features
              </a>
              <a 
                href="#pricing" 
                className="text-gray-300 hover:text-white text-sm lg:text-base block"
                onClick={() => setMobileMenuIsOpen(prev => !prev)}
              >
                Pricing
              </a>
              <a 
                href="#testimonials" 
                className="text-gray-300 hover:text-white text-sm lg:text-base block"
                onClick={() => setMobileMenuIsOpen(prev => !prev)}
              >
                Testimonials
              </a>
            </div>
          </div>
        )
      }
    </nav>
  )
}

export default Navbar