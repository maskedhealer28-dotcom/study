import { createContext, useContext } from 'react';
import type { AppMode } from '@/types/study';

interface AppModeContextValue {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
}

export const AppModeContext = createContext<AppModeContextValue | null>(null);

export const useAppMode = () => {
  const context = useContext(AppModeContext);
  if (!context) throw new Error('useAppMode must be used within AppModeContext');
  return context;
};
