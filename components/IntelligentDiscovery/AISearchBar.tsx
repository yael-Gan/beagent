'use client';

import { useState } from 'react';
import { Search, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import { LoadingDots } from '@/components/Shared/LoadingStates';

interface AISearchBarProps {
  onSearch: (query: string) => Promise<void>;
  isLoading?: boolean;
}

export function AISearchBar({ onSearch, isLoading = false }: AISearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      await onSearch(query);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <div className="relative">
        <div className="glassmorphic rounded-full px-6 py-4 flex items-center gap-3 focus-within:ring-2 focus-within:ring-indigo-500 transition">
          <Search className="w-5 h-5 text-indigo-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe your dream trip... (e.g., 'Family flight to Rome, June, 5-star hotel')"
            className="bg-transparent flex-1 text-slate-100 placeholder-slate-400 outline-none"
            disabled={isLoading}
          />
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary whitespace-nowrap disabled:opacity-50"
          >
            {isLoading ? <LoadingDots /> : 'Search'}
          </motion.button>
        </div>
      </div>
    </motion.form>
  );
}
