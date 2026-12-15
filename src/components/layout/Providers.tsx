"use client";
import {createContext,useContext,useEffect,useState,useMemo} from "react";
import {MotionConfig} from "framer-motion";
type Accent = "violet" | "ice";
type Preferences = {accent:Accent; toggleAccent:()=>void; reduced:boolean; paused:boolean; toggleMotion:()=>void};
const PreferencesContext = createContext<Preferences | null>(null);
export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("Preferences provider missing");
  return ctx;
}
export function Providers({children}:{children:React.ReactNode}) {
  const [accent,setAccent] = useState<Accent>("violet");
  const [reduced,setReduced] = useState(false);
  const [paused,setPaused] = useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const refresh=()=>setReduced(media.matches);
    refresh(); media.addEventListener("change",refresh);
    try {const saved=localStorage.getItem("axiom-accent"); if (saved==="ice"||saved==="violet") setAccent(saved);} catch {}
    return ()=>media.removeEventListener("change",refresh);
  },[]);
  useEffect(()=>{
    document.documentElement.dataset.accent=accent;
    document.documentElement.dataset.motion=reduced||paused?"paused":"active";
  },[accent,reduced,paused]);
  const value=useMemo(()=>({accent,reduced,paused,toggleAccent:()=>{
    const next=accent==="violet"?"ice":"violet";setAccent(next);
    try {localStorage.setItem("axiom-accent",next);}catch{}
  },toggleMotion:()=>setPaused(v=>!v)}),[accent,reduced,paused]);
  return <PreferencesContext.Provider value={value}><MotionConfig reducedMotion={reduced||paused?"always":"user"}>{children}</MotionConfig></PreferencesContext.Provider>;
}
