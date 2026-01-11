import { FaLayerGroup, FaPaintBrush, FaCut, FaLeaf } from "react-icons/fa";

export default function Quality() {
  const features = [
    { title: "Premium Fabrics", desc: "Sourcing the finest 60x60 Cotton, Rayon (14kg), and pure Silk blends.", icon: <FaLayerGroup /> },
    { title: "Artisan Colors", desc: "100% Color Fastness guaranteed. From Jaipur pastels to deep bridal hues.", icon: <FaPaintBrush /> },
    { title: "Master Tailoring", desc: "Precision interlocking and accurate sizing charts for bulk retail.", icon: <FaCut /> }
  ];

  return (
    <section id="quality" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-brand-accent text-lg italic block">Why Choose Us?</span>
          <h2 className="text-4xl md:text-5xl font-display text-brand-maroon mb-6">Standard of Excellence</h2>
          <div className="flex justify-center items-center gap-4">
            <span className="h-px w-12 bg-brand-gold"></span>
            <FaLeaf className="text-brand-gold text-xl" />
            <span className="h-px w-12 bg-brand-gold"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="text-center p-10 border border-stone-200 bg-brand-light hover:shadow-xl transition-all group">
              <div className="w-20 h-20 mx-auto border-2 border-brand-gold rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold transition duration-500 text-3xl text-brand-maroon group-hover:text-white">
                {f.icon}
              </div>
              <h3 className="text-2xl font-display text-brand-dark mb-4">{f.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 w-full h-4 mandala-border-top"></div>
    </section>
  );
}