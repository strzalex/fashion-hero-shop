"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { Product } from "@/types";

const MAX_COMPARISON = 3;
const STORAGE_KEY = "stepforward-comparison";

interface ComparisonContextType {
  comparisonItems: Product[];
  addToComparison: (product: Product) => { success: boolean; message?: string };
  removeFromComparison: (productId: string) => void;
  clearComparison: () => void;
  isInComparison: (productId: string) => boolean;
  isFull: boolean;
}

const ComparisonContext = createContext<ComparisonContextType | null>(null);

function loadComparison(): Product[] {
  try {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveComparison(items: Product[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage unavailable
  }
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) throw new Error("useComparison must be used within ComparisonProvider");
  return ctx;
}

export function ComparisonProvider({ children }: { children: React.ReactNode }) {
  const [comparisonItems, setComparisonItems] = useState<Product[]>([]);

  useEffect(() => {
    setComparisonItems(loadComparison());
  }, []);

  const addToComparison = useCallback((product: Product) => {
    let result: { success: boolean; message?: string } = { success: false };
    setComparisonItems((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        result = { success: false, message: "Already in comparison" };
        return prev;
      }
      if (prev.length >= MAX_COMPARISON) {
        result = { success: false, message: `You can compare up to ${MAX_COMPARISON} products` };
        return prev;
      }
      const next = [...prev, product];
      saveComparison(next);
      result = { success: true };
      return next;
    });
    return result;
  }, []);

  const removeFromComparison = useCallback((productId: string) => {
    setComparisonItems((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      saveComparison(next);
      return next;
    });
  }, []);

  const clearComparison = useCallback(() => {
    setComparisonItems([]);
    saveComparison([]);
  }, []);

  const isInComparison = useCallback(
    (productId: string) => comparisonItems.some((p) => p.id === productId),
    [comparisonItems]
  );

  return (
    <ComparisonContext.Provider
      value={{
        comparisonItems,
        addToComparison,
        removeFromComparison,
        clearComparison,
        isInComparison,
        isFull: comparisonItems.length >= MAX_COMPARISON,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}
