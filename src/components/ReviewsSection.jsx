import React from 'react';
import { Star, CheckCircle, Quote, MessageCircleHeart } from 'lucide-react';
import { REVIEWS } from '../data/reviews';

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      {/* Section Header (Compact) */}
      <div className="text-center max-w-xl mx-auto space-y-1 mb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-700 text-[10px] font-bold tracking-wider uppercase">
          <MessageCircleHeart className="w-3 h-3 text-ocean-600" />
          <span>Customer Reviews</span>
        </div>
        <h2 className="text-lg sm:text-xl font-black text-slate-900 font-serif">
          TRUSTED BY FAMILIES & <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">EVENT PLANNERS</span>
        </h2>
        <p className="text-slate-500 text-[11px]">
          Real feedback from daily households and event organizers across India.
        </p>
      </div>

      {/* Reviews Grid (Small & Compact Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="bg-slate-50/80 hover:bg-white rounded-xl p-2.5 sm:p-3 flex flex-col justify-between border border-slate-200/90 hover:border-ocean-300 hover:shadow-xs transition-all duration-200"
          >
            <div>
              {/* Stars & Mini Quote */}
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-3 h-3 text-slate-300" />
              </div>

              {/* Title */}
              <h3 className="text-[11px] font-bold text-slate-900 mb-1 leading-snug line-clamp-1">
                "{review.title}"
              </h3>

              {/* Comment text */}
              <p className="text-[10px] text-slate-600 leading-relaxed font-normal mb-2 line-clamp-2">
                {review.comment}
              </p>
            </div>

            {/* Compact Reviewer Info */}
            <div className="pt-1.5 border-t border-slate-200/70 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-5 h-5 rounded-full object-cover border border-slate-200 flex-shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-[10px] font-bold text-slate-900 leading-tight truncate">{review.name}</h4>
                  <p className="text-[8px] text-slate-400 truncate">{review.city || review.location}</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-0.5 text-[8px] text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded font-semibold flex-shrink-0 border border-emerald-200">
                <CheckCircle className="w-2 h-2 text-emerald-600" />
                Verified
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
