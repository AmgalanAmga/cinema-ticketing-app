import { create } from "zustand";

type SeatState = {
  screening: string;
  selected: string[];
  clear: () => void;
  toggle: (id: string) => void;
  setScreening: (key: string) => void;
  removeTaken: (taken: string[]) => void;
};

export const useSeatStore = create<SeatState>((set) => ({
  screening: "",
  selected: [],
  setScreening: (screening) => set({ screening, selected: [] }),
  toggle: (id) =>
    set((state) => ({
      selected: state.selected.includes(id) ? state.selected.filter((s) => s !== id) : state.selected.length < 8 ? [...state.selected, id] : state.selected,
    })),
  removeTaken: (taken) =>
    set((state) => ({
      selected: state.selected.filter((id) => !taken.includes(id)),
    })),
  clear: () => set({ selected: [] }),
}));
