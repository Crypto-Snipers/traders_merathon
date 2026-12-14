"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

interface MobileCarouselProps {
  children: React.ReactNode;
  /** Classes for the layout used from `md` and up (e.g. a grid). */
  desktopClassName?: string;
  /** Classes added to each slide on phones (controls slide width / height). */
  slideClassName?: string;
  /** Show pagination dots under the carousel on phones. */
  dots?: boolean;
}

/**
 * Phone: swipeable scroll-snap carousel with dots.
 * md and up: children are rendered untouched in `desktopClassName`.
 */
const MobileCarousel: React.FC<MobileCarouselProps> = ({
  children,
  desktopClassName = "",
  slideClassName = "w-[85%]",
  dots = true,
}) => {
  const items = React.Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - el.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    el?.addEventListener("scroll", onScroll, { passive: true });
    return () => el?.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const goTo = (i: number) => {
    const el = trackRef.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (el && slide) el.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      {/* Phone carousel */}
      <div className="md:hidden">
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto py-4 -my-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((child, i) => (
            <div key={i} className={`shrink-0 snap-start [&>*]:h-full ${slideClassName}`}>
              {child}
            </div>
          ))}
        </div>
        {dots && items.length > 1 && (
          <div className="flex justify-center gap-2 mt-6" role="tablist">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-selected={i === active}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === active ? "w-6 bg-[#1e50d9]" : "w-2 bg-[#c5cee0]"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* md and up */}
      <div className={`hidden md:grid ${desktopClassName}`}>{children}</div>
    </>
  );
};

export default MobileCarousel;
