"use client";
import {useRef} from "react";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {motion,useMotionValue,useSpring,useTransform} from "framer-motion";
import {ProjectVisual} from "./ProjectVisual";
import {usePreferences} from "@/components/layout/Providers";
import type{Project}from "@/types/portfolio";
export function ProjectCard({project}:{project:Project}){
  const ref=useRef<HTMLDivElement>(null);
  const {reduced,paused}=usePreferences();
  const x=useMotionValue(0),y=useMotionValue(0);
  const rotateX=useSpring(useTransform(y,[-.5,.5],[5,-5]),{stiffness:140,damping:18});
  const rotateY=useSpring(useTransform(x,[-.5,.5],[-6,6]),{stiffness:140,damping:18});
  return <div className="project-outer reveal" ref={ref} onPointerMove={e=>{
    if(reduced||paused||e.pointerType!=="mouse"||!ref.current)return;
    const rect=ref.current.getBoundingClientRect();x.set((e.clientX-rect.left)/rect.width-.5);y.set((e.clientY-rect.top)/rect.height-.5);
  }} onPointerLeave={()=>{x.set(0);y.set(0);}}>
    <motion.article style={reduced||paused?{}:{rotateX,rotateY,transformStyle:"preserve-3d"}} className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-link" aria-label={`Read case study: ${project.title}`}>
        <ProjectVisual mode={project.visual}/>
        <div className="project-info"><div className="project-meta">{project.category}<span className="project-arrow"><ArrowUpRight size={21}/></span></div><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p>{project.summary}</p><div className="tag-list">{project.stack.map(t=><span className="tag" key={t}>{t}</span>)}</div></div>
      </Link>
    </motion.article>
  </div>;
}
