import React from 'react';
import { Award, ShieldCheck, Sparkles, Truck, Factory, CheckCircle2 } from 'lucide-react';
import { BRAND_STATS } from '../data/reviews';

export const AboutBrand = () => {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* Left Column: Visual Area with Clean Working Plant Image */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-slate-200 shadow-xl bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80"
              alt="AYUS AQWA Automatic Bottling Plant"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80";
              }}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
            
            {/* Floating Mission Card */}
            <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-lg">
              <p className="text-xs uppercase tracking-widest text-ocean-600 font-bold mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Our Quality Guarantee</span>
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                100% pure, hygienic packaged drinking water bottles delivered to your doorstep with zero minimum order limit.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Brand Story (Concise & Clean) */}
        <div className="lg:col-span-7 space-y-5">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-800 text-xs font-semibold tracking-wider uppercase">
            <Factory className="w-3.5 h-3.5 text-ocean-600" />
            <span>AYUS AQWA Cleanroom Bottling Plant & Fleet</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-serif leading-tight">
            STATE-OF-THE-ART PLANT & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">
              FAST DOORSTEP DELIVERY
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            At <strong>AYUS AQWA BOTTLE</strong>, every drop is purified using multi-stage RO + UV technology and packed in tamper-proof food-grade bottles with zero human touch.
          </p>

          {/* Crisp Feature Highlights (Reduced & Clean details) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-1">
              <Sparkles className="w-5 h-5 text-ocean-600" />
              <h4 className="text-xs font-bold text-slate-900">10-Stage RO+UV</h4>
              <p className="text-[11px] text-slate-600 leading-tight">Advanced multi-barrier purification & mineral balance.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-1">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h4 className="text-xs font-bold text-slate-900">Sealed Hygiene</h4>
              <p className="text-[11px] text-slate-600 leading-tight">Automated touchless bottling & tamper-evident caps.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-1">
              <Truck className="w-5 h-5 text-aqua-600" />
              <h4 className="text-xs font-bold text-slate-900">Quick Delivery</h4>
              <p className="text-[11px] text-slate-600 leading-tight">Order 1 bottle or bulk with fast doorstep dispatch.</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
            {BRAND_STATS.map((stat, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xl font-black text-slate-900 font-serif tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-ocean-600 mt-0.5">
                  {stat.label}
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
