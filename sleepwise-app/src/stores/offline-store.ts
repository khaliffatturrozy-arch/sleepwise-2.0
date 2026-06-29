import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SyncPayload } from '@/services/sync-service';

interface OfflineState {
  queue: SyncPayload[];
  addToQueue: (payload: SyncPayload) => void;
  removeFromQueue: (id: string) => void;
  clearQueue: () => void;
  getQueue: () => SyncPayload[];
}

export const useOfflineStore = create<OfflineState>()(
  persist(
    (set, get) => ({
      queue: [],
      addToQueue: (payload) =>
        set((state) => ({ queue: [...state.queue, payload] })),
      removeFromQueue: (id) =>
        set((state) => ({
          queue: state.queue.filter((item) => item.id !== id),
        })),
      clearQueue: () => set({ queue: [] }),
      getQueue: () => get().queue,
    }),
    { name: 'sleepwise-offline-queue' }
  )
);
