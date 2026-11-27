import React from 'react';
import { Star, CheckCircle, Quote, MessageCircleHeart } from 'lucide-react';
import { REVIEWS } from '../data/reviews';

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold tracking-wider uppercase">
          <MessageCircleHeart className="w-3.5 h-3.5 text-ocean-600" />
          <span>Customer Testimonials</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif">
          TRUSTED BY FAMILIES & <span className="text-ocean-600">EVENT PLANNERS</span>
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          Discover why people count on AYUS AQWA for everyday hydration and pristine celebration water.
        </p>
      </div>

      {/* Reviews Grid (Compact & Smaller Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="bg-slate-50/80 rounded-2xl p-4 sm:p-5 flex flex-col justify-between border border-slate-200/90 hover:border-ocean-400 hover:bg-white hover:shadow-lg transition-all duration-300 relative group"
          >
            <div>
              {/* Stars & Mini Quote */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-4 h-4 text-slate-300 group-hover:text-ocean-400 transition-colors" />
              </div>

              {/* Title */}
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-1.5 leading-snug line-clamp-2">
                "{review.title}"
              </h3>

              {/* Body */}
              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed font-normal mb-3 line-clamp-3">
                {review.comment}
              </p>
            </div>

            {/* Reviewer info */}
            <div className="pt-3 border-t border-slate-200/70 space-y-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-slate-900 leading-tight truncate">{review.name}</h4>
                  <p className="text-[10px] text-slate-500 truncate">{review.city || review.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                <span className="font-medium text-ocean-700 bg-ocean-50 px-2 py-0.5 rounded truncate max-w-[130px]">
                  {review.bottleUsed || review.productPurchased || 'AYUS AQWA'}
                </span>
                <span className="flex items-center gap-1 text-emerald-600 font-semibold flex-shrink-0">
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
