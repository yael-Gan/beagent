'use client';

import React, { createContext, useReducer, ReactNode } from 'react';

interface MarkupState {
  markupPercentage: number;
  baseCost: number;
  agentFee: number;
  finalPrice: number;
}

type MarkupAction =
  | { type: 'SET_MARKUP_PERCENTAGE'; payload: number }
  | { type: 'SET_BASE_COST'; payload: number }
  | { type: 'RESET' };

const initialState: MarkupState = {
  markupPercentage: 15,
  baseCost: 0,
  agentFee: 0,
  finalPrice: 0,
};

export const MarkupContext = createContext<{
  state: MarkupState;
  dispatch: React.Dispatch<MarkupAction>;
} | undefined>(undefined);

function markupReducer(state: MarkupState, action: MarkupAction): MarkupState {
  switch (action.type) {
    case 'SET_MARKUP_PERCENTAGE': {
      const percentage = Math.max(0, Math.min(50, action.payload));
      const agentFee = Math.round((state.baseCost * percentage) / 100);
      const finalPrice = state.baseCost + agentFee;
      return { ...state, markupPercentage: percentage, agentFee, finalPrice };
    }
    case 'SET_BASE_COST': {
      const baseCost = action.payload;
      const agentFee = Math.round((baseCost * state.markupPercentage) / 100);
      const finalPrice = baseCost + agentFee;
      return { ...state, baseCost, agentFee, finalPrice };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function MarkupProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(markupReducer, initialState);

  return (
    <MarkupContext.Provider value={{ state, dispatch }}>
      {children}
    </MarkupContext.Provider>
  );
}

export function useMarkup() {
  const context = React.useContext(MarkupContext);
  if (!context) {
    throw new Error('useMarkup must be used within MarkupProvider');
  }
  return context;
}
