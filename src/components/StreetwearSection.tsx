"use client";

import { useState } from "react";

export function StreetwearSection() {
  const [activeExp, setActiveExp] = useState(0);

  const playgroundCards = [
    {
      title: "LENIS SCROLL ENGINE",
      desc: "Smooth inertia-based wheel scrolling synchronized with GSAP ScrollTrigger ticker.",
      tech: "LENIS / GSAP",
    },
    {
      title: "PHYSICAL CURSOR BADGE",
      desc: "Dynamic label-swapping mouse follower with magnetic attraction and custom data tags.",
      tech: "REACT / CSS",
    },
    {
      title: "ROTATED RUNNING MARQUEES",
      desc: "Hardware-accelerated CSS infinite marquee strips running at varying skew angles.",
      tech: "GPU / CSS",
    },
    {
      title: "PROCEDURAL FRACTAL NOISE",
      desc: "SVG procedural fractal noise shaders generating dynamic textured backdrops.",
      tech: "SVG / FILTERS",
    },
  ];

  return (
    <section
      id="section-streetwear"
      aria-labelledby="ch-streetwear"
      style={{
        position: "relative",
        zIndex: "var(--z-content)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        color: "var(--text)",
        paddingBottom: "6rem",
        overflowX: "clip",
      }}
    >
      {/* Marquee divider */}
      <div className="marquee-divider">
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ CREATIVE CODE PLAYGROUND ✦ EXPERIMENTS ✦ INTERACTION DESIGN ✦ MICRO-ANIMATIONS ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ CREATIVE CODE PLAYGROUND ✦ EXPERIMENTS ✦ INTERACTION DESIGN ✦ MICRO-ANIMATIONS ✦
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Title */}
      <div style={{ padding: "3.5rem clamp(1.5rem, 4vw, 4rem) 1.5rem" }}>
        <div className="chapter-badge-line">
          CHAPTER 07 / 08
        </div>
        <h2 id="ch-streetwear" className="chapter-title-pad" style={{ padding: 0 }}>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char">DEVELOPMENT</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char chapter-title-char--accent">PLAYGROUND</span>
          </div>
        </h2>
      </div>

      {/* Interactive Experiment Gallery */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          padding: "1rem clamp(1.5rem, 4vw, 4rem)",
        }}
      >
        {playgroundCards.map((card, i) => (
          <div
            key={card.title}
            onClick={() => setActiveExp(i)}
            style={{
              backgroundColor: "var(--bg-card)",
              border: activeExp === i ? "1px solid var(--accent)" : "1px solid var(--border)",
              borderRadius: "var(--radius-sticker)",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "280px",
              cursor: "pointer",
              transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
            onMouseEnter={(e) => {
              if (activeExp !== i) e.currentTarget.style.borderColor = "var(--border-strong)";
            }}
            onMouseLeave={(e) => {
              if (activeExp !== i) e.currentTarget.style.borderColor = "var(--border)";
            }}
            data-cursor="INSPECT"
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.7rem", color: activeExp === i ? "var(--accent)" : "var(--text-muted)" }}>
                  EXP // 0{i + 1}
                </span>
                <span className="sticker sticker--outline" style={{ fontSize: "0.58rem" }}>
                  {card.tech}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "1.35rem",
                  letterSpacing: "-0.02em",
                  marginBottom: "1rem",
                  color: "var(--text)",
                }}
              >
                {card.title}
              </h3>
              <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
                {card.desc}
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "1.5rem" }}>
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: activeExp === i ? "var(--accent)" : "var(--border-strong)",
                }}
              />
              <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.72rem", color: activeExp === i ? "var(--accent)" : "var(--text-muted)" }}>
                {activeExp === i ? "ACTIVE MODULE" : "CLICK TO SELECT"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
