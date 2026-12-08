"use client";

import {
  domAnimation,
  LazyMotion,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Smooth top scroll-progress indicator across the whole page */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-stories-red via-stories-amber to-stories-red origin-left z-50 pointer-events-none"
    />
  );
}

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const initialOffset =
    direction === "left"
      ? { opacity: 0, x: -16, y: 0 }
      : direction === "right"
      ? { opacity: 0, x: 16, y: 0 }
      : { opacity: 0, x: 0, y: 16 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.34, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.04 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={revealVariants} className={className}>
      {children}
    </motion.div>
  );
}

/** Continuous GPU-only scroll parallax wrapper (non-sticky ref) */
export function ScrollParallax({
  children,
  className = "",
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Continuous scroll-linked subtle zoom + depth reveal */
export function ScrollScaleReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.6, 0.95, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Smooth continuous GPU-only CSS marquee strip */
export function InfiniteMarquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden bg-stories-red text-white py-2.5 border-y border-stories-red-dark select-none">
      <div className="flex items-center gap-8 whitespace-nowrap w-max animate-stories-marquee">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-4 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-stories-amber" />
          </span>
        ))}
      </div>
    </div>
  );
}
