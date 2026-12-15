import type {Metadata}from "next";
import Link from "next/link";
import {notFound}from "next/navigation";
import{ArrowLeft,ArrowUpRight,CheckCircle2}from "lucide-react";
import{projects}from "@/data/portfolio";
import{ProjectVisual}from "@/components/ui/ProjectVisual";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const project=projects.find(item=>item.slug===slug);
  return project?{title:project.title,description:project.summary}:{title:"Project not found"};
}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const project=projects.find(item=>item.slug===slug);if(!project)notFound();
  return <main id="main-content" className="case-page"><div className="shell">
    <Link href="/#projects" className="text-link back-link"><ArrowLeft size={19}/> All projects</Link>
    <div className="case-header"><div className="eyebrow"><span/>{project.category}</div><h1>{project.title}<span>.</span></h1><h2>{project.subtitle}</h2><p>{project.summary}</p><div className="tag-list">{project.stack.map(t=><span key={t} className="tag">{t}</span>)}</div></div>
    <div className="case-visual"><ProjectVisual mode={project.visual}/></div>
    <div className="case-details"><div><h2>What was built</h2><p>{project.notes}</p></div><ul>{project.highlights.map(h=><li key={h}><CheckCircle2 size={21}/>{h}</li>)}</ul></div>
    <Link className="button button-primary" href={project.demoHref}>{project.demoLabel}<ArrowUpRight size={19}/></Link>
  </div></main>;
}
