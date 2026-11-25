import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Truck, 
  MessageSquare, 
  ShieldCheck, 
  Check, 
  Droplets 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalSavings,
    shippingFee,
    freeShippingThreshold,
    amountToFreeShipping,
    freeShippingProgress,
    setIsCheckoutOpen,
    getWhatsAppOrderLink,
    addToast
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'AQWA10') {
      const discount = Math.round(subtotal * 0.10);
      setAppliedPromo({ code, discount, label: '10% Launch Privilege' });
      addToast('Promo AQWA10 applied! 10% discount deducted.');
    } else if (code === 'AQWA50') {
      const discount = 50;
      setAppliedPromo({ code, discount, label: '₹50 Water Voucher' });
      addToast('Promo AQWA50 applied! ₹50 voucher deducted.');
    } else {
      addToast('Invalid promo code. Try AQWA10 or AQWA50.', 'info');
    }
    setPromoCode('');
  };

  const promoDiscount = appliedPromo ? appliedPromo.discount : 0;
  const finalTotal = Math.max(0, subtotal - promoDiscount + shippingFee);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-navy-950 border-l border-white/10 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Droplets className="w-5 h-5 text-aqua-400" />
              <h2 className="text-base sm:text-lg font-bold text-white font-serif">
                Your Water Bag ({cart.reduce((s, i) => s + i.quantity, 0)} items)
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Progress Meter */}
          <div className="px-5 py-3 bg-navy-900/60 border-b border-white/5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                <Truck className="w-3.5 h-3.5 text-aqua-400" />
                {amountToFreeShipping > 0 ? (
                  <span>Add <strong className="text-white">₹{amountToFreeShipping}</strong> more for <strong>FREE Doorstep Delivery</strong></span>
                ) : (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    You unlocked FREE Doorstep Delivery!
                  </span>
                )}
              </span>
              <span className="text-[11px] font-bold text-aqua-400">{freeShippingProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-navy-950 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-aqua-500 to-cyan-300 transition-all duration-300 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-slate-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-white">Your bag is currently empty</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Explore our pure mineral water bottles from 500ml to 20L cans, chilled campers, and dispensers.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-aqua-500/15 border border-aqua-500/30 text-aqua-300 text-xs font-bold hover:bg-aqua-500/25"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.itemKey}
                  className="flex gap-4 p-3.5 rounded-2xl bg-navy-900/60 border border-white/5 relative group"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl bg-navy-950 flex-shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-bold text-white leading-tight line-clamp-2 pr-4">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.itemKey)}
                          className="text-slate-400 hover:text-rose-400 p-1 -mt-1 -mr-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
                        <span className="text-aqua-300 font-semibold">{item.capacity}</span>
                        {item.variantName && item.variantName !== 'Standard' && (
                          <>
                            <span>·</span>
                            <span>{item.variantName}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-white/10 bg-navy-950 rounded-lg px-2 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.itemKey, -1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white font-bold"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.itemKey, 1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white font-bold"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-white">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-navy-900/80 space-y-4">
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (e.g. AQWA10)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-navy-950 border border-white/15 text-xs text-white uppercase placeholder-slate-500 focus:outline-none focus:border-aqua-400"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
                >
                  Apply
                </button>
              </form>

              {appliedPromo && (
                <div className="flex items-center justify-between text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                  <span>{appliedPromo.label} ({appliedPromo.code})</span>
                  <span>-₹{appliedPromo.discount}</span>
                </div>
              )}

              {/* Price Calculation Summary */}
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Doorstep Delivery Fee</span>
                  <span className={shippingFee === 0 ? 'text-emerald-400 font-semibold' : 'text-white'}>
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-white/10">
                  <span>Estimated Total</span>
                  <span className="text-aqua-300 font-black">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-aqua-500 to-cyan-400 text-navy-950 font-black text-xs tracking-wider uppercase hover:from-aqua-400 hover:to-cyan-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-aqua-500/20"
                >
                  <span>Proceed to Checkout · ₹{finalTotal.toLocaleString('en-IN')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={getWhatsAppOrderLink('919876543210')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Send Order via WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-aqua-400" />
                <span>100% Sealed Purity Guarantee · Pay on Delivery (Cash or UPI)</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
