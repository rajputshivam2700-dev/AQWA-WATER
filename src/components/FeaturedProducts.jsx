import React, { useState, useMemo } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, ArrowUpDown, Sparkles, Droplets } from 'lucide-react';

export const FeaturedProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Filter & Sort logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [selectedCategory, sortBy]);

  return (
    <section id="shop" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-slate-100">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bisleri-50 border border-bisleri-200 text-bisleri-700 text-xs font-semibold tracking-wider uppercase">
          <Droplets className="w-3.5 h-3.5 text-bisleri-600" />
          <span>Water Refill (₹10 - ₹20) & Bottle Petis</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif">
          AYUS AQWA <span className="text-bisleri-600">REFILL & PETI CATALOG</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Daily 10L can refill for ₹10, 20L can refill for ₹20, 500ml & 1L bottle petis, and 20L pre-chilled wedding campers. Order from home with instant doorstep delivery.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 no-scrollbar mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-bisleri-500 text-white font-bold shadow-md shadow-bisleri-500/25'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filter / Sort bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-8 border-b border-slate-200 gap-4 text-xs">
        <p className="text-slate-600">
          Showing <strong className="text-slate-900 font-bold">{filteredProducts.length}</strong> items available in store
        </p>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-slate-500 font-medium flex items-center gap-1 flex-shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-bisleri-600" />
            Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-slate-300 text-slate-800 rounded-lg px-3 py-1.5 focus:outline-none focus:border-bisleri-500 cursor-pointer font-medium text-xs flex-1 sm:flex-none shadow-xs"
          >
            <option value="featured">Featured / Best Sellers</option>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 space-y-3">
          <p className="text-slate-500 text-sm">No items found matching this filter.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSortBy('featured'); }}
            className="text-bisleri-600 underline font-bold text-xs"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
