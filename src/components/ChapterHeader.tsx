"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState,useEffect,useRef} from "react";
export function Header(){const path=usePathname();const dialog=useRef<HTMLDialogElement>(null);
const [chapter,setChapter]=useState("01 / 05 — Intro");
useEffect(()=>{if(path!=="/")return;const sections=Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));let frame=0;
function read(){frame=0;const current=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.5).at(-1);setChapter(current?.dataset.chapter||"01 / 05 — Intro")}
function scroll(){if(!frame)frame=requestAnimationFrame(read)}read();addEventListener("scroll",scroll,{passive:true});return ()=>{removeEventListener("scroll",scroll);cancelAnimationFrame(frame)}},[path]);
return <header className="mast"><Link className="mast-brand" href="/">Chauhan Smit ✦</Link><small className="chapter-index">{path==="/"?chapter:path.split("/").filter(Boolean).join(" / ")}</small><div className="mast-actions"><button onClick={()=>dialog.current?.showModal()}>Menu</button><Link href="/contact">Let’s talk</Link></div><dialog ref={dialog} className="chapter-menu" aria-label="Portfolio navigation"><button onClick={()=>dialog.current?.close()}>Close ×</button><nav>{["Home","About","Skills","Projects","Contact"].map((name,i)=><Link key={name} href={i?"/"+name.toLowerCase():"/"} onClick={()=>dialog.current?.close()}><small>0{i+1}</small>{name}<span>↗</span></Link>)}</nav></dialog></header>}