import React, { useState } from 'react';
import { X, PartyPopper, Send, MessageSquare, Phone, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const EventBookingModal = () => {
  const { isEventBookingOpen, setIsEventBookingOpen, getEventWhatsAppLink, addToast, setOrderSuccessData } = useCart();

  const [eventType, setEventType] = useState('Wedding / Reception');
  const [guests, setGuests] = useState(250);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [venue, setVenue] = useState('');

  if (!isEventBookingOpen) return null;

  const estimatedCampers = Math.max(5, Math.round(guests / 10));
  const estimatedBottles = Math.max(2, Math.round(guests / 30));
  const estimatedCost = (estimatedCampers * 75) + (estimatedBottles * 240);

  const handleWhatsApp = () => {
    const data = {
      eventType,
      guests,
      date: date || 'Upcoming Date',
      campers: estimatedCampers,
      bottleBoxes: estimatedBottles,
      name: name || 'Customer',
      phone: phone || '',
      venue: venue || 'Event Venue'
    };
    const url = getEventWhatsAppLink(data);
    window.open(url, '_blank');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !venue) {
      addToast('Please fill all mandatory fields (Name, Phone & Venue).', 'info');
      return;
    }

    const orderRef = `EVENT-AQWA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSuccessData({
      orderId: orderRef,
      items: [
        {
          name: `Bulk Water Booking (${eventType})`,
          capacity: `${estimatedCampers} Chilled Campers (20L) + ${estimatedBottles} Cases of 500ml Bottles`,
          color: `Date: ${date || 'Confirmed on call'}`,
          quantity: 1,
          price: estimatedCost
        }
      ],
      shippingInfo: {
        fullName: name,
        phone: phone,
        address: venue,
        city: 'Event Venue',
        state: 'Local Delivery'
      },
      paymentMethod: 'PAY ON VENUE ARRIVAL (Cash / UPI)',
      totalAmount: estimatedCost,
      orderDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      estimatedDelivery: `2 Hours Prior to Event (${date || 'Confirmed on Call'})`
    });

    setIsEventBookingOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-navy-950/85 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={() => setIsEventBookingOpen(false)} />

      <div className="relative glass-card bg-navy-950 border border-white/15 rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto z-10 shadow-2xl p-6 sm:p-8">
        
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <PartyPopper className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block">
                Instant Event Hydration Quote
              </span>
              <h3 className="text-lg font-bold text-white font-serif">
                Book Water for Weddings & Celebrations
              </h3>
            </div>
          </div>
          <button
            onClick={() => setIsEventBookingOpen(false)}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Event Type</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400"
              >
                <option value="Wedding / Reception">Wedding / Reception</option>
                <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                <option value="Pooja / Religious Meet">Pooja / Religious Meet</option>
                <option value="Corporate Summit">Corporate Summit</option>
                <option value="Community Gathering">Community Gathering</option>
              </select>
            </div>

            <div>
              <label className="text-slate-300 font-semibold block mb-1">Number of Guests</label>
              <input
                type="number"
                min="50"
                step="50"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-navy-900/80 border border-aqua-500/20 flex justify-between items-center">
            <div>
              <span className="text-[11px] text-slate-400 block">Estimated Requirement:</span>
              <span className="font-bold text-white">{estimatedCampers} Chilled Campers (20L) + {estimatedBottles} Cases (500ml)</span>
            </div>
            <span className="text-base font-black text-aqua-400">₹{estimatedCost}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Full Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400"
                required
              />
            </div>

            <div>
              <label className="text-slate-300 font-semibold block mb-1">Phone Number *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 00000"
                className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Event Date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Banquet Hall or Venue Address *</label>
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="e.g. Grand Heritage Palace, Main Road..."
              className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-aqua-400"
              required
            />
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-aqua-500 to-cyan-400 text-navy-950 font-extrabold text-xs uppercase tracking-wider hover:from-aqua-400 hover:to-cyan-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-aqua-500/20"
            >
              <Send className="w-4 h-4" />
              <span>Confirm Event Booking (Pay on Delivery)</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Send 1-Click Booking via WhatsApp</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
