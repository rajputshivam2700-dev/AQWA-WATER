import React, { useState } from 'react';
import { Droplet, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PolicyModal } from './PolicyModal';

export const Footer = ({ onNavigate }) => {
  const { businessInfo } = useCart();
  const [activePolicy, setActivePolicy] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-950 text-white pt-16 pb-12 border-t border-ocean-900 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-ocean-500 to-aqua-400 flex items-center justify-center text-navy-950 shadow-md">
                <Droplet className="w-6 h-6 fill-navy-950" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white font-serif block">
                  AYUS AQWA BOTTLE
                </span>
                <span className="text-[10px] tracking-[0.25em] text-aqua-400 font-bold uppercase block -mt-0.5">
                  Pure Water. Pure Life.
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Dedicated to providing refreshing packaged drinking water with a focus on quality, hygiene and customer satisfaction. Available in ₹10 and ₹20 bottles.
            </p>

            <div className="pt-2 text-xs text-slate-300 space-y-1.5">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-aqua-400" />
                <a href={`tel:${businessInfo.phone}`} className="hover:text-white font-semibold">
                  {businessInfo.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-aqua-400" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-white">
                  {businessInfo.email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNav('hero')} className="hover:text-aqua-400 transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-aqua-400 transition-colors cursor-pointer">
                  Our Products
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-aqua-400 transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('why-us')} className="hover:text-aqua-400 transition-colors cursor-pointer">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-aqua-400 transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left">
                  AYUS AQWA BOTTLE – ₹10
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left">
                  AYUS AQWA BOTTLE – ₹20
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left text-aqua-300 font-semibold">
                  Order 1 Bottle or Bulk
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left">
                  No Minimum Order Quantity
                </button>
              </li>
            </ul>
          </div>

          {/* Policies & Address */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Information & Policies
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => setActivePolicy('privacy')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => setActivePolicy('terms')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => setActivePolicy('returns')} className="hover:text-aqua-400 transition-colors cursor-pointer text-left">
                  Replacement Policy
                </button>
              </li>
              <li className="pt-2 text-[11px] text-slate-400">
                <p>{businessInfo.address}</p>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright © AYUS AQWA BOTTLE */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tracking-wide">
            Copyright © {new Date().getFullYear()} <strong className="text-white">AYUS AQWA BOTTLE</strong>. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-500">
              Pure Packaged Drinking Water · INR (₹)
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white hover:text-aqua-400 transition-all cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Policy Modal */}
      <PolicyModal 
        policy={activePolicy} 
        onClose={() => setActivePolicy(null)} 
      />
    </footer>
  );
};
