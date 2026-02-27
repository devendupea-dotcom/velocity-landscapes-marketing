"use client";

import { useEffect, useRef } from "react";

export function ScrollSideIndicator() {
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const rail = railRef.current;
      const thumb = thumbRef.current;

      if (!rail || !thumb) {
        raf = 0;
        return;
      }

      const scrollTop = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;

      const maxOffset = rail.clientHeight - thumb.clientHeight;
      const y = Math.max(0, maxOffset * progress);

      thumb.style.transform = `translate(-50%, ${y}px)`;
      thumb.style.opacity = scrollable > 0 ? "1" : "0";
      raf = 0;
    };

    const queueUpdate = () => {
      if (raf === 0) {
        raf = window.requestAnimationFrame(update);
      }
    };

    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);

    return () => {
      if (raf !== 0) {
        window.cancelAnimationFrame(raf);
      }
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  return (
    <div className="scroll-side-indicator" aria-hidden="true" ref={railRef}>
      <span className="scroll-side-track" />
      <span className="scroll-side-thumb" ref={thumbRef} />
    </div>
  );
}
