import { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-md h-20' : 'bg-transparent h-24'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center">
        
        {/* Logo Section */}
        <div className="shrink-0 flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 relative flex items-center justify-center">
            {/* The Exact Paisley SVG from your HTML */}
            <svg className="w-full h-full text-brand-maroon group-hover:text-brand-gold transition-colors duration-300" viewBox="0 0 100 100" fill="currentColor">
               <path d="M50,15 C50,15 20,40 20,65 C20,85 35,95 50,95 C65,95 80,85 80,65 C80,40 50,15 50,15 Z M50,85 C40,85 35,75 35,65 C35,55 50,35 50,35 C50,35 65,55 65,65 C65,75 60,85 50,85 Z" />
               <circle cx="50" cy="65" r="5" fill="#C5A059" />
            </svg>
          </div>
          <div className="flex flex-col">
              <h1 className="font-display text-3xl text-brand-maroon tracking-wider group-hover:text-brand-gold transition-colors duration-300">Shreeji Arts</h1>
              <div className="flex items-center gap-2">
                  <span className="h-px w-4 bg-brand-gold"></span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Wholesale</p>
                  <span className="h-px w-4 bg-brand-gold"></span>
              </div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {['Home', 'Collections', 'Quality', 'Factory'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-800 hover:text-brand-gold transition text-lg font-medium font-sans italic">
              {item === 'Collections' ? 'Our Collections' : item}
            </a>
          ))}
          <a href="#contact" className="bg-brand-maroon text-brand-light px-6 py-2 rounded-sm hover:bg-brand-gold transition duration-300 text-sm font-bold uppercase tracking-widest border border-brand-maroon hover:border-brand-gold">
            B2B Inquiry
          </a>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden text-brand-maroon hover:text-brand-gold" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX className="text-3xl" /> : <HiMenuAlt3 className="text-3xl" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-light border-t border-brand-gold/20 px-4 pt-4 pb-6 space-y-2 text-center">
           {['Home', 'Collections', 'Quality', 'Factory'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="block py-2 text-xl font-display text-brand-maroon hover:text-brand-gold">
              {item}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsOpen(false)} className="block py-2 text-brand-gold font-bold uppercase tracking-widest mt-4">Contact Us</a>
        </div>
      )}
    </nav>
  );
}