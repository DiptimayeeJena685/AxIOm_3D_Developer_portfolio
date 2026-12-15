"use client";
import dynamic from "next/dynamic";
import {Component,useCallback,useEffect,useRef,useState,type ReactNode} from "react";
import {Pause,Play,MousePointer2,Orbit,Rotate3D} from "lucide-react";
import {usePreferences} from "@/components/layout/Providers";
import type {GeometryMode} from "./SceneCanvas";

function ArtFallback({mode="knot"}:{mode?:GeometryMode}) {
  return <div className={`art-fallback ${mode}`} aria-hidden="true"><div/><div/><div/><span className="fallback-core"/></div>;
}
const SceneCanvas=dynamic(()=>import("./SceneCanvas"),{ssr:false,loading:()=>null});
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode;onFailure:()=>void},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(){this.props.onFailure();}
  render(){return this.state.failed?this.props.fallback:this.props.children;}
}
export function HeroScene() {
  const {accent,paused,reduced,toggleMotion}=usePreferences();
  const [mode,setMode]=useState<GeometryMode>("knot");
  const [supported,setSupported]=useState<boolean|null>(null);
  const [visible,setVisible]=useState(true);
  const [ready,setReady]=useState(false);
  const markReady=useCallback(()=>setReady(true),[]);
  const markFailed=useCallback(()=>{setReady(false);setSupported(false);},[]);
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const canvas=document.createElement("canvas");
    try {
      const gl=canvas.getContext("webgl2");
      setSupported(Boolean(gl));gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }catch{setSupported(false);}
  },[]);
  useEffect(()=>{
    if(!root.current)return;
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:"100px"});
    observer.observe(root.current);return()=>observer.disconnect();
  },[]);
  const stopped=paused||reduced;
  return <div className="hero-visual" ref={root} data-render-state={supported===false?"fallback":ready?"ready":"loading"}>
    <div className="scene-grid" aria-hidden="true"/>
    <div className="scene-top"><span className="scene-state"><i/>{supported===false?"STATIC VISUAL":ready?"INTERACTIVE OBJECT":"LOADING 3D"}</span><span className="interaction-hint"><MousePointer2 size={14}/>{supported===false?"WebGL unavailable":stopped?"Motion paused":"Drag to explore"}</span></div>
    <div className="scene-area">
      {(!ready||supported===false)&&<ArtFallback mode={mode}/>}
      {supported===true&&<div className="canvas-layer" style={{opacity:ready?1:0}}><SceneBoundary fallback={null} onFailure={markFailed}><SceneCanvas mode={mode} accent={accent==="ice"?"#8fdcff":"#a884ff"} paused={stopped} visible={visible} onReady={markReady} onContextLost={markFailed}/></SceneBoundary></div>}
    </div>
    <div className="scene-bottom">
      <div className="scene-mode" role="group" aria-label="Object geometry">
        <button aria-pressed={mode==="knot"} onClick={()=>setMode("knot")}><Rotate3D size={15}/> Knot</button>
        <button aria-pressed={mode==="orbit"} onClick={()=>setMode("orbit")}><Orbit size={15}/> Orbit</button>
      </div>
      <button className="icon-button play-control" aria-label={reduced?"Motion minimized by system preference":paused?"Resume animations":"Pause animations"} disabled={reduced} onClick={toggleMotion} title={paused?"Resume motion":"Pause motion"}>{stopped?<Play size={17}/>:<Pause size={17}/>}</button>
    </div>

  </div>;
}
