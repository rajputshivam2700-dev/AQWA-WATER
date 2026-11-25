import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Droplets } from 'lucide-react';
import { FAQS } from '../data/faqs';

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto bg-white border-t border-slate-100">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bisleri-50 border border-bisleri-200 text-bisleri-700 text-xs font-semibold tracking-wider uppercase">
          <HelpCircle className="w-3.5 h-3.5 text-bisleri-600" />
          <span>Clarity & Transparency</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif">
          FREQUENTLY ASKED <span className="text-bisleri-600">QUESTIONS</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Everything you need to know about our 500ml-20L bottle range, wedding & party bulk supply, PUF chilled campers, and doorstep delivery.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl transition-all duration-200 border ${
                isOpen 
                  ? 'bg-bisleri-50/50 border-bisleri-400 shadow-md' 
                  : 'bg-slate-50/80 border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-bisleri-700 font-bold block mb-1">
                    {faq.category}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-slate-900">
                    {faq.question}
                  </span>
                </div>
                <div className={`p-2 rounded-full bg-white text-bisleri-600 border border-slate-200 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-bisleri-500 text-white' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-200/60 animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
