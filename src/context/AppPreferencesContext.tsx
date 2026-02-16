import { PropsWithChildren } from 'react';

import { TranslationKey, translations } from '../localization/translations';
import {
  darkColors,
  lightColors,
  ThemeMode,
  useAppPreferencesStore,
} from '../store/appPreferencesStore';
export type { ThemeMode } from '../store/appPreferencesStore';

type AppPreferencesContextValue = {
  language: 'en' | 'my';
  setLanguage: (language: 'en' | 'my') => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  t: (key: TranslationKey) => string;
  colors: typeof lightColors;
};

export function AppPreferencesProvider({ children }: PropsWithChildren) {
  return children;
}

export function useAppPreferences(): AppPreferencesContextValue {
  const language = useAppPreferencesStore((state) => state.language);
  const themeMode = useAppPreferencesStore((state) => state.themeMode);
  const setLanguage = useAppPreferencesStore((state) => state.setLanguage);
  const setThemeMode = useAppPreferencesStore((state) => state.setThemeMode);

  return {
    language,
    setLanguage,
    themeMode,
    setThemeMode,
    t: (key) => translations[language][key],
    colors: themeMode === 'dark' ? darkColors : lightColors,
  };
}
