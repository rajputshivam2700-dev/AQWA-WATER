import React from 'react';
import { 
  ArrowRight, 
  Droplet, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ShoppingBag,
  Phone
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Hero = ({ onShopClick }) => {
  const { allProducts, buyNow, setIsCheckoutOpen, setIsCartOpen, cart } = useCart();
  const bottle10 = allProducts[0];
  const bottle20 = allProducts[1];

  const handleShopNow = () => {
    const el = document.getElementById('products') || document.getElementById('shop');
    if (el) {
      const headerOffset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else if (onShopClick) {
      onShopClick();
    } else {
      window.location.hash = '#products';
    }
  };

  const handleOrderNow = () => {
    setIsCartOpen(false);
    if (cart && cart.length > 0) {
      setIsCheckoutOpen(true);
    } else {
      buyNow(bottle10, 1);
    }
  };

  return (
    <section id="hero" className="relative bg-gradient-to-b from-ocean-50 via-white to-ocean-50/50 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Decorative Water Ripple Circles in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-ocean-200/30 via-aqua-100/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-aqua-200/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading, Subheading & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-100/80 border border-ocean-200 text-ocean-800 text-xs font-bold tracking-wider uppercase shadow-xs">
              <Droplet className="w-4 h-4 text-ocean-600 fill-ocean-600" />
              <span>AYUS AQWA BOTTLE · PACKAGED DRINKING WATER</span>
            </div>

            {/* Main Heading & Subheading (Strictly as specified) */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-navy-900 tracking-tight leading-[1.08] font-serif">
                PURE WATER. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 via-ocean-500 to-aqua-500">
                  PURE LIFE.
                </span>
              </h1>
              
              <p className="text-lg sm:text-2xl text-ocean-800 font-semibold font-serif">
                Refresh Your Life With Every Drop.
              </p>

              <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Experience high-end bottled drinking water crafted for purity, safety and refreshing taste. Available in <strong>₹10</strong> and <strong>₹20</strong> bottles. Customers can order even <strong>just ONE bottle</strong> with zero minimum restrictions, or bulk orders for events.
              </p>
            </div>

            {/* Highlight Badges: No MOQ, ₹10, ₹20 */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-ocean-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-ocean-600" />
                <span>Order Even 1 Bottle</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-ocean-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-ocean-600" />
                <span>No Minimum Order</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-ocean-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-ocean-600" />
                <span>Fast & Reliable Delivery</span>
              </div>
            </div>

            {/* Action Buttons: Shop Now & Order Now */}
            <div className="relative z-20 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={handleShopNow}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-ocean-600 hover:bg-ocean-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-ocean-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={handleOrderNow}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-ocean-50 text-ocean-800 border-2 border-ocean-600 font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-ocean-600" />
                <span>Order Now</span>
              </button>
            </div>

          </div>

          {/* Right Column: Premium Showcase of ₹10 & ₹20 Bottles */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-gradient-to-b from-white to-ocean-50 rounded-3xl p-6 sm:p-8 border border-ocean-200 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-ocean-100">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold uppercase tracking-wider text-ocean-800">Available In Stock</span>
                </div>
                <span className="text-xs font-semibold text-slate-500">Instant Delivery</span>
              </div>

              {/* Two Bottles Cards Showcase */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Bottle 1: ₹10 */}
                <div className="bg-white rounded-2xl p-4 border border-ocean-100 shadow-sm flex flex-col justify-between hover:border-ocean-300 hover:shadow-md transition-all text-center group">
                  <div className="relative h-40 bg-ocean-50/50 rounded-xl overflow-hidden mb-3">
                    <img 
                      src={bottle10.primaryImage} 
                      alt="AYUS AQWA BOTTLE ₹10"
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-ocean-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow">
                      ₹10
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-navy-900 leading-tight">AYUS AQWA BOTTLE</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{bottle10.size}</p>
                    <p className="text-base font-black text-ocean-700 mt-1 font-serif">₹10</p>
                  </div>
                  <button
                    onClick={() => buyNow(bottle10, 1)}
                    className="w-full mt-3 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-[11px] uppercase tracking-wider transition-colors shadow-xs"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Bottle 2: ₹20 */}
                <div className="bg-white rounded-2xl p-4 border border-ocean-100 shadow-sm flex flex-col justify-between hover:border-ocean-300 hover:shadow-md transition-all text-center group">
                  <div className="relative h-40 bg-ocean-50/50 rounded-xl overflow-hidden mb-3">
                    <img 
                      src={bottle20.primaryImage} 
                      alt="AYUS AQWA BOTTLE ₹20"
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-aqua-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow">
                      ₹20
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-navy-900 leading-tight">AYUS AQWA BOTTLE</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{bottle20.size}</p>
                    <p className="text-base font-black text-ocean-700 mt-1 font-serif">₹20</p>
                  </div>
                  <button
                    onClick={() => buyNow(bottle20, 1)}
                    className="w-full mt-3 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-[11px] uppercase tracking-wider transition-colors shadow-xs"
                  >
                    Buy Now
                  </button>
                </div>

              </div>

              {/* Bottom Assurance Note */}
              <div className="p-3 bg-ocean-50/80 rounded-xl border border-ocean-100 flex items-center gap-2.5 text-xs text-ocean-900">
                <ShieldCheck className="w-4 h-4 text-ocean-600 flex-shrink-0" />
                <span className="font-medium text-[11px]">Customers can order ₹10 and ₹20 bottles together in one single order.</span>
              </div>

            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
