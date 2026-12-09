"use client";

import { useEffect, useState, useRef } from "react";
import { personal } from "@/data/portfolio";

export interface ChapterDef {
  id: string;
  num: number;
  total: number;
  label: string;
  title: string;
}

export const SP_CHAPTERS: ChapterDef[] = [
  { id: "hero", num: 1, total: 8, label: "INTRO", title: "PORTFOLIO" },
  { id: "logos", num: 2, total: 8, label: "LOGOS & MARKS", title: "LOGOS & MARKS" },
  { id: "branding", num: 3, total: 8, label: "BRANDING / VISUAL IDENTITY", title: "BRANDING & IDENTITY" },
  { id: "web", num: 4, total: 8, label: "WEB DESIGN & DEVELOPMENT", title: "WEB BUILDS" },
  { id: "smm", num: 5, total: 8, label: "TECHNOLOGIES & STACK", title: "DEV STACK" },
  { id: "packaging", num: 6, total: 8, label: "CASE STUDY & ARCHITECTURE", title: "DEEP DIVES" },
  { id: "streetwear", num: 7, total: 8, label: "DEVELOPMENT PLAYGROUND", title: "PLAYGROUND" },
  { id: "outro", num: 8, total: 8, label: "CONTACT", title: "LET'S TALK" },
];

export function Header({ activeIndex = 0 }: { activeIndex?: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastScrollY.current && currentY > 100);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const lenis = window.__lenis;
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollToChapter = (index: number) => {
    setMenuOpen(false);
    const targetId = `section-${SP_CHAPTERS[index].id}`;
    setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: 0, duration: 1.2 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 200);
  };

  const curr = SP_CHAPTERS[activeIndex] || SP_CHAPTERS[0];

  return (
    <header>
      <nav
        aria-label="Chapters"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: "var(--z-nav)",
          padding: "1.25rem clamp(1.5rem, 4vw, 4rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transform: hidden && !menuOpen ? "translateY(-100%)" : "translateY(0)",
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s",
          backgroundColor: menuOpen ? "transparent" : "rgba(17, 17, 17, 0.85)",
          backdropFilter: menuOpen ? "none" : "blur(12px)",
          borderBottom: menuOpen ? "none" : "1px solid var(--border)",
        }}
      >
        {/* Brand Link */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            scrollToChapter(0);
          }}
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 900,
            fontSize: "0.85rem",
            letterSpacing: "0.1em",
            color: "var(--text)",
            cursor: "pointer",
          }}
          data-cursor="TOP"
        >
          {personal.name.toUpperCase()} <span style={{ color: "var(--accent)" }}>✦</span>
        </a>

        {/* Current Chapter Indicator */}
        <div
          style={{
            fontFamily: "var(--font-meta)",
            fontSize: "0.7rem",
            letterSpacing: "0.12em",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            overflow: "hidden",
            height: "1.2em",
          }}
        >
          <div key={curr.num} style={{ animation: "slideUp 0.4s ease forwards" }}>
            <span style={{ color: "var(--accent)" }}>{String(curr.num).padStart(2, "0")}</span>
            {" / "}
            {String(curr.total).padStart(2, "0")} — {curr.label}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              color: menuOpen ? "var(--accent)" : "var(--text)",
              textTransform: "uppercase",
              background: "none",
              border: "none",
              cursor: "pointer",
              transition: "color 0.2s",
            }}
            data-cursor="MENU"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>

          <a
            href="#section-outro"
            className="sticker sticker--accent"
            style={{
              fontSize: "0.68rem",
              padding: "0.3rem 0.75rem",
            }}
            onClick={(e) => {
              e.preventDefault();
              scrollToChapter(SP_CHAPTERS.length - 1);
            }}
            data-cursor="TALK"
          >
            LET&apos;S TALK
          </a>
        </div>
      </nav>

      {/* Fullscreen Minimal Chapter Menu Overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99,
            backgroundColor: "rgba(17, 17, 17, 0.98)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            padding: "5.5rem clamp(1.5rem, 5vw, 6rem) 2.5rem",
            overflow: "hidden",
            animation: "wipeDown 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
        >
          <div style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontFamily: "var(--font-meta)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            CHAPTER DIRECTORY
          </div>
          {SP_CHAPTERS.map((ch, idx) => (
            <a
              key={ch.id}
              href={`#section-${ch.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToChapter(idx);
              }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: `clamp(1.75rem, min(6.5vw, calc((100svh - 11rem) / ${SP_CHAPTERS.length})), 5.5rem)`,
                color: activeIndex === idx ? "var(--accent)" : "var(--text)",
                textTransform: "uppercase",
                textAlign: "left",
                whiteSpace: "nowrap",
                lineHeight: 1.05,
                cursor: "pointer",
                transition: "color 0.2s, transform 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "1.25rem",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--accent)";
                e.currentTarget.style.transform = "translateX(14px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = activeIndex === idx ? "var(--accent)" : "var(--text)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
              data-cursor="NAV"
            >
              <span
                style={{
                  fontFamily: "var(--font-meta)",
                  fontSize: "clamp(0.65rem, 1vw, 0.95rem)",
                  letterSpacing: "0.1em",
                  color: "var(--text-muted)",
                }}
              >
                {String(ch.num).padStart(2, "0")}
              </span>
              {ch.label}
              {activeIndex === idx && (
                <span style={{ color: "var(--accent)", fontSize: "0.7em" }}>✦</span>
              )}
            </a>
          ))}

          <div
            style={{
              marginTop: "auto",
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              paddingTop: "1.5rem",
              borderTop: "1px solid var(--border)",
              color: "var(--text-muted)",
              fontFamily: "var(--font-meta)",
              fontSize: "0.75rem",
            }}
          >
            
            <span>AVAILABLE FOR OPPORTUNITIES 2026</span>
          </div>
        </div>
      )}
    </header>
  );
}
