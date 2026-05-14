'use client';

import { motion } from 'framer-motion';
import { Percent } from 'lucide-react';
import { useMarkup } from '@/context/MarkupContext';
import { useEffect } from 'react';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';

interface MarkupToolProps {
  baseCost: number;
}

export function MarkupTool({ baseCost }: MarkupToolProps) {
  const { state, dispatch } = useMarkup();

  useEffect(() => {
    dispatch({ type: 'SET_BASE_COST', payload: baseCost });
  }, [baseCost, dispatch]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    dispatch({ type: 'SET_MARKUP_PERCENTAGE', payload: value });
  };

  return (
    <GlassmorphCard>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Percent className="w-5 h-5 text-indigo-400" />
          <h3 className="font-semibold text-slate-100">Markup Configuration</h3>
        </div>

        {/* Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm text-slate-300">Commission %</label>
            <motion.span
              key={state.markupPercentage}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-lg font-bold text-indigo-400"
            >
              {state.markupPercentage}%
            </motion.span>
          </div>

          <input
            type="range"
            min="0"
            max="50"
            step="1"
            value={state.markupPercentage}
            onChange={handleSliderChange}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />

          <div className="flex justify-between text-xs text-slate-400">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-600">
          {[10, 20, 30].map((preset) => (
            <motion.button
              key={preset}
              onClick={() =>
                dispatch({ type: 'SET_MARKUP_PERCENTAGE', payload: preset })
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition ${
                state.markupPercentage === preset
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {preset}%
            </motion.button>
          ))}
        </div>
      </div>
    </GlassmorphCard>
  );
}
