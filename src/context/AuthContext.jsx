import { createContext, useCallback, useMemo, useState } from "react";
import { login as loginRequest } from "@/services/authService.js";
import { useLocalStorage } from "@/hooks/useLocalStorage.js";
import { STORAGE_KEYS } from "@/utils/constants.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser, clearUser] = useLocalStorage(STORAGE_KEYS.AUTH, null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState(null);

  const login = useCallback(
    async (username, password) => {
      setIsAuthenticating(true);
      setAuthError(null);
      try {
        const loggedInUser = await loginRequest(username, password);
        setUser(loggedInUser);
        return loggedInUser;
      } catch (err) {
        const message = err?.message || "Invalid username or password.";
        setAuthError(message);
        throw new Error(message);
      } finally {
        setIsAuthenticating(false);
      }
    },
    [setUser],
  );

  const logout = useCallback(() => {
    clearUser();
  }, [clearUser]);

  const value = useMemo(
    () => ({
      user,
      role: user?.role ?? null,
      isAuthenticated: Boolean(user?.token),
      isAuthenticating,
      authError,
      login,
      logout,
    }),
    [user, isAuthenticating, authError, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
