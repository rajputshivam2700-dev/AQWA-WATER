import React, { useState } from 'react';
import { 
  PartyPopper, 
  Calendar, 
  Users, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Truck, 
  Droplet, 
  Send,
  MessageSquare
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const EventBookingSection = () => {
  const { getEventWhatsAppLink, addToast, setOrderSuccessData } = useCart();

  const [eventType, setEventType] = useState('Wedding / Reception');
  const [guests, setGuests] = useState(300);
  const [eventDate, setEventDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [venue, setVenue] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Dynamic calculations based on guests count
  // Rates: 20L Chilled Camper @ ₹35 each, 500ml Peti (24 bottles) @ ₹150 each
  const estimatedCampers20L = Math.max(5, Math.round(guests / 10)); // e.g. 300 guests = 30 campers
  const estimatedBottleBoxes = Math.max(2, Math.round(guests / 30)); // 300 guests = 10 petis (240 bottles)
  const estimatedTotalCost = (estimatedCampers20L * 35) + (estimatedBottleBoxes * 150);

  const handleWhatsAppBooking = () => {
    if (!phone && !name) {
      addToast('Please enter your name and phone number', 'info');
    }
    const eventData = {
      eventType,
      guests,
      date: eventDate || 'Upcoming Date',
      campers: estimatedCampers20L,
      bottleBoxes: estimatedBottleBoxes,
      name: name || 'Customer',
      phone: phone || '',
      venue: venue || 'Banquet Hall / Venue'
    };
    const url = getEventWhatsAppLink(eventData, '917974785754');
    window.open(url, '_blank');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !venue) {
      addToast('Please fill all mandatory fields (Name, Phone & Venue).', 'info');
      return;
    }

    const bookingRef = `EVENT-AQWA-${Math.floor(100000 + Math.random() * 900000)}`;
    
    addToast('Wedding & event water booking received! Our team will contact you within 15 minutes.');

    setOrderSuccessData({
      orderId: bookingRef,
      items: [
        {
          name: `Bulk Event Water Supply (${eventType})`,
          capacity: `${estimatedCampers20L}x 20L Chilled Campers + ${estimatedBottleBoxes}x 500ml Petis (24 bottles/peti)`,
          color: `Date: ${eventDate || 'Confirmed with coordinator'}`,
          quantity: 1,
          price: estimatedTotalCost
        }
      ],
      shippingInfo: {
        fullName: name,
        phone: phone,
        address: venue,
        city: 'Event Venue',
        state: 'Local Delivery'
      },
      paymentMethod: 'PAY ON VENUE DELIVERY (Cash / UPI)',
      totalAmount: estimatedTotalCost,
      orderDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      estimatedDelivery: `Guaranteed 2 Hours Prior to Event (${eventDate || 'Confirmed on call'})`
    });
  };

  return (
    <section id="event-booking" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 border-t border-slate-100">
      {/* Top Banner Badge */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold tracking-wider uppercase">
          <PartyPopper className="w-4 h-4 text-amber-500" />
          <span>Special Bulk Water Supply for Weddings, Receptions & Celebrations</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-serif leading-tight">
          BOOK WATER FOR <span className="text-bisleri-600">WEDDINGS & PARTIES</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Order 20L pre-chilled insulated campers with taps (at just ₹35/camper), 500ml water bottle petis (at ₹150/peti of 24), and complimentary paper cups. Delivered directly to your banquet hall or home.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Side: Smart Calculator & Benefits */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Interactive Calculator Card */}
          <div className="rounded-3xl p-6 sm:p-7 border border-slate-200 bg-white shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-bisleri-600" />
                <h3 className="font-bold text-slate-900 text-base">Smart Event Water Calculator</h3>
              </div>
              <span className="text-[11px] font-semibold text-bisleri-700 bg-bisleri-50 px-2.5 py-0.5 rounded-full border border-bisleri-200">
                Instant Estimate
              </span>
            </div>

            {/* Event Type Select */}
            <div className="space-y-3 mb-5">
              <label className="text-xs font-semibold text-slate-700 block">
                1. Select Event Type:
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Wedding / Reception', 'Birthday / Anniversary', 'Pooja / Religious Meet', 'Corporate Summit'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEventType(type)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer font-medium ${
                      eventType === type
                        ? 'border-bisleri-500 bg-bisleri-50 text-bisleri-800 font-bold ring-1 ring-bisleri-500'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Guest Count Slider */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">2. Estimated Number of Guests:</span>
                <span className="text-base font-black text-bisleri-700 bg-bisleri-50 px-3 py-1 rounded-lg border border-bisleri-200">
                  {guests} Guests
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="50"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-bisleri-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>50 Guests</span>
                <span>500 Guests</span>
                <span>1,000 Guests</span>
                <span>2,500+ Guests</span>
              </div>
            </div>

            {/* Recommended Supplies Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <h4 className="text-[11px] uppercase tracking-wider text-amber-700 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Recommended Package for {guests} Guests:</span>
              </h4>

              <div className="space-y-2 text-slate-700">
                <div className="flex justify-between items-center py-1 border-b border-slate-200">
                  <span className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-bisleri-600" />
                    <span>20L Chilled Campers (@ ₹35 each)</span>
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{estimatedCampers20L} Campers</span>
                </div>

                <div className="flex justify-between items-center py-1 border-b border-slate-200">
                  <span className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-bisleri-600" />
                    <span>500ml Petis (@ ₹150/peti of 24)</span>
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{estimatedBottleBoxes} Petis ({estimatedBottleBoxes * 24} Bottles)</span>
                </div>

                <div className="flex justify-between items-center py-1">
                  <span className="text-emerald-700 font-medium">Complimentary Paper Cups</span>
                  <span className="font-bold text-emerald-700 text-xs">{guests} Cups FREE</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-slate-600 text-xs">Estimated Event Budget:</span>
                <span className="text-xl font-black text-bisleri-700">₹{estimatedTotalCost.toLocaleString('en-IN')}*</span>
              </div>
              <p className="text-[10px] text-slate-500">*Final pricing can be tailored based on venue distance and special requirements.</p>
            </div>

          </div>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start gap-2.5 shadow-sm">
              <Clock className="w-5 h-5 text-bisleri-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">2-Hour Advance Venue Staging</p>
                <p className="text-[10px] text-slate-500">All campers chilled and staged before guests arrive</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start gap-2.5 shadow-sm">
              <Truck className="w-5 h-5 text-bisleri-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Post-Event Camper Pickup</p>
                <p className="text-[10px] text-slate-500">Our logistics team collects all empty containers</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Fast Booking Form & 1-Click WhatsApp */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl p-6 sm:p-10 border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-bisleri-600">
                  AYUS AQWA Express Event Booking
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif mt-0.5">
                  Wedding & Party Water Booking Form
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">
                Instant Confirmation
              </span>
            </div>

            <p className="text-xs text-slate-500 mb-6">
              Fill in your event details below or click to book instantly via our WhatsApp concierge.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Host / Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rameshwar Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-bisleri-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 7974785754"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-bisleri-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-bisleri-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Wedding Venue / Lawn / Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g. Shubh Lagan Banquet Hall, Ring Road"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-bisleri-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Additional Notes (Specific delivery time, extra petis, ice requirement)
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. Please deliver by 4:00 PM before Barat arrival."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-bisleri-500 focus:bg-white transition-all"
                />
              </div>

              {/* Action Buttons: Form Submit or Instant WhatsApp */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-bisleri-500 text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bisleri-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-bisleri-500/25 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Confirm Event Order</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="w-full py-4 rounded-full bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-wider hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 cursor-pointer"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  <span>Book via WhatsApp</span>
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
};
