import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Signal {
  id: string;
  pair: string;
  type: 'LONG' | 'SHORT';
  entry: number;
  takeProfit: number;
  stopLoss: number;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED';
  currentPrice?: number;
  profit?: number;
  createdAt: string;
  metrics?: {
    rsi: number;
    macd: number;
    volume: string;
    volatility: string;
  };
  analyst: {
    name: string;
    image: string;
    badge: string;
  };
}

interface SignalState {
  personalSignals: Signal[];
  actions: {
    addSignal: (signal: Signal) => void;
    removeSignal: (signalId: string) => void;
    updateSignal: (signalId: string, updates: Partial<Signal>) => void;
    getSignalById: (signalId: string) => Signal | undefined;
  };
}

export const useSignalStore = create<SignalState>()(
  persist(
    (set, get) => ({
      personalSignals: [],
      actions: {
        addSignal: (signal) => set((state) => ({
          personalSignals: [signal, ...state.personalSignals]
        })),
        removeSignal: (signalId) => set((state) => ({
          personalSignals: state.personalSignals.filter(s => s.id !== signalId)
        })),
        updateSignal: (signalId, updates) => set((state) => ({
          personalSignals: state.personalSignals.map(signal =>
            signal.id === signalId ? { ...signal, ...updates } : signal
          )
        })),
        getSignalById: (signalId) => get().personalSignals.find(s => s.id === signalId)
      }
    }),
    {
      name: 'signal-storage'
    }
  )
);