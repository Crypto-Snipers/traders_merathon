"use client";

import React from "react";

/**
 * Generates deterministic curved wave halftone dots matching iZPAY's bg-halftone@2x.png.
 */
export function WaveHalftoneBackdrop({
  className = "",
  color = "#c6fb3d",
  opacity = 0.22,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  const dots: Array<{ cx: number; cy: number; r: number; o: number }> = [];
  const cols = 22;
  const rows = 14;

  for (let c = 0; c < cols; c++) {
    const t = c / (cols - 1);
    const xBase = 480 + t * 720;
    const waveY = 580 - Math.pow(t, 1.85) * 430 + Math.sin(t * Math.PI * 1.4) * 35;

    for (let r = 0; r < rows; r++) {
      const rt = r / (rows - 1);
      const spread = 16 + t * 26;
      const cx = xBase + (r - rows / 2) * (4 + t * 5);
      const cy = waveY + (rt - 0.5) * rows * spread * 0.45;
      const centerDist = Math.abs(rt - 0.5) * 2;
      const radius = Math.max(0.8, (1.4 + t * 5.4) * (1 - centerDist * 0.55));
      const dotOpacity = Math.max(0.15, (0.3 + t * 0.7) * (1 - centerDist * 0.45));
      dots.push({
        cx: Number(cx.toFixed(1)),
        cy: Number(cy.toFixed(1)),
        r: Number(radius.toFixed(2)),
        o: Number(dotOpacity.toFixed(2)),
      });
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 700"
      fill="none"
      preserveAspectRatio="xMaxYMid slice"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      {dots.map((dot, idx) => (
        <circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={color}
          fillOpacity={dot.o}
        />
      ))}
    </svg>
  );
}

/**
 * Generates sweeping bottom-right halftone wave ribbon matching iZPAY's halftone-subs-white@2x.png.
 */
export function BannerHalftoneWave({
  className = "",
  color = "#151517",
  opacity = 0.16,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  const dots: Array<{ cx: number; cy: number; r: number; o: number }> = [];
  const cols = 30;
  const rows = 8;

  for (let c = 0; c < cols; c++) {
    const t = c / (cols - 1);
    const x = 40 + t * 1120;
    const curveY = 230 + Math.sin(t * Math.PI * 1.8 + 0.6) * 48 - t * 65;

    for (let r = 0; r < rows; r++) {
      const rt = r / (rows - 1);
      const y = curveY + (rt - 0.5) * (65 + t * 75);
      const edgeFade = 1 - Math.abs(rt - 0.5) * 1.4;
      const radius = Math.max(1, (1.5 + t * 4.6) * Math.max(0.25, edgeFade));
      const dotOpacity = Math.max(0.15, (0.25 + t * 0.75) * Math.max(0.3, edgeFade));
      dots.push({
        cx: Number(x.toFixed(1)),
        cy: Number(y.toFixed(1)),
        r: Number(radius.toFixed(2)),
        o: Number(dotOpacity.toFixed(2)),
      });
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 320"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      {dots.map((dot, idx) => (
        <circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={color}
          fillOpacity={dot.o}
        />
      ))}
    </svg>
  );
}

/**
 * Renders an angled rounded-trapezoid masked visual matching iZPAY's shape-1 / shape-img2 cutouts
 * with a tilted lime pill accent behind it.
 */
export function TiltedFrameImage({
  src,
  alt,
  variant = "left",
  className = "",
}: {
  src: string;
  alt: string;
  variant?: "left" | "right";
  className?: string;
}) {
  const clipPolygon =
    variant === "left"
      ? "polygon(4% 12%, 98% 2%, 88% 98%, 0% 90%)"
      : "polygon(0% 2%, 92% 4%, 100% 80%, 12% 98%)";

  return (
    <div className={`relative ${className}`}>
      {/* Tilted lime pill backdrop (iZPAY home-img-big / hero accent arch) */}
      <div
        aria-hidden="true"
        className={`absolute -inset-3 rounded-[44px] bg-gradient-to-br from-[#c6fb3d]/35 via-[#c6fb3d]/10 to-transparent blur-sm transition-transform duration-500 ${
          variant === "left" ? "-rotate-3" : "rotate-3"
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute -bottom-4 ${
          variant === "left" ? "-right-3" : "-left-3"
        } w-14 h-40 rounded-full bg-gradient-to-b from-[#c6fb3d] to-[#c6fb3d]/10 opacity-80 ${
          variant === "left" ? "-rotate-12" : "rotate-12"
        }`}
      />

      {/* Skewed rounded-corner photo container */}
      <div
        className="relative overflow-hidden rounded-[28px] border border-[#c6fb3d]/25 bg-[#1c1b1b] shadow-2xl"
        style={{ clipPath: clipPolygon }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151517]/75 via-transparent to-[#c6fb3d]/10" />
      </div>
    </div>
  );
}
