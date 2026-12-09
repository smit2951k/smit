"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import { site, destination, projects, colors } from "@/data/site";
import { Character } from "./Art";
export function Header() {
  const path = usePathname();
  const {scrollYProgress} = useScroll();
  const dialog = useRef<HTMLDialogElement>(null);
  const links = ["Home", "About", "Skills", "Projects", "Contact"].map(
    (label) => {
      const href = label === "Home" ? "/" : "/" + label.toLowerCase();
      return (
        <Link
          aria-current={
            path === href || (href !== "/" && path.startsWith(href + "/"))
              ? "page"
              : undefined
          }
          key={href}
          href={href}
          onClick={() => dialog.current?.close()}
        >
          {label}
        </Link>
      );
    },
  );
  return (
    <><motion.div aria-hidden="true" className="reading-progress" style={{scaleX:scrollYProgress}}/><header>
      <Link href="/" className="brand">
        <b aria-hidden="true">✳</b> Smit ©2026
      </Link>
      <nav className="desktop">{links}</nav>
      <button className="menu" onClick={() => dialog.current?.showModal()}>
        Menu ☰
      </button>
      <dialog ref={dialog}>
        <button onClick={() => dialog.current?.close()}>Close ×</button>
        <nav>{links}</nav>
      </dialog>
    </header></>
  );
}
export function Transition({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.main
      id="main"
      initial={false}
      animate={{ y: reduced ? 0 : [8, 0] }}
      transition={{ duration: 0.22 }}
    >
      {children}
    </motion.main>
  );
}
export function Reveals() {
  const path = usePathname();
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if(document.querySelector(".word")) gsap.from(".cover-name i", {
        yPercent: 35,
        opacity: 0,
        stagger: 0.065,
        duration: 0.5,
      });
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              const items = entry.target.querySelectorAll(":scope > *");
              gsap.from(items, {
                y: 18,
                opacity: 0.35,
                stagger: 0.08,
                duration: 0.4,
                clearProps: "transform,opacity",
              });
              observer.unobserve(entry.target);
            }
        },
        { threshold: 0.05 },
      );
      document
        .querySelectorAll(".reveal, .heading, .intro, .cta, .flow")
        .forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, [path]);
  return null;
}
export function ProjectIndex() {
  const [filter, set] = useState("All");
  return (
    <>
      <div className="filters">
        {["All", "Cybersecurity", "IoT hardware", "Web apps"].map((f) => (
          <button key={f} aria-pressed={f === filter} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      {projects.map(
        (p, i) =>
          (filter === "All" || p.groups.includes(filter)) && (
            <Link
              key={p.slug}
              className="projectrow"
              href={"/projects/" + p.slug}
            >
              <small>0{i + 1}</small>
              <h2>{p.name}</h2>
              <p>{p.desc}</p>
              <small>{p.tag}</small>
              <Character i={i} fill={"var(--" + colors[i % colors.length] + ")"} />
              <b>↗</b>
            </Link>
          ),
      )}
    </>
  );
}
export function ContactForm() {
  const [status, set] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const to = destination(site.email, true);
        if (!to) {
          set("Email is not configured yet. Your message has not been sent.");
          return;
        }
        window.location.href =
          to +
          "?subject=" +
          encodeURIComponent("Portfolio message from " + data.get("name")) +
          "&body=" +
          encodeURIComponent(data.get("message") + "\n\n" + data.get("email"));
        set("Continue in your email app to send.");
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button>Send message ↗</button>
      <p role="status">{status}</p>
    </form>
  );
}