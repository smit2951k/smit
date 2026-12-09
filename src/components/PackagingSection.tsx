"use client";

import { projects } from "@/data/portfolio";

export function PackagingSection() {
  const featured = projects[0]; // Multi-Threat

  return (
    <section
      id="section-packaging"
      aria-labelledby="ch-packaging"
      style={{
        position: "relative",
        zIndex: "var(--z-content)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        color: "var(--text)",
        paddingBottom: "5rem",
        overflowX: "clip",
      }}
    >
      {/* Marquee divider */}
      <div className="marquee-divider">
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(-1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ ARCHITECTURE SPOTLIGHT ✦ PRIVACY-FIRST THREAT PLATFORM ✦ BROWSER-LOCAL SECURITY COMPUTATION ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ ARCHITECTURE SPOTLIGHT ✦ PRIVACY-FIRST THREAT PLATFORM ✦ BROWSER-LOCAL SECURITY COMPUTATION ✦
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Title */}
      <div style={{ padding: "3.5rem clamp(1.5rem, 4vw, 4rem) 1.5rem" }}>
        <div className="chapter-badge-line">
          CHAPTER 06 / 08
        </div>
        <h2 id="ch-packaging" className="chapter-title-pad" style={{ padding: 0 }}>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char">CASE STUDY</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char chapter-title-char--accent">&amp; ARCHITECTURE</span>
          </div>
        </h2>
      </div>

      {/* Featured Deep Dive Container */}
      <div style={{ padding: "1rem clamp(1.5rem, 4vw, 4rem)" }}>
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sticker)",
            padding: "clamp(2rem, 5vw, 4rem)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)", paddingBottom: "1.75rem", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="sticker sticker--outline" style={{ fontSize: "0.68rem", marginBottom: "0.5rem" }}>
                SPOTLIGHT 01
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  lineHeight: 0.9,
                  color: "var(--text)",
                  marginTop: "0.5rem",
                }}
              >
                {featured.name}
              </h3>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.78rem", color: "var(--accent)", display: "block" }}>
                {featured.category.toUpperCase()}
              </span>
              <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                PRODUCTION YEAR {featured.year}
              </span>
            </div>
          </div>

          {/* Three Column Narrative: Brief / Problem / Solution */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "var(--bg-card-subtle)" }}>
              <h4 style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
                01. THE BRIEF
              </h4>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-muted)" }}>{featured.brief}</p>
            </div>

            <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "var(--bg-card-subtle)" }}>
              <h4 style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
                02. THE PROBLEM
              </h4>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-muted)" }}>{featured.problem}</p>
            </div>

            <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "var(--bg-card-subtle)" }}>
              <h4 style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
                03. THE SOLUTION
              </h4>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-muted)" }}>{featured.solution}</p>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div style={{ marginBottom: "3rem" }}>
            <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.2rem", marginBottom: "1rem", color: "var(--text)" }}>
              ENGINEERING HIGHLIGHTS
            </h4>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0.75rem" }}>
              {featured.features.map((feat, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.75rem 1rem",
                    backgroundColor: "var(--bg-card-subtle)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    fontFamily: "var(--font-meta)",
                    fontSize: "0.8rem",
                    color: "var(--text)",
                  }}
                >
                  <span style={{ color: "var(--accent)", fontWeight: "bold" }}>✦</span>
                  {feat}
                </div>
              ))}
            </div>
          </div>

          {/* Action links */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {featured.url && (
              <a href={featured.url} target="_blank" rel="noreferrer" className="sticker sticker--accent" style={{ fontSize: "0.85rem" }}>
                EXPERIENCE MULTI-THREAT ↗
              </a>
            )}
            {featured.github && (
              <a href={featured.github} target="_blank" rel="noreferrer" className="sticker sticker--surface" style={{ fontSize: "0.85rem" }}>
                GITHUB REPOSITORY ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
