"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = "",
  decimals = 0,
  duration = 1500,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(
    (decimals > 0 ? value.toFixed(decimals) : value.toLocaleString("en-IN")) + suffix
  );
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;

    const run = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = value * eased;
        setDisplay(
          (decimals > 0
            ? current.toFixed(decimals)
            : Math.floor(current).toLocaleString("en-IN")) + suffix
        );
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplay(
            (decimals > 0
              ? value.toFixed(decimals)
              : value.toLocaleString("en-IN")) + suffix
          );
        }
      };

      requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, suffix, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
