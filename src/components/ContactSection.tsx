"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "@/data/portfolio";
import { InfiniteMarquee } from "./InfiniteMarquee";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const el = document.createElement("textarea");
      el.value = personal.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading", {
        scrollTrigger: { trigger: ".contact-heading", start: "top 80%" },
        y: 80,
        opacity: 0,
        duration: 1.3,
        ease: "power4.out",
      });

      gsap.from(".contact-actions", {
        scrollTrigger: { trigger: ".contact-actions", start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="chapter-section"
      style={{
        background: "#0a0a0a",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        paddingBottom: "0",
      }}
    >
      {/* Top marquee — availability */}
      <div
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "clamp(14px, 2vh, 24px) 0",
          overflow: "hidden",
          background: "rgba(217,255,67,0.03)",
        }}
      >
        <InfiniteMarquee
          items={[
            "AVAILABLE FOR OPPORTUNITIES",
            "OPEN TO WORK",
            "LET'S BUILD SOMETHING GREAT",
            "FULL STACK DEVELOPER",
          ]}
          speed={22}
          size="md"
          separator="✦"
        />
      </div>

      {/* Main content */}
      <div
        className="container"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: "clamp(80px, 12vh, 160px)",
          paddingBottom: "clamp(60px, 10vh, 120px)",
        }}
      >
        {/* Chapter badge */}
        <div
          className="chapter-badge"
          style={{ marginBottom: "clamp(24px, 4vw, 48px)" }}
        >
          08 — CONTACT
        </div>

        {/* BIG HEADING */}
        <div
          className="contact-heading"
          style={{ marginBottom: "clamp(48px, 8vw, 100px)" }}
        >
          <h2
            className="text-display"
            style={{
              fontSize: "clamp(48px, 10vw, 160px)",
              lineHeight: "0.9",
              letterSpacing: "-0.03em",
              maxWidth: "14ch",
            }}
          >
            LET&rsquo;S BUILD
            <br />
            SOMETHING
            <br />
            <span style={{ color: "var(--accent)" }}>GREAT.</span>
          </h2>
        </div>

        {/* Contact info + links */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 6vw, 100px)",
            alignItems: "flex-start",
          }}
        >
          {/* Left: invite + email */}
          <div>
            <p
              className="text-body"
              style={{
                maxWidth: "400px",
                marginBottom: "clamp(32px, 4vw, 48px)",
                fontSize: "clamp(16px, 1.5vw, 20px)",
              }}
            >
              Have a project in mind, an opportunity to share, or just want to
              say hello? I&rsquo;d love to hear from you.
            </p>

            <div
              className="contact-actions"
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {/* Email */}
              <a
                href={`mailto:${personal.email}`}
                className="contact-actions btn btn-primary hover-cursor"
                style={{
                  fontSize: "13px",
                  padding: "14px 24px",
                  width: "max-content",
                }}
              >
                {personal.email}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M1 11L11 1M11 1H3M11 1V9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </a>

              {/* Copy email */}
              <button
                onClick={copyEmail}
                className="contact-actions btn btn-outline hover-cursor"
                style={{
                  fontSize: "13px",
                  padding: "14px 24px",
                  width: "max-content",
                }}
              >
                {copied ? "✓ COPIED!" : "COPY EMAIL"}
              </button>
            </div>
          </div>

          {/* Right: social links */}
          <div>
            <h3
              className="text-label"
              style={{ marginBottom: "24px", color: "var(--text-secondary)" }}
            >
              FIND ME ON
            </h3>

            <div
              className="contact-actions"
              style={{ display: "flex", flexDirection: "column", gap: "0" }}
            >
              {[
                {
                  label: "LinkedIn",
                  url: personal.linkedin,
                  desc: "Professional network",
                },
                {
                  label: "GitHub",
                  url: personal.github,
                  desc: "Open source projects",
                },
                {
                  label: "Portfolio",
                  url: personal.portfolio,
                  desc: "Current live site",
                },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-actions hover-cursor"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "20px 0",
                    borderBottom: "1px solid var(--border)",
                    color: "var(--text)",
                    transition: "color 0.2s",
                    gap: "16px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text)";
                  }}
                >
                  <div>
                    <div
                      style={{ fontWeight: 600, fontSize: "clamp(16px, 2vw, 22px)", marginBottom: "2px" }}
                    >
                      {link.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        letterSpacing: "0.08em",
                        color: "var(--text-secondary)",
                        textTransform: "uppercase",
                      }}
                    >
                      {link.desc}
                    </div>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    style={{ flexShrink: 0 }}
                  >
                    <path
                      d="M2 14L14 2M14 2H4M14 2V12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "clamp(20px, 3vh, 32px) var(--pad)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span className="availability-dot" />
          <span
            className="text-mono"
            style={{ color: "var(--text-secondary)", fontSize: "11px" }}
          >
            {personal.availableText}
          </span>
        </div>

        <span
          className="text-mono"
          style={{ color: "var(--text-secondary)", fontSize: "11px" }}
        >
          © {personal.year} Chauhan Smit. All rights reserved.
        </span>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover-cursor back-to-top"
          aria-label="Back to top"
          style={{ width: "40px", height: "40px", fontSize: "16px" }}
        >
          ↑
        </button>
      </footer>

      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          footer {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}

