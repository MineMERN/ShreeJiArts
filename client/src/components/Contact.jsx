import { FaMapMarkerAlt, FaWhatsapp, FaHandsHelping } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <FaHandsHelping className="text-brand-gold text-4xl mx-auto mb-4" />
          <h2 className="text-4xl font-display text-brand-maroon">Wholesale Inquiry</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 flex items-center gap-5 border-l-4 border-brand-gold shadow-sm">
              <FaMapMarkerAlt className="text-brand-maroon text-2xl" />
              <div>
                <p className="font-bold">Visit Showroom</p>
                <p className="text-sm text-gray-600">Sanganer Industrial Area, Jaipur</p>
              </div>
            </div>
            <div className="bg-white p-6 flex items-center gap-5 border-l-4 border-brand-gold shadow-sm">
              <FaWhatsapp className="text-brand-maroon text-2xl" />
              <div>
                <p className="font-bold">Direct WhatsApp</p>
                <p className="text-sm text-gray-600">+91 98XXX XXXXX</p>
              </div>
            </div>
          </div>

          <form className="bg-white p-8 shadow-xl space-y-4">
            <input type="text" placeholder="Full Name" className="w-full border-b border-gray-300 py-2 outline-none focus:border-brand-gold" />
            <input type="text" placeholder="Business Name" className="w-full border-b border-gray-300 py-2 outline-none focus:border-brand-gold" />
            <textarea placeholder="Tell us your requirement..." className="w-full border-b border-gray-300 py-2 outline-none focus:border-brand-gold h-24"></textarea>
            <button className="w-full bg-brand-maroon text-white font-display py-4 text-xl hover:bg-brand-gold transition">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
}