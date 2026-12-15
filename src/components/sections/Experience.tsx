import {BriefcaseBusiness,GraduationCap,Code2}from "lucide-react";
import {timeline}from "@/data/portfolio";
import {SectionHeading}from "@/components/ui/SectionHeading";
const icons={work:BriefcaseBusiness,education:GraduationCap,milestone:Code2};
export function Experience(){return <section className="section content-section journey-section" id="experience"><div className="shell journey-layout">
  <div><SectionHeading label="Journey" title="Always in the making." description="A timeline of projects, professional milestones and education."/>
    {!timeline.some(t=>t.kind==="work"||t.kind==="education")&&<p className="journey-note reveal">Verified professional and education details can be added when available.</p>}
  </div>
  <ol className="timeline">{timeline.map((entry,i)=>{const Icon=icons[entry.kind];return <li key={entry.title+i} className="timeline-item reveal"><span className="timeline-marker"><Icon size={19}/></span><div className="timeline-content"><p className="mono accent">{entry.period}</p><h3>{entry.title}</h3><p className="timeline-org">{entry.organization}</p><p>{entry.description}</p></div></li>;})}</ol>
</div></section>;}
