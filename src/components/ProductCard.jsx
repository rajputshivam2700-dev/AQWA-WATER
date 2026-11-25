import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, Star, Truck, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart, setSelectedProduct, wishlist, toggleWishlist, setIsEventBookingOpen } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div 
      className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden flex flex-col group relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1 shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Area */}
      <div 
        className="relative aspect-[4/4] bg-slate-50 overflow-hidden cursor-pointer" 
        onClick={() => setSelectedProduct(product)}
      >
        <img
          src={product.primaryImage}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-bisleri-500 text-white shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide uppercase bg-amber-500 text-white shadow-xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${
            isWishlisted 
              ? 'bg-rose-500 text-white shadow-md' 
              : 'bg-white/80 text-slate-600 hover:text-rose-500 hover:bg-white shadow-xs'
          }`}
          aria-label="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Floating Action */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="flex-1 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 backdrop-blur-md shadow-md border border-slate-200"
          >
            <Eye className="w-3.5 h-3.5 text-bisleri-600" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-bisleri-700 font-bold tracking-wider uppercase text-[10px] bg-bisleri-50 px-2 py-0.5 rounded-md">
              {product.capacity}
            </span>
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-bold text-slate-900">{product.rating}</span>
              <span className="text-slate-400 text-[10px]">({product.reviewCount}+)</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => setSelectedProduct(product)}
            className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-bisleri-600 transition-colors cursor-pointer line-clamp-2 leading-snug"
          >
            {product.name}
          </h3>

          {/* Short tagline */}
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed font-normal">
            {product.shortDesc}
          </p>

          <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium mt-2">
            <Truck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Express Delivery Available</span>
          </div>
        </div>

        {/* Pricing and Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-slate-900 font-serif">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              )}
            </div>
            <span className="text-[10px] text-slate-500 block">
              {product.category === 'combos' ? 'Full Package' : product.category === 'refill' ? 'Can Refill' : 'Per Peti / Unit'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => addToCart(product, 1)}
              className="px-4 py-2 rounded-full bg-bisleri-500 hover:bg-bisleri-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
              aria-label={`Add ${product.name} to order`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
