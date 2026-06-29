import { create } from 'zustand';
import { Research } from '@/types/research';

interface ResearchState {
  activeResearch: Research | null;
  history: Research[];
  setActiveResearch: (research: Research | null) => void;
  addToHistory: (research: Research) => void;
  clearHistory: () => void;
}

export const useResearchStore = create<ResearchState>((set) => ({
  activeResearch: null,
  history: [],
  setActiveResearch: (research) => set({ activeResearch: research }),
  addToHistory: (research) =>
    set((state) => ({
      history: [research, ...state.history.filter((item) => item.id !== research.id)],
    })),
  clearHistory: () => set({ history: [] }),
}));
