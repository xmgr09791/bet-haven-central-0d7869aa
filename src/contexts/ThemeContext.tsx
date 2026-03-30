import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
  adminDarkModeEnabled: boolean;
  setAdminDarkModeEnabled: (v: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
  adminDarkModeEnabled: true,
  setAdminDarkModeEnabled: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [adminDarkModeEnabled, setAdminDarkModeEnabled] = useState(() => {
    const stored = localStorage.getItem("admin-dark-mode-enabled");
    return stored !== null ? stored === "true" : true;
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") return stored;
    return "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark" && adminDarkModeEnabled) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme, adminDarkModeEnabled]);

  useEffect(() => {
    localStorage.setItem("admin-dark-mode-enabled", String(adminDarkModeEnabled));
    // If admin disables dark mode, force light
    if (!adminDarkModeEnabled) {
      document.documentElement.classList.remove("dark");
    } else if (theme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, [adminDarkModeEnabled, theme]);

  const toggleTheme = () => {
    if (!adminDarkModeEnabled) return;
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme: adminDarkModeEnabled ? theme : "light", toggleTheme, adminDarkModeEnabled, setAdminDarkModeEnabled }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
