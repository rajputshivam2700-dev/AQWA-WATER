import React, { useState, useMemo } from 'react';
import { Search, X, Star, ArrowRight, Eye, Droplet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, setSelectedProduct } = useCart();
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const q = searchTerm.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.capacity.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  if (!isSearchOpen) return null;

  const handleSelectProduct = (product) => {
    setIsSearchOpen(false);
    setSelectedProduct(product);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-navy-950/85 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={() => setIsSearchOpen(false)} />

      <div className="relative glass-card bg-navy-950 border border-white/15 rounded-3xl max-w-2xl w-full z-10 shadow-2xl p-6 overflow-hidden">
        
        {/* Search Bar Input */}
        <div className="relative flex items-center border-b border-white/15 pb-4">
          <Search className="w-5 h-5 text-aqua-400 mr-3 flex-shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="खोजें: 20L वाटर कैन, 10L टैप जार, शादी कैम्पर, 250ml बोतल..."
            className="w-full bg-transparent text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none"
            autoFocus
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-slate-400 hover:text-white mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        {!searchTerm && (
          <div className="py-6">
            <p className="text-xs text-slate-400 font-semibold mb-3 uppercase tracking-wider">
              लोकप्रिय सर्च (Popular Searches):
            </p>
            <div className="flex flex-wrap gap-2">
              {['20L वाटर कैन', '10L टैप जार', 'शादी चिल्ड कैम्पर', '250ml शादी बोतल', 'इलेक्ट्रिक पंप', 'शादी कॉम्बो पैक'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchTerm(tag.split(' ')[0])}
                  className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-aqua-500/20 text-slate-300 hover:text-aqua-300 border border-white/10 text-xs transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results List */}
        {searchTerm && (
          <div className="py-4 max-h-[60vh] overflow-y-auto space-y-3">
            {searchResults.length > 0 ? (
              searchResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectProduct(product)}
                  className="flex items-center gap-4 p-3 rounded-2xl bg-navy-900/60 hover:bg-navy-900 border border-white/5 hover:border-aqua-500/30 transition-all cursor-pointer group"
                >
                  <img
                    src={product.primaryImage}
                    alt={product.name}
                    className="w-14 h-14 object-cover rounded-xl bg-navy-950 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-aqua-400 uppercase font-semibold">
                        {product.capacity}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-amber-400 font-semibold">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-aqua-300 truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {product.shortDesc}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0 pl-2">
                    <span className="text-sm font-bold text-white block">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-aqua-400 group-hover:translate-x-1 inline-flex items-center gap-0.5 transition-transform">
                      देखें <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400 text-sm">
                "<strong className="text-white">{searchTerm}</strong>" के लिए कोई प्रोडक्ट नहीं मिला। '20L' या 'कैम्पर' लिखकर खोजें।
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
