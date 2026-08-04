"use client";

import { useEffect, useState } from "react";

export function useSOS() {
  const [countdown, setCountdown] = useState<number | null>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
  if (countdown === null) return;

  if (countdown > 0) {
    const timer = setTimeout(() => {
      setCountdown((prev) => {
        if (prev === null) return null;

        const next = prev - 1;

        if (next === 0) {
          setActivated(true);
        }

        return next;
      });
    }, 1000);

    return () => clearTimeout(timer);
  }
}, [countdown]);

  const startSOS = () => {
    setActivated(false);
    setCountdown(5);
  };

  const cancelSOS = () => {
    setCountdown(null);
    setActivated(false);
  };

  return {
    countdown,
    activated,
    startSOS,
    cancelSOS,
  };
}