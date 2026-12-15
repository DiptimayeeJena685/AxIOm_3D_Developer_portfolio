import {ArrowDown,ArrowDownRight,ArrowUpRight,Code2,Layers3,Orbit} from "lucide-react";
import {profile} from "@/data/portfolio";
import {HeroScene} from "@/components/3d/HeroScene";

export function Hero(){
  return <section id="home" className="hero section">
    <div className="shell hero-layout">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span/> {profile.name?profile.name+" · "+profile.role: "Developer portfolio"}</div>
        <h1>{profile.headlineLead}<br/>{profile.headlineTail} <span>{profile.headlineAccent}</span></h1>
        <p>{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">Explore work <ArrowDownRight size={19}/></a>
          <a href="#contact" className="button button-outline">Get in touch <ArrowUpRight size={18}/></a>
        </div>
        <div className="hero-focus"><div><Code2 size={17}/> Engineering</div><div><Layers3 size={17}/> Interfaces</div><div><Orbit size={17}/> Real-time 3D</div></div>
      </div>
      <HeroScene/>
    </div>
    <div className="shell hero-foot"><a href="#about"><span className="scroll-ring"><ArrowDown size={16}/></span> Scroll to explore</a><span>Next.js · Three.js · TypeScript</span></div>
  </section>;
}
