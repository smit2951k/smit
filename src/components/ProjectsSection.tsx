"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Chapter heading reveal
      gsap.from(".proj-heading", {
        scrollTrigger: {
          trigger: ".proj-heading",
          start: "top 85%",
        },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Cards stagger in
      gsap.from(".proj-card", {
        scrollTrigger: {
          trigger: ".proj-cards-grid",
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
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
          overflow: "hidden",
          marginBottom: "clamp(60px, 8vw, 120px)",
        }}
      >
        <InfiniteMarquee
          items={["SELECTED PROJECTS", "CASE STUDIES", "WORK SHOWCASE", "2024—2025"]}
          speed={25}
          size="md"
          separator="✦"
        />
      </div>

      <div className="container">
        {/* Chapter header */}
        <div
          className="proj-heading"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "clamp(48px, 6vw, 80px)",
          }}
        >
          <div>
            <div className="chapter-badge" style={{ marginBottom: "16px" }}>
              02 — PROJECTS
            </div>
            <h2
              className="text-heading"
              style={{
                fontSize: "clamp(40px, 6vw, 96px)",
                lineHeight: "0.95",
              }}
            >
              Selected
              <br />
              <span style={{ color: "var(--text-secondary)" }}>Work</span>
            </h2>
          </div>

          <p
            className="text-body hidden-mobile"
            style={{
              maxWidth: "320px",
              marginBottom: "8px",
            }}
          >
            A curated collection of projects spanning security tools, web
            applications and digital experiences.
          </p>
        </div>

        {/* Projects grid */}
        <div
          className="proj-cards-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "clamp(16px, 2vw, 32px)",
          }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </section>
  );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div
      ref={cardRef}
      className="proj-card project-card hover-cursor"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: "transform 0.3s ease, border-color 0.3s",
        willChange: "transform",
      }}
    >
      {/* Image area */}
      <div
        style={{
          position: "relative",
          height: "clamp(220px, 28vw, 400px)",
          overflow: "hidden",
          background: "var(--bg-secondary)",
        }}
      >
        {/* Colored placeholder */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(135deg, ${project.color}22, ${project.color}08)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: project.color,
            }}
          >
            <div
              style={{
                fontSize: "clamp(48px, 6vw, 80px)",
                fontFamily: "var(--font-title)",
                lineHeight: 1,
                opacity: 0.8,
              }}
            >
              {project.number}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: "8px",
                opacity: 0.6,
              }}
            >
              {project.category}
            </div>
          </div>
        </div>

        {/* Category tag */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            padding: "4px 10px",
            border: `1px solid ${project.color}40`,
            borderRadius: "100px",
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

        {/* Year */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--text-secondary)",
          }}
        >
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          padding: "clamp(20px, 2vw, 32px)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "12px",
          }}
        >
          <h3
            className="text-heading"
            style={{
              fontSize: "clamp(22px, 2.5vw, 36px)",
            }}
          >
            {project.name}
          </h3>

          <a
            href={project.url || project.github || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-cursor"
            aria-label={`View ${project.name}`}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: "var(--text-secondary)",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--accent)";
              el.style.color = "var(--accent)";
              el.style.transform = "rotate(45deg)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--border)";
              el.style.color = "var(--text-secondary)";
              el.style.transform = "rotate(0)";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 13L13 1M13 1H3M13 1V11"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </a>
        </div>

        <p
          className="text-body"
          style={{
            fontSize: "14px",
            marginBottom: "20px",
            lineHeight: "1.6",
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

