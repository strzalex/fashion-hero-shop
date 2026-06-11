"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { Seller } from "@/types";

const STORAGE_KEY = "fashionhero_active_seller";

interface SellerContextValue {
  activeSeller: Seller | null;
  setActiveSeller: (seller: Seller) => void;
}

const SellerContext = createContext<SellerContextValue | null>(null);

export function SellerProvider({ children }: { children: React.ReactNode }) {
  const [activeSeller, setActiveSellerState] = useState<Seller | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setActiveSellerState(JSON.parse(stored) as Seller);
    } catch {
      // ignore
    }
  }, []);

  const setActiveSeller = (seller: Seller) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seller));
    setActiveSellerState(seller);
  };

  return (
    <SellerContext.Provider value={{ activeSeller, setActiveSeller }}>
      {children}
    </SellerContext.Provider>
  );
}

export function useActiveSeller() {
  const ctx = useContext(SellerContext);
  if (!ctx) throw new Error("useActiveSeller must be used within SellerProvider");
  return ctx;
}
