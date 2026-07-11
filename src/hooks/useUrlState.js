import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Syncs a flat object of state (search, category, rating, sort, page,
 * etc.) with the URL's query string. Reading state comes straight from
 * the URL (source of truth), so a hard refresh or a Back/Forward
 * navigation always restores exactly what was there - no separate
 * React state to fall out of sync.
 *
 * @param {Object} defaults - default values for keys not present in the URL
 */
export function useUrlState(defaults = {}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = useMemo(() => {
    const result = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (searchParams.has(key)) {
        result[key] = searchParams.get(key);
      }
    }
    return result;
  }, [searchParams, defaults]);

  // Merge-updates the URL: only touches the keys passed in, removes a
  // key entirely from the URL if its new value equals the default
  // (keeps URLs clean, e.g. no "?page=1" cluttering a fresh visit).
  const setState = useCallback(
    (partial) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(partial).forEach(([key, value]) => {
            const isEmpty =
              value === "" || value === null || value === undefined;
            const isDefault = String(value) === String(defaults[key]);
            if (isEmpty || isDefault) {
              next.delete(key);
            } else {
              next.set(key, value);
            }
          });
          return next;
        },
        { replace: false },
      );
    },
    [setSearchParams, defaults],
  );

  return [state, setState];
}
