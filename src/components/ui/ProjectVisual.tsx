import type{Project}from "@/types/portfolio";
import {Activity,Box,Code2,Layers3} from "lucide-react";
export function ProjectVisual({mode}:{mode:Project["visual"]}){
  return <div className={`project-visual art-${mode}`} aria-hidden="true">
    {mode==="portfolio"?<div className="mini-window"><div className="mini-nav"><span>AXIOM.</span><div/><div/><div/></div><div className="mini-content"><div><i/><strong>Building<br/>what’s <em>next.</em></strong><b/><b/><span>Explore work ↗</span></div><div className="mini-knot"><i/><i/><i/></div></div></div>:mode==="orb"?<div className="project-orb"><span/><span/><span/><span className="orb-core"/><span className="orb-particle"/></div>:<div className="kit-display"><div className="kit-top"><span>Interface / system</span><i/><i/><i/></div><div className="kit-grid"><div className="kit-box"><Code2 size={23}/><span>Components</span><i/></div><div className="kit-box"><Activity size={23}/><span>Motion</span><i/></div><div className="kit-box wide"><Layers3 size={18}/><span>Design tokens</span><div className="swatches"><i/><i/><i/><i/></div></div><div className="kit-box wide kit-button"><Box size={18}/><span>Interactive</span></div></div></div>}
  </div>;
}
