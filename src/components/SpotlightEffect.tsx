"use client";

import { useEffect } from "react";

/**
 * One pointer listener for the whole page: when the cursor is over an element
 * with the `spotlight` class, store the cursor position on it as CSS variables.
 * The glow itself is pure CSS (see globals.css).
 */
export default function SpotlightEffect() {
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        target.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
