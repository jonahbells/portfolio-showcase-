"use client";

import { useEffect } from "react";
import { playSound } from "@/lib/sound";

const interactive =
  'a[href], button:not([disabled]), [role="button"], [role="radio"], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, label';

export default function SoundEffects() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lastTarget: Element | null = null;

    const onPointerOver = (event: PointerEvent) => {
      if (!canHover.matches) return;
      const target = (event.target as Element | null)?.closest(interactive);
      if (!target || target === lastTarget) return;
      lastTarget = target;
      playSound("hover");
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest(interactive);
      if (target === lastTarget && !target?.contains(event.relatedTarget as Node | null)) lastTarget = null;
    };

    const onClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest(interactive)) playSound("press");
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
