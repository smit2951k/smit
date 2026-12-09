"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Pool = dynamic(() => import("./ui/lazy-float-pool"));
const height = "clamp(310px, 47vw, 580px)";

export function PoolBreak() {
  const section = useRef<HTMLElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "420px" });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className="vblock" aria-labelledby="pool-title">
      <div className="vline">
        <h2 id="pool-title" className="text-3xl">Pool break</h2>
        <small>Move across the water to make ripples</small>
      </div>
      <div className="overflow-hidden rounded-2xl" style={{ minHeight: height, background: "#0d5a66" }}>
        {nearby && <Pool height={height} />}
      </div>
    </section>
  );
}
