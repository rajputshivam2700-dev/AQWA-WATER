import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ThreePillars = ({ onShopClick }) => {
  const { setIsEventBookingOpen } = useCart();

  const cards = [
    {
      title: "Pani Ki Botal Ki Peti (500ml & 1L Boxes)",
      subtitle: "Full cartons (peti) of 24 bottles (500ml) and 12 bottles (1L) for wedding guest welcome drinks, dining buffets, and travel.",
      tag: "500ml & 1L Peti",
      image: "https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=800&q=80",
      cta: "Explore Bottle Petis",
      action: onShopClick
    },
    {
      title: "₹10 & ₹20 Water Can Refill (10L & 20L)",
      subtitle: "Every 10L & 20L can undergoes automated 4-stage high-heat washing, ozone sanitization, and tamper-proof hologram sealing.",
      tag: "₹10 & ₹20 Refill",
      image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=800&q=80",
      cta: "Order Water Refill",
      action: onShopClick
    },
    {
      title: "Book for Weddings & Parties From Home",
      subtitle: "Order daily doorstep delivery in 30-45 minutes or reserve pre-chilled insulated campers and bottle petis for your celebrations.",
      tag: "Wedding & Party Supply",
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80",
      cta: "Book For Events",
      action: () => setIsEventBookingOpen(true)
    }
  ];

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">

      {/* 3 Pillar Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Image Area */}
            <div className="relative bg-gradient-to-tr from-bisleri-50 to-slate-100 overflow-hidden">
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full max-h-48 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              ) : null}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-bisleri-700 shadow-sm border border-slate-100">
                {card.tag}
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug group-hover:text-bisleri-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {card.subtitle}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={card.action}
                  className="inline-flex items-center gap-2 text-xs font-bold text-bisleri-600 hover:text-bisleri-700 uppercase tracking-wider group-hover:translate-x-1 transition-transform cursor-pointer"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
