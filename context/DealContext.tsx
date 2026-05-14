'use client';

import React, { createContext, useReducer, ReactNode } from 'react';

export interface Deal {
  id: string;
  hotelId: string;
  flightId: string;
  hotelName: string;
  flightAirline: string;
  totalBasePrice: number;
  currency: string;
}

interface DealState {
  selectedDeal: Deal | null;
  deals: Deal[];
}

type DealAction =
  | { type: 'SELECT_DEAL'; payload: Deal }
  | { type: 'ADD_DEAL'; payload: Deal }
  | { type: 'REMOVE_DEAL'; payload: string }
  | { type: 'CLEAR_DEALS' };

const initialState: DealState = {
  selectedDeal: null,
  deals: [],
};

export const DealContext = createContext<{
  state: DealState;
  dispatch: React.Dispatch<DealAction>;
} | undefined>(undefined);

function dealReducer(state: DealState, action: DealAction): DealState {
  switch (action.type) {
    case 'SELECT_DEAL':
      return { ...state, selectedDeal: action.payload };
    case 'ADD_DEAL':
      return { ...state, deals: [...state.deals, action.payload] };
    case 'REMOVE_DEAL':
      return {
        ...state,
        deals: state.deals.filter((d) => d.id !== action.payload),
      };
    case 'CLEAR_DEALS':
      return { ...state, deals: [], selectedDeal: null };
    default:
      return state;
  }
}

export function DealProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dealReducer, initialState);

  return (
    <DealContext.Provider value={{ state, dispatch }}>
      {children}
    </DealContext.Provider>
  );
}

export function useDeal() {
  const context = React.useContext(DealContext);
  if (!context) {
    throw new Error('useDeal must be used within DealProvider');
  }
  return context;
}
