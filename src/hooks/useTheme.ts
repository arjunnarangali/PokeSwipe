import { useThemeContext } from '../context/ThemeContext';

// Simple hook to access theme colors and toggle function
export const useTheme = () => {
  return useThemeContext();
};
