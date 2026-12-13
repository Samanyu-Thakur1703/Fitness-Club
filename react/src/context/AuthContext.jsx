import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import * as auth from "../services/auth.js";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const account = await auth.currentUser();
        if (active) {
          setUser(account);
          setError("");
        }
      } catch (err) {
        if (active) {
          setUser(null);
          setError(err.message);
        }
      } finally {
        if (active) setIsInitializing(false);
      }
    }
    restore();
    const sync = (event) => {
      if (
        event.key === "vybe-session" ||
        event.key === "vybe-users" ||
        event.key === null
      )
        restore();
    };
    window.addEventListener("storage", sync);
    return () => {
      active = false;
      window.removeEventListener("storage", sync);
    };
  }, []);
  const login = useCallback(async (credentials) => {
    const account = await auth.login(credentials);
    setUser(account);
    setError("");
    return account;
  }, []);
  const register = useCallback(async (credentials) => {
    const account = await auth.register(credentials);
    setError("");
    return account;
  }, []);
  const logout = useCallback(async () => {
    await auth.logout();
    setUser(null);
  }, []);
  const value = useMemo(
    () => ({ user, isInitializing, error, login, register, logout }),
    [user, isInitializing, error, login, register, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
