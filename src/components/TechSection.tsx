"use client";

import { technologies, allSkills } from "@/data/portfolio";

export function TechSection() {
  const categories = [
    { name: "Frontend Development", items: technologies.frontend },
    { name: "Backend Systems", items: technologies.backend },
    { name: "Databases & Storage", items: technologies.database },
    { name: "DevOps & Tooling", items: technologies.tools },
    { name: "Deployment & Cloud", items: technologies.deployment },
  ];

  return (
    <section
      id="section-smm"
      aria-labelledby="ch-smm"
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
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ FULL STACK CAPABILITIES ✦ JAVASCRIPT ✦ PYTHON ✦ JAVA ✦ C ✦ SQL ✦ DOCKER ✦ NEXT.JS ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ FULL STACK CAPABILITIES ✦ JAVASCRIPT ✦ PYTHON ✦ JAVA ✦ C ✦ SQL ✦ DOCKER ✦ NEXT.JS ✦
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Title */}
      <div style={{ padding: "3.5rem clamp(1.5rem, 4vw, 4rem) 1.5rem" }}>
        <div className="chapter-badge-line">
          CHAPTER 05 / 08
        </div>
        <h2 id="ch-smm" className="chapter-title-pad" style={{ padding: 0 }}>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char">TECHNOLOGIES &amp;</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char chapter-title-char--accent">STACK EXPERIMENTS</span>
          </div>
        </h2>
      </div>

      {/* Stack Categories Matrix */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          padding: "1rem clamp(1.5rem, 4vw, 4rem)",
        }}
      >
        {categories.map((cat, i) => (
          <div
            key={cat.name}
            style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sticker)",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.borderColor = "var(--border-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "var(--border)";
            }}
            data-cursor={cat.name.toUpperCase()}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                <span style={{ fontFamily: "var(--font-meta)", fontSize: "0.7rem", color: "var(--accent)" }}>
                  CAT 0{i + 1}
                </span>
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                  }}
                />
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "1.3rem",
                  letterSpacing: "-0.02em",
                  marginBottom: "1.5rem",
                  color: "var(--text)",
                }}
              >
                {cat.name}
              </h3>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {cat.items.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontFamily: "var(--font-meta)",
                    fontSize: "0.68rem",
                    padding: "0.25rem 0.6rem",
                    backgroundColor: "var(--bg-card-subtle)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    borderRadius: "3px",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Single Unified Marquee Ribbon */}
      <div style={{ marginTop: "3.5rem", overflow: "hidden" }}>
        <div className="marquee-strip" style={{ transform: "none", width: "100%", margin: 0 }}>
          <div className="marquee-inner">
            {allSkills.map((s) => (
              <span key={s} style={{ padding: "0 2rem", fontFamily: "var(--font-display)", fontSize: "1.75rem", color: "var(--text)" }}>
                {s} <span style={{ color: "var(--accent)" }}>✦</span>
              </span>
            ))}
            {allSkills.map((s) => (
              <span key={`dup-${s}`} style={{ padding: "0 2rem", fontFamily: "var(--font-display)", fontSize: "1.75rem", color: "var(--text)" }}>
                {s} <span style={{ color: "var(--accent)" }}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
