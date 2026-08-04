"use client";

import { useEffect, useState } from "react";

export default function OfflineBanner() {

  const [online, setOnline] =
    useState(true);

  useEffect(() => {

    function update() {
      setOnline(navigator.onLine);
    }

    update();

    window.addEventListener(
      "online",
      update
    );

    window.addEventListener(
      "offline",
      update
    );

    return () => {

      window.removeEventListener(
        "online",
        update
      );

      window.removeEventListener(
        "offline",
        update
      );

    };

  }, []);

  if (online) return null;

  return (
    <div className="bg-red-600 p-3 text-center text-white">

      ⚠ You&apos;re Offline.
      Some features may not work.

    </div>
  );

}