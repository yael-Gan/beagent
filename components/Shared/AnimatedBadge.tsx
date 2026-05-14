'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Trophy, Star } from 'lucide-react';

interface AnimatedBadgeProps {
  type: 'guaranteed' | 'best-value' | 'premium' | 'rating';
  label: string;
  icon?: React.ReactNode;
}

const badgeStyles = {
  guaranteed: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500',
    text: 'text-emerald-300',
    icon: <Shield className="w-4 h-4" />,
  },
  'best-value': {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500',
    text: 'text-amber-300',
    icon: <Zap className="w-4 h-4" />,
  },
  premium: {
    bg: 'bg-purple-500/20',
    border: 'border-purple-500',
    text: 'text-purple-300',
    icon: <Trophy className="w-4 h-4" />,
  },
  rating: {
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500',
    text: 'text-yellow-300',
    icon: <Star className="w-4 h-4" />,
  },
};

export function AnimatedBadge({ type, label, icon }: AnimatedBadgeProps) {
  const style = badgeStyles[type];

  return (
    <motion.div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${style.bg} ${style.border} ${style.text}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {icon || style.icon}
      {label}
    </motion.div>
  );
}
