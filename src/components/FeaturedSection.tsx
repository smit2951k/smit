"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

// Use the first project (Multi-Threat) as the featured project
const featured = projects[0];

export function FeaturedSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".feat-heading", {
        scrollTrigger: { trigger: ".feat-heading", start: "top 85%" },
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      gsap.from(".feat-block", {
        scrollTrigger: { trigger: ".feat-blocks", start: "top 80%" },
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Image reveal clip
      gsap.from(".feat-image", {
        scrollTrigger: { trigger: ".feat-image", start: "top 85%" },
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.2,
        ease: "power3.inOut",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="chapter-section"
      style={{
        background: "var(--bg)",
        paddingBottom: "var(--section-pad)",
      }}
    >
      {/* Top marquee strip */}
      <div
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "clamp(14px, 2vh, 24px) 0",
          marginBottom: "clamp(60px, 8vw, 100px)",
          overflow: "hidden",
          background: `${featured.color}08`,
        }}
      >
        <InfiniteMarquee
          items={["FEATURED PROJECT", "SPOTLIGHT", "MULTI-THREAT", "SECURITY"]}
          speed={25}
          size="md"
          separator="✦"
        />
      </div>

      <div className="container">
        {/* Heading */}
        <div
          className="feat-heading"
          style={{ marginBottom: "clamp(48px, 6vw, 80px)" }}
        >
          <div className="chapter-badge" style={{ marginBottom: "16px" }}>
            06 — FEATURED PROJECT
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "32px",
              flexWrap: "wrap",
            }}
          >
            <h2
              className="text-heading"
              style={{ fontSize: "clamp(40px, 6vw, 96px)" }}
            >
              {featured.name}
            </h2>
            <div
              style={{
                padding: "6px 14px",
                border: `1px solid ${featured.color}60`,
                borderRadius: "100px",
                background: `${featured.color}15`,
                color: featured.color,
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {featured.category}
            </div>
          </div>
        </div>

        {/* Large visual */}
        <div
          className="feat-image"
          style={{
            width: "100%",
            aspectRatio: "16/7",
            borderRadius: "12px",
            overflow: "hidden",
            background: `linear-gradient(135deg, ${featured.color}22, ${featured.color}06)`,
            border: "1px solid var(--border)",
            marginBottom: "clamp(48px, 6vw, 80px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Giant number */}
          <div
            style={{
              fontFamily: "var(--font-title)",
              fontSize: "clamp(120px, 20vw, 320px)",
              opacity: 0.06,
              color: featured.color,
              lineHeight: 1,
              position: "absolute",
            }}
          >
            01
          </div>

          {/* Center content */}
          <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div
              style={{
                fontFamily: "var(--font-title)",
                fontSize: "clamp(32px, 5vw, 72px)",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: featured.color,
                opacity: 0.9,
                marginBottom: "12px",
              }}
            >
              MULTI-THREAT
            </div>
            <div
              className="text-label"
              style={{ color: "var(--text-secondary)" }}
            >
              Security Intelligence Platform — 2024
            </div>
          </div>
        </div>

        {/* Content blocks */}
        <div className="feat-blocks" style={{ display: "flex", flexDirection: "column", gap: "clamp(48px, 6vw, 80px)" }}>
          {/* Overview row */}
          <div
            className="feat-block"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr",
              gap: "clamp(32px, 5vw, 80px)",
            }}
          >
            <div>
              <h3
                className="text-label"
                style={{ color: "var(--accent)", marginBottom: "16px" }}
              >
                OVERVIEW
              </h3>
              <h4
                className="text-heading"
                style={{ fontSize: "clamp(20px, 2.5vw, 36px)", marginBottom: "16px" }}
              >
                Privacy-first threat intelligence
              </h4>
            </div>
            <div>
              <p className="text-body" style={{ marginBottom: "16px" }}>
                {featured.brief}
              </p>
              <p className="text-body">{featured.description}</p>
            </div>
          </div>

          {/* Problem / Solution */}
          <div
            className="feat-block"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(24px, 4vw, 60px)",
            }}
          >
            <div
              style={{
                padding: "clamp(24px, 3vw, 40px)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                background: "var(--bg-card)",
              }}
            >
              <h3
                className="text-label"
                style={{ color: "var(--accent)", marginBottom: "16px" }}
              >
                THE PROBLEM
              </h3>
              <p className="text-body">{featured.problem}</p>
            </div>
            <div
              style={{
                padding: "clamp(24px, 3vw, 40px)",
                border: `1px solid ${featured.color}30`,
                borderRadius: "8px",
                background: `${featured.color}08`,
              }}
            >
              <h3
                className="text-label"
                style={{ color: "var(--accent)", marginBottom: "16px" }}
              >
                THE SOLUTION
              </h3>
              <p className="text-body">{featured.solution}</p>
            </div>
          </div>

          {/* Features + tech */}
          <div
            className="feat-block"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(24px, 4vw, 60px)",
            }}
          >
            <div>
              <h3
                className="text-label"
                style={{ color: "var(--accent)", marginBottom: "16px" }}
              >
                MAIN FEATURES
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {featured.features.map((f, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      fontSize: "15px",
                      color: "var(--text-secondary)",
                      paddingBottom: "12px",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <span
                      style={{ color: "var(--accent)", flexShrink: 0 }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className="text-label"
                style={{ color: "var(--accent)", marginBottom: "16px" }}
              >
                TECHNOLOGY STACK
              </h3>
              <div
                style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "32px" }}
              >
                {featured.stack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA buttons */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {featured.url && (
                  <a
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary hover-cursor"
                  >
                    LIVE PROJECT
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M1 11L11 1M11 1H3M11 1V9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </a>
                )}
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline hover-cursor"
                >
                  GITHUB
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .feat-block {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

