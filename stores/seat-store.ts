import { create } from "zustand";
// A single selection belongs to a single screening. Switching clears old seats.
type SeatState = {
  screening: string;
  selected: string[];
  setScreening: (key: string) => void;
  toggle: (id: string) => void;
  removeTaken: (taken: string[]) => void;
  clear: () => void;
};
export const useSeatStore = create<SeatState>((set) => ({
  screening: "",
  selected: [],
  setScreening: (screening) => set({ screening, selected: [] }),
  toggle: (id) =>
    set((state) => ({
      selected: state.selected.includes(id)
        ? state.selected.filter((s) => s !== id)
        : state.selected.length < 8
          ? [...state.selected, id]
          : state.selected,
    })),
  removeTaken: (taken) =>
    set((state) => ({
      selected: state.selected.filter((id) => !taken.includes(id)),
    })),
  clear: () => set({ selected: [] }),
}));
