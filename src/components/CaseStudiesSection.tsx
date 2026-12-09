"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const dragRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".cs-heading", {
        scrollTrigger: { trigger: ".cs-heading", start: "top 85%" },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
      gsap.from(".cs-content", {
        scrollTrigger: { trigger: ".cs-content", start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Drag handlers
  const onMouseDown = (e: React.MouseEvent) => {
    if (!dragRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - dragRef.current.offsetLeft;
    scrollLeft.current = dragRef.current.scrollLeft;
    dragRef.current.style.cursor = "grabbing";
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !dragRef.current) return;
    e.preventDefault();
    const x = e.pageX - dragRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    dragRef.current.scrollLeft = scrollLeft.current - walk;
  };
  const onMouseUp = () => {
    isDragging.current = false;
    if (dragRef.current) dragRef.current.style.cursor = "grab";
  };

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    if (!dragRef.current) return;
    startX.current = e.touches[0].pageX - dragRef.current.offsetLeft;
    scrollLeft.current = dragRef.current.scrollLeft;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragRef.current) return;
    const x = e.touches[0].pageX - dragRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    dragRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const project = projects[activeProject];

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="chapter-section"
      style={{
        background: "var(--bg-secondary)",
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
          items={["CASE STUDIES", "DEEP DIVES", "PROJECT STORIES", "PROCESS"]}
          speed={30}
          reverse
          size="md"
          separator="✦"
        />
      </div>

      <div className="container">
        {/* Heading */}
        <div
          className="cs-heading"
          style={{ marginBottom: "clamp(48px, 6vw, 80px)" }}
        >
          <div className="chapter-badge" style={{ marginBottom: "16px" }}>
            03 — CASE STUDIES
          </div>
          <h2
            className="text-heading"
            style={{ fontSize: "clamp(40px, 6vw, 96px)" }}
          >
            Deep
            <br />
            <span style={{ color: "var(--text-secondary)" }}>Dives</span>
          </h2>
        </div>

        {/* Project selector tabs */}
        <div
          style={{
            display: "flex",
            gap: "clamp(8px, 1.5vw, 24px)",
            marginBottom: "clamp(32px, 4vw, 56px)",
            flexWrap: "wrap",
          }}
        >
          {projects.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => setActiveProject(i)}
              className="hover-cursor"
              style={{
                padding: "10px 20px",
                border: "1px solid",
                borderColor: activeProject === i ? "var(--accent)" : "var(--border)",
                borderRadius: "100px",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: activeProject === i ? "var(--accent)" : "var(--text-secondary)",
                background: activeProject === i ? "rgba(217,255,67,0.08)" : "transparent",
                transition: "all 0.3s",
                cursor: "none",
              }}
            >
              {p.number} — {p.name}
            </button>
          ))}
        </div>

        {/* Case study content */}
        <div
          className="cs-content"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px, 5vw, 80px)",
            marginBottom: "clamp(40px, 6vw, 80px)",
          }}
        >
          {/* Left: project info */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "clamp(20px, 3vw, 40px)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-title)",
                  fontSize: "clamp(60px, 8vw, 120px)",
                  lineHeight: 0.9,
                  opacity: 0.15,
                  color: "var(--text)",
                }}
              >
                {project.number}
              </span>
              <div>
                <h3
                  className="text-heading"
                  style={{ fontSize: "clamp(24px, 3vw, 48px)" }}
                >
                  {project.name}
                </h3>
                <p className="text-label" style={{ marginTop: "4px" }}>
                  {project.category} — {project.year}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div>
                <h4
                  className="text-label"
                  style={{ marginBottom: "8px", color: "var(--accent)" }}
                >
                  THE BRIEF
                </h4>
                <p className="text-body">{project.brief}</p>
              </div>

              <div>
                <h4
                  className="text-label"
                  style={{ marginBottom: "8px", color: "var(--accent)" }}
                >
                  THE PROBLEM
                </h4>
                <p className="text-body">{project.problem}</p>
              </div>

              <div>
                <h4
                  className="text-label"
                  style={{ marginBottom: "8px", color: "var(--accent)" }}
                >
                  THE SOLUTION
                </h4>
                <p className="text-body">{project.solution}</p>
              </div>
            </div>
          </div>

          {/* Right: features + stack */}
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h4
                className="text-label"
                style={{ marginBottom: "16px", color: "var(--accent)" }}
              >
                MAIN FEATURES
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      paddingBottom: "10px",
                      borderBottom: "1px solid var(--border)",
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span style={{ color: "var(--accent)", flexShrink: 0 }}>
                      →
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-label"
                style={{ marginBottom: "12px", color: "var(--accent)" }}
              >
                TECHNOLOGY STACK
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {project.stack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "32px",
                flexWrap: "wrap",
              }}
            >
              {project.url && project.url !== "#" && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary hover-cursor"
                >
                  VIEW PROJECT
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M1 11L11 1M11 1H3M11 1V9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline hover-cursor"
                >
                  GITHUB
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Draggable image gallery */}
        <div>
          <div
            className="text-label"
            style={{
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span style={{ color: "var(--accent)" }}>←→</span> DRAG TO EXPLORE
          </div>
          <div
            ref={dragRef}
            className="drag-container"
            style={{
              overflowX: "auto",
              scrollbarWidth: "none",
              cursor: "grab",
            }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
          >
            <div
              className="drag-track"
              style={{
                display: "flex",
                gap: "clamp(12px, 2vw, 24px)",
                padding: "0 0 16px",
                width: "max-content",
              }}
            >
              {/* Gallery cards */}
              {["OVERVIEW", "DETAILS", "FLOW", "RESULTS"].map((label, i) => (
                <div
                  key={i}
                  style={{
                    width: "clamp(260px, 35vw, 480px)",
                    height: "clamp(180px, 24vw, 320px)",
                    background:
                      i === 0
                        ? `linear-gradient(135deg, ${project.color}22 0%, ${project.color}08 100%)`
                        : "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    flexShrink: 0,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-title)",
                      fontSize: "clamp(40px, 6vw, 80px)",
                      opacity: 0.1,
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%,-50%)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="text-label"
                    style={{ position: "relative", zIndex: 1 }}
                  >
                    {project.name} — {label}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      color: "var(--text-secondary)",
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    Visual placeholder
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .drag-container::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .cs-content {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

