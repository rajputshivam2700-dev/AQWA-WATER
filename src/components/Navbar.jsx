import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Phone, 
  Droplet, 
  ArrowRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen, setIsCheckoutOpen, businessInfo, cart, addToCart, allProducts } = useCart();

  const handleOrderNow = () => {
    setMobileMenuOpen(false);
    if (cart && cart.length > 0) {
      setIsCheckoutOpen(true);
    } else if (allProducts && allProducts.length > 0) {
      addToCart(allProducts[0], 1);
      setIsCheckoutOpen(true);
    } else {
      handleLinkClick('products');
    }
  };

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-sm border-b border-ocean-100 transition-all">
      

      {/* Main Navbar */}
      <nav className="py-3 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo - AYUS AQWA BOTTLE */}
        <button 
          onClick={() => handleLinkClick('hero')} 
          className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-ocean-700 via-ocean-600 to-aqua-500 flex items-center justify-center text-white shadow-md shadow-ocean-500/20 group-hover:scale-105 transition-transform">
            <Droplet className="w-6 h-6 fill-white" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-black tracking-tight text-navy-900 font-serif block group-hover:text-ocean-600 transition-colors leading-none">
              AYUS AQWA BOTTLE
            </span>
            <span className="text-[10px] tracking-[0.25em] text-ocean-600 font-bold uppercase block mt-1">
              Packaged Drinking Water
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8 text-sm font-semibold text-slate-700">
          <button 
            onClick={() => handleLinkClick('hero')}
            className="hover:text-ocean-600 transition-colors cursor-pointer py-1"
          >
            Home
          </button>
          <button 
            onClick={() => handleLinkClick('products')}
            className="hover:text-ocean-600 transition-colors cursor-pointer py-1 flex items-center gap-1.5"
          >
            <span>Our Products</span>
            <span className="text-[10px] bg-ocean-50 text-ocean-700 font-bold px-2 py-0.5 rounded-full border border-ocean-200">
              ₹10 & ₹20
            </span>
          </button>
          <button 
            onClick={() => handleLinkClick('about')}
            className="hover:text-ocean-600 transition-colors cursor-pointer py-1"
          >
            About Us
          </button>
          <button 
            onClick={() => handleLinkClick('why-us')}
            className="hover:text-ocean-600 transition-colors cursor-pointer py-1"
          >
            Why Choose Us
          </button>
          <button 
            onClick={() => handleLinkClick('contact')}
            className="hover:text-ocean-600 transition-colors cursor-pointer py-1"
          >
            Contact Us
          </button>
        </div>

        {/* Right CTA & Cart Action Icons */}
        <div className="flex items-center space-x-3">
          
          {/* Order Now CTA Button */}
          <button
            onClick={handleOrderNow}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-ocean-600/20 cursor-pointer"
          >
            <span>Order Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Cart Icon with Live Counter Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="View Shopping Cart"
            className="relative h-10 px-3.5 rounded-full bg-ocean-50 hover:bg-ocean-100 border border-ocean-200 text-ocean-800 flex items-center gap-2 transition-all cursor-pointer font-bold text-xs shadow-xs"
          >
            <ShoppingBag className="w-4 h-4 text-ocean-700" />
            <span className="font-extrabold text-sm">{totalItems}</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-ocean-600 text-white text-[10px] font-black flex items-center justify-center animate-bounce shadow">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-ocean-600 lg:hidden rounded-xl hover:bg-slate-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-ocean-100 bg-white p-4 space-y-2 animate-fadeIn shadow-xl">
          <button
            onClick={() => handleLinkClick('hero')}
            className="w-full text-left py-2.5 px-3 text-slate-800 hover:bg-ocean-50 rounded-xl font-semibold text-sm"
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick('products')}
            className="w-full text-left py-2.5 px-3 bg-ocean-50 text-ocean-900 rounded-xl font-bold text-sm flex items-center justify-between"
          >
            <span>Our Products (₹10 & ₹20 Bottles)</span>
            <span className="text-[10px] bg-ocean-600 text-white px-2 py-0.5 rounded-full">NO MOQ</span>
          </button>
          <button
            onClick={() => handleLinkClick('about')}
            className="w-full text-left py-2.5 px-3 text-slate-800 hover:bg-ocean-50 rounded-xl font-semibold text-sm"
          >
            About AYUS AQWA BOTTLE
          </button>
          <button
            onClick={() => handleLinkClick('why-us')}
            className="w-full text-left py-2.5 px-3 text-slate-800 hover:bg-ocean-50 rounded-xl font-semibold text-sm"
          >
            Why Choose Us
          </button>
          <button
            onClick={() => handleLinkClick('contact')}
            className="w-full text-left py-2.5 px-3 text-slate-800 hover:bg-ocean-50 rounded-xl font-semibold text-sm"
          >
            Contact & Location
          </button>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3 rounded-full bg-ocean-600 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Checkout Cart ({totalItems} items)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
