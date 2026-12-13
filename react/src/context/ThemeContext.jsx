import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
const ThemeContext = createContext(null);
function initialTheme() {
  try {
    const saved = localStorage.getItem("vybe-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* Theme still works when persistence is blocked. */
  }
  return "dark";
}
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);
  useEffect(() => {
    if (theme === "light")
      document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem("vybe-theme", theme);
    } catch {
      /* Keep the selected in-memory theme. */
    }
  }, [theme]);
  useEffect(() => {
    const sync = (event) => {
      if (
        event.key === "vybe-theme" &&
        ["light", "dark"].includes(event.newValue)
      )
        setTheme(event.newValue);
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const toggleTheme = useCallback(
    () => setTheme((previous) => (previous === "dark" ? "light" : "dark")),
    [],
  );
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider.");
  return context;
}
