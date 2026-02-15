'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { COLOR_PALETTES, type ColorPalette } from '@/lib/constants';

interface ThemeContextType {
  palette: ColorPalette;
  setPalette: (paletteId: string) => void;
  customAccent: string | null;
  setCustomAccent: (color: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: React.ReactNode;
  initialPalette?: string;
  customAccent?: string | null;
}

export function ThemeProvider({ children, initialPalette = 'midnight-gold', customAccent = null }: ThemeProviderProps) {
  const [palette, setPaletteState] = useState<ColorPalette>(
    COLOR_PALETTES.find(p => p.id === initialPalette) || COLOR_PALETTES[0]
  );
  const [customAccentColor, setCustomAccentColor] = useState<string | null>(customAccent);

  const setPalette = (paletteId: string) => {
    const newPalette = COLOR_PALETTES.find(p => p.id === paletteId);
    if (newPalette) {
      setPaletteState(newPalette);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    const accentColor = customAccentColor || palette.accent;

    root.style.setProperty('--color-bg', palette.bg);
    root.style.setProperty('--color-surface', palette.surface);
    root.style.setProperty('--color-border', palette.border);
    root.style.setProperty('--color-accent', accentColor);
    root.style.setProperty('--color-text', palette.text);
    root.style.setProperty('--color-text-secondary', palette.textSecondary);
  }, [palette, customAccentColor]);

  return (
    <ThemeContext.Provider
      value={{
        palette,
        setPalette,
        customAccent: customAccentColor,
        setCustomAccent: setCustomAccentColor
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
