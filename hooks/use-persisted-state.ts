"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function usePersistedState<T>(
  key: string,
  defaultValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(defaultValue);
  const [hydrated, setHydrated] = useState(false);
  const pendingRef = useRef<T | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        setState(JSON.parse(stored));
      }
    } catch {
      // ignore parse errors
    }
    setHydrated(true);
  }, [key]);

  // Flush pending writes on unmount
  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (pendingRef.current !== null) {
        try {
          localStorage.setItem(key, JSON.stringify(pendingRef.current));
        } catch {
          // ignore storage errors
        }
      }
    };
  }, [key]);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setState((prev) => {
        const next =
          typeof value === "function" ? (value as (prev: T) => T)(prev) : value;
        // Defer localStorage write to after paint via rAF
        pendingRef.current = next;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          if (pendingRef.current !== null) {
            try {
              localStorage.setItem(key, JSON.stringify(pendingRef.current));
            } catch {
              // ignore storage errors
            }
            pendingRef.current = null;
          }
        });
        return next;
      });
    },
    [key],
  );

  if (!hydrated) {
    return [defaultValue, setValue];
  }

  return [state, setValue];
}
