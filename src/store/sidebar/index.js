import { create } from "zustand";

export const useSidebarStore = create(set => ({
  isExpanded: false,
  setIsExpanded: isExpanded => set({ isExpanded }),
  toggleExpanded: () => set(state => ({ isExpanded: !state.isExpanded }))
}));
