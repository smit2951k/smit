"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { projects, projectScreenshot } from "@/data/site";

export function ProjectIndex() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  return (
    <section
      className="vblock vindex" id="index" aria-label="Project index"
      onPointerLeave={() => setActive(null)}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !preview.current) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const width = preview.current.offsetWidth;
        const height = preview.current.offsetHeight;
        const x = Math.max(0, Math.min(bounds.width - width, event.clientX - bounds.left + 24));
        const y = Math.max(0, Math.min(bounds.height - height, event.clientY - bounds.top - height / 2));
        gsap.to(preview.current, { x, y, duration: 0.28, ease: "power3.out", overwrite: true });
      }}
    >
      <div className="vline"><small>Index</small><small>{projects.length} projects</small></div>
      {projects.map((project, index) => (
        <Link
          className="vrow"
          key={project.slug}
          href={project.url || "/projects/" + project.slug}
          onPointerEnter={(event) => setActive(event.pointerType === "mouse" ? index : null)}
          onPointerLeave={() => setActive(null)}
        >
          <small>{String(index + 1).padStart(2, "0")}</small>
          <b>{project.name}</b><span>{project.stack}</span><span className="vrow-category">{project.tag}</span><i aria-hidden="true">↗</i>
        </Link>
      ))}
      <div className={"vpreview" + (active !== null ? " visible" : "")} ref={preview} aria-hidden="true">
        <div className="vpreview-card">
          {projects.map((project, index) => (
            <Image key={project.slug} src={projectScreenshot(project) || "/studio/plate-" + index + ".svg"} width={640} height={480} alt="" hidden={active !== index} />
          ))}
        </div>
      </div>
    </section>
  );
}


