'use client';

import { motion } from 'framer-motion';
import { Check, MapPin, Plane, Calendar, Clock, Users } from 'lucide-react';
import { AnimatedBadge } from '@/components/Shared/AnimatedBadge';
import { useDeal } from '@/context/DealContext';
import { useMarkup } from '@/context/MarkupContext';

export function CustomerLandingPage() {
  const { state: dealState } = useDeal();
  const { state: markupState } = useMarkup();

  const selectedDeal = dealState.selectedDeal;

  if (!selectedDeal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-slate-100 mb-2">
            No booking selected
          </h1>
          <p className="text-slate-400">
            Share your magic link to get started!
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    >
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/20 to-transparent" />

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="relative max-w-4xl mx-auto px-6 py-20 text-center"
        >
          <AnimatedBadge type="premium" label="Exclusive Offer" />

          <h1 className="text-5xl font-bold text-slate-100 mt-6 mb-4">
            Your Dream Trip Awaits
          </h1>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            A handcrafted travel package, exclusively curated for you
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        {/* Deal Summary */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Hotel Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glassmorphic rounded-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 h-32 flex items-center justify-center">
              <MapPin className="w-16 h-16 text-white opacity-30" />
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-400 mb-2">Accommodation</p>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">
                {selectedDeal.hotelName}
              </h3>
              <p className="text-slate-400 text-sm">4-5 nights • City center</p>
            </div>
          </motion.div>

          {/* Flight Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glassmorphic rounded-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 h-32 flex items-center justify-center">
              <Plane className="w-16 h-16 text-white opacity-30" />
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-400 mb-2">Flights</p>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">
                {selectedDeal.flightAirline}
              </h3>
              <p className="text-slate-400 text-sm">Round trip • Premium cabin</p>
            </div>
          </motion.div>
        </div>

        {/* Trust Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glassmorphic rounded-2xl p-8 mb-8"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-emerald-500/20 rounded-full flex items-center justify-center mb-3">
                <Check className="w-6 h-6 text-emerald-400" />
              </div>
              <p className="font-semibold text-slate-100 mb-1">Price Guaranteed</p>
              <p className="text-sm text-slate-400">
                Lock in this rate now
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-indigo-500/20 rounded-full flex items-center justify-center mb-3">
                <Clock className="w-6 h-6 text-indigo-400" />
              </div>
              <p className="font-semibold text-slate-100 mb-1">24hr Support</p>
              <p className="text-sm text-slate-400">
                Always here to help
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-purple-500/20 rounded-full flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <p className="font-semibold text-slate-100 mb-1">Trusted by 50K+</p>
              <p className="text-sm text-slate-400">
                Happy travelers worldwide
              </p>
            </div>
          </div>
        </motion.div>

        {/* Price and CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="glassmorphic rounded-2xl p-8 bg-indigo-500/10 border-indigo-500"
        >
          <p className="text-slate-400 text-sm mb-2">Complete Package Price</p>
          <h2 className="text-5xl font-bold text-indigo-400 mb-2">
            ${markupState.finalPrice}
          </h2>
          <p className="text-slate-400 mb-6">
            All-inclusive: flights, accommodation & taxes
          </p>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 px-6 rounded-lg transition text-lg mb-4"
          >
            Book Now
          </motion.button>

          <button className="w-full border border-slate-600 text-slate-300 font-medium py-3 px-6 rounded-lg hover:bg-slate-800/50 transition">
            View Details
          </button>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-slate-400 text-sm mt-8"
        >
          Secure booking with SSL encryption • 30-day guarantee
        </motion.p>
      </div>
    </motion.div>
  );
}
