import React from 'react';
import { ShieldCheck, Sparkles, Truck, Factory } from 'lucide-react';
import { BRAND_STATS } from '../data/reviews';
import plantImg from '../assets/images/plant.jpg';

export const AboutBrand = () => {
  return (
    <section id="about" className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        
        {/* Left Column: Clean Bundled Plant Image */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden h-64 sm:h-80 border border-slate-200 shadow-lg bg-slate-100">
            <img
              src={plantImg}
              alt="AYUS AQWA Automatic Bottling Plant"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
            
            {/* Floating Mission Card */}
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-md">
              <p className="text-[11px] uppercase tracking-widest text-ocean-600 font-bold mb-0.5 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Our Quality Guarantee</span>
              </p>
              <p className="text-xs font-semibold text-slate-800 leading-snug">
                100% pure, hygienic ₹10 & ₹20 packaged drinking water bottles delivered to your doorstep with zero minimum order limit.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Brand Story (Concise & Clean) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-800 text-xs font-semibold tracking-wider uppercase">
            <Factory className="w-3.5 h-3.5 text-ocean-600" />
            <span>AYUS AQWA Cleanroom Bottling Plant</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif leading-tight">
            STATE-OF-THE-ART PLANT &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">
              FAST DELIVERY
            </span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            At <strong>AYUS AQWA BOTTLE</strong>, every drop is purified using multi-stage RO + UV technology and packed in tamper-proof food-grade bottles with zero human touch.
          </p>

          {/* Crisp Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-0.5">
              <Sparkles className="w-4 h-4 text-ocean-600" />
              <h4 className="text-xs font-bold text-slate-900">10-Stage RO+UV</h4>
              <p className="text-[11px] text-slate-600 leading-tight">Multi-barrier purification & mineral balance.</p>
            </div>

            <div className="p-3 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-0.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h4 className="text-xs font-bold text-slate-900">Sealed Hygiene</h4>
              <p className="text-[11px] text-slate-600 leading-tight">Automated touchless bottling & sealed caps.</p>
            </div>

            <div className="p-3 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-0.5">
              <Truck className="w-4 h-4 text-aqua-600" />
              <h4 className="text-xs font-bold text-slate-900">Quick Delivery</h4>
              <p className="text-[11px] text-slate-600 leading-tight">Order 1 bottle or bulk with fast dispatch.</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
            {BRAND_STATS.map((stat, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-base sm:text-lg font-black text-slate-900 font-serif tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] font-bold text-ocean-600">
                  {stat.label}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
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
