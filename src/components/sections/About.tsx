import {ArrowUpRight,Braces,Boxes,ShieldCheck} from "lucide-react";
import {profile} from "@/data/portfolio";
import {SectionHeading} from "@/components/ui/SectionHeading";

const pillars = [{icon:Braces,title:"Clean architecture",description:"Typed, maintainable components with clear boundaries."},{icon:Boxes,title:"Design in motion",description:"Real-time graphics and interaction with a purpose."},{icon:ShieldCheck,title:"Quality first",description:"Accessibility, responsiveness and honest functionality."}];
export function About(){
  return <section id="about" className="section content-section"><div className="shell">
    <div className="about-layout">
      <div><SectionHeading label="About" title="Thoughtful by design."/><div className="about-statement reveal"><p>{profile.about}</p>{profile.name&&<p>Designed and developed by <strong>{profile.name}</strong>{profile.location?` · ${profile.location}`:""}.</p>}
      {profile.resumeHref?<a className="text-link" href={profile.resumeHref} download>Download résumé <ArrowUpRight size={17}/></a>:<a href="#experience" className="text-link">See the journey <ArrowUpRight size={17}/></a>}</div></div>
      <div className="about-card reveal">
        <div className="terminal-head"><span><i/><i/><i/></span><span>axiom / principles</span></div>
        {pillars.map(({icon:Icon,title,description})=><div className="principle" key={title}><div className="principle-icon"><Icon size={24}/></div><div><h3>{title}</h3><p>{description}</p></div></div>)}
      </div>
    </div>
  </div></section>;
}
