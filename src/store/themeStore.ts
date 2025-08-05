import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      isDark: true,
      toggleTheme: () => set({ isDark: !get().isDark }),
    }),
    {
      name: 'theme-storage'
    }
  )
);