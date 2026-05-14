'use client';

import { motion } from 'framer-motion';
import { ResultCard } from './ResultCard';
import { Hotel } from '@/data/mockHotels';
import { Flight } from '@/data/mockFlights';

interface ResultsGridProps {
  hotels: Hotel[];
  flights: Flight[];
  onHotelSelect: (hotel: Hotel) => void;
  onFlightSelect: (flight: Flight) => void;
  bestValueIndices?: { hotel: number; flight: number };
}

export function ResultsGrid({
  hotels,
  flights,
  onHotelSelect,
  onFlightSelect,
  bestValueIndices,
}: ResultsGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Hotels Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-4">Hotels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotels.map((hotel, idx) => (
            <ResultCard
              key={hotel.id}
              type="hotel"
              data={hotel}
              onSelect={() => onHotelSelect(hotel)}
              isBestValue={idx === bestValueIndices?.hotel}
              index={idx}
            />
          ))}
        </div>
      </div>

      {/* Flights Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-4">Flights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {flights.map((flight, idx) => (
            <ResultCard
              key={flight.id}
              type="flight"
              data={flight}
              onSelect={() => onFlightSelect(flight)}
              isBestValue={idx === bestValueIndices?.flight}
              index={idx}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
