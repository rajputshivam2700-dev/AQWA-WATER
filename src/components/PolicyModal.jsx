import React from 'react';
import { X, ShieldCheck, FileText, RotateCcw, Truck } from 'lucide-react';

export const PolicyModal = ({ policy, onClose }) => {
  if (!policy) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      icon: ShieldCheck,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p><strong>Last Updated: November 2024</strong></p>
          <p>At <strong>AYUS AQWA</strong>, we respect your privacy and are committed to safeguarding your personal data in accordance with applicable Indian laws.</p>
          <h4 className="font-bold text-white text-base">1. Information We Collect</h4>
          <p>We only collect information necessary to fulfill your doorstep water delivery and wedding venue logistics, such as customer name, mobile phone number, delivery address, and preferred delivery time slots.</p>
          <h4 className="font-bold text-white text-base">2. Payment & Cash on Delivery</h4>
          <p>All payments are accepted either via Cash on Delivery (COD) or doorstep UPI scan upon bottle arrival. We never store financial credentials or banking PINs.</p>
          <h4 className="font-bold text-white text-base">3. WhatsApp Communications</h4>
          <p>When you click to book or inquire via WhatsApp, communications take place directly on WhatsApp's end-to-end encrypted platform for dispatch coordination.</p>
        </div>
      )
    },
    terms: {
      title: 'Terms and Conditions',
      icon: FileText,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p><strong>Welcome to AYUS AQWA.</strong></p>
          <p>By placing an order for our water jars, bottles, or event packages, you agree to these Terms and Conditions.</p>
          <h4 className="font-bold text-white text-base">1. Water Quality & Standards</h4>
          <p>All packaged drinking water meets BIS and FSSAI standards. Our TDS is regulated between 100-130 ppm with strict automated 10-stage RO and UV sterilization.</p>
          <h4 className="font-bold text-white text-base">2. Empty Can Return & Security Deposit</h4>
          <p>20L standard jars and 20L chilled campers remain the reusable property of AYUS AQWA. Empties must be returned upon subsequent refill deliveries or picked up following your wedding or celebration.</p>
          <h4 className="font-bold text-white text-base">3. Event Order Guarantees</h4>
          <p>Wedding and event bookings confirmed 48 hours in advance are guaranteed delivery to the venue 2 hours prior to the scheduled event time.</p>
        </div>
      )
    },
    returns: {
      title: 'Jar Replacement & Return Policy',
      icon: RotateCcw,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <h4 className="font-bold text-white text-base">1. Defective Seal or Leakage Guarantee</h4>
          <p>If any water can or bottle arrives with a compromised tamper seal or leaking tap, our delivery rider will instantly replace it with a fresh sealed unit free of cost.</p>
          <h4 className="font-bold text-white text-base">2. Security Deposit Refund</h4>
          <p>If you discontinue regular jar delivery services, any initial jar security deposit is refunded 100% upon returning the undamaged empty containers.</p>
        </div>
      )
    },
    shipping: {
      title: 'Doorstep & Venue Delivery Policy',
      icon: Truck,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <h4 className="font-bold text-white text-base">1. Free Delivery Threshold</h4>
          <p>Doorstep delivery is 100% FREE for all orders above ₹150 (approx 3+ cans). A nominal ₹25 delivery fee applies to single can orders.</p>
          <h4 className="font-bold text-white text-base">2. Delivery Time Slots</h4>
          <p>• Immediate Express: Within 30 to 45 minutes.<br />• Morning Slot: 7:00 AM – 10:00 AM.<br />• Evening Slot: 5:00 PM – 8:00 PM.<br />• Wedding & Event Bookings: Staged 2 hours prior to celebration.</p>
        </div>
      )
    }
  };

  const current = content[policy];
  if (!current) return null;
  const IconComponent = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative glass-card bg-navy-950 border border-white/15 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 z-10 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-aqua-500/10 text-aqua-400">
              <IconComponent className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white font-serif">{current.title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {current.body}
      </div>
    </div>
  );
};
