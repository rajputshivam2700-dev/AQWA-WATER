import React from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ThreePillars } from './components/ThreePillars';
import { Infrastructure } from './components/Infrastructure';
import { EventBookingSection } from './components/EventBookingSection';
import { OurProducts } from './components/OurProducts';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutBrand } from './components/AboutBrand';
import { BestSellers } from './components/BestSellers';
import { ReviewsSection } from './components/ReviewsSection';
import { Newsletter } from './components/Newsletter';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { EventBookingModal } from './components/EventBookingModal';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { SearchModal } from './components/SearchModal';
import { ToastContainer } from './components/Toast';

function MainContent() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-bisleri-500 selection:text-white">
      {/* 1. Bisleri-Style Navigation Bar with Top Announcement & City Selector */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 2. Hero Section (Bisleri Rounded White Container with 10-Step Quality Process & 90 Tests) */}
        <Hero 
          onShopClick={() => scrollToSection('products')}
          onEventClick={() => scrollToSection('event-booking')}
        />

        {/* 3. Three Pillars (Bisleri Screenshot 4: India's Most Trusted Name, Purity Beyond Bottle, One App) */}
        <ThreePillars 
          onShopClick={() => scrollToSection('products')}
          onEventClick={() => scrollToSection('event-booking')}
        />


        {/* 5. Infrastructure & Logistics Fleet (Bisleri Screenshot 3: 130 Plants, 5980 Distributors, 8270 Trucks) */}
        <Infrastructure />

        {/* 6. Special Wedding, Party & Event Bulk Water Booking Section & Calculator */}
        <EventBookingSection />

        {/* 7. Full Hydration Range: 500ml, 1L, 2L, 5L, 10L & 20L Water Jars */}
        <OurProducts />

        {/* 8. Best Sellers (20L RO Can, 10L Tap Jar, 20L Chilled Wedding Camper) */}
        <BestSellers onExploreAll={() => scrollToSection('shop')} />

        {/* 9. Why Choose AYUS AQWA (10-Stage RO+UV, Automatic Jar Wash, Express Delivery) */}
        <WhyChooseUs />

        {/* 10. About AYUS AQWA Cleanroom Bottling Plant */}
        <AboutBrand />

        {/* 11. Verified Customer Reviews (Weddings, Banquet Caterers, Families) */}
        <ReviewsSection />

        {/* 12. VIP Newsletter & Offers */}
        <Newsletter />

        {/* 13. FAQs (500ml to 20L+ sizes, Wedding bulk orders, Cold retention, Quality) */}
        <FAQSection />

        {/* 14. Contact & 1-Click WhatsApp Direct Ordering */}
        <ContactSection />
      </main>

      {/* 15. Bisleri Iconic Teal Footer (Bisleri Screenshots 5, 6, 7) */}
      <Footer onNavigate={scrollToSection} />

      {/* Modals, Drawers & Notifications */}
      <CartDrawer />
      <ProductDetailModal />
      <EventBookingModal />
      <CheckoutModal />
      <OrderSuccessModal />
      <SearchModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
}
