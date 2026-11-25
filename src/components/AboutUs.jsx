import React from 'react';
import { Droplet, Heart, CheckCircle2, ShieldCheck } from 'lucide-react';

export const AboutUs = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-white to-ocean-50/40 border-t border-ocean-100">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-800 text-xs font-bold tracking-wider uppercase">
          <Droplet className="w-3.5 h-3.5 text-ocean-600 fill-ocean-600" />
          <span>Our Vision & Commitment</span>
        </div>

        {/* Heading: Exact requested text */}
        <h2 className="text-3xl sm:text-5xl font-black text-navy-900 font-serif tracking-tight">
          ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">AYUS AQWA BOTTLE</span>
        </h2>

        {/* Main Content: Exact requested text */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-ocean-100 shadow-xl space-y-6 relative overflow-hidden">
          
          <div className="w-16 h-16 rounded-2xl bg-ocean-50 text-ocean-600 flex items-center justify-center mx-auto shadow-inner">
            <Droplet className="w-8 h-8 fill-ocean-600" />
          </div>

          <p className="text-base sm:text-xl text-slate-800 font-medium leading-relaxed max-w-2xl mx-auto font-serif">
            "AYUS AQWA BOTTLE is dedicated to providing refreshing packaged drinking water with a focus on quality, hygiene and customer satisfaction. Our goal is to make refreshing drinking water easily accessible to everyone."
          </p>

          <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center justify-center gap-2 p-3 bg-ocean-50/60 rounded-xl border border-ocean-100">
              <CheckCircle2 className="w-4 h-4 text-ocean-600 flex-shrink-0" />
              <span>Hygienic Packaging</span>
            </div>
            <div className="flex items-center justify-center gap-2 p-3 bg-ocean-50/60 rounded-xl border border-ocean-100">
              <CheckCircle2 className="w-4 h-4 text-ocean-600 flex-shrink-0" />
              <span>Affordable ₹10 & ₹20 Bottles</span>
            </div>
            <div className="flex items-center justify-center gap-2 p-3 bg-ocean-50/60 rounded-xl border border-ocean-100">
              <CheckCircle2 className="w-4 h-4 text-ocean-600 flex-shrink-0" />
              <span>Accessible to Everyone</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
