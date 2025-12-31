"use client";

import { Loader } from "@/components/atoms/loader";
import { useLoading } from "@/contexts/loading-context";

export function LoadingOverlay() {
  const { isLoading } = useLoading();

  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 backdrop-blur">
      <div className="flex items-center gap-3 rounded-lg bg-card px-4 py-3 shadow-card">
        <Loader />
        <p className="text-sm font-medium text-foreground">Processando...</p>
      </div>
    </div>
  );
}
