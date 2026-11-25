import React, { useState } from 'react';
import { Mail, ArrowRight, Sparkles, Check, Droplets } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addToast } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'info');
      return;
    }

    setSubscribed(true);
    addToast('Welcome to AYUS AQWA Hydration Club! Promo code AQWA50 has been sent to your email.');
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 border border-bisleri-100 bg-gradient-to-r from-bisleri-50 via-white to-bisleri-50 shadow-lg">
        
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bisleri-100 border border-bisleri-200 text-bisleri-800 text-xs font-semibold tracking-wider uppercase">
            <Droplets className="w-3.5 h-3.5 text-bisleri-600" />
            <span>AYUS AQWA Hydration Club</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif">
            Subscribe for <span className="text-bisleri-600">Exclusive Hydration Offers</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Get instant priority delivery for weekly jar refills and exclusive discounts on bulk wedding & party water bookings. Enjoy <strong className="text-slate-900 font-bold">₹50 OFF</strong> on your first online order.
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-bisleri-500 shadow-sm transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 rounded-full bg-bisleri-500 text-white font-bold text-xs uppercase tracking-wider hover:bg-bisleri-600 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-bisleri-500/20"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-2xl bg-bisleri-100 border border-bisleri-300 max-w-md mx-auto flex items-center justify-center gap-3 text-bisleri-900 animate-fadeIn">
              <div className="w-7 h-7 rounded-full bg-bisleri-500 text-white flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <p className="text-sm font-semibold">
                You're subscribed! Use code <strong className="text-bisleri-800 underline">AQWA50</strong> at checkout.
              </p>
            </div>
          )}

          <p className="text-[11px] text-slate-500">
            No spam. Unsubscribe at any time. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
};
