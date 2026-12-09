"use client";

import { useEffect, useRef } from "react";
import { personal } from "@/data/portfolio";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPct = (clientX / window.innerWidth - 0.5) * 16;
      const yPct = (clientY / window.innerHeight - 0.5) * 16;
      const name = sec.querySelector(".hero-name") as HTMLElement;
      if (name) {
        name.style.transform = `translate3d(${xPct * 0.3}px, ${yPct * 0.3}px, 0)`;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <section
      id="section-hero"
      ref={sectionRef}
      className="hero"
      aria-labelledby="hero-name"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "clamp(5rem, 12vh, 8rem) clamp(1.5rem, 4vw, 4rem) 2.5rem",
        backgroundColor: "var(--bg)",
        overflow: "hidden",
        zIndex: "var(--z-content)",
      }}
    >
      {/* Background subtle radial texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      {/* Hero Top Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          width: "100%",
          zIndex: 2,
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "0.85rem",
              letterSpacing: "0.12em",
              color: "var(--text)",
            }}
          >
            PORTFOLIO
          </span>
          <span
            style={{
              fontFamily: "var(--font-meta)",
              fontSize: "0.72rem",
              color: "var(--accent)",
              letterSpacing: "0.1em",
              marginLeft: "0.75rem",
            }}
          >
            2026
          </span>
        </div>

        {/* Availability Status Badge */}
        <div
          className="sticker sticker--accent"
          style={{
            fontSize: "0.68rem",
            transform: "rotate(1.5deg)",
          }}
        >
          ● {personal.availableText}
        </div>
      </div>

      {/* Gigantic Name Lettering */}
      <div style={{ position: "relative", zIndex: 2, margin: "auto 0" }}>
        <h1
          id="hero-name"
          className="hero-name"
          aria-label={`${personal.firstName.toUpperCase()} ${personal.lastName.toUpperCase()}`}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--fs-hero)",
            lineHeight: 0.86,
            letterSpacing: "-0.03em",
            color: "var(--text)",
            textTransform: "uppercase",
            transition: "transform 0.15s ease-out",
            willChange: "transform",
          }}
        >
          <div style={{ display: "block" }}>
            {personal.firstName.toUpperCase().split("").map((char, i) => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  animation: `slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.035}s both`,
                }}
              >
                {char}
              </span>
            ))}
          </div>
          <div style={{ display: "block", color: "var(--accent)" }}>
            {personal.lastName.toUpperCase().split("").map((char, i) => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  animation: `slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${(i + 4) * 0.035}s both`,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </h1>

        {/* Consistent Dark Tooling Badges */}
        <ul
          style={{
            display: "flex",
            gap: "0.5rem",
            listStyle: "none",
            marginTop: "2rem",
            flexWrap: "wrap",
          }}
          aria-label="Development Tools"
        >
          {["Next.js", "React", "TypeScript", "Node.js", "Python", "Docker", "SQL", "Git"].map((tool) => (
            <li
              key={tool}
              style={{
                padding: "0.35rem 0.75rem",
                borderRadius: "var(--radius-sticker)",
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border)",
                fontFamily: "var(--font-meta)",
                fontSize: "0.75rem",
                letterSpacing: "0.06em",
                color: "var(--text-muted)",
                transition: "all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--text)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
              data-cursor={tool.toUpperCase()}
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      {/* Hero Bottom Narrative Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2.5rem",
          alignItems: "flex-end",
          zIndex: 2,
          paddingTop: "2rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "var(--font-meta)",
              fontSize: "0.68rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              display: "block",
              color: "var(--accent)",
              marginBottom: "0.4rem",
            }}
          >
            DISCIPLINE
          </span>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "clamp(1rem, 1.35vw, 1.25rem)",
              lineHeight: 1.3,
              color: "var(--text)",
            }}
          >
            {personal.profession}.
          </p>
        </div>

        <div>
          <span
            style={{
              fontFamily: "var(--font-meta)",
              fontSize: "0.68rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              display: "block",
              color: "var(--text-muted)",
              marginBottom: "0.4rem",
            }}
          >
            MANIFESTO
          </span>
          <p
            style={{
              fontSize: "0.92rem",
              lineHeight: 1.6,
              color: "var(--text-muted)",
            }}
          >
            &ldquo;{personal.heroIntro}&rdquo;
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <a
            href="#section-logos"
            className="sticker sticker--surface"
            style={{
              fontSize: "0.72rem",
              padding: "0.45rem 1rem",
            }}
            data-cursor="EXPLORE"
          >
            SCROLL TO EXPLORE ↓
          </a>
        </div>
      </div>
    </section>
  );
}
