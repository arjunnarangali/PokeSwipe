import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { lightTheme, darkTheme } from '../theme/colors';

type ThemeType = typeof lightTheme;

// Define what theme data is available
interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: ThemeType;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider component to manage and share theme state
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDark, setIsDark] = useState(false);

  // Switch between light and dark mode
  const toggleTheme = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  const value = {
    isDark,
    toggleTheme,
    colors: isDark ? darkTheme : lightTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme in components
export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};
