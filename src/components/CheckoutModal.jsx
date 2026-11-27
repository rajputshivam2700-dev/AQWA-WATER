import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Banknote, 
  Truck, 
  Lock, 
  ArrowRight 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CheckoutModal = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    subtotal, 
    shippingFee, 
    clearCart, 
    setOrderSuccessData, 
    addToast 
  } = useCart();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'Aditya Verma',
    phone: '7974785754',
    address: 'Apartment 402, Green Valley Towers, Outer Ring Road',
    landmark: 'Near City Mall',
    city: 'Bengaluru',
    pinCode: '560103'
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen || cart.length === 0) return null;

  const totalAmount = subtotal + shippingFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.address) {
      addToast('Please fill all mandatory fields (Name, Phone & Address).', 'info');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const generatedOrderId = `AQWA-WATER-${Math.floor(100000 + Math.random() * 900000)}`;
      
      const orderData = {
        orderId: generatedOrderId,
        items: [...cart],
        shippingInfo: { ...shippingInfo },
        paymentMethod: 'CASH ON DELIVERY (COD)',
        totalAmount,
        orderDate: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }),
        estimatedDelivery: 'Same Day Express Doorstep Delivery'
      };

      setOrderSuccessData(orderData);
      clearCart();
      setIsCheckoutOpen(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-navy-950/85 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={() => setIsCheckoutOpen(false)} />

      <div className="relative glass-card bg-navy-950 border border-white/15 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto z-10 shadow-2xl p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-widest text-aqua-400">
                AYUS AQWA Express Delivery
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                Doorstep & Venue Dispatch
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-serif mt-1">
              Delivery Address & Checkout
            </h2>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePlaceOrder} className="space-y-6">
          
          {/* Shipping Address */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Truck className="w-4 h-4 text-aqua-400" />
              <span>1. Delivery Destination (Home, Office or Event Venue)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  value={shippingInfo.fullName}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Mobile Number (For Call & SMS Tracking) *</label>
                <div className="flex">
                  <span className="px-3 py-2.5 rounded-l-xl bg-navy-950 border border-r-0 border-white/15 text-slate-400 text-xs flex items-center">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-r-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="text-slate-400 block mb-1">Street Address, Apartment or Venue *</label>
                <input
                  type="text"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400 text-sm"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-slate-400 block mb-1">Nearby Landmark (Optional)</label>
                <input
                  type="text"
                  value={shippingInfo.landmark}
                  placeholder="e.g. Near Temple / School / Landmark"
                  onChange={(e) => setShippingInfo({ ...shippingInfo, landmark: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-aqua-400" />
              <span>2. Payment Option (Pay Upon Arrival)</span>
            </h3>

            <div className="p-3.5 rounded-xl border border-aqua-400 bg-aqua-500/10 ring-1 ring-aqua-400 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Banknote className="w-6 h-6 text-emerald-400" />
                <div>
                  <span className="text-xs font-bold text-white block">Cash on Delivery (COD)</span>
                  <span className="text-[10px] text-slate-400">Pay cash upon bottle delivery at your doorstep</span>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
                Selected
              </span>
            </div>
          </div>

          {/* Order Summary Line */}
          <div className="p-4 rounded-xl bg-navy-900 border border-white/10 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Items Total ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Doorstep Delivery</span>
              <span className={shippingFee === 0 ? 'text-emerald-400 font-semibold' : ''}>
                {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
              <span>Total Payable Amount</span>
              <span className="text-aqua-400 font-black">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-aqua-500 to-cyan-400 text-navy-950 font-black text-sm uppercase tracking-wider hover:from-aqua-400 hover:to-cyan-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-aqua-500/20 disabled:opacity-50"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-navy-950" />
                Dispatching Order to Fleet...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span>Confirm Water Order · ₹{totalAmount.toLocaleString('en-IN')}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>

          <p className="text-[10px] text-slate-400 text-center">
            * Our delivery rider will call or SMS you immediately upon departure from the plant.
          </p>

        </form>

      </div>
    </div>
  );
};
