import { useCallback, useState } from "react";

/**
 * useState that mirrors its value to localStorage under `key`.
 * Used everywhere we need persistence without a backend: auth session,
 * theme choice, per-admin hidden/published overrides, and table column
 * preferences.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      setStoredValue((prev) => {
        const valueToStore = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch {
          // storage full or unavailable (e.g. private browsing) - state
          // still updates in-memory, it just won't persist on reload
        }
        return valueToStore;
      });
    },
    [key],
  );

  const removeValue = useCallback(() => {
    window.localStorage.removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}
