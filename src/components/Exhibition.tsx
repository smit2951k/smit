"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site as s } from "../../content/site";
const id = (n: number) => "chapter-" + (n + 1);
function Artwork({ i = 0 }: { i?: number }) {
  return (
    <Image
      src={"/studio/plate-" + (i % 6) + ".svg"}
      alt=""
      width={640}
      height={480}
    />
  );
}
function Divider({ n }: { n: number }) {
  return (
    <>
      <div aria-hidden="true" className="strips">
        {[0, 1, 2, 3].map((j) => (
          <div key={j}>
            <span>{(s.chapters[n] + "　✦✦✦　").repeat(14)}</span>
          </div>
        ))}
      </div>
      <div className="chapter-heading">
        <small>Chapter 0{n + 1} / 08</small>
        <h2>{s.chapters[n]}</h2>
        <small>
          {s.edition}　✦　{s.year}
        </small>
      </div>
    </>
  );
}
function Intro() {
  const [turn, setTurn] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section id={id(0)} className="ex-intro">
      <div className="ex-grid">
        <div
          className="turntable"
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (e.buttons) setTurn((t) => t + e.movementX);
          }}
        >
          <Image
            src={s.portrait}
            alt="Replaceable metallic studio figure"
            width={280}
            height={660}
            priority
            draggable={false}
            style={{ transform: "rotateY(" + turn + "deg)" }}
          />
          <i>{s.note}</i>
        </div>
        <div className="ex-copy">
          <strong>
            {s.edition}　<small>{s.year}</small>
          </strong>
          <h1 aria-label={s.name.join(" ")}>
            {s.name.map((line) => (
              <span key={line}>
                {[...line].map((l, i) => (
                  <motion.b
                    key={i}
                    aria-hidden
                    initial={false}
                    animate={{ y: reduced ? 0 : ["100%", "0%"] }}
                    transition={{
                      duration: 1,
                      delay: i * 0.02,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {l}
                  </motion.b>
                ))}
              </span>
            ))}
          </h1>
          <div className="ex-tools">
            {s.tools.map((t) => (
              <b key={t}>{t}</b>
            ))}
          </div>
          <p>{s.bio}</p>
          <p>{s.more}</p>
          <small>✦　{s.status}</small>
        </div>
      </div>
      <a className="scroll-cue" href={"#" + id(1)}>
        Discover the collection　↓
      </a>
      <div className="ex-ticker">
        <span>{(s.role + "　✦　" + s.edition + "　✦　").repeat(16)}</span>
      </div>
    </section>
  );
}
function Marks() {
  return (
    <section id={id(1)}>
      <Divider n={1} />
      <div className="mark-grid">
        {s.names.map((t, i) => (
          <article key={t}>
            <b>{["◍", "⌁", "◒", "✳", "◈", "◐", "⌬", "⊚", "✢", "◓", "≋"][i]}</b>
            <small>{t}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
function Board({ title, index }: { title: string; index: number }) {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <article className="board-story">
      <small>
        Study 0{index + 1}　/　{s.edition}
      </small>
      <h3>{title}</h3>
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        aria-label={title + " image board"}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse")
            e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.buttons && e.pointerType === "mouse")
            e.currentTarget.scrollLeft -= e.movementX;
        }}
      >
        {s.gallery.map((v, i) => (
          <figure key={v}>
            <Artwork i={index + i} />
            <figcaption>{v}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}
function Identity() {
  return (
    <section id={id(2)} className="identity">
      <Divider n={2} />
      {s.boards.map((v, i) => (
        <Board key={v} title={v} index={i} />
      ))}
    </section>
  );
}
function Digital() {
  return (
    <section id={id(3)} className="digital">
      <Divider n={3} />
      {s.screens.map((v, i) => (
        <article key={v}>
          <small>0{i + 1} / Digital</small>
          <h3>{v}</h3>
          <div className="browser-art">
            <small>●　●　●</small>
            <Artwork i={i + 1} />
          </div>
        </article>
      ))}
    </section>
  );
}
function Selector({ labels, offset }: { labels: string[]; offset: number }) {
  const [idx, set] = useState(0);
  const light = useRef<HTMLDialogElement>(null);
  return (
    <div className="select-gallery">
      <div className="select-tabs">
        {labels.map((t, i) => (
          <button key={t} aria-pressed={i === idx} onClick={() => set(i)}>
            {t}
          </button>
        ))}
      </div>
      <button
        className="feature-art"
        aria-label={"Enlarge " + labels[idx]}
        onClick={() => light.current?.showModal()}
      >
        <Artwork key={idx} i={idx + offset} />
      </button>
      <dialog ref={light}>
        <button autoFocus onClick={() => light.current?.close()}>
          Close ×
        </button>
        <Artwork i={idx + offset} />
      </dialog>
    </div>
  );
}
function Campaigns() {
  return (
    <section id={id(4)}>
      <Divider n={4} />
      <Selector labels={s.campaigns} offset={0} />
    </section>
  );
}
function Objects() {
  return (
    <section id={id(5)} className="objects">
      <Divider n={5} />
      {s.objects.map((t, i) => (
        <article key={t} className="object-study">
          <h3>{t}</h3>
          <Selector labels={s.gallery} offset={i} />
        </article>
      ))}
    </section>
  );
}
function Editions() {
  return (
    <section id={id(6)} className="editions">
      <Divider n={6} />
      <Selector labels={s.editions} offset={3} />
    </section>
  );
}
function CopyAddress() {
  const [copied, set] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(s.email);
          set(true);
        } catch {
          set(false);
        }
      }}
    >
      {copied ? "Copied" : "Copy address"}
    </button>
  );
}
function Outro() {
  return (
    <section id={id(7)} className="ex-outro">
      <small>08 / 08　✦　{s.chapters[7]}</small>
      <h2>
        {s.closing.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </h2>
      <div className="contact-scene">
        <h3>{s.contact}</h3>
        <a href={"mailto:" + s.email}>{s.email} ↗</a>
        <CopyAddress />
      </div>
      <footer>
        {s.name.join(" ")}　© {s.year}
        <a href={"#" + id(0)}>↑ Top</a>
      </footer>
    </section>
  );
}
export function Exhibition() {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".exhibit>section"),
    );
    let frame = 0;
    function update() {
      frame = 0;
      setActive(
        Math.max(
          0,
          sections.filter(
            (el) => el.getBoundingClientRect().top <= innerHeight * 0.4,
          ).length - 1,
        ),
      );
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="exhibit">
      <div className="ex-loader" aria-hidden>
        {s.name.join(" ")} ✦
      </div>
      <nav className="ex-nav">
        <a href={"#" + id(0)}>{s.name.join(" ")} ✦</a>
        <small>
          0{active + 1} / 08 — {s.chapters[active]}
        </small>
        <div>
          <button onClick={() => menu.current?.showModal()}>{s.menu}</button>
          <a href={"#" + id(7)}>{s.cta}</a>
        </div>
      </nav>
      <dialog ref={menu} className="ex-menu">
        <button onClick={() => menu.current?.close()}>Close ×</button>
        {s.chapters.map((t, i) => (
          <a key={t} href={"#" + id(i)} onClick={() => menu.current?.close()}>
            0{i + 1}　{t}
          </a>
        ))}
      </dialog>
      <Intro />
      <Marks />
      <Identity />
      <Digital />
      <Campaigns />
      <Objects />
      <Editions />
      <Outro />
    </div>
  );
}
