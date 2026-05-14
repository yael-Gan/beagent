'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutGrid,
  Eye,
  EyeOff,
  Zap,
  LogOut,
} from 'lucide-react';
import { mockHotels } from '@/data/mockHotels';
import { mockFlights } from '@/data/mockFlights';
import { useDeal } from '@/context/DealContext';
import { useMarkup } from '@/context/MarkupContext';
import { AISearchBar } from '@/components/IntelligentDiscovery/AISearchBar';
import { ResultsGrid } from '@/components/IntelligentDiscovery/ResultsGrid';
import { AgentSideKick } from '@/components/IntelligentDiscovery/AgentSideKick';
import { DynamicBasket } from '@/components/DealBuilder/DynamicBasket';
import { CustomerLandingPage } from '@/components/CustomerPortal/LandingPage';
import { GlassmorphCard } from '@/components/Shared/GlassmorphCard';

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomerView, setShowCustomerView] = useState(false);
  const [filteredHotels, setFilteredHotels] = useState<typeof mockHotels>([]);
  const [filteredFlights, setFilteredFlights] = useState<typeof mockFlights>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const { state: dealState, dispatch: dealDispatch } = useDeal();
  const { dispatch: markupDispatch } = useMarkup();

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setSearchQuery(query);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Filter hotels and flights based on query
    const queryLower = query.toLowerCase();
    const filtered = {
      hotels: mockHotels
        .filter((h) =>
          h.name.toLowerCase().includes(queryLower) ||
          h.city.toLowerCase().includes(queryLower) ||
          queryLower.includes('hotel')
        )
        .slice(0, 6),
      flights: mockFlights
        .filter(
          (f) =>
            queryLower.includes('flight') ||
            queryLower.includes('rome') ||
            queryLower.includes('paris')
        )
        .slice(0, 6),
    };

    // Use defaults if no results
    if (filtered.hotels.length === 0) {
      filtered.hotels = mockHotels.slice(0, 6);
    }
    if (filtered.flights.length === 0) {
      filtered.flights = mockFlights.slice(0, 6);
    }

    setFilteredHotels(filtered.hotels);
    setFilteredFlights(filtered.flights);
    setHasSearched(true);
    setIsLoading(false);
  };

  const handleHotelSelect = (hotel: typeof mockHotels[0]) => {
    if (dealState.selectedDeal) {
      const updatedDeal = {
        ...dealState.selectedDeal,
        hotelId: hotel.id,
        hotelName: hotel.name,
        totalBasePrice:
          dealState.selectedDeal.totalBasePrice - 100 + hotel.basePrice,
      };
      dealDispatch({ type: 'SELECT_DEAL', payload: updatedDeal });
    } else {
      const newDeal = {
        id: `deal_${Date.now()}`,
        hotelId: hotel.id,
        flightId: '',
        hotelName: hotel.name,
        flightAirline: 'Pending',
        totalBasePrice: hotel.basePrice,
        currency: 'USD',
      };
      dealDispatch({ type: 'SELECT_DEAL', payload: newDeal });
    }
    markupDispatch({ type: 'SET_BASE_COST', payload: hotel.basePrice });
  };

  const handleFlightSelect = (flight: typeof mockFlights[0]) => {
    if (dealState.selectedDeal) {
      const updatedDeal = {
        ...dealState.selectedDeal,
        flightId: flight.id,
        flightAirline: flight.airline,
        totalBasePrice:
          dealState.selectedDeal.totalBasePrice - 100 + flight.basePrice,
      };
      dealDispatch({ type: 'SELECT_DEAL', payload: updatedDeal });
    } else {
      const newDeal = {
        id: `deal_${Date.now()}`,
        hotelId: '',
        flightId: flight.id,
        hotelName: 'Pending',
        flightAirline: flight.airline,
        totalBasePrice: flight.basePrice,
        currency: 'USD',
      };
      dealDispatch({ type: 'SELECT_DEAL', payload: newDeal });
    }
    markupDispatch({ type: 'SET_BASE_COST', payload: flight.basePrice });
  };

  // Show customer view if toggled
  if (showCustomerView) {
    return (
      <>
        <CustomerLandingPage />
        {/* Toggle back button */}
        <motion.button
          onClick={() => setShowCustomerView(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 left-6 z-50 btn-primary flex items-center gap-2"
        >
          <Eye className="w-4 h-4" />
          Back to Agent View
        </motion.button>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Top Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-40 border-b border-slate-700 glassmorphic backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">BeAgent</h1>
              <p className="text-xs text-slate-400">Travel Agent Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => setShowCustomerView(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center gap-2 hidden md:flex"
            >
              <Eye className="w-4 h-4" />
              Preview Customer View
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-100 mb-2">
            Intelligent Discovery Engine
          </h2>
          <p className="text-slate-400 mb-8">
            Describe what your customer needs, and let AI find the perfect combination
          </p>

          {/* AI Search Bar */}
          <AISearchBar onSearch={handleSearch} isLoading={isLoading} />
        </motion.div>

        {/* Results Section */}
        {hasSearched && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <ResultsGrid
              hotels={filteredHotels}
              flights={filteredFlights}
              onHotelSelect={handleHotelSelect}
              onFlightSelect={handleFlightSelect}
              bestValueIndices={{
                hotel: 0,
                flight: 0,
              }}
            />
          </motion.div>
        )}

        {/* Empty State */}
        {!hasSearched && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <GlassmorphCard className="max-w-md mx-auto">
              <div className="space-y-4">
                <LayoutGrid className="w-12 h-12 mx-auto text-indigo-400 opacity-50" />
                <h3 className="text-xl font-semibold text-slate-100">
                  Get Started
                </h3>
                <p className="text-slate-400 text-sm">
                  Use the search bar above to find flights and hotels for your customers
                </p>
              </div>
            </GlassmorphCard>
          </motion.div>
        )}
      </div>

      {/* Deal Basket Slide Panel */}
      <DynamicBasket />

      {/* Agent SideKick */}
      <AgentSideKick
        suggestions={[
          {
            title: 'Budget Explorer',
            description: 'Economy + 3-star hotel',
            price: 1200,
            onSelect: () => {},
          },
          {
            title: 'Best Value',
            description: 'Premium + 4-star hotel',
            price: 2100,
            onSelect: () => {},
          },
          {
            title: 'Luxury Escape',
            description: 'First-class + 5-star',
            price: 4500,
            onSelect: () => {},
          },
        ]}
      />

      {/* Floating Customer Preview Button on Mobile */}
      <motion.button
        onClick={() => setShowCustomerView(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-20 right-6 md:hidden btn-primary p-3 rounded-full shadow-lg z-40"
      >
        <Eye className="w-6 h-6" />
      </motion.button>
    </div>
  );
}
