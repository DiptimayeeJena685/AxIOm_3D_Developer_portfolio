"use client";
import {useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {usePreferences} from "@/components/layout/Providers";
export function ScrollMotion(){
  const {reduced,paused}=usePreferences();
  useEffect(()=>{
    if(reduced||paused)return;
    gsap.registerPlugin(ScrollTrigger);
    const context=gsap.context(()=>{
      gsap.utils.toArray<HTMLElement>(".reveal").forEach(el=>{
        gsap.fromTo(el,{opacity:0.2,y:22},{opacity:1,y:0,duration:0.7,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}});
      });
    });
    return()=>context.revert();
  },[reduced,paused]);
  return null;
}
