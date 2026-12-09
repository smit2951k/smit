"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    // Only enable custom cursor on fine pointer devices (desktop mouse)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement;
      if (target && target.dataset.cursor) {
        setLabel(target.dataset.cursor);
      } else {
        const interactive = (e.target as HTMLElement).closest("a, button, input, textarea");
        if (interactive) {
          setLabel("CLICK");
        } else {
          setLabel("");
        }
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`sp-cursor ${label ? "has-label" : ""}`}
      aria-hidden="true"
    >
      <div className="sp-cursor-dot" />
      <span className="sp-cursor-badge">{label}</span>
    </div>
  );
}
