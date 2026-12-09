"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { technologies, allSkills } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

const techCategories = [
  {
    title: "Frontend",
    items: technologies.frontend,
    icon: "◈",
  },
  {
    title: "Backend",
    items: technologies.backend,
    icon: "◎",
  },
  {
    title: "Database",
    items: technologies.database,
    icon: "◆",
  },
  {
    title: "Tools",
    items: technologies.tools,
    icon: "◇",
  },
  {
    title: "Deployment",
    items: technologies.deployment,
    icon: "◉",
  },
];

export function TechnologiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".tech-heading", {
        scrollTrigger: { trigger: ".tech-heading", start: "top 85%" },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".tech-category", {
        scrollTrigger: { trigger: ".tech-grid", start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="technologies"
      ref={sectionRef}
      className="chapter-section"
      style={{
        background: "var(--bg-secondary)",
        paddingBottom: "var(--section-pad)",
        overflow: "hidden",
      }}
    >
      {/* Top marquee */}
      <div
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "clamp(14px, 2vh, 24px) 0",
          marginBottom: "clamp(60px, 8vw, 100px)",
          overflow: "hidden",
        }}
      >
        <InfiniteMarquee
          items={["FRONTEND", "BACKEND", "DATABASE", "DEVOPS", "OPEN SOURCE"]}
          speed={20}
          size="md"
          separator="✦"
        />
      </div>

      <div className="container">
        {/* Heading */}
        <div
          className="tech-heading"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px, 5vw, 80px)",
            alignItems: "flex-end",
            marginBottom: "clamp(60px, 8vw, 100px)",
          }}
        >
          <div>
            <div className="chapter-badge" style={{ marginBottom: "16px" }}>
              05 — TECHNOLOGIES
            </div>
            <h2
              className="text-heading"
              style={{ fontSize: "clamp(40px, 6vw, 96px)" }}
            >
              The
              <br />
              <span style={{ color: "var(--text-secondary)" }}>Stack</span>
            </h2>
          </div>

          <div>
            <p className="text-body">
              I work across the full development spectrum — from pixel-perfect
              UI to robust backend systems. These are the technologies I use to
              ship production-ready applications.
            </p>
          </div>
        </div>

        {/* Tech grid */}
        <div
          className="tech-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "clamp(16px, 2vw, 24px)",
            marginBottom: "clamp(60px, 8vw, 100px)",
          }}
        >
          {techCategories.map((cat) => (
            <div
              key={cat.title}
              className="tech-category"
              style={{
                padding: "clamp(24px, 3vw, 40px)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                background: "var(--bg-card)",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-strong)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "24px",
                }}
              >
                <span
                  style={{
                    fontSize: "24px",
                    color: "var(--accent)",
                    lineHeight: 1,
                  }}
                >
                  {cat.icon}
                </span>
                <h3
                  className="text-heading"
                  style={{ fontSize: "clamp(18px, 2vw, 24px)" }}
                >
                  {cat.title}
                </h3>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {cat.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      paddingBottom: "10px",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <span
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        background: "var(--accent)",
                        flexShrink: 0,
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Large scrolling skill names */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "clamp(40px, 5vw, 60px)",
          }}
        >
          <p
            className="text-label"
            style={{ marginBottom: "24px", textAlign: "center" }}
          >
            ALL SKILLS
          </p>
          <div style={{ overflow: "hidden" }}>
            <InfiniteMarquee
              items={allSkills}
              speed={15}
              size="xl"
              separator="✦"
            />
          </div>
          <div style={{ overflow: "hidden", marginTop: "8px" }}>
            <InfiniteMarquee
              items={[...allSkills].reverse()}
              speed={18}
              reverse
              size="xl"
              separator="✦"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .tech-heading {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

