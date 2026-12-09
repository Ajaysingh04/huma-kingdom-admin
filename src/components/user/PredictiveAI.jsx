import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ChevronRight, Utensils } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice.js';
import { useNavigate } from 'react-router-dom';

const PredictiveAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate AI analyzing time of day and routine
    const hour = new Date().getHours();
    let mockPrediction = null;

    if (hour >= 6 && hour < 11) {
      mockPrediction = {
        context: "Good Morning! ☀️",
        message: "Should I dispatch your usual Breakfast?",
        item: {
          id: "item-cappuccino",
          name: "Classic Cappuccino & Croissant",
          price: 249,
          isVeg: true,
          image: "https://www.themealdb.com/images/media/meals/hqaejl1695738653.jpg",
          resName: "Velvet Crust Patisserie"
        }
      };
    } else if (hour >= 11 && hour < 16) {
      mockPrediction = {
        context: "Lunch Time! 🍱",
        message: "Dispatch your usual Wednesday Lunch?",
        item: {
          id: "item-hyderabadi-biryani",
          name: "Hyderabadi Chicken Biryani",
          price: 349,
          isVeg: false,
          image: "https://www.themealdb.com/images/media/meals/020z181619788503.jpg",
          resName: "Royal Zaika & Kebabs"
        }
      };
    } else if (hour >= 16 && hour < 19) {
      mockPrediction = {
        context: "Evening Snack Cravings? ☕",
        message: "Need a quick boost for the rest of the day?",
        item: {
          id: "item-paneer-roll",
          name: "Spicy Paneer Tikka Wrap",
          price: 169,
          isVeg: true,
          image: "https://www.themealdb.com/images/media/meals/qqpwsy1511796276.jpg",
          resName: "Royal Zaika & Kebabs"
        }
      };
    } else {
      mockPrediction = {
        context: "Late Night Cravings? 🌙",
        message: "Time for your usual late-night comfort food?",
        item: {
          id: "item-margherita-pizza",
          name: "Classic Margherita Pizza",
          price: 349,
          isVeg: true,
          image: "https://www.themealdb.com/images/media/meals/lrfdwz1764438393.jpg",
          resName: "La Piazza Woodfired"
        }
      };
    }

    setPrediction(mockPrediction);

    // Auto popup after 3 seconds of entering the app
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handle1ClickDispatch = () => {
    if (prediction && prediction.item) {
      dispatch(addToCart({
        item: prediction.item,
        restaurant: {
          id: 'res-auto',
          name: prediction.item.resName
        }
      }));
      setIsOpen(false);
      navigate('/checkout');
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && prediction && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-72 md:w-80 bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-3xl p-5 shadow-[0_10px_40px_rgba(0,0,0,0.5)] relative overflow-hidden"
          >
            {/* Ambient AI Glow Background */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/30 rounded-full blur-3xl animate-pulse"></div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white transition-colors bg-slate-800/50 rounded-full p-1 z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                AI Prediction
              </div>
              
              <h3 className="text-white font-black text-lg leading-tight">{prediction.context}</h3>
              <p className="text-slate-300 text-sm mt-1 mb-4">{prediction.message}</p>

              <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50 mb-4">
                <img src={prediction.item.image} alt="Food" className="w-12 h-12 rounded-xl object-cover border border-slate-600" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-bold text-xs truncate">{prediction.item.name}</h4>
                  <p className="text-slate-400 text-[10px]">{prediction.item.resName}</p>
                  <p className="text-emerald-400 font-black text-xs mt-0.5">₹{prediction.item.price}</p>
                </div>
              </div>

              <button 
                onClick={handle1ClickDispatch}
                className="w-full py-3 bg-gradient-to-r from-brand-500 to-rose-600 hover:from-brand-400 hover:to-rose-500 text-white rounded-xl font-black text-sm shadow-[0_0_15px_rgba(244,63,94,0.5)] transition-all flex justify-center items-center gap-2 active:scale-95"
              >
                <Utensils className="w-4 h-4" />
                1-Click Dispatch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Orb Trigger */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-gradient-to-tr from-brand-600 to-rose-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.6)] border-2 border-white/20 relative group"
        >
          <Sparkles className="w-6 h-6 text-white group-hover:animate-spin" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-white border-2 border-brand-500"></span>
          </span>
        </motion.button>
      )}
    </div>
  );
};

export default PredictiveAI;
