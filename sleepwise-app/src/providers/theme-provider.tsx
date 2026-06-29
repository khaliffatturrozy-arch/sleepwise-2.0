'use client';

import type { ReactNode } from 'react';
import { usePreferenceStore } from '@/stores/preference-store';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = usePreferenceStore((s) => s.theme);

  return (
    <div data-theme={theme} className={theme === 'dark' ? 'dark' : ''}>
      {children}
    </div>
  );
}
