export default function Home() {
  return (
    <section id="home" className="relative pt-24 h-screen min-h-150 flex items-center hero-bg">
      {/* Decorative Border Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-4 z-20 mandala-border-top"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="border-y-2 border-brand-gold/30 py-12 bg-black/40 backdrop-blur-sm inline-block px-8 md:px-20 rounded-sm">
          <span className="text-brand-gold text-sm md:text-base font-bold tracking-[0.3em] uppercase mb-4 block">
            ~ Exclusive Wholesale Manufacturer ~
          </span>
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-display text-white mb-6 leading-tight drop-shadow-lg">
            Shreeji Arts
          </h2>
          <p className="text-gray-200 text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-sans italic font-light">
            "Crafting elegance in every thread. We manufacture traditions for the modern world."
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#collections" className="px-10 py-4 bg-brand-gold text-brand-dark font-display text-lg tracking-wider hover:bg-white transition duration-500 shadow-[0_0_20px_rgba(197,160,89,0.5)]">
              Explore Catalog
            </a>
            <a href="#contact" className="px-10 py-4 border border-brand-gold text-brand-gold font-display text-lg tracking-wider hover:bg-brand-gold hover:text-brand-dark transition duration-500">
              Become a Partner
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}