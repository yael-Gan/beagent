'use client';

import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';
import { useMarkup } from '@/context/MarkupContext';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';

interface PriceBreakdownProps {
  baseCost: number;
}

export function PriceBreakdown({ baseCost }: PriceBreakdownProps) {
  const { state } = useMarkup();

  const breakdownItems = [
    {
      label: 'Base Cost (Hotel + Flight)',
      value: baseCost,
      color: 'text-slate-300',
    },
    {
      label: 'Your Commission',
      value: state.agentFee,
      color: 'text-emerald-400',
    },
    {
      label: 'Customer Total',
      value: state.finalPrice,
      color: 'text-indigo-400',
      bold: true,
    },
  ];

  return (
    <GlassmorphCard>
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="w-5 h-5 text-indigo-400" />
          <h3 className="font-semibold text-slate-100">Price Breakdown</h3>
        </div>

        <div className="space-y-2">
          {breakdownItems.map((item, idx) => (
            <motion.div
              key={idx}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-800/30"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <span className="text-sm text-slate-300">{item.label}</span>
              <motion.span
                key={item.value}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className={`font-semibold ${item.color} ${item.bold ? 'text-lg' : ''}`}
              >
                ${item.value}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* Visual Separator */}
        <div className="pt-2 border-t border-slate-600">
          <motion.div
            className="h-1 bg-gradient-to-r from-emerald-500 via-indigo-500 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </GlassmorphCard>
  );
}
