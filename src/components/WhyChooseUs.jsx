import React from 'react';
import { 
  ShieldCheck, 
  Droplet, 
  Tag, 
  MousePointerClick, 
  Smile, 
  Truck,
  Sparkles
} from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Quality Focused',
      description: 'Every bottle is sealed under clean and controlled conditions to ensure pure, safe and hygienic drinking water for you and your family.'
    },
    {
      icon: Droplet,
      title: 'Fresh Drinking Water',
      description: 'Experience natural freshness with every sip. Crisp, refreshing taste that quenches your thirst throughout the day.'
    },
    {
      icon: Tag,
      title: 'Affordable Pricing',
      description: 'Premium quality at honest, transparent rates: ₹10 and ₹20 bottles. Maximum value with zero compromise on cleanliness.'
    },
    {
      icon: MousePointerClick,
      title: 'Easy Ordering',
      description: 'Order in seconds directly from the website or via WhatsApp. No complicated sign-ups. Order even just 1 bottle or bulk with ease.'
    },
    {
      icon: Smile,
      title: 'Customer Satisfaction',
      description: 'We prioritize our customers. Responsive customer support, polite delivery partners, and reliable service with every order.'
    },
    {
      icon: Truck,
      title: 'Convenient Delivery',
      description: 'Prompt and hassle-free doorstep delivery for homes, offices, small shops, travel requirements, and event celebrations.'
    }
  ];

  return (
    <section id="why-us" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white border-t border-ocean-100">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-50 border border-ocean-200 text-ocean-800 text-xs font-bold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-ocean-600" />
          <span>Why People Trust Us</span>
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-navy-900 font-serif tracking-tight">
          WHY CHOOSE <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-600 to-aqua-500">AYUS AQWA BOTTLE</span>
        </h2>
        
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          From a single refreshing bottle for your daily commute to bulk orders for your gatherings, we ensure purity, affordability and convenience.
        </p>
      </div>

      {/* 6 Premium Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="bg-gradient-to-b from-white to-ocean-50/50 rounded-3xl p-7 border border-ocean-100 hover:border-ocean-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white text-ocean-600 border border-ocean-200 shadow-sm flex items-center justify-center group-hover:bg-ocean-600 group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-bold text-navy-900 font-serif group-hover:text-ocean-600 transition-colors">
                  {feat.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-ocean-100/60 mt-4 flex items-center gap-1.5 text-[11px] font-bold text-ocean-700">
                <span>AYUS AQWA Standard</span>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
