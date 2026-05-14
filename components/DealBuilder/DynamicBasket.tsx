'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';
import { useDeal } from '@/context/DealContext';
import { useMarkup } from '@/context/MarkupContext';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';
import { MarkupTool } from './MarkupTool';
import { MagicLinkGenerator } from './MagicLinkGenerator';
import { PriceBreakdown } from './PriceBreakdown';

export function DynamicBasket() {
  const { state, dispatch } = useDeal();
  const { state: markupState } = useMarkup();

  const selectedDeal = state.selectedDeal;

  return (
    <AnimatePresence>
      {selectedDeal && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ duration: 0.3, type: 'spring', bounce: 0.3 }}
          className="fixed right-0 top-0 h-screen w-96 bg-slate-900 border-l border-slate-700 shadow-2xl overflow-y-auto z-40"
        >
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-400" />
                <h2 className="text-xl font-bold text-slate-100">Your Deal</h2>
              </div>
              <button
                onClick={() => dispatch({ type: 'CLEAR_DEALS' })}
                className="hover:bg-slate-800 p-2 rounded transition"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {/* Deal Card */}
            <GlassmorphCard>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-400">Hotel</p>
                  <p className="font-semibold text-slate-100">{selectedDeal.hotelName}</p>
                </div>
                <div className="border-t border-slate-600 pt-3">
                  <p className="text-xs text-slate-400">Flight</p>
                  <p className="font-semibold text-slate-100">{selectedDeal.flightAirline}</p>
                </div>
              </div>
            </GlassmorphCard>

            {/* Price Breakdown */}
            <PriceBreakdown baseCost={selectedDeal.totalBasePrice} />

            {/* Markup Tool */}
            <MarkupTool baseCost={selectedDeal.totalBasePrice} />

            {/* Magic Link Generator */}
            <MagicLinkGenerator dealId={selectedDeal.id} />

            {/* Summary */}
            <GlassmorphCard className="bg-indigo-500/10 border-indigo-500">
              <div className="space-y-2">
                <p className="text-xs text-slate-400">Customer Will Pay</p>
                <p className="text-3xl font-bold text-indigo-400">
                  ${markupState.finalPrice}
                </p>
                <p className="text-xs text-slate-400">
                  Your commission: ${markupState.agentFee}
                </p>
              </div>
            </GlassmorphCard>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
