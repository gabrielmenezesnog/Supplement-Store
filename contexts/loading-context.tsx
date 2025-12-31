"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type LoadingProviderProps = {
  children: React.ReactNode;
};

export type LoadingContextValue = {
  isLoading: boolean;
  start: () => void;
  stop: () => void;
  withLoading: <T>(promise: Promise<T>) => Promise<T>;
};

const LoadingContext = createContext<LoadingContextValue | undefined>(
  undefined
);

export function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState(false);

  const start = useCallback(() => setIsLoading(true), []);
  const stop = useCallback(() => setIsLoading(false), []);
  const withLoading = useCallback(
    async <T,>(promise: Promise<T>) => {
      start();
      try {
        return await promise;
      } finally {
        stop();
      }
    },
    [start, stop]
  );

  const value: LoadingContextValue = useMemo(
    () => ({
      isLoading,
      start,
      stop,
      withLoading,
    }),
    [isLoading, start, stop, withLoading]
  );

  return (
    <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within LoadingProvider");
  }
  return context;
}
