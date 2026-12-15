import {projects}from "@/data/portfolio";
import {SectionHeading}from "@/components/ui/SectionHeading";
import {ProjectCard}from "@/components/ui/ProjectCard";
export function Projects(){return <section className="section content-section" id="projects"><div className="shell">
  <SectionHeading label="Selected work" title="Work in perspective." description="A featured build and two functional studies from the actual portfolio experience."/>
  <div className="project-grid">{projects.map(project=><ProjectCard key={project.slug} project={project}/>)}</div>
</div></section>;}
