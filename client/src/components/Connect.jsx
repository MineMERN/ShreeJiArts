import { useEffect, useState } from "react";
import {
  FaHandsHelping,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("contactForm");
    return saved
      ? JSON.parse(saved)
      : {
          name: "",
          business: "",
          phone: "",
          goodsType: "Kurti Sets with Dupatta",
          message: "",
        };
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("contactForm", JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        localStorage.removeItem("contactForm");
        setFormData({
          name: "",
          business: "",
          phone: "",
          goodsType: "Kurti Sets with Dupatta",
          message: "",
        });
        setSuccess(true);
      }
    } catch (err) {
      if(err instanceof Error)
        alert("Failed to send inquiry. Error: ", err.message);
      else
        alert("Failed to send inquiry",);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-light relative">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-16">
          <FaHandsHelping className="text-4xl text-brand-gold mx-auto mb-4" />
          <h2 className="text-4xl font-display text-brand-maroon">
            Partner With Us
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-10 shadow-lg space-y-6 max-w-2xl mx-auto"
        >
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full p-3 border"
            required
          />

          <input
            name="business"
            value={formData.business}
            onChange={handleChange}
            placeholder="Business Name"
            className="w-full p-3 border"
            required
          />

          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full p-3 border"
            required
          />

          <select
            name="goodsType"
            value={formData.goodsType}
            onChange={handleChange}
            className="w-full p-3 border"
          >
            <option>Kurti Sets with Dupatta</option>
            <option>Only Kurtis</option>
            <option>Bottom Wear</option>
            <option>Mix Lot</option>
          </select>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            className="w-full p-3 border"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-maroon text-white py-3"
          >
            {loading ? "Sending..." : "Send Inquiry"}
          </button>

          {success && (
            <p className="text-green-600 text-center">
              Inquiry sent successfully!
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;


// swjd pxjh pqhe smdz
// import {
  //   FaHandsHelping,
  //   FaMapMarkerAlt,
  //   FaPhoneAlt,
  //   FaEnvelope,
  // } from "react-icons/fa";
  
  // const Connect = () => {
    //   return (
      //     <section id="contact" className="py-24 bg-brand-light relative">
      //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      //         {/* Header */}
//         <div className="text-center mb-16 reveal active">
//           <FaHandsHelping className="text-4xl text-brand-gold mb-4 mx-auto" />

//           <h2 className="text-4xl md:text-5xl font-display text-brand-maroon mb-4">
//             Partner With Us
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto text-lg">
//             We deal exclusively in wholesale. Contact us to visit our unit or
//             request the latest catalog with pricing.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Contact Info */}
//           <div className="bg-white p-10 shadow-lg border-t-4 border-brand-gold reveal active">
//             <h3 className="text-3xl font-display text-brand-dark mb-8">
//               Contact Details
//             </h3>

//             <div className="space-y-8">
//               {/* Address */}
//               <div className="flex items-start group">
//                 <div className="w-12 h-12 bg-brand-light border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-maroon mt-1 group-hover:bg-brand-gold group-hover:text-white transition">
//                   <FaMapMarkerAlt className="text-xl" />
//                 </div>
//                 <div className="ml-6">
//                   <h4 className="font-bold text-gray-900 font-display text-xl">
//                     Manufacturing Unit
//                   </h4>
//                   <p className="text-gray-600 text-lg mt-2 font-light">
//                     Plot No. 45, Textile Park Ind. Area,
//                     <br />
//                     Sitapura Industrial Zone,
//                     <br />
//                     Jaipur, Rajasthan - 302022
//                   </p>
//                 </div>
//               </div>

//               {/* Phone */}
//               <div className="flex items-start group">
//                 <div className="w-12 h-12 bg-brand-light border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-maroon mt-1 group-hover:bg-brand-gold group-hover:text-white transition">
//                   <FaPhoneAlt className="text-xl" />
//                 </div>
//                 <div className="ml-6">
//                   <h4 className="font-bold text-gray-900 font-display text-xl">
//                     Phone / WhatsApp
//                   </h4>
//                   <p className="text-gray-600 text-lg mt-2 font-light">
//                     +91 98765 43210
//                   </p>
//                   <p className="text-gray-600 text-lg font-light">
//                     +91 98765 09876
//                   </p>
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="flex items-start group">
//                 <div className="w-12 h-12 bg-brand-light border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-maroon mt-1 group-hover:bg-brand-gold group-hover:text-white transition">
//                   <FaEnvelope className="text-xl" />
//                 </div>
//                 <div className="ml-6">
//                   <h4 className="font-bold text-gray-900 font-display text-xl">
//                     Email
//                   </h4>
//                   <p className="text-gray-600 text-lg mt-2 font-light">
//                     orders@shreejiarts.com
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Inquiry Form */}
//           <div className="reveal delay-100 active">
//             <div className="bg-white p-10 shadow-lg relative overflow-hidden">
//               {/* Watermark */}
//               <div className="absolute -right-10 -bottom-10 w-40 h-40 opacity-10 footer-mandala"></div>

//               <h3 className="text-3xl font-display text-brand-dark mb-8">
//                 Send Inquiry
//               </h3>

//               <form id="contactForm" className="space-y-6 relative z-10">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                       Your Name
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                       placeholder="John Doe"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                       Business Name
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                       placeholder="Your Boutique"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                     placeholder="+91 XXXXX XXXXX"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                     Type of Goods
//                   </label>
//                   <select className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg text-gray-700">
//                     <option>Kurti Sets with Dupatta</option>
//                     <option>Only Kurtis</option>
//                     <option>Bottom Wear</option>
//                     <option>Mix Lot</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                     Message
//                   </label>
//                   <textarea
//                     rows="3"
//                     className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                     placeholder="I need 50 sets of Jaipuri print..."
//                   ></textarea>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-brand-maroon text-white font-display text-xl py-4 hover:bg-brand-dark transition duration-300 shadow-lg border border-brand-maroon"
//                 >
//                   Send Request
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Connect;
// const Connect = () => {
//   return (
//     <section id="contact" className="py-24 bg-brand-light relative">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-16 reveal active">
//           <i className="fas fa-hands-helping text-4xl text-brand-gold mb-4"></i>
//           <h2 className="text-4xl md:text-5xl font-display text-brand-maroon mb-4">
//             Partner With Us
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto text-lg">
//             We deal exclusively in wholesale. Contact us to visit our unit or
//             request the latest catalog with pricing.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Contact Info */}
//           <div className="bg-white p-10 shadow-lg border-t-4 border-brand-gold reveal active">
//             <h3 className="text-3xl font-display text-brand-dark mb-8">
//               Contact Details
//             </h3>

//             <div className="space-y-8">
//               {/* Address */}
//               <div className="flex items-start group">
//                 <div className="w-12 h-12 bg-brand-light border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-maroon mt-1 group-hover:bg-brand-gold group-hover:text-white transition">
//                   <i className="fas fa-map-marker-alt text-xl"></i>
//                 </div>
//                 <div className="ml-6">
//                   <h4 className="font-bold text-gray-900 font-display text-xl">
//                     Manufacturing Unit
//                   </h4>
//                   <p className="text-gray-600 text-lg mt-2 font-light">
//                     Plot No. 45, Textile Park Ind. Area,
//                     <br />
//                     Sitapura Industrial Zone,
//                     <br />
//                     Jaipur, Rajasthan - 302022
//                   </p>
//                 </div>
//               </div>

//               {/* Phone */}
//               <div className="flex items-start group">
//                 <div className="w-12 h-12 bg-brand-light border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-maroon mt-1 group-hover:bg-brand-gold group-hover:text-white transition">
//                   <i className="fas fa-phone-alt text-xl"></i>
//                 </div>
//                 <div className="ml-6">
//                   <h4 className="font-bold text-gray-900 font-display text-xl">
//                     Phone / WhatsApp
//                   </h4>
//                   <p className="text-gray-600 text-lg mt-2 font-light">
//                     +91 98765 43210
//                   </p>
//                   <p className="text-gray-600 text-lg font-light">
//                     +91 98765 09876
//                   </p>
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="flex items-start group">
//                 <div className="w-12 h-12 bg-brand-light border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-maroon mt-1 group-hover:bg-brand-gold group-hover:text-white transition">
//                   <i className="fas fa-envelope text-xl"></i>
//                 </div>
//                 <div className="ml-6">
//                   <h4 className="font-bold text-gray-900 font-display text-xl">
//                     Email
//                   </h4>
//                   <p className="text-gray-600 text-lg mt-2 font-light">
//                     orders@shreejiarts.com
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Inquiry Form */}
//           <div className="reveal delay-100 active">
//             <div className="bg-white p-10 shadow-lg relative overflow-hidden">
//               {/* Watermark */}
//               <div className="absolute -right-10 -bottom-10 w-40 h-40 opacity-10 footer-mandala"></div>

//               <h3 className="text-3xl font-display text-brand-dark mb-8">
//                 Send Inquiry
//               </h3>

//               <form id="contactForm" className="space-y-6 relative z-10">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                       Your Name
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                       placeholder="John Doe"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                       Business Name
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                       placeholder="Your Boutique"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                     placeholder="+91 XXXXX XXXXX"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                     Type of Goods
//                   </label>
//                   <select className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg text-gray-700">
//                     <option>Kurti Sets with Dupatta</option>
//                     <option>Only Kurtis</option>
//                     <option>Bottom Wear</option>
//                     <option>Mix Lot</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-brand-maroon uppercase tracking-wide mb-2">
//                     Message
//                   </label>
//                   <textarea
//                     rows="3"
//                     className="w-full bg-stone-50 border-b-2 border-stone-200 p-3 focus:border-brand-gold outline-none transition font-serif text-lg"
//                     placeholder="I need 50 sets of Jaipuri print..."
//                   ></textarea>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-brand-maroon text-white font-display text-xl py-4 hover:bg-brand-dark transition duration-300 shadow-lg border border-brand-maroon"
//                 >
//                   Send Request
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Connect;
