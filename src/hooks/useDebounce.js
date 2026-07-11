import { useEffect, useState } from "react";

/**
 * Returns a debounced copy of `value` that only updates after `delay`ms
 * have passed without `value` changing again. Used on the product
 * search input so we don't fire an API request on every keystroke -
 * only once the user pauses typing.
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup cancels the pending timeout if `value` changes again
    // before `delay` elapses - this is what makes it a debounce and
    // not just a delay.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
