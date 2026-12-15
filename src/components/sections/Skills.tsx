"use client";
import {useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
import {Code2,Atom,CheckCircle2,ArrowUpRight} from "lucide-react";
import {skillGroups} from "@/data/portfolio";
import {SectionHeading} from "@/components/ui/SectionHeading";
import {usePreferences} from "@/components/layout/Providers";
const icons=[Code2,Atom,CheckCircle2];
export function Skills(){
  const [current,setCurrent]=useState(0);
  const {reduced,paused}=usePreferences();
  const noMotion=reduced||paused;
  const group=skillGroups[current];
  const Icon=icons[current];
  return <section className="section content-section skills-section" id="skills"><div className="shell">
    <SectionHeading label="Technical stack" title="Tools for the next dimension." description="Explore the actual technologies powering this portfolio, grouped by their role in the build."/>
    <div className="skills-layout reveal">
      <div className="skill-selector" aria-label="Technology categories">
        {skillGroups.map((g,i)=>{const GroupIcon=icons[i];return <button key={g.name} aria-pressed={current===i} onClick={()=>setCurrent(i)} className={current===i?"selected":""}><span className="skill-icon"><GroupIcon size={23}/></span><span><strong>{g.name}</strong><small>{g.caption}</small></span><ArrowUpRight size={17}/></button>;})}
      </div>
      <div className="skill-panel">
        <div className="skill-orbit" aria-hidden="true"><div className="orbit-line orbit-a"/><div className="orbit-line orbit-b"/><div className="orbit-line orbit-c"/><div className="orbit-center"><Icon size={46}/></div><i className="orbit-dot dot-a"/><i className="orbit-dot dot-b"/><i className="orbit-dot dot-c"/></div>
        <AnimatePresence mode="wait"><motion.div key={group.name} className="skill-details" initial={noMotion?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={noMotion?{opacity:1}:{opacity:0,y:-6}} transition={{duration:noMotion?0:.2}}><p className="mono muted">{group.name}</p><h3>{group.caption}</h3><div className="tag-list">{group.technologies.map(t=><span key={t} className="tag">{t}</span>)}</div></motion.div></AnimatePresence>
      </div>
    </div>
  </div></section>;
}
