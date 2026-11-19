"use client";

import { useEffect, useState } from "react";
import { isSoundEnabled, setSoundEnabled, soundStorageKey, subscribeSound } from "@/lib/sound";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(isSoundEnabled());
    const unsubscribe = subscribeSound(setEnabled);
    const syncStorage = (event: StorageEvent) => {
      if (event.key === soundStorageKey || event.key === null) setEnabled(isSoundEnabled());
    };
    window.addEventListener("storage", syncStorage);
    return () => {
      unsubscribe();
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={enabled}
      aria-label={enabled ? "Mute interface sounds" : "Enable interface sounds"}
      title={enabled ? "Sounds on" : "Sounds off"}
      onClick={() => setSoundEnabled(!enabled)}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {enabled ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <path d="m16 9 5 6m0-6-5 6" />
        )}
      </svg>
    </button>
  );
}
