import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Brand} from "./Navbar";
import {profile,socials} from "@/data/portfolio";
export function Footer(){
  return <footer className="site-footer"><div className="shell footer-inner"><div><Brand/><p>Interactive developer portfolio</p></div><div className="footer-links">{socials.map(s=><a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}<ArrowUpRight size={13}/></a>)}<Link href="/#projects">Work</Link><Link href="/#contact">Contact</Link><Link href="/#home" className="back-top">Back to top ↑</Link></div><small>© {new Date().getFullYear()} {profile.name||profile.brand}.</small></div></footer>;
}
