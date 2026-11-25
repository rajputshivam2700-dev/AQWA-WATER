import React from 'react';
import { Droplet, Award, ShieldCheck, Sparkles, Truck, Factory } from 'lucide-react';
import { BRAND_STATS } from '../data/reviews';

export const AboutBrand = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Visual Collage */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-slate-200 shadow-xl bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=1000&q=80"
              alt="AYUS AQWA Automatic Bottling Plant"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            
            {/* Floating Tag */}
            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-lg">
              <p className="text-xs uppercase tracking-widest text-bisleri-600 font-bold mb-1">
                Our Mission & Guarantee
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                "To deliver 100% pure, certified, and healthy mineral water—from 500ml dining bottles to 20L event campers—to every doorstep and celebration venue with absolute punctuality."
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Brand Story */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bisleri-50 border border-bisleri-200 text-bisleri-700 text-xs font-semibold tracking-wider uppercase">
            <Factory className="w-3.5 h-3.5 text-bisleri-600" />
            <span>AYUS AQWA Cleanroom Bottling Plant & Fleet</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif leading-tight">
            STATE-OF-THE-ART PLANT & <br />
            <span className="text-bisleri-600">RELIABLE BULK WATER SUPPLY</span>
          </h2>

          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <p>
              <strong className="text-slate-900 font-semibold">AYUS AQWA</strong> was founded with a singular conviction: clean water is not merely a commodity—it is the foundation of your family’s wellness and the hallmark of hospitality at your grand celebrations.
            </p>
            <p>
              Our modern automated water plant utilizes state-of-the-art 10-stage purification technology, including double Reverse Osmosis, multi-tube Ultra Violet irradiation, micro-ozonation, and natural mineral re-enrichment. Every jar undergoes automated high-temperature 4-stage washing before being shrink-wrapped with a tamper-evident hologram seal.
            </p>
            <p>
              Whether you need daily 5L, 10L, and 20L jars for your home or corporate workplace, or 50 to 500+ pre-chilled insulated campers and 500ml dining bottles for a multi-day wedding, our dedicated fleet ensures dependable, prompt, and hygienic delivery.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
            {BRAND_STATS.map((stat, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-2xl font-black text-slate-900 font-serif tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-bisleri-600 mt-0.5">
                  {stat.label}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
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
