"use client";

import { useEffect } from "react";
import { playSound, unlockSound } from "@/lib/sound";

const interactive =
  'a[href], button:not([disabled]), [role="button"], [role="radio"], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, label';

export default function SoundEffects() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lastHoverTarget: Element | null = null;
    let activePointerId: number | null = null;

    const onPointerOver = (event: PointerEvent) => {
      if (!canHover.matches) return;
      const target = (event.target as Element | null)?.closest(interactive);
      if (!target || target === lastHoverTarget) return;
      lastHoverTarget = target;
      playSound("hover");
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest(interactive);
      if (target === lastHoverTarget && !target?.contains(event.relatedTarget as Node | null)) {
        lastHoverTarget = null;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      unlockSound();
      if (event.button !== 0) return;
      const target = (event.target as Element | null)?.closest(interactive);
      if (!target || target.hasAttribute("data-sound-toggle")) return;
      activePointerId = event.pointerId;
      playSound("press");
    };

    const onKeyDown = () => {
      unlockSound();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (activePointerId === null || event.pointerId !== activePointerId) return;
      activePointerId = null;
      playSound("release");
    };

    const onPointerCancel = (event: PointerEvent) => {
      if (event.pointerId === activePointerId) activePointerId = null;
    };

    // Keyboard activation (Enter/Space produces a click with event.detail === 0).
    const onClick = (event: MouseEvent) => {
      if (event.detail !== 0) return;
      const target = (event.target as Element | null)?.closest(interactive);
      if (!target || target.hasAttribute("data-sound-toggle")) return;
      playSound("press");
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
