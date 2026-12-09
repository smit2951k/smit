"use client";

import React from "react";

interface MarqueeProps {
  items: string[];
  speed?: number; // seconds for full loop
  reverse?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  separator?: string;
  className?: string;
  pause?: boolean;
}

const sizeMap = {
  sm: "13px",
  md: "clamp(13px, 1.2vw, 18px)",
  lg: "clamp(24px, 3vw, 48px)",
  xl: "clamp(40px, 6vw, 96px)",
};

export function InfiniteMarquee({
  items,
  speed = 30,
  reverse = false,
  size = "md",
  separator = "✦",
  className = "",
  pause = true,
}: MarqueeProps) {
  // Duplicate items for seamless looping
  const doubled = [...items, ...items];

  return (
    <div
      className={`marquee-track ${className}`}
      style={{ width: "100%", overflow: "hidden" }}
      aria-hidden="true"
    >
      <div
        className={`marquee-inner${reverse ? " reverse" : ""}${pause ? " pauseable" : ""}`}
        style={{
          animationDuration: `${speed}s`,
          fontFamily: "var(--font-title)",
          fontSize: sizeMap[size],
          letterSpacing: "-0.01em",
          textTransform: "uppercase",
          color: "var(--text)",
          whiteSpace: "nowrap",
        }}
      >
        {doubled.map((item, i) => (
          <React.Fragment key={i}>
            <span style={{ padding: "0 clamp(16px, 2vw, 40px)" }}>{item}</span>
            <span
              style={{
                color: "var(--accent)",
                padding: "0 clamp(8px, 1vw, 16px)",
                fontSize: "0.75em",
                verticalAlign: "middle",
              }}
            >
              {separator}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

