'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassmorphCardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export function GlassmorphCard({
  children,
  className = '',
  hoverable = false,
  onClick,
}: GlassmorphCardProps) {
  return (
    <motion.div
      className={`glassmorphic rounded-xl p-6 ${hoverable ? 'cursor-pointer' : ''} ${className}`}
      whileHover={hoverable ? { scale: 1.02, y: -4 } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
