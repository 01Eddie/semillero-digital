import { useEffect, useState } from "react";

function useDebounce<T>(value: T, delay: number, cancelOnEmpty: boolean = true): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    if (
      cancelOnEmpty &&
      (value === "" || (Array.isArray(value) && value.length === 0) || value == null)
    ) {
      setDebouncedValue(value);
      return;
    }

    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay, cancelOnEmpty]);

  return debouncedValue;
}

export default useDebounce;
