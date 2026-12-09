import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, Flame, ChevronRight, ChevronLeft, Sparkles, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DISHES = [
  {
    id: 'd-biryani',
    tag: "CHEF'S SIGNATURE SPECIAL",
    name: 'Royal Awadhi Dum Biryani',
    subtitle: 'Slow Cooked in Traditional Clay Handi',
    price: '₹399',
    rawPrice: 399,
    originalPrice: '₹499',
    discount: '20% OFF',
    rating: '4.9',
    reviewsCount: '2.4k',
    prepTime: '35 MIN',
    calories: '650 kcal',
    desc: 'Fragrant long-grain aged basmati rice infused with saffron, caramelized onions, tender spiced meat cuts, and whole royal spices, sealed with dough and slow-cooked over burning embers.',
    highlights: ['Saffron Infused', '100% Desi Ghee', 'Clay Pot Dum', 'Royal Spices'],
    image: '/dishes/hero_biryani.jpg',
    glowColor: 'from-amber-500/30 to-orange-600/20',
    accentColor: '#f59e0b'
  },
  {
    id: 'd-butter-chicken',
    tag: 'MOST LOVED CLASSIC',
    name: 'Velvet Butter Chicken',
    subtitle: 'Old Delhi Style Murgh Makhani',
    price: '₹349',
    rawPrice: 349,
    originalPrice: '₹449',
    discount: '22% OFF',
    rating: '4.9',
    reviewsCount: '3.1k',
    prepTime: '25 MIN',
    calories: '580 kcal',
    desc: 'Charred tandoori chicken simmered in a velvety, buttery cashew-tomato makhani gravy, finished with melting artisan butter, a swirl of fresh farm cream, and fragrant kasuri methi.',
    highlights: ['Smoked Tandoor', 'Rich Cashew Gravy', 'Melting Butter', 'Farm Cream'],
    image: '/dishes/hero_butter_chicken.jpg',
    glowColor: 'from-red-500/30 to-orange-600/20',
    accentColor: '#ef4444'
  },
  {
    id: 'd-paneer-tikka',
    tag: 'TANDOORI CHARCOAL GRILL',
    name: 'Smoky Tandoori Paneer Tikka',
    subtitle: 'Charred Malai Paneer with Mint Glaze',
    price: '₹269',
    rawPrice: 269,
    originalPrice: '₹329',
    discount: '18% OFF',
    rating: '4.8',
    reviewsCount: '1.9k',
    prepTime: '20 MIN',
    calories: '420 kcal',
    desc: 'Succulent cubes of fresh malai cottage cheese and crunchy bell peppers marinated in hung curd, Kashmiri red chillies, and mustard oil, roasted to smoky perfection over live charcoal.',
    highlights: ['Pure Malai Paneer', 'Live Charcoal Grill', 'Mint Yogurt Dip', 'Zero Preservatives'],
    image: '/dishes/hero_paneer_tikka.jpg',
    glowColor: 'from-emerald-500/25 to-amber-500/20',
    accentColor: '#10b981'
  },
  {
    id: 'd-masala-dosa',
    tag: 'SOUTH INDIAN HERITAGE',
    name: 'Crispy Ghee Roast Masala Dosa',
    subtitle: 'Authentic Fermented Rice & Lentil Crepe',
    price: '₹199',
    rawPrice: 199,
    originalPrice: '₹249',
    discount: '20% OFF',
    rating: '4.7',
    reviewsCount: '1.5k',
    prepTime: '15 MIN',
    calories: '340 kcal',
    desc: 'Golden, paper-crisp crepe roasted with aromatic clarified butter, filled with mustard-tempered potato masala, served alongside fresh coconut chutney, spicy tomato relish, and piping hot sambar.',
    highlights: ['Golden Crisp', 'Pure Cow Ghee', 'Artisan Chutneys', 'Hot Drumstick Sambar'],
    image: '/dishes/hero_masala_dosa.jpg',
    glowColor: 'from-amber-500/30 to-yellow-500/20',
    accentColor: '#eab308'
  },
  {
    id: 'd-pav-bhaji',
    tag: 'MUMBAI STREET ICON',
    name: 'Artisan Mumbai Butter Pav Bhaji',
    subtitle: 'Piping Hot Spiced Vegetable Mash',
    price: '₹189',
    rawPrice: 189,
    originalPrice: '₹229',
    discount: '17% OFF',
    rating: '4.9',
    reviewsCount: '2.8k',
    prepTime: '20 MIN',
    calories: '490 kcal',
    desc: 'A rich, slow-simmered mash of fresh garden vegetables, tomatoes, and aromatic special pav bhaji spices, topped with generous melting butter cubes, served with golden toasted pav bread.',
    highlights: ['Double Amul Butter', 'Fresh Herbs & Lemon', 'Toasted Soft Pav', 'Authentic Street Blend'],
    image: '/dishes/hero_pav_bhaji.jpg',
    glowColor: 'from-orange-500/30 to-amber-600/20',
    accentColor: '#f97316'
  }
];

export default function PremiumHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();

  const activeDish = DISHES[activeIndex];

  // Auto rotate dishes every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DISHES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DISHES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DISHES.length) % DISHES.length);
  };

  const handleOrder = () => {
    const el = document.getElementById('all-restaurants') || document.querySelector('section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/restaurant/6a6b28a94aa9c5cbf3ac4faa');
    }
  };

  return (
    <section 
      className="relative w-full min-h-[92vh] lg:min-h-[780px] bg-slate-950 text-slate-100 overflow-hidden flex items-center justify-center font-sans border-b border-slate-800/60"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 relative z-10">
        
        {/* LEFT COLUMN: Narrative & Details */}
        <div className="w-full lg:w-[50%] flex flex-col items-start text-left">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDish.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="w-full"
            >
              {/* Top Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-500/15 to-red-500/15 border border-orange-500/30 text-orange-400 text-xs font-black tracking-wider uppercase mb-5 shadow-sm">
                <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                <span>{activeDish.tag}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span className="text-amber-300 font-bold">{activeDish.discount}</span>
              </div>

              {/* Title & Subtitle */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-2 drop-shadow-md">
                {activeDish.name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-orange-400/90 mb-4 tracking-wide">
                {activeDish.subtitle}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl mb-6 font-normal">
                {activeDish.desc}
              </p>

              {/* Highlight Chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                {activeDish.highlights.map((item, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 text-xs font-semibold rounded-lg bg-slate-900/80 border border-slate-700/80 text-slate-300 flex items-center gap-1.5 backdrop-blur-sm"
                  >
                    <Sparkles className="w-3 h-3 text-orange-400" />
                    {item}
                  </span>
                ))}
              </div>

              {/* Price & Specs Card */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-8 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md w-full sm:w-auto">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400">
                    {activeDish.price}
                  </span>
                  <span className="text-sm font-bold text-slate-500 line-through">
                    {activeDish.originalPrice}
                  </span>
                </div>

                <div className="h-8 w-px bg-slate-800 hidden sm:block" />

                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-white font-extrabold">{activeDish.rating}</span>
                  <span className="text-slate-400">({activeDish.reviewsCount})</span>
                </div>

                <div className="h-8 w-px bg-slate-800 hidden sm:block" />

                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                  <Clock className="w-4 h-4 text-orange-400" />
                  <span>{activeDish.prepTime}</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  type="button"
                  onClick={handleOrder}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 via-orange-500 to-brand-600 hover:from-brand-600 hover:to-orange-600 text-white font-black text-sm sm:text-base tracking-wide shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2.5 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Order Now • {activeDish.price}</span>
                </button>

                <button
                  type="button"
                  onClick={handleOrder}
                  className="px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-bold text-sm border border-slate-700/80 hover:border-slate-600 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Restaurants</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Dish Selector Thumbnails Row */}
          <div className="mt-10 pt-6 border-t border-slate-800/80 w-full">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" /> Curated Specialities ({DISHES.length})
              </span>

              {/* Next/Prev Navigation Buttons */}
              <div className="flex items-center gap-1.5">
                <button 
                  onClick={handlePrev}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
                  title="Previous Dish"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleNext}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
                  title="Next Dish"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {DISHES.map((dish, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={dish.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative p-1.5 rounded-2xl border transition-all duration-300 text-left flex flex-col items-center gap-1.5 cursor-pointer group ${
                      isActive 
                        ? 'bg-gradient-to-b from-orange-500/20 to-slate-900 border-orange-500/80 shadow-lg shadow-orange-500/10 scale-105' 
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden relative shadow-inner">
                      <img 
                        src={dish.image} 
                        alt={dish.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => { e.target.src = '/logo.png'; }}
                      />
                      {isActive && (
                        <div className="absolute inset-0 ring-2 ring-orange-500 ring-inset rounded-xl" />
                      )}
                    </div>
                    <span className={`text-[10px] font-bold text-center line-clamp-1 w-full ${isActive ? 'text-orange-400' : 'text-slate-400 group-hover:text-slate-200'}`}>
                      {dish.name.split(' ')[0]} {dish.name.split(' ')[1] || ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Ultra-Premium Glowing 3D Hero Dish Presentation */}
        <div className="w-full lg:w-[48%] flex items-center justify-center relative py-6">
          
          {/* Ambient Glow Halo Ring */}
          <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px] flex items-center justify-center">
            
            {/* Spinning Neon Particle Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-orange-500/25 animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute -inset-4 rounded-full border border-slate-800/80 pointer-events-none" />
            
            {/* Pulsing Radial Glow Backplate */}
            <div className={`absolute inset-6 rounded-full bg-gradient-to-tr ${activeDish.glowColor} blur-2xl transition-all duration-700`} />

            {/* Main Interactive Dish Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ scale: 0.85, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.9, opacity: 0, rotate: 8 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[430px] lg:h-[430px] rounded-full overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.7)] border-4 sm:border-8 border-slate-900/90 z-20 group cursor-pointer"
                onClick={handleOrder}
              >
                <img 
                  src={activeDish.image} 
                  alt={activeDish.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  onError={(e) => { e.target.src = '/logo.png'; }}
                />

                {/* Glass Inner Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-white/10 pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Top-Right Floating Glass Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute -top-3 right-0 sm:right-2 z-30 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-md flex items-center gap-3 select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black">
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-white flex items-center gap-1">
                  {activeDish.rating} Star Gourmet
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">
                  Michelin Quality Flavor
                </span>
              </div>
            </motion.div>

            {/* Bottom-Left Floating Glass Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-4 left-0 sm:left-2 z-30 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-md flex items-center gap-3 select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-white">
                  🔥 Freshly Prepared
                </span>
                <span className="text-[10px] text-emerald-400 font-bold">
                  Express 20-Min Delivery
                </span>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
