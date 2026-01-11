import { FaInstagram, FaFacebookF, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-display text-brand-gold mb-4">Shreeji Arts</h2>
        <p className="text-stone-500 mb-8 max-w-md mx-auto italic">Manufacturing traditions and delivering elegance across the globe since 2014.</p>
        
        <div className="flex justify-center space-x-6 mb-10">
          <a href="#" className="w-10 h-10 border border-brand-gold/30 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition"><FaInstagram /></a>
          <a href="#" className="w-10 h-10 border border-brand-gold/30 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition"><FaFacebookF /></a>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-[0.2em] text-stone-600">
          <p>© 2026 Shreeji Arts Jaipur</p>
          <p className="mt-4 md:mt-0 flex items-center gap-2">Handcrafted with <FaHeart className="text-red-900" /> in India</p>
        </div>
      </div>
    </footer>
  );
}