import React from 'react';
import { Factory, Truck, Users, Award, ShieldCheck } from 'lucide-react';

export const Infrastructure = () => {
  const facilities = [
    {
      stat: "130+",
      label: "Operational Plants",
      sublabel: "State-of-the-art automated rotary bottling cleanrooms and micro-filtration lines.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
    },
    {
      stat: "5,980+",
      label: "Distributors & Partners",
      sublabel: "Extensive nationwide warehouse network guaranteeing rapid order fulfillment.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
    },
    {
      stat: "8,270+",
      label: "Distribution Fleet Trucks",
      sublabel: "Dedicated logistics fleet for on-time venue staging and 30-45 minute home delivery.",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="infrastructure" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span className="text-xs font-extrabold text-bisleri-600 uppercase tracking-widest block">
          Scale & Operational Excellence
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif">
          Built to Hydrate <span className="text-bisleri-600">Every Corner of India</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Behind every pristine drop of AYUS AQWA is one of India's most advanced water purification networks, ensuring uncompromised food safety and punctual dispatch.
        </p>
      </div>

      {/* 3 Photos Cards Grid (Screenshot 3) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {facilities.map((fac, idx) => (
          <div 
            key={idx}
            className="rounded-3xl overflow-hidden shadow-lg border border-slate-100 group relative flex flex-col justify-end aspect-[3/4] bg-slate-900"
          >
            {/* Background photo */}
            <img 
              src={fac.image} 
              alt={fac.label}
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-75"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent" />

            {/* Overlay Text Details */}
            <div className="relative z-10 p-6 sm:p-8 space-y-2 text-white">
              <span className="text-4xl sm:text-5xl font-black text-amber-400 font-serif block">
                {fac.stat}
              </span>
              <h3 className="text-xl font-bold uppercase tracking-wide text-white">
                {fac.label}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                {fac.sublabel}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
