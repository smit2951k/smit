"use client";

export function LogosSection() {
  const logoItems = [
    { name: "Multi-Threat", tag: "SECURITY PLATFORM", glyph: "⚡", year: "2024" },
    { name: "SmartCafe", tag: "CAFE ERP & POS", glyph: "☕", year: "2024" },
    { name: "Portfolio 2.0", tag: "EDITORIAL CRAFT", glyph: "✦", year: "2025" },
    { name: "Relay Control", tag: "IOT / ESP32 HARDWARE", glyph: "❖", year: "2024" },
    { name: "Buzz Animate Web", tag: "COMING SOON", glyph: "⚙", year: "2025" },
    { name: "Aroma Cafe", tag: "CAFE WEBSITE", glyph: "🛡", year: "2024" },
  ];

  return (
    <section
      id="section-logos"
      aria-labelledby="ch-logos"
      style={{
        position: "relative",
        zIndex: "var(--z-content)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        paddingBottom: "5rem",
      }}
    >
      {/* Running Marquee Banner */}
      <div className="marquee-divider">
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(-1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ SELECTED BUILDS ✦ SYSTEM ARCHITECTURE ✦ FRONTEND &amp; BACKEND EXCELLENCE ✦ REACTION TIME UNDER 100MS ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ SELECTED BUILDS ✦ SYSTEM ARCHITECTURE ✦ FRONTEND &amp; BACKEND EXCELLENCE ✦ REACTION TIME UNDER 100MS ✦
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Title */}
      <div style={{ padding: "3.5rem clamp(1.5rem, 4vw, 4rem) 1.5rem" }}>
        <div className="chapter-badge-line">
          CHAPTER 02 / 08
        </div>
        <h2 id="ch-logos" className="chapter-title-pad" style={{ padding: 0 }}>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char">LOGOS &amp;</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <span className="chapter-title-char chapter-title-char--accent">MARKS</span>
          </div>
        </h2>
      </div>

      {/* Editorial Grid Gallery with #252525 surfaces */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(clamp(280px, 30vw, 420px), 1fr))",
          gap: "1.5rem",
          padding: "1rem clamp(1.5rem, 4vw, 4rem)",
        }}
      >
        {logoItems.map((item, idx) => (
          <article
            key={item.name}
            style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sticker)",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "260px",
              position: "relative",
              overflow: "hidden",
              transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.borderColor = "var(--border-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "var(--border)";
            }}
            data-cursor={item.name.toUpperCase()}
          >
            {/* Top metadata */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span
                style={{
                  fontFamily: "var(--font-meta)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.1em",
                  color: "var(--text-muted)",
                }}
              >
                0{idx + 1} / {item.year}
              </span>
              <span
                className="sticker sticker--outline"
                style={{ fontSize: "0.62rem", padding: "0.2rem 0.5rem" }}
              >
                {item.tag}
              </span>
            </div>

            {/* Central Glyph */}
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 5vw, 5rem)",
                lineHeight: 1,
                color: "var(--text)",
                margin: "1.5rem 0",
              }}
            >
              {item.glyph}
            </div>

            {/* Title */}
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "1.35rem",
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                  textTransform: "uppercase",
                }}
              >
                {item.name}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


