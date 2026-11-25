import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Check, 
  Truck, 
  ShieldCheck, 
  Droplet, 
  MessageSquare,
  Sparkles,
  Phone,
  RotateCcw
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductDetailModal = () => {
  const { selectedProduct, setSelectedProduct, addToCart, addToast, setIsEventBookingOpen } = useCart();

  if (!selectedProduct) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState(
    selectedProduct.capacityOptions && selectedProduct.capacityOptions[0]
      ? selectedProduct.capacityOptions[0]
      : selectedProduct.capacity
  );

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, selectedPlan, selectedProduct.capacity);
    setSelectedProduct(null);
  };

  const handleWhatsAppOrder = () => {
    const text = `Hello AYUS AQWA!\nI would like to order:\n• Product: ${selectedProduct.name}\n• Variant / Size: ${selectedPlan}\n• Quantity: ${quantity}\n• Estimated Total: ₹${(selectedProduct.price * quantity).toLocaleString('en-IN')}\n\nPlease share delivery schedule and confirm my order. My Delivery Address: `;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const discountPercent = Math.round(
    ((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-navy-950/85 backdrop-blur-md animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0" 
        onClick={() => setSelectedProduct(null)} 
      />

      <div className="relative glass-card bg-navy-950 border border-white/15 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto z-10 shadow-2xl p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close product view"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Gallery / Image */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/4] bg-navy-900 border border-white/10 group">
              <img
                src={selectedProduct.primaryImage}
                alt={selectedProduct.name}
                className="w-full h-full object-cover object-center"
              />
              {selectedProduct.badge && (
                <div className="absolute top-4 left-4 bg-aqua-500 text-navy-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  {selectedProduct.badge}
                </div>
              )}
            </div>

            {/* Quick Trust Highlights */}
            <div className="p-3.5 rounded-xl bg-navy-900/90 border border-white/5 grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-aqua-400">
                  <Droplet className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Purification</span>
                  <span className="font-bold text-white text-[11px]">10-Stage RO+UV</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Delivery Window</span>
                  <span className="font-bold text-white text-[11px]">30-45 Minutes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Actions */}
          <div className="space-y-5">
            
            {/* Header */}
            <div>
              <span className="text-aqua-400 font-bold uppercase tracking-wider text-xs block mb-1">
                {selectedProduct.categoryName}
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight leading-snug">
                {selectedProduct.name}
              </h2>

              <p className="text-sm text-slate-300 mt-1.5 font-light leading-relaxed">
                {selectedProduct.tagline}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3 text-xs">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-bold text-white text-sm">{selectedProduct.rating}</span>
                </div>
                <span className="text-slate-500">|</span>
                <span className="text-slate-300">{selectedProduct.reviewCount}+ Satisfied Customers</span>
                <span className="text-slate-500">|</span>
                <span className="text-emerald-400 font-medium">100% Sealed Purity Guarantee</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-xl bg-navy-900/70 border border-white/10 flex items-baseline justify-between">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-black text-white">₹{selectedProduct.price.toLocaleString('en-IN')}</span>
                  {selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="text-sm text-slate-400 line-through">
                      ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                      SAVE {discountPercent}%
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-400 block mt-1">
                  Doorstep Delivery & Event Venue Dispatch Available
                </span>
              </div>
            </div>

            {/* Capacity / Plan Options */}
            {selectedProduct.capacityOptions && selectedProduct.capacityOptions.length > 1 && (
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">
                  Select Quantity / Package Option:
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.capacityOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedPlan(opt)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        selectedPlan === opt
                          ? 'bg-aqua-500 text-navy-950 font-bold shadow'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper & Buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-white/15 bg-navy-900 rounded-xl px-2 py-1.5">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 flex items-center justify-center text-slate-300 hover:text-white rounded hover:bg-white/10 text-lg font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-7 h-7 flex items-center justify-center text-slate-300 hover:text-white rounded hover:bg-white/10 text-lg font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Add To Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-aqua-500 to-cyan-400 text-navy-950 font-bold text-sm tracking-wide uppercase hover:from-aqua-400 hover:to-cyan-300 transition-all duration-200 shadow-lg shadow-aqua-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag · ₹{(selectedProduct.price * quantity).toLocaleString('en-IN')}</span>
                </button>
              </div>

              {/* Direct WhatsApp Order */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Instant 1-Click Order via WhatsApp (+91 98765 43210)</span>
              </button>

              {/* Event booking shortcut */}
              {(selectedProduct.category === 'campers' || selectedProduct.category === 'combos' || selectedProduct.id.includes('500ml')) && (
                <button
                  onClick={() => {
                    setSelectedProduct(null);
                    setIsEventBookingOpen(true);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open Wedding & Event Bulk Booking Calculator</span>
                </button>
              )}
            </div>

            {/* Specifications Details */}
            {selectedProduct.specs && (
              <div className="pt-3 border-t border-white/10">
                <span className="text-xs font-bold text-white block mb-2">Technical Specifications & Hygiene:</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(selectedProduct.specs).map(([k, val]) => (
                    <div key={k} className="p-2 rounded-lg bg-white/5 border border-white/5">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
                        {k.replace(/([A-Z])/g, ' $1')}
                      </span>
                      <span className="text-slate-200 font-medium text-xs mt-0.5 block">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features Bullet Points */}
            {selectedProduct.features && (
              <div className="pt-2">
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedProduct.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-aqua-400 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
