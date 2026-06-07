"use client";

import { useState, useEffect } from "react";
import { RESCUE_WINDOW_HOURS } from "@/data/returns";

interface CountdownResult {
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

export function useCountdown(submittedAt: string): CountdownResult {
  const getRemaining = (): CountdownResult => {
    const deadline = new Date(submittedAt).getTime() + RESCUE_WINDOW_HOURS * 60 * 60 * 1000;
    const diff = deadline - Date.now();
    if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, expired: true };
    return {
      hours: Math.floor(diff / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
      expired: false,
    };
  };

  const [state, setState] = useState<CountdownResult>({ hours: 0, minutes: 0, seconds: 0, expired: false });

  // Init on client only to avoid hydration mismatch
  useEffect(() => {
    setState(getRemaining());
  }, [submittedAt]);

  useEffect(() => {
    if (state.expired) return;
    const id = setInterval(() => {
      const next = getRemaining();
      setState(next);
    }, 1000);
    return () => clearInterval(id);
  }, [submittedAt, state.expired]);

  return state;
}
