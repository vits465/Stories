"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const isHome = usePathname() === "/";
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isHome) {
      setVisible(false);
      return;
    }
    if (prefersReducedMotion) {
      const quickTimer = setTimeout(() => setVisible(false), 200);
      return () => clearTimeout(quickTimer);
    }

    const start = performance.now();
    const duration = 620;
    let rafId = 0;
    let closeTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = setTimeout(() => setVisible(false), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [isHome, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && !isHome && (
        <motion.div
          key="stories-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-stories-ink text-stories-cream flex flex-col items-center justify-center p-6 select-none overflow-hidden"
          aria-label="Loading Stories Cafe"
        >
          {/* Lightweight Radial Glow (no GPU blur filter cost) */}
          <div
            aria-hidden="true"
            className="absolute w-96 h-96 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(223,154,56,0.22) 0%, rgba(223,154,56,0) 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-5 max-w-xs w-full text-center">
            {/* CSS-Driven Steam Wisps */}
            <div className="flex items-end gap-2 h-7">
              {[0, 0.18, 0.36].map((delay, i) => (
                <span
                  key={i}
                  style={{ animationDelay: `${delay}s` }}
                  className="w-1 h-5 rounded-full bg-stories-amber/85 animate-stories-steam"
                />
              ))}
            </div>

            {/* Brand Logo Card */}
            <div className="bg-stories-cream px-6 py-4 rounded-2xl shadow-2xl border border-white/20">
              <Image
                src="/images/brand/logo-stories.png"
                alt="STORIES Cafe"
                width={200}
                height={64}
                priority
                className="h-12 w-auto object-contain"
              />
            </div>

            {/* Progress Bar */}
            <div className="w-full flex flex-col gap-2">
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-stories-red via-stories-amber to-stories-red rounded-full transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-stories-cream/70">
                <span>Brewing in Piplod, Surat</span>
                <span className="tabular-nums text-stories-amber">{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="text-[10px] font-mono uppercase tracking-widest text-white/50 hover:text-white/90 transition-colors mt-1"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
