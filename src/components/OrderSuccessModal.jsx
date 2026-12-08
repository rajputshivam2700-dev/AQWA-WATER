import React from 'react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  MessageSquare, 
  ArrowRight, 
  Download, 
  X 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const OrderSuccessModal = () => {
  const { orderSuccessData, setOrderSuccessData, addToast } = useCart();

  if (!orderSuccessData) return null;

  const handleSendWhatsAppConfirmation = () => {
    const text = `Hello AYUS AQWA!\nI have placed water order #${orderSuccessData.orderId}.\n• Total Payable: ₹${orderSuccessData.totalAmount.toLocaleString('en-IN')}\n• Delivery Address: ${orderSuccessData.shippingInfo.address}, ${orderSuccessData.shippingInfo.city}\n• Contact Number: ${orderSuccessData.shippingInfo.phone}\n\nPlease share dispatch tracking updates once rider leaves plant.`;
    window.open(`https://wa.me/917974785754?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
    addToast('Invoice receipt sent to print / PDF export');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-navy-950/90 backdrop-blur-md animate-fadeIn">
      <div className="relative glass-card bg-navy-950 border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 z-10 shadow-2xl space-y-6">
        
        {/* Close Button */}
        <button
          onClick={() => setOrderSuccessData(null)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="text-xs uppercase font-bold tracking-widest text-aqua-400">
            Order Confirmed · AYUS AQWA
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Thank You, {orderSuccessData.shippingInfo.fullName.split(' ')[0]}!
          </h2>
          <p className="text-xs text-slate-300">
            Your pure water order has been successfully recorded. Our dispatch fleet is loading your sealed containers.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="p-4 rounded-2xl bg-navy-900 border border-white/10 space-y-3 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div>
              <span className="text-slate-400 block text-[10px]">ORDER NUMBER</span>
              <span className="text-base font-bold text-white tracking-wider">{orderSuccessData.orderId}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block text-[10px]">ORDER DATE</span>
              <span className="font-semibold text-slate-200">{orderSuccessData.orderDate}</span>
            </div>
          </div>

          {/* Delivery ETA */}
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-aqua-500/10 border border-aqua-500/20 text-aqua-300">
            <Truck className="w-4 h-4 text-aqua-400 flex-shrink-0" />
            <div>
              <span className="font-bold block">Estimated Delivery: {orderSuccessData.estimatedDelivery}</span>
              <span className="text-[10px] text-slate-300">Shipping to {orderSuccessData.shippingInfo.address}, {orderSuccessData.shippingInfo.city}</span>
            </div>
          </div>

          {/* Items Summary */}
          <div className="space-y-1.5 pt-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Ordered Items:</span>
            {orderSuccessData.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-slate-300 text-xs">
                <span>{item.quantity}x {item.name} ({item.capacity || item.size || `₹${item.price}`})</span>
                <span className="text-white font-semibold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-white/10 text-sm font-bold text-white">
            <span>Payment Mode ({orderSuccessData.paymentMethod})</span>
            <span className="text-aqua-400 text-base font-black">₹{orderSuccessData.totalAmount.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* WhatsApp & Print Actions */}
        <div className="space-y-2">
          <button
            onClick={handleSendWhatsAppConfirmation}
            className="w-full py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Receive WhatsApp Dispatch Updates (+91 98765 43210)</span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>

            <button
              onClick={() => setOrderSuccessData(null)}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-aqua-500 to-cyan-400 text-navy-950 font-bold text-xs uppercase tracking-wider hover:from-aqua-400 hover:to-cyan-300 transition-all cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
