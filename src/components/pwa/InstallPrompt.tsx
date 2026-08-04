"use client";

import useInstallPrompt from "@/hooks/useInstallPrompt";

export default function InstallPrompt() {

  const {
    install,
    canInstall,
    installed,
  } = useInstallPrompt();

  if (installed || !canInstall)
    return null;

  return (
    <button
      onClick={install}
      className="fixed bottom-6 right-6 rounded-full bg-pink-600 px-6 py-3 text-white shadow-xl"
    >
      📲 Install SHEield AI
    </button>
  );
}