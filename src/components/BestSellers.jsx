import React from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { Flame, ArrowRight } from 'lucide-react';

export const BestSellers = ({ onExploreAll }) => {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <section id="best-sellers" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Most Popular Refills & Petis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif">
            BEST SELLERS OF <span className="text-bisleri-600">AYUS AQWA</span>
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-xl">
            Customer favorites: 20L can refill for ₹20, 10L can refill for ₹10, and 500ml water bottle petis for weddings and parties.
          </p>
        </div>

        <button
          onClick={onExploreAll}
          className="inline-flex items-center gap-2 text-xs font-bold text-bisleri-600 hover:text-bisleri-700 uppercase tracking-wider group cursor-pointer"
        >
          <span>View All Products & Sizes</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
