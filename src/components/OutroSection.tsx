"use client";

import { useState } from "react";
import { personal } from "@/data/portfolio";

export function OutroSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="section-outro"
      aria-label="Contact"
      style={{
        position: "relative",
        zIndex: "var(--z-content)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        color: "var(--text)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      {/* Main  ig Lettering Outro Scene */}
      <div
        style={{
          padding: "clamp(6rem, 12vh, 10rem) clamp(1.5rem, 4vw, 4rem) 2.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div className="chapter-badge-line" style={{ justifyContent: "center" }}>
          CHAPTER 08 / 08 — CONTACT
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.5rem, 18vw, 15rem)",
            lineHeight: 0.85,
            letterSpacing: "-0.03em",
            color: "var(--text)",
            textTransform: "uppercase",
            margin: "1.5rem 0",
          }}
        >
          <div>LET&apos;S  UILD</div>
          <div style={{ color: "var(--text-muted)" }}>SOMETHING</div>
          <div style={{ color: "var(--accent)" }}>GREAT.</div>
        </h2>

        {/* Contact Invitation */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.95rem, 1.3vw, 1.15rem)",
            maxWidth: "580px",
            lineHeight: 1.6,
            color: "var(--text-muted)",
            marginTop: "1.5rem",
          }}
        >
          Available for full-time engineering roles, freelance web platforms, and high-impact digital experiences.
        </p>

        {/* Action button and email trigger */}
        <div style={{ marginTop: "2.75rem", display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <a
            href={`mailto:${personal.email}`}
            className="sticker sticker--accent"
            style={{ fontSize: "0.85rem", padding: "0.6rem 1.4rem" }}
            data-cursor="MAIL"
          >
            SEND AN EMAIL ↗
          </a>
          <button
            onClick={copyEmail}
            className="sticker sticker--surface"
            style={{ fontSize: "0.85rem", padding: "0.6rem 1.4rem" }}
            data-cursor="COPY"
          >
            {copied ? "✓ EMAIL COPIED" : "COPY EMAIL"}
          </button>
        </div>

        {/* Interactive Channel Tabs */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginTop: "2.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
          role="group"
          aria-label="Contact Channel"
        >
          {[
            { id: "email", label: "EMAIL", link: `mailto:${personal.email}` },
            { id: "linkedin", label: "LINKEDIN", link: personal.linkedin },
            { id: "github", label: "GITHU ", link: personal.github },
            { id: "portfolio", label: "PORTFOLIO", link: personal.portfolio },
          ].map((ch) => (
            <a
              key={ch.id}
              href={ch.link}
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: "var(--font-meta)",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
                padding: "0.35rem 0.8rem",
                borderRadius: "3px",
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-muted)";
              }}
              data-cursor={ch.label}
            >
              {ch.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Closing Marquee banner */}
      <div className="marquee-divider" style={{ margin: "2rem 0" }}>
        <div className="marquee-strip marquee-strip--accent-hover" style={{ transform: "rotate(-1.2deg)" }}>
          <div className="marquee-inner">
            <span style={{ padding: "0 2rem" }}>
              ✦ CHAUHAN SMIT ✦ FULL STACK DEVELOPER ✦ OPEN FOR FREELANCE &amp; FULL-TIME ✦  ARDOLI, GUJARAT ✦
            </span>
            <span style={{ padding: "0 2rem" }}>
              ✦ CHAUHAN SMIT ✦ FULL STACK DEVELOPER ✦ OPEN FOR FREELANCE &amp; FULL-TIME ✦  ARDOLI, GUJARAT ✦
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "2rem clamp(1.5rem, 4vw, 4rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
          zIndex: 2,
        }}
      >
        <div style={{ fontFamily: "var(--font-meta)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          © {personal.year} {personal.name.toUpperCase()}. ALL RIGHTS RESERVED.
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.5 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="sticker sticker--accent"
            style={{ fontSize: "0.72rem" }}
            data-cursor="TOP"
          >
             ACK TO TOP ↑
          </button>
        </div>
      </footer>
    </section>
  );
}
