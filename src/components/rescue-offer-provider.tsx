"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { RescueOffer } from "@/types/returns";

const STORAGE_KEY = "fashionhero_rescue_offers";

interface RescueOfferContextValue {
  offers: Record<string, RescueOffer>;
  sendOffer: (returnId: string, sellerId: string, productId: string, message: string) => void;
  openOffer: (returnId: string) => void;
  acceptOffer: (returnId: string) => void;
  ignoreOffer: (returnId: string) => void;
  getOffer: (returnId: string) => RescueOffer | undefined;
}

const RescueOfferContext = createContext<RescueOfferContextValue | null>(null);

export function RescueOfferProvider({ children }: { children: React.ReactNode }) {
  const [offers, setOffers] = useState<Record<string, RescueOffer>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setOffers(JSON.parse(stored) as Record<string, RescueOffer>);
    } catch {
      // ignore
    }
  }, []);

  const sendOffer = useCallback((returnId: string, sellerId: string, productId: string, message: string) => {
    setOffers((prev) => {
      if (prev[returnId]) return prev; // one offer per return
      const offer: RescueOffer = {
        id: `offer-${Date.now()}`,
        returnRequestId: returnId,
        sellerId,
        replacementProductId: productId,
        message,
        sentAt: new Date().toISOString(),
        status: "pending",
      };
      const next = { ...prev, [returnId]: offer };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const openOffer = useCallback((returnId: string) => {
    setOffers((prev) => {
      const offer = prev[returnId];
      if (!offer || offer.openedAt) return prev;
      const next = { ...prev, [returnId]: { ...offer, openedAt: new Date().toISOString() } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const acceptOffer = useCallback((returnId: string) => {
    setOffers((prev) => {
      const offer = prev[returnId];
      if (!offer) return prev;
      const next = {
        ...prev,
        [returnId]: { ...offer, status: "accepted" as const, convertedAt: new Date().toISOString() },
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const ignoreOffer = useCallback((returnId: string) => {
    setOffers((prev) => {
      const offer = prev[returnId];
      if (!offer) return prev;
      const next = { ...prev, [returnId]: { ...offer, status: "ignored" as const } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const getOffer = useCallback((returnId: string) => offers[returnId], [offers]);

  return (
    <RescueOfferContext.Provider value={{ offers, sendOffer, openOffer, acceptOffer, ignoreOffer, getOffer }}>
      {children}
    </RescueOfferContext.Provider>
  );
}

export function useRescueOffers() {
  const ctx = useContext(RescueOfferContext);
  if (!ctx) throw new Error("useRescueOffers must be used within RescueOfferProvider");
  return ctx;
}
