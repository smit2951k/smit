"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function PortfolioPointer() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const node = dot.current!;
      const moveX = gsap.quickTo(node, "x", { duration: 0.18, ease: "power3.out" });
      const moveY = gsap.quickTo(node, "y", { duration: 0.18, ease: "power3.out" });
      function move(event: PointerEvent) {
        const target = event.target;
        const show = event.pointerType === "mouse" && target instanceof Element &&
          !!target.closest(".vesper") && !target.closest("a,button,input,textarea,[contenteditable]");
        node.toggleAttribute("data-visible", show);
        if (!show) return;
        moveX(event.clientX - 4);
        moveY(event.clientY - 4);
      }
      function hide() { node.removeAttribute("data-visible"); }
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", hide);
        window.removeEventListener("blur", hide);
        hide();
      };
    });
    return () => media.revert();
  }, []);

  return <div className="v-pointer" ref={dot} aria-hidden="true" />;
}
