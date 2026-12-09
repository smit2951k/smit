"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

export function WebDevSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".wd-heading", {
        scrollTrigger: { trigger: ".wd-heading", start: "top 85%" },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".wd-entry", {
        scrollTrigger: { trigger: ".wd-entries", start: "top 80%" },
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="web-development"
      ref={sectionRef}
      className="chapter-section"
      style={{
        background: "var(--bg)",
        paddingBottom: "var(--section-pad)",
      }}
    >
      {/* Marquee strip */}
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
          items={["WEB DEVELOPMENT", "FULL STACK BUILDS", "LIVE PROJECTS", "PRODUCTION READY"]}
          speed={35}
          size="md"
        />
      </div>

      <div className="container">
        {/* Heading */}
        <div
          className="wd-heading"
          style={{ marginBottom: "clamp(48px, 6vw, 80px)" }}
        >
          <div className="chapter-badge" style={{ marginBottom: "16px" }}>
            04 — WEB DEVELOPMENT
          </div>
          <h2
            className="text-heading"
            style={{ fontSize: "clamp(40px, 6vw, 96px)" }}
          >
            Live
            <br />
            <span style={{ color: "var(--text-secondary)" }}>Builds</span>
          </h2>
        </div>

        {/* Project list */}
        <div className="wd-entries" style={{ display: "flex", flexDirection: "column", gap: "clamp(60px, 8vw, 120px)" }}>
          {projects.map((project, i) => (
            <WebProjectEntry key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WebProjectEntry({ project, index }: { project: typeof projects[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <article
      className="wd-entry"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "clamp(32px, 5vw, 80px)",
        alignItems: "center",
      }}
    >
      {/* Image side */}
      <div
        style={{
          order: isEven ? 0 : 1,
          position: "relative",
          borderRadius: "8px",
          overflow: "hidden",
          aspectRatio: "16/10",
          background: `linear-gradient(135deg, ${project.color}18, ${project.color}06)`,
          border: "1px solid var(--border)",
        }}
      >
        {/* Number overlay */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: "var(--font-title)",
            fontSize: "clamp(80px, 12vw, 160px)",
            opacity: 0.07,
            color: "var(--text)",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          {project.number}
        </div>

        {/* Category badge */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            padding: "4px 10px",
            borderRadius: "100px",
            border: `1px solid ${project.color}40`,
            background: `${project.color}15`,
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: project.color,
          }}
        >
          {project.category}
        </div>

        {/* Project number */}
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            right: "16px",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--text-secondary)",
          }}
        >
          {project.number} / {String(projects.length).padStart(2, "0")}
        </div>
      </div>

      {/* Info side */}
      <div style={{ order: isEven ? 1 : 0 }}>
        <h3
          className="text-heading"
          style={{
            fontSize: "clamp(28px, 3.5vw, 56px)",
            marginBottom: "16px",
          }}
        >
          {project.name}
        </h3>

        <p
          className="text-body"
          style={{ marginBottom: "24px", maxWidth: "400px" }}
        >
          {project.description}
        </p>

        {/* Features */}
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            marginBottom: "32px",
          }}
        >
          {project.features.slice(0, 3).map((f, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                fontSize: "13px",
                color: "var(--text-secondary)",
              }}
            >
              <span style={{ color: "var(--accent)" }}>→</span>
              {f}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "32px",
          }}
        >
          {project.stack.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {project.url && project.url !== "#" && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hover-cursor"
            >
              LIVE WEBSITE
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
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline hover-cursor"
          >
            GITHUB
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          article {
            grid-template-columns: 1fr !important;
          }
          article > div {
            order: unset !important;
          }
        }
      `}</style>
    </article>
  );
}

