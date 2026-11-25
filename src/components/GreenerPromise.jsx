import React from 'react';
import { Leaf, Recycle, TreePine, Award } from 'lucide-react';

export const GreenerPromise = () => {
  const metrics = [
    { value: "52", label: "Municipal Corporations Enrolled" },
    { value: "65", label: "Cities" },
    { value: "8,164", label: "Residential Welfare Association" },
    { value: "1,807", label: "Corporates" },
    { value: "2,519", label: "Educational Institutes" },
    { value: "2,092", label: "Hotels and Restaurants" },
    { value: "10.09 M", label: "Citizens" },
    { value: "34,888", label: "Metric Tons Of Used Plastic Collected And Recycled" },
  ];

  return (
    <section id="greener-promise" className="bg-[#ccf3ea]/50 border-y border-bisleri-100">
      
      {/* Subheader Navigation Bar (Bisleri Screenshot 1 & 2) */}
      <div className="bg-white border-b border-slate-200/80 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-bold font-serif italic text-bisleri-600">
              AYUS AQWA Greener Promise
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-700">
            <span className="text-bisleri-600 border-b-2 border-bisleri-600 pb-0.5 cursor-pointer">
              Bottles For Change
            </span>
            <span className="hover:text-bisleri-600 transition-colors cursor-pointer text-slate-600">
              Nayi Umeed
            </span>
            <span className="hover:text-bisleri-600 transition-colors cursor-pointer text-slate-600">
              CSR Policy
            </span>
            <span className="hover:text-bisleri-600 transition-colors cursor-pointer text-slate-600 hidden sm:inline">
              CSR & Annual Return Report
            </span>
            <span className="hover:text-bisleri-600 transition-colors cursor-pointer text-slate-600 hidden md:inline">
              Water Credit Report
            </span>
          </div>
        </div>
      </div>

      {/* Main Content (Bisleri Screenshot 2) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        
        {/* Left Image Section: Person dropping plastic bottle into green recycling bin */}
        <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[520px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80" 
            alt="AYUS AQWA Plastic Recycling and Bottles for Change"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle teal gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-bisleri-900/40 via-transparent to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-bisleri-500 text-white flex items-center justify-center font-bold">
                <Recycle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Bottles For Change</p>
                <p className="text-[11px] text-slate-600">Used plastic is not waste. It has value and can be recycled.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Metrics Grid Section */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center space-y-8">
          
          {/* Intro Description */}
          <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
            An initiative by <strong className="text-bisleri-700 font-bold">AYUS AQWA</strong>, Bottles for Change focuses on building awareness about <strong className="text-slate-900 font-bold">plastic recycling</strong> and <strong className="text-slate-900 font-bold">responsible disposal</strong> — because used plastic is not waste, it has value and can be recycled.
          </p>

          {/* 8 Big Metric Numbers Grid (Directly from Bisleri Screenshot 2) */}
          <div className="grid grid-cols-2 gap-y-7 gap-x-6 sm:gap-x-10">
            {metrics.map((m, i) => (
              <div key={i} className="space-y-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif tracking-tight block">
                  {m.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-600 font-medium leading-snug block">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
};
