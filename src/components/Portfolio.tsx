"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import { motion, useReducedMotion } from "framer-motion";
import { projects, courses } from "@/data/site";
import { personal, technologies } from "@/data/portfolio";
import "./folio.css";
const chapters = [
  "Introduction",
  "About me",
  "Skills & expertise",
  "Selected projects",
  "Project case studies",
  "Experience & education",
  "Creative experiments",
  "Contact",
];
const ids = [
  "intro",
  "about",
  "skills",
  "work",
  "cases",
  "education",
  "lab",
  "contact",
];
function Heading({ n }: { n: number }) {
  return (
    <>
      <small>0{n + 1} / 08</small>
      <h2>
        <span>{chapters[n]}</span>
      </h2>
    </>
  );
}
function Marquee({text,reverse=false}:{text:string;reverse?:boolean}){
  const [paused,setPaused]=useState(false);
  return <div className={"folio-band"+(reverse?" reverse":"")}><span className="sr-only">{text}</span><div className="band-window" aria-hidden><div className="band-track" style={{animationPlayState:paused?"paused":"running"}}>{[0,1].map(n=><span key={n}>{(text+"　✦　").repeat(5)}</span>)}</div></div><button aria-label={paused?"Play marquee":"Pause marquee"} onClick={()=>setPaused(!paused)}>{paused?"▷":"Ⅱ"}</button></div>
}
const palettes=[["#f5ceb5","#a33218"],["#b8b6ea","#242044"],["#bdd9c7","#24372a"],["#ffc4d9","#933149"],["#ece3c9","#45402b"],["#bbccd6","#1d3c50"]];
function Inquiry(){
 const [status,setStatus]=useState(""),[busy,setBusy]=useState(false);
 return <form className="inquiry" onSubmit={async e=>{e.preventDefault();const form=e.currentTarget;setBusy(true);try{const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!res.ok)throw Error();setStatus("Message sent.");form.reset()}catch{setStatus("Email delivery is unavailable. Use the Email Smit link below.")}finally{setBusy(false)}}}><label>Your name<input required name="name" autoComplete="name" maxLength={100}/></label><label>Email address<input required name="email" type="email" autoComplete="email"/></label><label>What are you building?<textarea required name="message" rows={3} maxLength={4000}/></label><button disabled={busy}>{busy?"Sending…":"Send enquiry ↗"}</button><p role="status">{status}</p></form>
}
export function Portfolio() {
  const [copyStatus,setCopyStatus]=useState("");
  const root = useRef<HTMLDivElement>(null),
    menu = useRef<HTMLDialogElement>(null),
    rail = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0),
    [chapter, setChapter] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const sections = Array.from(root.current!.querySelectorAll("section"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting)
            setChapter(sections.findIndex((section) => section === e.target));
      },
      { rootMargin: "-20% 0px -55%" },
    );
    sections.forEach((el) => observer.observe(el));
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      sections.forEach((el) => {
        const title = el.querySelector("h2 span");
        if (title)
          gsap.from(title, {
            yPercent: 95,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: title, start: "top 96%", once: true },
          });
      });
      gsap.to(".coil", {
        yPercent: 14,
        rotation: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#intro",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".work-art", {
        clipPath: "inset(0 0 12% 0)",
        duration: 0.8,
        scrollTrigger: { trigger: "#work", start: "top 65%", once: true },
      });
    });
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, []);
  return (
    <div className="sf" ref={root}>
      <nav>
        <a href="#intro">
          SMIT<span>✳</span>
        </a>
        <small>
          0{chapter + 1} / 08　{chapters[chapter]}
        </small>
        <button onClick={() => menu.current?.showModal()}>Index ☰</button>
        <i style={{ scale: (chapter + 1) / 8 + " 1" }} />
      </nav>
      <dialog ref={menu}>
        <button onClick={() => menu.current?.close()}>Close ×</button>
        {chapters.map((s, i) => (
          <a key={s} href={"#" + ids[i]} onClick={() => menu.current?.close()}>
            0{i + 1}　{s}
          </a>
        ))}
      </dialog>
      <section id="intro">
        <small>Independent developer</small>
        <h1 aria-label="Chauhan Smit">
          {["Chauhan", "Smit"].map((s, i) => (
            <span key={s}>
              <motion.b
                initial={false}
                animate={{ y: reduced ? 0 : ["90%", "0%"] }}
                transition={{
                  duration: 0.85,
                  delay: i * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {s}
              </motion.b>
            </span>
          ))}
        </h1>
        <Image
          className="coil"
          priority
          src="/studio/coil.svg"
          width={600}
          height={530}
          alt="An interlocking coil of polished metal ribs"
        />
        <div className="cover-foot">
          <p>
            Cybersecurity tools, connected hardware
            <br />
            and full-stack websites.
          </p>
          <a href="#work"><strong className="outline-word">Portfolio</strong>Scroll to enter the work ↓</a>
        </div>
      </section>
      <Marquee text="Cybersecurity　✦　Connected hardware　✦　Full-stack web"/><Marquee text="Selected work" reverse/><section id="about">
        <Heading n={1} />
        <p className="statement">
          I’m an IT diploma student and freelance developer. My work moves
          between the browser and the workbench.
        </p>
        <p>
          I build websites for clients and explore
          privacy-first analysis and ESP32 hardware.
        </p>
      </section>
      <section id="skills">
        <Heading n={2} />
        {Object.entries(technologies).map(([k, v]) => (
          <div className="ledger" key={k}>
            <b>{k}</b>
            <p>{v.join("　/　")}</p>
          </div>
        ))}
      </section>
      <section id="work">
        <Heading n={3} />
        <div className="rail-controls">
          {[-1, 1].map((d) => (
            <button
              key={d}
              aria-label={d < 0 ? "Previous project" : "Next project"}
              onClick={() =>
                rail.current?.scrollBy({
                  left: d * (rail.current.firstElementChild!.clientWidth + 20),
                  behavior: reduced ? "instant" : "smooth",
                })
              }
            >
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
        <div
          ref={rail}
          className="sf-rail"
          tabIndex={0}
          onPointerDown={(e) => {
            if (
              e.pointerType === "mouse" &&
              !(e.target as Element).closest("a")
            )
              e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.scrollLeft -= e.movementX;
          }}
        >
          {projects.map((p, i) => (
            <article key={p.slug}>
              <div className="work-art">
                <Image
                  draggable={false}
                  src={"/studio/plate-" + i + ".svg"}
                  alt=""
                  width={640}
                  height={480}
                />
                <b>{p.name}</b>
              </div>
              <div className="board-caption"><small>0{i+1} / 06　{p.tag}</small><div className="swatches" aria-label="Board artwork palette">{palettes[i].map(color=><span key={color} title={color} style={{background:color}} />)}</div></div><small className="type-credit">Anton / Archivo</small>
              <p>{p.desc}</p>
              {p.url && <a href={p.url}>Visit project ↗</a>}
            </article>
          ))}
        </div>
      </section>
      <section id="cases">
        <Heading n={4} />
        {[projects[0], projects[2]].map((p,i) => (
          <article className="study" key={p.slug}>
            <figure className="case-visual"><Image src={"/studio/plate-"+(i*2)+".svg"} width={640} height={480} alt=""/><figcaption>Study 0{i+1}　/　{p.tag}</figcaption></figure><h3>{p.name}</h3>
            <p>{p.desc}</p>
            <small>{p.flow.join(" → ")}</small><ul className="feature-list">{p.caps.map(c=><li key={c}>{c}</li>)}</ul><div className="tech-tags">{p.stack.split(" / ").map(t=><span key={t}>{t}</span>)}</div>
          </article>
        ))}
      </section>
      <section id="education">
        <Heading n={5} />
        <div className="ledger">
          <b>Education</b>
          <p>Diploma in Information Technology</p>
        </div>
        <div className="ledger">
          <b>Coursework</b>
          <p>{courses.join(" · ")}</p>
        </div>
        <div className="ledger">
          <b>Internship report</b>
          <p>MultiThreat — browser-local threat analysis.</p>
        </div>
      </section>
      <section id="lab">
        <Heading n={6} />
        <div className="lab-grid">
          <Image
            src="/studio/coil.svg"
            alt="Metal coil orientation study"
            width={400}
            height={350}
            style={{ transform: "rotate(" + turn + "deg)" }}
          />
          <label>
            Coil orientation　{turn}°
            <input
              type="range"
              min="-180"
              max="180"
              value={turn}
              onChange={(e) => setTurn(Number(e.target.value))}
            />
          </label>
        </div>
      </section>
      <Marquee text={personal.availableText} reverse/><section id="contact">
        <Heading n={7} /><Inquiry/>
        <h3>
          Have a project
          <br />
          in mind?
        </h3>
        <a
          href={"mailto:" + personal.email}
          onPointerMove={(e) => {
            if (!reduced && e.pointerType === "mouse") {
              const r = e.currentTarget.getBoundingClientRect();
              gsap.to(e.currentTarget, {
                x: (e.clientX - r.left - r.width / 2) * 0.12,
                y: (e.clientY - r.top - r.height / 2) * 0.15,
                duration: 0.2,
              });
            }
          }}
          onPointerLeave={(e) => gsap.to(e.currentTarget, { x: 0, y: 0 })}
        >
          Email Smit ↗
        </a>
        <div className="cover-foot">
          <button onClick={async()=>{try{await navigator.clipboard.writeText(personal.email);setCopyStatus("Email copied")}catch{setCopyStatus(personal.email)}}}>Copy email</button><span role="status">{copyStatus}</span><a href={personal.github}>GitHub ↗</a><a href={personal.linkedin}>LinkedIn ↗</a>
          <a href="#intro">Back to top ↑</a>
        </div>
      </section>
    </div>
  );
}


