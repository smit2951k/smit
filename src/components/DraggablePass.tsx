"use client";
import {useEffect,useRef} from "react";
import {motion,useMotionValue,useTransform,animate,useReducedMotion} from "framer-motion";

export function DraggablePass({children,returnOnRelease=false}:{children:React.ReactNode;returnOnRelease?:boolean}){
 const anchor=useRef<HTMLDivElement>(null);
 const handle=useRef<HTMLButtonElement>(null);
 const drag=useRef<{id:number;dx:number;dy:number}|null>(null);
 const x=useMotionValue(0), y=useMotionValue(0);
 const width=useMotionValue(200), height=useMotionValue(70);
 const reduced=useReducedMotion();
 const rope=useTransform(()=>{const w=width.get(), h=height.get();return "M "+w*.28+" -8 L "+(w/2+x.get())+" "+(h-7+y.get())+" L "+w*.72+" -8"});
 useEffect(()=>{const el=anchor.current;if(!el)return; const observer=new ResizeObserver(()=>{width.set(el.clientWidth);height.set(el.querySelector("svg")!.clientHeight);x.stop();y.stop();x.set(0);y.set(0)});observer.observe(el);return ()=>observer.disconnect()},[x,y,width,height]);
 function move(nx:number,ny:number){const el=handle.current,hero=anchor.current?.parentElement;if(!el||!hero)return;const card=el.getBoundingClientRect(),area=hero.getBoundingClientRect();x.set(Math.min(area.right-card.right+x.get()-6,Math.max(area.left-card.left+x.get()+6,nx)));y.set(Math.min(area.bottom-card.bottom+y.get()-8,Math.max(area.top-card.top+y.get()+6,ny)))}
 function reset(){for(const value of [x,y]){if(reduced)value.set(0);else animate(value,0,{type:"spring",stiffness:280,damping:25})}}
 return <div ref={anchor} className="hanging interactive-pass"><svg className="rope" aria-hidden="true">{[14,8].map(w=><motion.path key={w} d={rope} strokeWidth={w} stroke={w===14?"#111":"var(--va,var(--accent))"} fill="none" strokeLinejoin="round"/>)}</svg>
 <motion.button ref={handle} type="button" className="pass-handle" data-cursor="Pull" aria-label="Move ID card. Drag or use arrow keys. Double-click or press Enter to reset." style={{x,y}} onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;x.stop();y.stop();drag.current={id:e.pointerId,dx:e.clientX-x.get(),dy:e.clientY-y.get()};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{const p=drag.current;if(p?.id===e.pointerId)move(e.clientX-p.dx,e.clientY-p.dy)}} onLostPointerCapture={()=>{drag.current=null;if(returnOnRelease)reset()}} onDoubleClick={reset} onKeyDown={e=>{const step=e.shiftKey?40:12;const offsets:Record<string,number[]>={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};if(offsets[e.key]){e.preventDefault();move(x.get()+offsets[e.key][0],y.get()+offsets[e.key][1])}else if(e.key==="Enter"||e.key===" "){e.preventDefault();reset()}}}>{children}<span className="grab-hint">✥　Drag ID</span></motion.button></div>
}
