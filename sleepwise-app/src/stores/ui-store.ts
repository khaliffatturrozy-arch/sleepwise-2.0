import { create } from 'zustand';

export type TabId = 'overview' | 'sleep' | 'assessments' | 'insights' | 'profile';

interface UiState {
  sidebarOpen: boolean;
  activeTab: TabId;
  reducedMotion: boolean;
  setActiveTab: (tab: TabId) => void;
  setSidebarOpen: (open: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  activeTab: 'overview',
  reducedMotion: false,
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
}));
