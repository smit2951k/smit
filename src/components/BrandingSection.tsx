"use client";

import { useRef, useState } from "react";
import { projects } from "@/data/portfolio";

export function BrandingSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const onMouseLeave = () => {
    setIsDown(false);
  };

  const onMouseUp = () => {
    setIsDown(false);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.6;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section
      id="section-branding"
      aria-labelledby="ch-branding"
      style={{
        position: "relative",
        zIndex: "var(--z-content)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        color: "var(--text)",
        paddingBottom: "5rem",
        overflow: "hidden",
      }}
    >
      {/* Marquee divider */}
      <div className="marquee-divider">
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ BRANDING &amp; DIGITAL IDENTITY ✦ COHESIVE VISUAL SYSTEMS ✦ TYPE ARCHITECTURE ✦ UI CRAFT ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ BRANDING &amp; DIGITAL IDENTITY ✦ COHESIVE VISUAL SYSTEMS ✦ TYPE ARCHITECTURE ✦ UI CRAFT ✦
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Title */}
      <div style={{ padding: "3.5rem clamp(1.5rem, 4vw, 4rem) 1.5rem" }}>
        <div className="chapter-badge-line">
          CHAPTER 03 / 08
        </div>
        <h2 id="ch-branding" className="chapter-title-pad" style={{ padding: 0 }}>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char">BRANDING /</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char chapter-title-char--accent">VISUAL IDENTITY</span>
          </div>
        </h2>
        <p style={{ fontFamily: "var(--font-meta)", fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "1rem" }}>
          ← DRAG HORIZONTALLY TO EXPLORE CASE BOARDS →
        </p>
      </div>

      {/* Horizontally Draggable Image Boards */}
      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        style={{
          display: "flex",
          gap: "1.75rem",
          padding: "1rem clamp(1.5rem, 4vw, 4rem)",
          overflowX: "auto",
          scrollbarWidth: "none",
          cursor: isDown ? "grabbing" : "grab",
          userSelect: "none",
        }}
      >
        {projects.map((proj, i) => (
          <div
            key={proj.slug}
            style={{
              flex: "0 0 clamp(320px, 42vw, 560px)",
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sticker)",
              padding: "2.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "440px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
              transition: "border-color 0.3s, transform 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--border-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
            }}
            data-cursor="CASE STUDY"
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--accent)" }}>
                  STUDY 0{i + 1}
                </span>
                <span className="sticker sticker--outline" style={{ fontSize: "0.62rem" }}>
                  {proj.category}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 4vw, 4.2rem)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.02em",
                  marginBottom: "1rem",
                  color: "var(--text)",
                }}
              >
                {proj.name}
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                {proj.description}
              </p>
            </div>

            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {proj.stack.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "var(--font-meta)",
                      fontSize: "0.68rem",
                      padding: "0.25rem 0.6rem",
                      backgroundColor: "var(--bg-card-subtle)",
                      border: "1px solid var(--border)",
                      color: "var(--text-muted)",
                      borderRadius: "3px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={proj.url || proj.github}
                target="_blank"
                rel="noreferrer"
                className="sticker sticker--accent"
                style={{ fontSize: "0.75rem" }}
              >
                DISCOVER BUILD ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
