"use client";

import { projects } from "@/data/portfolio";

export function WebSection() {
  return (
    <section
      id="section-web"
      aria-labelledby="ch-web"
      style={{
        position: "relative",
        zIndex: "var(--z-content)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        color: "var(--text)",
        paddingBottom: "5rem",
      }}
    >
      {/* Marquee divider */}
      <div className="marquee-divider">
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(-1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ WEB DESIGN &amp; NEXT.JS DEVELOPMENT ✦ FLUID COMPUTE ✦ ZERO LAYOUT SHIFT ✦ GSAP POWERED MOTIONS ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ WEB DESIGN &amp; NEXT.JS DEVELOPMENT ✦ FLUID COMPUTE ✦ ZERO LAYOUT SHIFT ✦ GSAP POWERED MOTIONS ✦
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Title */}
      <div style={{ padding: "3.5rem clamp(1.5rem, 4vw, 4rem) 1.5rem" }}>
        <div className="chapter-badge-line">
          CHAPTER 04 / 08
        </div>
        <h2 id="ch-web" className="chapter-title-pad" style={{ padding: 0 }}>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char">WEB DESIGN</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char chapter-title-char--accent">&amp; DEVELOPMENT</span>
          </div>
        </h2>
      </div>

      {/* Two Column Projects Presentation */}
      <div style={{ padding: "1rem clamp(1.5rem, 4vw, 4rem)", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {projects.map((proj, idx) => (
          <div
            key={proj.slug}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2.5rem",
              alignItems: "center",
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sticker)",
              padding: "clamp(1.75rem, 3vw, 3rem)",
              transition: "border-color 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--border-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            {/* Visual Viewport Box */}
            <div
              style={{
                backgroundColor: "var(--bg-card-subtle)",
                borderRadius: "4px",
                padding: "2rem",
                minHeight: "280px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1px solid var(--border)",
              }}
              data-cursor="VIEW LIVE"
            >
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: "0.75rem" }}>
                <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.72rem", color: "var(--accent)" }}>
                  HTTPS://{proj.slug.toUpperCase()}.APP
                </span>
                <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
                  BUILD 0{idx + 1}
                </span>
              </div>
              <div style={{ textAlign: "center", margin: "2rem 0" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 4.5vw, 4rem)", color: "var(--text)", lineHeight: 1 }}>
                  {proj.name}
                </div>
                <div style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.6rem" }}>
                  {proj.brief}
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--border-strong)" }} />
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--border-strong)" }} />
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--accent)" }} />
              </div>
            </div>

            {/* Content Details */}
            <div>
              <span className="sticker sticker--outline" style={{ fontSize: "0.65rem", marginBottom: "1rem" }}>
                {proj.category}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 3.2vw, 3rem)",
                  lineHeight: 0.95,
                  margin: "0.75rem 0",
                  color: "var(--text)",
                }}
              >
                {proj.name}
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                {proj.description}
              </p>

              <div style={{ marginBottom: "1.75rem" }}>
                <div style={{ fontFamily: "var(--font-meta)", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "0.6rem" }}>
                  CORE STACK:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {proj.stack.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: "var(--font-meta)",
                        fontSize: "0.7rem",
                        backgroundColor: "var(--bg-card-subtle)",
                        border: "1px solid var(--border)",
                        color: "var(--text-muted)",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "3px",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                {proj.url && proj.url !== "#" && (
                  <a href={proj.url} target="_blank" rel="noreferrer" className="sticker sticker--accent" style={{ fontSize: "0.75rem" }}>
                    LAUNCH LIVE APP ↗
                  </a>
                )}
                {proj.github && (
                  <a href={proj.github} target="_blank" rel="noreferrer" className="sticker sticker--surface" style={{ fontSize: "0.75rem" }}>
                    SOURCE CODE ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
