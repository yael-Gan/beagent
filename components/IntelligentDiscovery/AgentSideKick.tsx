'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';
import { AnimatedBadge } from '@/components/Shared/AnimatedBadge';

interface SuggestionProps {
  title: string;
  description: string;
  price: number;
  onSelect: () => void;
}

interface AgentSideKickProps {
  suggestions?: SuggestionProps[];
  onSuggestionSelect?: (index: number) => void;
}

function Suggestion({ title, description, price, onSelect }: SuggestionProps) {
  return (
    <motion.button
      onClick={onSelect}
      className="w-full text-left p-3 rounded-lg bg-slate-800/40 hover:bg-slate-800/60 transition border border-slate-700 group"
      whileHover={{ x: 4 }}
    >
      <div className="flex justify-between items-start gap-2">
        <div>
          <p className="font-medium text-slate-200 text-sm">{title}</p>
          <p className="text-xs text-slate-400 mt-1">{description}</p>
        </div>
        <div className="text-right whitespace-nowrap">
          <p className="font-bold text-indigo-400">${price}</p>
        </div>
      </div>
    </motion.button>
  );
}

export function AgentSideKick({
  suggestions = [
    {
      title: 'Budget Explorer',
      description: 'Economy flight + 3-star hotel',
      price: 1200,
      onSelect: () => {},
    },
    {
      title: 'Sweet Spot Bundle',
      description: 'Premium flight + 4-star hotel',
      price: 2100,
      onSelect: () => {},
    },
    {
      title: 'Luxury Getaway',
      description: 'First-class flight + 5-star hotel',
      price: 4500,
      onSelect: () => {},
    },
  ],
  onSuggestionSelect,
}: AgentSideKickProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 right-6 w-80 z-50"
        >
          <GlassmorphCard className="shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-slate-100">Agent SideKick</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-slate-700/50 p-1 rounded transition"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Here are my top recommendations based on your search:
            </p>

            <div className="space-y-2">
              {suggestions.map((suggestion, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Suggestion
                    {...suggestion}
                    onSelect={() => {
                      onSuggestionSelect?.(idx);
                      suggestion.onSelect();
                    }}
                  />
                </motion.div>
              ))}
            </div>

            <motion.p
              className="text-xs text-indigo-400 mt-4 text-center cursor-pointer hover:text-indigo-300"
              whileHover={{ scale: 1.05 }}
            >
              💡 Tip: Combine flight + hotel for best rates
            </motion.p>
          </GlassmorphCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
