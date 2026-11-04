import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ThemeMode = "dark" | "light";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Default context value for SSR
const defaultThemeValue: ThemeContextType = {
  theme: "light",
  setTheme: () => {},
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme") as ThemeMode | null;
      if (saved && (saved === "light" || saved === "dark")) {
        setTheme(saved);
      }
    } catch (e) {
      // localStorage not available, use default "light"
    }
    setMounted(true);
  }, []);

  // Save theme to localStorage when changed
  const handleSetTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    try {
      localStorage.setItem("theme", newTheme);
    } catch (e) {
      // localStorage not available, just use state
    }
  };

  // Provide context value immediately (even during SSR)
  const value = { theme, setTheme: handleSetTheme };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Return default during SSR when context is not available
    return defaultThemeValue;
  }
  return context;
};
