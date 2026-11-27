import React from 'react';
import { Star, CheckCircle, Quote, MessageCircleHeart } from 'lucide-react';
import { REVIEWS } from '../data/reviews';

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bisleri-50 border border-bisleri-200 text-bisleri-700 text-xs font-semibold tracking-wider uppercase">
          <MessageCircleHeart className="w-3.5 h-3.5 text-bisleri-600" />
          <span>Customer Testimonials</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif">
          TRUSTED BY FAMILIES & <span className="text-bisleri-600">EVENT PLANNERS</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          From wedding feasts with 1,500+ guests to everyday home deliveries, discover why people count on AYUS AQWA for pristine water quality.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="bg-slate-50/70 rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-slate-200 hover:border-bisleri-500/40 hover:bg-white hover:shadow-xl transition-all duration-300 relative group"
          >
            <div>
              {/* Stars & Quote */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-slate-300 group-hover:text-bisleri-500/30 transition-colors" />
              </div>

              {/* Title */}
              <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug">
                "{review.title}"
              </h3>

              {/* Body */}
              <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                {review.comment}
              </p>
            </div>

            {/* Reviewer info */}
            <div className="pt-4 border-t border-slate-200/80 space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-tight">{review.name}</h4>
                  <p className="text-[10px] text-slate-500">{review.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span className="font-medium text-bisleri-700 bg-bisleri-50 px-2 py-0.5 rounded">
                  {review.productPurchased}
                </span>
                <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                  <CheckCircle className="w-3 h-3" />
                  Verified
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
