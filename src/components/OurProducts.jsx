import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  Check, 
  Star, 
  Truck, 
  Droplet, 
  ShieldCheck,
  Zap
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';

export const OurProducts = () => {
  const { addToCart, buyNow } = useCart();
  
  // Independent quantity state for each product card
  const [quantities, setQuantities] = useState({
    [PRODUCTS[0].id]: 1,
    [PRODUCTS[1].id]: 1
  });

  const handleQtyChange = (productId, delta) => {
    setQuantities(prev => {
      const current = prev[productId] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  const handleManualQtyChange = (productId, val) => {
    const num = Math.max(1, parseInt(val, 10) || 1);
    setQuantities(prev => ({ ...prev, [productId]: num }));
  };

  return (
    <section id="products" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div id="shop" className="-mt-20 pt-20" />
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-800 text-xs font-bold tracking-wider uppercase">
          <Droplet className="w-3.5 h-3.5 text-ocean-600 fill-ocean-600" />
          <span>Refreshing Bottled Water</span>
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-navy-900 font-serif tracking-tight">
          OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">PRODUCTS</span>
        </h2>
        
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Order even just <strong>ONE bottle</strong>. There is <strong>NO minimum order quantity</strong>. Whether you need 1 bottle for your desk, 5 bottles for your family, or bulk quantities for parties—we deliver to your doorstep.
        </p>
      </div>

      {/* Two Premium Product Cards - Side-by-Side (Bottle on Left, Details on Right) */}
      <div className="space-y-8 max-w-5xl mx-auto">
        {PRODUCTS.map((product) => {
          const qty = quantities[product.id] || 1;
          const calculatedTotal = product.price * qty;

          return (
            <div 
              key={product.id}
              className="bg-white rounded-3xl border-2 border-ocean-100 hover:border-ocean-300 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-stretch overflow-hidden group"
            >
              {/* Left Side: Product Visual Area */}
              <div className="sm:w-5/12 relative min-h-[240px] sm:min-h-[300px] bg-gradient-to-b from-ocean-50/70 via-white to-ocean-50/40 p-6 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-ocean-100">
                <img 
                  src={product.primaryImage} 
                  alt={`${product.name} - ₹${product.price}`}
                  className="max-h-60 sm:max-h-72 w-auto object-contain object-center group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                />

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-navy-900 text-white font-extrabold text-xs tracking-wider uppercase shadow-md">
                    {product.badge}
                  </span>
                </div>

                {/* Prominent Price Pill */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full border border-ocean-200 shadow-md">
                  <span className="text-xl font-black text-ocean-700 font-serif">₹{product.price}</span>
                  <span className="text-[11px] text-slate-500 ml-1 font-semibold">/ bottle</span>
                </div>
              </div>

              {/* Right Side: Product Details Area */}
              <div className="sm:w-7/12 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full border border-ocean-100">
                      {product.size}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-slate-800">{product.rating}</span>
                      <span className="text-slate-400 text-[11px]">({product.reviewCount}+ ratings)</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black text-navy-900 font-serif leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mt-1">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Bullet features */}
                  <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dynamic Quantity Selector & Total Calculation */}
                <div className="p-4 rounded-2xl bg-ocean-50/80 border border-ocean-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-700 block">Select Quantity:</span>
                      <span className="text-[11px] text-slate-500">No minimum limit (Min 1 bottle)</span>
                    </div>

                    {/* Quantity Controls (- / input / +) */}
                    <div className="flex items-center border-2 border-ocean-300 rounded-xl bg-white shadow-xs overflow-hidden">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(product.id, -1)}
                        className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-ocean-100 hover:text-ocean-700 transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      
                      <input 
                        type="number"
                        min="1"
                        value={qty}
                        onChange={(e) => handleManualQtyChange(product.id, e.target.value)}
                        className="w-12 h-9 text-center font-black text-sm text-navy-900 bg-transparent focus:outline-none"
                        aria-label="Bottle quantity"
                      />

                      <button
                        type="button"
                        onClick={() => handleQtyChange(product.id, 1)}
                        className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-ocean-100 hover:text-ocean-700 transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Auto-calculated Total Row */}
                  <div className="pt-2 border-t border-ocean-200/60 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">
                      Total for <strong className="text-navy-900">{qty} bottle{qty > 1 ? 's' : ''}</strong>:
                    </span>
                    <span className="text-lg font-black text-ocean-700 font-serif">
                      ₹{calculatedTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Action Buttons: Add to Cart & Buy Now */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => addToCart(product, qty)}
                    className="py-3 px-4 rounded-xl bg-white hover:bg-ocean-50 text-ocean-700 border-2 border-ocean-600 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    onClick={() => buyNow(product, qty)}
                    className="py-3 px-4 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shadow-ocean-600/25 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-white" />
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assurance Ribbon Below Products */}
      <div className="mt-12 max-w-3xl mx-auto p-4 rounded-2xl bg-ocean-50 border border-ocean-100 text-center text-xs text-ocean-900 font-medium flex items-center justify-center gap-2">
        <ShieldCheck className="w-5 h-5 text-ocean-600 flex-shrink-0" />
        <span>Customers can order both <strong>₹10</strong> and <strong>₹20</strong> bottles together in the same cart with flexible quantities!</span>
      </div>

    </section>
  );
};
