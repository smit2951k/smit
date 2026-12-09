"use client";
import {useEffect,useRef,useState,type CSSProperties} from "react";
import {useHomepageMotion} from "./useHomepageMotion";
import { HangingCard } from "./Art";

import { PortfolioPointer } from "./PortfolioPointer";
import { SkillPanels } from "./SkillPanels";
import { PoolBreak } from "./PoolBreak";
import Link from "next/link";
import { ProjectIndex } from "./VesperIndex";
import Image from "next/image";
import {projects,site,liveProfile,projectScreenshot} from "@/data/site";

import "./vesper.css";
const themes=[["Paper","#f3efe7","#e9e3d8","#15130f","#6e675c","#ff5b2e"],["Sand","#efe9dd","#e3dbcb","#1a1813","#6b6455","#2747ff"],["Mint","#eef2ec","#dfe7dc","#121712","#5d6a5c","#0d8a5a"],["Ink","#0e0e0c","#191916","#f1ede4","#8f8a80","#d4ff3a"],["Night","#0c0b12","#17151f","#eeebf7","#8d88a0","#a78bfa"],["Noir","#0d0b0b","#1a1616","#f4ecea","#94888a","#ff3b3b"]];
function Badge(){return <a href="#work" className="vbadge" aria-label="Scroll to selected work"><svg viewBox="0 0 100 100" aria-hidden><defs><path id="circle-type" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"/></defs><text><textPath href="#circle-type" textLength="225">SELECTED WORK · SELECTED WORK · </textPath></text></svg><b>↓</b></a>}
function Tunnel(){const ref=useRef<HTMLElement>(null);const [active,set]=useState(0);useEffect(()=>{const el=ref.current!;const cards=Array.from(el.querySelectorAll<HTMLElement>(".vc"));const frames = el.querySelectorAll<HTMLElement>(".vframe");let raf=0;let progress=-1;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");function draw(){raf=0;if(reduced.matches){progress=-1;return}const target=Math.max(0,Math.min(projects.length,-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight||1)*projects.length));progress=progress<0||Math.abs(target-progress)<.004?target:progress+(target-progress)*.17;const p=progress;if(p!==target)scroll();set(Math.min(projects.length-1,Math.round(p)));frames.forEach((frame,index)=>{const depth=index*290-(p*240)%290;frame.style.transform="translate(-50%, -50%) translateZ("+(-depth)+"px)";frame.style.opacity=String(Math.max(0,Math.min(0.85,(1-depth/1850)*0.75,(depth+75)/180))*Math.max(0,Math.min(1,(p-2)*2)));});cards.forEach((c,i)=>{const d=i-p;const z=-d*950;const x=(i%2?1:-1)*Math.min(innerWidth*.16,260);c.style.transform="translate(-50%,-50%) translate3d("+x+"px,"+(Math.sin(d*.8)*34)+"px,"+z+"px) rotateY("+(i%2?-8:8)+"deg)";c.style.opacity=String(Math.max(0,Math.min(1,1+d*1.9)));c.style.pointerEvents=Math.abs(d)<.65?"auto":"none"})}function scroll(){if(!raf)raf=requestAnimationFrame(draw)}draw();addEventListener("scroll",scroll,{passive:true});addEventListener("resize",scroll);return()=>{removeEventListener("scroll",scroll);removeEventListener("resize",scroll);cancelAnimationFrame(raf)}},[]);return <section id="work" ref={ref} className="vtunnel" aria-label="Selected work"><div className="vsticky"><div className="vline"><small>Selected work</small><small>0{active+1} / {String(projects.length).padStart(2,"0")}</small></div><div className="vcamera"><div className="vdepth" aria-hidden="true">{Array.from({length:7},(_,index)=><div key={index} className="vframe" />)}</div>{projects.map((p,i)=><Link key={p.slug} className={"vc vc"+i} href={p.url || "/projects/"+p.slug} tabIndex={0} onFocus={()=>{const el=ref.current;if(el&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&i!==active){window.scrollTo(0,window.scrollY+el.getBoundingClientRect().top+i*(el.offsetHeight-innerHeight)/projects.length)}}}><div className="vposter">{projectScreenshot(p)?<Image src={projectScreenshot(p)!} alt={p.name+" website"} fill sizes="(max-width: 700px) 85vw, 52vw"/>:<><small>{p.name}</small><div className="pattern">{Array.from({length:16},(_,j)=><i key={j} style={{opacity:.2+((i+3*j)%9)/11}}/>)}</div></>}</div><strong>{p.name}</strong>{p.tag === "Coming soon" && <small>{p.tag}</small>}</Link>)}</div><div className="vlegend"><h2>{projects[active].name}</h2><small>{projects[active].tag} · {projects[active].stack}</small></div></div></section>}
export function Vesper(){useHomepageMotion();const [theme,setTheme]=useState(0),[note,setNote]=useState(0),[copy,setCopy]=useState("Click to copy");const [,bg,sub,fg,muted,accent]=themes[theme];return <div id="top" className="vesper" style={{"--vb":bg,"--vs":sub,"--vf":fg,"--vm":muted,"--va":accent} as CSSProperties}><PortfolioPointer/><header><a className="vmark" href="#top">CS®</a><div/>{["Work","About","Notes","Contact"].map(t=><a key={t} href={"#"+t.toLowerCase()}>{t}</a>)}</header><section className="vhero"><div className="vlead"><p>I enjoy taking an idea from a rough sketch to a working website, then refining the details that make it easier to use.</p><small>{liveProfile.role}</small></div><h1 aria-label="Chauhan Smit">{["Chauhan","Smit"].map(name=><span className="vname-line" key={name} aria-hidden="true">{Array.from(name).map((letter,index)=><span className="vletter" key={index}>{letter}</span>)}</span>)}</h1><div className="vhero-action"><Badge/><small>01–05 / Project archive</small></div><HangingCard returnOnRelease/></section><Tunnel/><ProjectIndex/><section className="vblock" id="about"><small>About</small><h2 className="vstatement vbio" aria-label={liveProfile.bio}>{liveProfile.bio.split(" ").map((word,i)=><span key={i} className={word === "coding" ? "vbio-accent" : undefined} aria-hidden="true">{word} </span>)}</h2><div className="vservice-layout">
  <h2 className="vservices-title">What I do</h2>
  <div className="vservices">
    {[
      ["Storefronts", "I build online storefronts that make it easy to browse collections and compare products on any screen."],
      ["Menus & reservations", "For Aroma Cafe, I brought the menu, QR table ordering, and reservations together in one website."],
      ["Student software", "I am working on a Student ERP System to bring academic and administrative information into one place."],
      ["Motion & interaction", "I use motion to guide people through a page, from scroll-driven project previews to small details that respond to the pointer."],
    ].map(([title, description], index) => (
      <article key={title}><div className="vservice-content">
        <small>{String(index + 1).padStart(2, "0")}</small>
        <h3>{title}</h3><p>{description}</p>
      </div></article>
    ))}
  </div>
</div></section><SkillPanels/><div className="vtape" aria-label="React, Next.js, Python, ESP32, MQTT, Firebase">
  <div className="vtape-track" aria-hidden="true">
    {[0, 1].map(copy => <div className="vtape-set" key={copy}>
      {["React", "Next.js", "Python", "ESP32", "MQTT", "Firebase"].map(label =>
        <div className="vtape-item" key={label}>{label}<i /></div>
      )}
    </div>)}
  </div>
</div><section className="vblock" id="notes" aria-label="Project notes"><div className="vline"><small>Project notes</small><small>{note+1} / 3</small></div><h2 className="vstatement vnote" key={note}>{projects[note].desc}</h2><small>{projects[note].name}</small><div className="vdots">{[0,1,2].map(i=><button key={i} aria-label={"Project note "+(i+1)} aria-pressed={note===i} onClick={()=>setNote(i)}>●</button>)}</div></section><PoolBreak/><footer id="contact"><div className="vcontact-panel"><small>Contact</small><h2>Let’s build<br/>something good.</h2><button onClick={async()=>{try{await navigator.clipboard.writeText(site.email);setCopy("Copied")}catch{setCopy("Select the address to copy")}}}>{site.email}<span aria-hidden="true">↗</span></button> <small role="status">{copy}</small><div className="vline"><div><a href={site.github}>GitHub ↗</a>　<a href={site.instagram}>Instagram ↗</a>　<a href={site.linkedin}>LinkedIn ↗</a></div><small>© 2026 Chauhan Smit</small></div></div></footer><div className="vthemes" aria-label="Color theme">{themes.map(([t,b,,,,a],i)=><button key={t} aria-label={t} aria-pressed={i===theme} title={t} style={{background:"linear-gradient(135deg,"+b+" 50%,"+a+" 50%)"}} onClick={()=>setTheme(i)}/>)}</div></div>}

















