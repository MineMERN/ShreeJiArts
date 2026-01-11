import { FaIndustry, FaPencilRuler } from "react-icons/fa";

export default function Factory() {
  return (
    <section id="factory" className="py-24 bg-brand-dark text-white relative overflow-hidden">
        {/* Background Blurs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-maroon opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        
        {/* Mandala Pattern Overlay */}
        <div className="absolute inset-0 footer-mandala opacity-5 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm mb-4 block">~ Our Backbone ~</span>
                    <h2 className="text-4xl md:text-6xl font-display mb-8 leading-tight">The Manufacturing Unit</h2>
                    <p className="text-stone-300 mb-8 leading-loose text-lg font-light">
                        Located in the textile heart of India, our state-of-the-art facility is equipped to handle bulk orders with precision. We combine traditional craftsmanship with modern machinery to deliver consistency in every stitch.
                    </p>
                    
                    <div className="space-y-6 mb-10">
                        <div className="flex items-center p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                            <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold mr-4">
                                <FaIndustry className="text-xl" />
                            </div>
                            <div>
                                <strong className="block text-white text-xl font-display">High Capacity</strong>
                                <span className="text-sm text-stone-400">5,000+ units per week capacity.</span>
                            </div>
                        </div>
                        <div className="flex items-center p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                            <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold mr-4">
                                <FaPencilRuler className="text-xl" />
                            </div>
                            <div>
                                <strong className="block text-white text-xl font-display">In-House Design</strong>
                                <span class="text-sm text-stone-400">Trending patterns created weekly.</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-8 border-t border-white/10 pt-8">
                        <div>
                            <span className="block text-4xl font-display text-brand-gold">500+</span>
                            <span class="text-xs uppercase tracking-widest text-stone-500">Wholesalers</span>
                        </div>
                        <div className="w-px h-12 bg-white/10"></div>
                        <div>
                            <span class="block text-4xl font-display text-brand-gold">10+</span>
                            <span class="text-xs uppercase tracking-widest text-stone-500">Years Exp.</span>
                        </div>
                    </div>
                </div>
                
                <div className="relative mt-12 lg:mt-0">
                    <div className="border-8 border-white/5 p-4 rounded-t-full">
                        <img src="https://images.unsplash.com/photo-1549497557-d54b2f6a7b96?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Sewing Machine Manufacturing" className="w-full rounded-t-full shadow-2xl grayscale hover:grayscale-0 transition duration-700" />
                    </div>
                    {/* Decorative Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-brand-maroon p-6 text-white shadow-xl border border-brand-gold/30">
                        <p className="font-display text-2xl">Make in India</p>
                        <p className="text-xs text-brand-gold uppercase tracking-widest">Proudly Manufactured</p>
                    </div>
                </div>
            </div>
        </div>
        {/* Decorative Border Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-4 mandala-border-top z-20"></div>
    </section>
  );
}