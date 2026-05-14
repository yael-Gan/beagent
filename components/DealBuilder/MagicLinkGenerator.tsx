'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Link as LinkIcon, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';
import { SuccessPulse } from '@/components/Shared/LoadingStates';

interface MagicLinkGeneratorProps {
  dealId: string;
}

export function MagicLinkGenerator({ dealId }: MagicLinkGeneratorProps) {
  const [isGenerated, setIsGenerated] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const magicLink = isGenerated
    ? `https://beagent.travel/deals/${dealId}?token=${Math.random().toString(36).substr(2, 9)}`
    : '';

  const handleGenerate = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsGenerated(true);
    setIsLoading(false);
  };

  const handleCopy = async () => {
    if (magicLink) {
      await navigator.clipboard.writeText(magicLink);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <GlassmorphCard className="relative overflow-hidden">
      {/* Background gradient on success */}
      {isGenerated && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-indigo-500/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      )}

      <div className="relative space-y-3">
        <div className="flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-indigo-400" />
          <h3 className="font-semibold text-slate-100">Magic Link</h3>
        </div>

        <p className="text-xs text-slate-400">
          Generate a unique booking link for your customer
        </p>

        <AnimatePresence mode="wait">
          {!isGenerated ? (
            <motion.button
              key="generate"
              onClick={handleGenerate}
              disabled={isLoading}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full btn-primary py-3 disabled:opacity-50"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⚡
                </motion.div>
              ) : (
                '✨ Generate Magic Link'
              )}
            </motion.button>
          ) : (
            <motion.div
              key="link"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-2"
            >
              {/* Success Animation */}
              <div className="relative py-2">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <SuccessPulse />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="relative flex justify-center"
                >
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                </motion.div>
              </div>

              {/* Link Display */}
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700 font-mono text-xs text-slate-300 truncate">
                {magicLink}
              </div>

              {/* Copy Button */}
              <motion.button
                onClick={handleCopy}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition ${
                  isCopied
                    ? 'bg-emerald-500 text-white'
                    : 'btn-secondary'
                }`}
              >
                <AnimatePresence mode="wait">
                  {isCopied ? (
                    <motion.div
                      key="copied"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Copied!
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      Copy Link
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xs text-emerald-400 text-center"
              >
                ✓ Ready to share with customers
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GlassmorphCard>
  );
}
