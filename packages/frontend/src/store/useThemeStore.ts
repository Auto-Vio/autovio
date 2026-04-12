import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      
      toggleTheme: () => {
        const newTheme = get().theme === 'dark' ? 'light' : 'dark';
        set({ theme: newTheme });
        applyTheme(newTheme);
      },
      
      setTheme: (theme: Theme) => {
        set({ theme });
        applyTheme(theme);
      },
    }),
    {
      name: 'autovio-theme',
    }
  )
);

export function applyTheme(theme: Theme) {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }
}

export function initializeTheme() {
  if (typeof document !== 'undefined') {
    const stored = localStorage.getItem('autovio-theme');
    if (stored) {
      try {
        const { state } = JSON.parse(stored);
        applyTheme(state?.theme || 'dark');
      } catch {
        applyTheme('dark');
      }
    } else {
      applyTheme('dark');
    }
  }
}
