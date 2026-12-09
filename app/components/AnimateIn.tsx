"use client";

import React, { useEffect, useRef, useState } from "react";

type AnimationVariant = "fadeInUp" | "fadeInLeft" | "fadeInRight" | "fadeIn";

interface AnimateInProps {
  children: React.ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Triggers iZPAY-style Elementor entrance animations once when scrolled into view.
 */
export default function AnimateIn({
  children,
  variant = "fadeInUp",
  delay = 0,
  className = "",
  immediate = false,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const animClass = isVisible ? `animate-izpay-${variant}` : "opacity-0";

  return (
    <div
      ref={ref}
      className={`${animClass} ${className}`}
      style={isVisible && delay > 0 ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
