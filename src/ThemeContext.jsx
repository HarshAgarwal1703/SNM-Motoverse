
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {

  // Load previously saved theme or default to system
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("snm-theme") || "system";
    } catch {
      return "system";
    }
  });

  // Detect the device's preferred theme
  const [systemTheme, setSystemTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  });

  // Update when device theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const updateSystemTheme = (event) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    setSystemTheme(mediaQuery.matches ? "dark" : "light");

    mediaQuery.addEventListener("change", updateSystemTheme);

    return () => {
      mediaQuery.removeEventListener("change", updateSystemTheme);
    };
  }, []);

  // Determine the actual theme
  const resolvedTheme =
    theme === "system" ? systemTheme : theme;

  // Apply theme to the entire website
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      resolvedTheme
    );

    document.documentElement.style.colorScheme = resolvedTheme;

    // Save visitor's preference
    try {
      localStorage.setItem("snm-theme", theme);
    } catch {
      // Continue if browser storage is unavailable
    }
  }, [theme, resolvedTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        resolvedTheme,
        systemTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to access theme anywhere
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}
