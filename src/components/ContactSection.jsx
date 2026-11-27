import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  MessageSquare, 
  ExternalLink, 
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ContactSection = () => {
  const { businessInfo, addToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      addToast('Please enter your name and phone number.', 'info');
      return;
    }

    setSubmitted(true);
    addToast('Thank you! Your message has been sent. We will contact you shortly.');
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(`Hello AYUS AQWA BOTTLE! I want to inquire about ordering packaged drinking water bottles.`);
    window.open(`https://wa.me/${businessInfo.whatsappPhone}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50/60 border-t border-ocean-100">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-100/80 border border-ocean-200 text-ocean-800 text-xs font-bold tracking-wider uppercase">
          <Phone className="w-3.5 h-3.5 text-ocean-600" />
          <span>Get in Touch</span>
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-navy-900 font-serif tracking-tight">
          CONTACT <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">AYUS AQWA BOTTLE</span>
        </h2>
        
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Have an inquiry, bulk event order requirement, or want fast delivery to your location? Contact our team directly via phone, WhatsApp or visit our location.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Direct Contact Info & WhatsApp CTA */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick WhatsApp Action Banner */}
          <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-emerald-600 via-teal-600 to-ocean-700 text-white shadow-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Instant WhatsApp Orders</span>
            </div>
            
            <h3 className="text-2xl font-bold font-serif leading-tight">
              Order Directly on WhatsApp
            </h3>
            
            <p className="text-xs sm:text-sm text-emerald-50 leading-relaxed font-light">
              Send a quick message on WhatsApp with your location and number of ₹10 or ₹20 bottles. We process orders immediately.
            </p>

            <button
              onClick={handleWhatsAppDirect}
              className="w-full py-3.5 px-6 rounded-full bg-white text-emerald-800 font-extrabold text-xs uppercase tracking-wider hover:bg-emerald-50 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-emerald-800" />
              <span>Chat on WhatsApp ({businessInfo.phone})</span>
            </button>
          </div>

          {/* Business Info Cards (Editable) */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-ocean-100 shadow-sm space-y-5">
            <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
              Business Contact Details
            </h4>

            <div className="space-y-4 text-xs text-slate-600">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-ocean-50 text-ocean-600 border border-ocean-100 flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-navy-900">Phone Number</p>
                  <a href={`tel:${businessInfo.phone}`} className="text-ocean-700 font-semibold hover:underline text-sm">
                    {businessInfo.phone}
                  </a>
                  <p className="text-[11px] text-slate-500">Mon - Sun (8:00 AM - 9:00 PM)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-ocean-50 text-ocean-600 border border-ocean-100 flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-navy-900">Email Address</p>
                  <a href={`mailto:${businessInfo.email}`} className="text-ocean-700 font-semibold hover:underline">
                    {businessInfo.email}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-ocean-50 text-ocean-600 border border-ocean-100 flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-navy-900">Business Address</p>
                  <p className="text-slate-600">{businessInfo.address}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Contact Form & Google Map Embed */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-ocean-100 shadow-xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-navy-900 font-serif">
                  Send Us a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-ocean-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-ocean-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Your Message / Order Requirement
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g. I need 20 bottles of ₹20 delivered tomorrow morning at my address."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-ocean-500 focus:bg-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-ocean-600 hover:bg-ocean-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-ocean-600/25 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 font-serif">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Our team will contact you shortly on <strong>{formData.phone}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 rounded-full bg-slate-100 text-slate-700 font-bold text-xs uppercase hover:bg-slate-200 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Configurable Google Maps Card */}
          <div className="bg-white rounded-3xl p-6 border border-ocean-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-ocean-600" />
                <span className="font-bold text-navy-900 text-xs">Our Location on Google Maps</span>
              </div>
              <a
                href={businessInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-ocean-600 hover:underline flex items-center gap-1"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Interactive Map Frame */}
            <div className="w-full h-48 rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-100">
              <iframe
                title="AYUS AQWA BOTTLE Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.86111162464!2d77.10249019999999!3d28.7040592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
