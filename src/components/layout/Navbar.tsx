"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ArrowUpRight, Menu, X, Palette} from "lucide-react";
import {useEffect,useState} from "react";
import {usePreferences} from "./Providers";
import {profile} from "@/data/portfolio";

const links=[["Home","home"],["About","about"],["Skills","skills"],["Work","projects"],["Journey","experience"]];
export function Brand() {
  return <Link className="brand" href="/#home" aria-label="AXIOM home"><span className="brand-mark" aria-hidden="true"><i/><i/></span><span>{profile.brand}<span className="brand-dot">.</span></span></Link>;
}
export function Navbar() {
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState("home");
  const {accent,toggleAccent}=usePreferences();
  useEffect(()=>{
    if(pathname!=="/"){setActive(pathname.startsWith("/projects")?"projects":"");return;}
    const sections=links.map(([,id])=>document.getElementById(id)).filter((x):x is HTMLElement=>Boolean(x));
    const contact=document.getElementById("contact");if(contact)sections.push(contact);
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting);
      if(visible.length)setActive(visible[0].target.id);
    },{rootMargin:"-24% 0px -55% 0px"});
    sections.forEach(s=>observer.observe(s));return()=>observer.disconnect();
  },[pathname]);
  useEffect(()=>setOpen(false),[pathname]);
  useEffect(()=>{
    if(!open)return;
    const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false);};
    window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);
  },[open]);
  const href=(id:string)=>pathname==="/"?"#"+id:"/#"+id;
  return <header className="site-header"><div className="shell nav-shell">
    <Brand/>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,id])=><Link key={id} href={href(id)} className={active===id?"active":""} aria-current={active===id?"location":undefined}>{label}</Link>)}</nav>
    <div className="nav-actions">
      <button className="icon-button theme-button" onClick={toggleAccent} aria-label={`Change accent to ${accent==="violet"?"ice blue":"violet"}`} title="Switch accent theme"><Palette size={18}/></button>
      <Link className="button button-small button-outline desktop-contact" href={href("contact")}>Let's talk <ArrowUpRight size={15}/></Link>
      <button className="icon-button menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
    </div>
  </div>{open&&<nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{[...links,["Contact","contact"]].map(([label,id])=><Link key={id} href={href(id)} onClick={()=>setOpen(false)}>{label}<ArrowUpRight size={16}/></Link>)}</nav>}</header>;
}
