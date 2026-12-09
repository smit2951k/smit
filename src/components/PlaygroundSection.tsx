"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

const experiments = [
  {
    id: "01",
    title: "Smooth Scroll Engine",
    description: "Lenis-powered buttery smooth scrolling with momentum.",
    tags: ["JavaScript", "Lenis", "GSAP"],
    color: "#D9FF43",
  },
  {
    id: "02",
    title: "Magnetic Buttons",
    description: "GSAP-driven magnetic cursor interaction on hover.",
    tags: ["GSAP", "React", "CSS"],
    color: "#8B6DFF",
  },
  {
    id: "03",
    title: "Text Scramble",
    description: "Character-by-character text decode animation.",
    tags: ["JavaScript", "Animation"],
    color: "#FF6B35",
  },
  {
    id: "04",
    title: "Infinite Canvas",
    description: "Pannable & zoomable infinite workspace.",
    tags: ["Canvas API", "React"],
    color: "#4FC3F7",
  },
  {
    id: "05",
    title: "Particle System",
    description: "WebGL particle simulation with mouse interaction.",
    tags: ["WebGL", "GLSL", "Three.js"],
    color: "#F48FB1",
  },
  {
    id: "06",
    title: "Drag Gallery",
    description: "Inertial momentum drag for image boards.",
    tags: ["React", "Framer Motion"],
    color: "#A5D6A7",
  },
];

export function PlaygroundSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeExp, setActiveExp] = useState(0);
  const dragRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".pg-heading", {
        scrollTrigger: { trigger: ".pg-heading", start: "top 85%" },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
      gsap.from(".pg-card", {
        scrollTrigger: { trigger: ".pg-cards", start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!dragRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - dragRef.current.offsetLeft;
    scrollLeft.current = dragRef.current.scrollLeft;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !dragRef.current) return;
    e.preventDefault();
    const x = e.pageX - dragRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    dragRef.current.scrollLeft = scrollLeft.current - walk;
  };
  const onMouseUp = () => { isDragging.current = false; };
  const onTouchStart = (e: React.TouchEvent) => {
    if (!dragRef.current) return;
    startX.current = e.touches[0].pageX - dragRef.current.offsetLeft;
    scrollLeft.current = dragRef.current.scrollLeft;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragRef.current) return;
    const x = e.touches[0].pageX - dragRef.current.offsetLeft;
    dragRef.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.5;
  };

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="chapter-section"
      style={{
        background: "var(--bg-secondary)",
        paddingBottom: "var(--section-pad)",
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
          items={["PLAYGROUND", "EXPERIMENTS", "CREATIVE CODE", "SIDE PROJECTS"]}
          speed={22}
          size="md"
          separator="✦"
        />
      </div>

      <div className="container">
        {/* Heading */}
        <div
          className="pg-heading"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px, 5vw, 80px)",
            alignItems: "flex-end",
            marginBottom: "clamp(48px, 6vw, 80px)",
          }}
        >
          <div>
            <div className="chapter-badge" style={{ marginBottom: "16px" }}>
              07 — PLAYGROUND
            </div>
            <h2
              className="text-heading"
              style={{ fontSize: "clamp(40px, 6vw, 96px)" }}
            >
              Experi
              <br />
              <span style={{ color: "var(--text-secondary)" }}>ments</span>
            </h2>
          </div>
          <div>
            <p className="text-body">
              An interactive space for creative code experiments, UI prototypes
              and motion design explorations.
            </p>
          </div>
        </div>

        {/* Draggable experiment gallery */}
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
            marginBottom: "clamp(48px, 6vw, 80px)",
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
        >
          <div
            className="pg-cards"
            style={{
              display: "flex",
              gap: "clamp(12px, 2vw, 24px)",
              padding: "0 0 16px",
              width: "max-content",
            }}
          >
            {experiments.map((exp, i) => (
              <button
                key={exp.id}
                className="pg-card hover-cursor"
                onClick={() => setActiveExp(i)}
                style={{
                  width: "clamp(240px, 28vw, 380px)",
                  padding: "clamp(20px, 3vw, 36px)",
                  border: `1px solid ${activeExp === i ? exp.color + "60" : "var(--border)"}`,
                  borderRadius: "8px",
                  background: activeExp === i ? `${exp.color}0a` : "var(--bg-card)",
                  textAlign: "left",
                  cursor: "none",
                  flexShrink: 0,
                  transition: "all 0.3s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "clamp(16px, 2vw, 24px)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-title)",
                      fontSize: "clamp(32px, 4vw, 56px)",
                      color: exp.color,
                      opacity: 0.3,
                      lineHeight: 0.9,
                    }}
                  >
                    {exp.id}
                  </span>
                  <span
                    style={{
                      color: activeExp === i ? exp.color : "var(--text-secondary)",
                      fontSize: "14px",
                    }}
                  >
                    {activeExp === i ? "✦" : "○"}
                  </span>
                </div>

                <h4
                  className="text-heading"
                  style={{
                    fontSize: "clamp(16px, 2vw, 22px)",
                    marginBottom: "10px",
                    color: activeExp === i ? "var(--text)" : "var(--text)",
                  }}
                >
                  {exp.title}
                </h4>

                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: "16px",
                  }}
                >
                  {exp.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tech-pill"
                      style={{
                        borderColor: activeExp === i ? `${exp.color}40` : undefined,
                        color: activeExp === i ? exp.color : undefined,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected experiment preview */}
        <div
          style={{
            padding: "clamp(32px, 5vw, 60px)",
            border: `1px solid ${experiments[activeExp].color}30`,
            borderRadius: "12px",
            background: `${experiments[activeExp].color}06`,
            transition: "all 0.5s",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(32px, 5vw, 80px)",
              alignItems: "center",
            }}
          >
            <div>
              <span
                className="text-label"
                style={{ color: experiments[activeExp].color, marginBottom: "12px", display: "block" }}
              >
                EXPERIMENT {experiments[activeExp].id}
              </span>
              <h3
                className="text-heading"
                style={{ fontSize: "clamp(24px, 3vw, 44px)", marginBottom: "16px" }}
              >
                {experiments[activeExp].title}
              </h3>
              <p className="text-body" style={{ marginBottom: "24px" }}>
                {experiments[activeExp].description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {experiments[activeExp].tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual preview */}
            <div
              style={{
                aspectRatio: "4/3",
                borderRadius: "8px",
                background: `linear-gradient(135deg, ${experiments[activeExp].color}20, ${experiments[activeExp].color}05)`,
                border: `1px solid ${experiments[activeExp].color}20`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "var(--font-title)",
                    fontSize: "clamp(60px, 10vw, 120px)",
                    color: experiments[activeExp].color,
                    opacity: 0.3,
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}
                >
                  {experiments[activeExp].id}
                </div>
                <span
                  className="text-label"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Visual Preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .drag-container::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .pg-heading, div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

