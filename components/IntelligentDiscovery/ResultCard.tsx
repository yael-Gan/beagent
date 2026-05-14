'use client';

import { motion } from 'framer-motion';
import { Star, MapPin, Clock, AlertCircle } from 'lucide-react';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';
import { AnimatedBadge } from '@/components/Shared/AnimatedBadge';
import { Hotel } from '@/data/mockHotels';
import { Flight } from '@/data/mockFlights';

interface ResultCardProps {
  type: 'hotel' | 'flight';
  data: Hotel | Flight;
  onSelect: () => void;
  isBestValue?: boolean;
  index?: number;
}

export function ResultCard({
  type,
  data,
  onSelect,
  isBestValue = false,
  index = 0,
}: ResultCardProps) {
  const isHotel = type === 'hotel';
  const hotel = isHotel ? (data as Hotel) : null;
  const flight = !isHotel ? (data as Flight) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <GlassmorphCard hoverable className="overflow-hidden">
        <div className="relative">
          {isBestValue && (
            <div className="absolute top-0 right-0 z-10">
              <AnimatedBadge type="best-value" label="Best Value" />
            </div>
          )}

          <div className="flex gap-4">
            {/* Image */}
            <motion.div
              className="w-32 h-32 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex-shrink-0 overflow-hidden"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={hotel?.image || `https://images.unsplash.com/photo-1555909712-2d33d56e585d?w=200&h=200&fit=crop`}
                alt={hotel?.name || flight?.airline}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Content */}
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">
                    {hotel?.name || flight?.airline}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {isHotel
                      ? hotel?.location
                      : `${flight?.departure} → ${flight?.arrival}`}
                  </p>
                </div>
                {isHotel && (
                  <div className="flex items-center gap-1">
                    {Array.from({ length: hotel?.stars || 0 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex gap-4 text-xs text-slate-300 py-2">
                {isHotel ? (
                  <>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {hotel?.amenities?.[0]}
                    </span>
                    <span>{hotel?.amenities?.[1] || 'Premium'}</span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {flight?.duration}
                    </span>
                    <span>{flight?.stops === 0 ? 'Direct' : `${flight?.stops} stop${flight?.stops !== 1 ? 's' : ''}`}</span>
                    <span>{flight?.departureTime} - {flight?.arrivalTime}</span>
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-600">
                <div>
                  <p className="text-xs text-slate-400">Price per night</p>
                  <p className="text-2xl font-bold text-indigo-400">
                    ${hotel?.basePrice || flight?.basePrice}
                  </p>
                </div>
                <motion.button
                  onClick={onSelect}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary"
                >
                  Select
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </GlassmorphCard>
    </motion.div>
  );
}
