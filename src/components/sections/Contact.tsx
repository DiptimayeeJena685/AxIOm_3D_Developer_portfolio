"use client";
import {useEffect,useState}from "react";
import {useForm}from "react-hook-form";
import {zodResolver}from "@hookform/resolvers/zod";
import {ArrowUpRight,ArrowRight,Copy,Mail,MapPin}from "lucide-react";
import {contactSchema,formatMessage,type ContactInput}from "@/lib/contact";
import {profile,socials}from "@/data/portfolio";
import {SectionHeading}from "@/components/ui/SectionHeading";
export function Contact(){
  const [enabled,setEnabled]=useState<boolean|null>(null);
  const [feedback,setFeedback]=useState("");
  const [manualCopy,setManualCopy]=useState("");
  const {register,handleSubmit,formState:{errors,isSubmitting},reset}=useForm<ContactInput>({resolver:zodResolver(contactSchema),defaultValues:{name:"",email:"",subject:"",message:"",website:""}});
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/api/contact",{cache:"no-store",signal:controller.signal}).then(r=>r.json()).then(v=>setEnabled(Boolean(v.enabled))).catch(()=>{if(!controller.signal.aborted)setEnabled(false);});
    return()=>controller.abort();
  },[]);
  async function copyMessage(values:ContactInput) {
    const message=formatMessage(values);
    try{await navigator.clipboard.writeText(message);setFeedback("Message copied. No email has been sent.");}
    catch{setManualCopy(message);setFeedback("Select and copy the prepared message below.");}
  }
  const submit=handleSubmit(async(values)=>{
    setFeedback("");setManualCopy("");
    if(!enabled){await copyMessage(values);return;}
    try{
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)});
      const data=await response.json();
      if(!response.ok){setFeedback(data.error||"Unable to deliver. Please retry.");return;}
      setFeedback("Message accepted for email delivery. Thank you!");reset();
    }catch{setFeedback("Unable to connect. Please retry.");}
  });
  return <section id="contact" className="section content-section contact-section"><div className="shell contact-layout">
    <div><SectionHeading label="Contact" title="Let’s create something extraordinary." description="Have an idea, a project, or a conversation in mind? Start here."/>
      {profile.email&&<a className="contact-channel" href={`mailto:${profile.email}`}><Mail size={20}/>{profile.email}<ArrowUpRight size={16}/></a>}{profile.location&&<div className="contact-channel"><MapPin size={20}/>{profile.location}</div>}
      {socials.length>0&&<div className="socials">{socials.map(s=><a href={s.href} key={s.label} target="_blank" rel="noreferrer" className="text-link">{s.label}<ArrowUpRight size={15}/></a>)}</div>}
      <div className="contact-orbit" aria-hidden="true"><i/><i/><i/><span/></div>
    </div>
    <form className="contact-form reveal" onSubmit={submit} noValidate>
      <div className="form-heading"><h3>Start a conversation</h3><p>{enabled===null?"Checking contact availability…":enabled?"Your message will be delivered by email.":"Preview mode · prepare and copy a message."}</p></div>
      <div className="form-row">
        <div className="field"><label htmlFor="name">Your name</label><input id="name" placeholder="Jane Smith" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name?"name-error":undefined} {...register("name")}/>{errors.name&&<small id="name-error">{errors.name.message}</small>}</div>
        <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="jane@example.com" autoComplete="email" maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email?"email-error":undefined} {...register("email")}/>{errors.email&&<small id="email-error">{errors.email.message}</small>}</div>
      </div>
      <div className="field"><label htmlFor="subject">Subject</label><input id="subject" placeholder="What are you working on?" maxLength={100} aria-invalid={!!errors.subject} aria-describedby={errors.subject?"subject-error":undefined} {...register("subject")}/>{errors.subject&&<small id="subject-error">{errors.subject.message}</small>}</div>
      <div className="field"><label htmlFor="message">Your message</label><textarea id="message" placeholder="Tell me a little about your idea…" rows={4} maxLength={2000} aria-invalid={!!errors.message} aria-describedby={errors.message?"message-error":undefined} {...register("message")}/>{errors.message&&<small id="message-error">{errors.message.message}</small>}</div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave blank</label><input id="website" tabIndex={-1} autoComplete="off" {...register("website")}/></div>
      <button className="button button-primary form-submit" disabled={isSubmitting||enabled===null} type="submit">{isSubmitting?"Working…":enabled?"Send message":"Copy message"}{enabled?<ArrowRight size={19}/>:<Copy size={17}/>}</button>
      {feedback&&<p role="status" className="form-status">{feedback}</p>}{manualCopy&&<textarea className="manual-copy" readOnly value={manualCopy} aria-label="Prepared message" rows={5} onFocus={e=>e.target.select()}/>}
    </form>
  </div></section>;
}
