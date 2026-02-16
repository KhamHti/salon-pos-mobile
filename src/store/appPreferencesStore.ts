import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { Language } from '../localization/translations';

export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  card: string;
  text: string;
  mutedText: string;
  border: string;
  inputBackground: string;
  warningBackground: string;
  warningBorder: string;
  warningText: string;
  primary: string;
  primaryText: string;
};

type AppPreferencesState = {
  language: Language;
  themeMode: ThemeMode;
  setLanguage: (language: Language) => void;
  setThemeMode: (mode: ThemeMode) => void;
};

export const lightColors: ThemeColors = {
  background: '#f8fafc',
  card: '#ffffff',
  text: '#0f172a',
  mutedText: '#475569',
  border: '#e2e8f0',
  inputBackground: '#ffffff',
  warningBackground: '#fff7ed',
  warningBorder: '#fed7aa',
  warningText: '#9a3412',
  primary: '#0284c7',
  primaryText: '#ffffff',
};

export const darkColors: ThemeColors = {
  background: '#020617',
  card: '#0f172a',
  text: '#e2e8f0',
  mutedText: '#94a3b8',
  border: '#1e293b',
  inputBackground: '#111827',
  warningBackground: '#3f1d0a',
  warningBorder: '#7c2d12',
  warningText: '#fdba74',
  primary: '#38bdf8',
  primaryText: '#0f172a',
};

export const useAppPreferencesStore = create<AppPreferencesState>()(
  persist(
    (set) => ({
      language: 'en',
      themeMode: 'light',
      setLanguage: (language) => set({ language }),
      setThemeMode: (themeMode) => set({ themeMode }),
    }),
    {
      name: 'app-preferences-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ language: state.language, themeMode: state.themeMode }),
    },
  ),
);
