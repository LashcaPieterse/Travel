import { create } from 'zustand';
import { AvailabilityResponse, Pin } from './types';

interface TravelState {
  pins: Pin[];
  selectedPin?: Pin;
  availability?: AvailabilityResponse;
  isLoading: boolean;
  setPins: (pins: Pin[]) => void;
  selectPin: (pinId: string) => void;
  setAvailability: (availability?: AvailabilityResponse) => void;
  setLoading: (loading: boolean) => void;
}

export const useTravelStore = create<TravelState>((set, get) => ({
  pins: [],
  selectedPin: undefined,
  availability: undefined,
  isLoading: false,
  setPins: (pins) => set({ pins }),
  selectPin: (pinId) => {
    const pin = get().pins.find((p) => p.id === pinId);
    set({ selectedPin: pin });
  },
  setAvailability: (availability) => set({ availability }),
  setLoading: (isLoading) => set({ isLoading })
}));
