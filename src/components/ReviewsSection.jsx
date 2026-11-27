import React from 'react';
import { Star, CheckCircle, Quote, MessageCircleHeart } from 'lucide-react';
import { REVIEWS } from '../data/reviews';

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-1.5 mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-700 text-[11px] font-semibold tracking-wider uppercase">
          <MessageCircleHeart className="w-3 h-3 text-ocean-600" />
          <span>Customer Testimonials</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-serif">
          TRUSTED BY FAMILIES & <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">EVENT PLANNERS</span>
        </h2>
        <p className="text-slate-600 text-xs leading-relaxed max-w-lg mx-auto">
          Real feedback from daily households and grand celebration organizers across India.
        </p>
      </div>

      {/* Reviews Grid (Sleek, Small & Compact Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="bg-slate-50/70 hover:bg-white rounded-xl p-3.5 flex flex-col justify-between border border-slate-200 hover:border-ocean-300 hover:shadow-md transition-all duration-200 group"
          >
            <div>
              {/* Stars & Mini Quote */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-3.5 h-3.5 text-slate-300 group-hover:text-ocean-400 transition-colors" />
              </div>

              {/* Title */}
              <h3 className="text-xs font-bold text-slate-900 mb-1 leading-snug line-clamp-1">
                "{review.title}"
              </h3>

              {/* Comment text */}
              <p className="text-[11px] text-slate-600 leading-relaxed font-normal mb-2.5 line-clamp-2">
                {review.comment}
              </p>
            </div>

            {/* Compact Reviewer Info */}
            <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-7 h-7 rounded-full object-cover border border-slate-200 flex-shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-[11px] font-bold text-slate-900 leading-tight truncate">{review.name}</h4>
                  <p className="text-[9px] text-slate-500 truncate">{review.city || review.location}</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-0.5 text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-semibold flex-shrink-0 border border-emerald-200">
                <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                Verified
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
