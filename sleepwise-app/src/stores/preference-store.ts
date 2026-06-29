import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';
type MeasurementUnits = 'metric' | 'imperial';
type TimeFormat = '12h' | '24h';

interface PreferenceState {
  theme: Theme;
  locale: string;
  notificationsEnabled: boolean;
  measurementUnits: MeasurementUnits;
  timeFormat: TimeFormat;
  setTheme: (theme: Theme) => void;
  setLocale: (locale: string) => void;
  toggleNotifications: () => void;
  setMeasurementUnits: (units: MeasurementUnits) => void;
}

export const usePreferenceStore = create<PreferenceState>()(
  persist(
    (set) => ({
      theme: 'system',
      locale: 'en',
      notificationsEnabled: true,
      measurementUnits: 'metric',
      timeFormat: '24h',
      setTheme: (theme) => set({ theme }),
      setLocale: (locale) => set({ locale }),
      toggleNotifications: () =>
        set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),
      setMeasurementUnits: (units) => set({ measurementUnits: units }),
    }),
    { name: 'sleepwise-preferences' }
  )
);
