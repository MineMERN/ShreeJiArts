import { FaStar, FaGem, FaBriefcase, FaFeatherAlt, FaFilePdf, FaArrowRight } from "react-icons/fa";

const items = [
  { title: "Jaipuri Block Prints", material: "Cotton 60x60", icon: <FaStar />, img: "https://images.unsplash.com/photo-1631233390768-45b6fa1cb229?auto=format&fit=crop&w=800&q=80" },
  { title: "Festive Zari Work", material: "Silk Blend", icon: <FaGem />, img: "https://images.unsplash.com/photo-1583391733958-377f07293526?auto=format&fit=crop&w=800&q=80" },
  { title: "Office Wear Solids", material: "Premium Rayon", icon: <FaBriefcase />, img: "https://images.unsplash.com/photo-1622123547144-88981df20f59?auto=format&fit=crop&w=800&q=80" },
  { title: "Designer Muslin", material: "Digital Prints", icon: <FaFeatherAlt />, img: "https://images.unsplash.com/photo-1596773822165-22a849f1db12?auto=format&fit=crop&w=800&q=80" },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
                <h2 className="text-4xl md:text-5xl font-display text-brand-maroon mb-3">Our Collections</h2>
                <p className="text-gray-600 italic text-xl">The art of Indian manufacturing.</p>
            </div>
            <a href="#contact" className="hidden md:flex items-center gap-2 text-brand-maroon hover:text-brand-gold font-bold border-b-2 border-brand-maroon pb-1 transition uppercase tracking-widest text-sm">
                Request Catalog PDF <FaFilePdf />
            </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="group relative bg-white overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border-b-4 border-brand-gold mt-8">
              {/* Image Container */}
              <div className="aspect-3/4 overflow-hidden bg-gray-200 relative">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500"></div>
              </div>
              
              {/* Card Body with Floating Icon */}
              <div className="p-6 text-center relative bg-white">
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-gold text-xl z-10">
                   {item.icon}
                </div>
                <h3 className="text-xl font-display text-brand-dark mt-4">{item.title}</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wide mt-2 font-bold">{item.material}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
             <a href="#contact" className="inline-flex items-center gap-2 text-brand-maroon hover:text-brand-gold font-bold border-b-2 border-brand-maroon pb-1 transition">
                Request Full PDF Catalog <FaArrowRight />
            </a>
        </div>
      </div>
      {/* Decorative Border Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-4 mandala-border-top"></div>
    </section>
  );
}