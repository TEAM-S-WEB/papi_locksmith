"use client";
import { useEffect, useRef, useState } from "react";
import { contactOptions, serviceCatalog } from "@/constants/serviceCatalog";
import { SendingDetails } from "@/services/contact.service";
import { PHONE_DISPLAY, PHONE_HREF } from "@/constants/guides";
import styles from "./contactpage.module.css";

export default function ContactPage(){
  const formRef=useRef(null);
  const [status,setStatus]=useState("idle");
  const [message,setMessage]=useState("");
  useEffect(()=>{
    const params=new URLSearchParams(window.location.search);
    const form=formRef.current;
    if(!form)return;
    const service=params.get("service");
    const zip=params.get("zip");
    const topic=serviceCatalog.find(s=>s.id===params.get("topic")&&s.contact===service);
    if(contactOptions.includes(service))form.elements.namedItem("service").value=service;
    if(zip&&/^\d{5}$/.test(zip))form.elements.namedItem("zip").value=zip;
    if(topic)form.elements.namedItem("message").value=`I would like a quote for ${topic.title.toLowerCase()}.\n`;
  },[]);
  async function handleSubmit(e){
    e.preventDefault();
    if(status==="sending")return;
    const form=e.currentTarget;
    const values=new FormData(form);
    const data={
      name: String(values.get("name")||"").trim(),
      phone: String(values.get("phone")||"").trim(),
      email: String(values.get("email")||"").trim(),
      subject:"contact",
      message: `Service: ${values.get("service")}\nZIP: ${values.get("zip")}\n${String(values.get("message")||"").trim()}`,
    };
    setStatus("sending");setMessage("");
    try{
      const result=await SendingDetails(data);
      if(!result || result.success===false || result.error)throw new Error("Unsuccessful response");
      form.reset();setStatus("success");setMessage("Your request has been submitted. Thank you for contacting Papi Locksmith.");
    }catch{
      setStatus("error");setMessage("We couldn’t send your message. Your details are still here. Please try again or call us.");
    }
  }
  return <main className={styles.container}>
    <div className={styles.intro}><p className={styles.eyebrow}>Contact Papi Locksmith</p><h1 className={styles.heading}>Tell us what you need.</h1><p className={styles.description}>Request a quote for a lock, door or security upgrade. For an urgent request, call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.</p></div>
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit} aria-busy={status==="sending"}>
      <div className={styles.field}><label className={styles.label} htmlFor="name">Full name</label><input className={styles.input} id="name" name="name" autoComplete="name" required maxLength={120}/></div>
      <div className={styles.field}><label className={styles.label} htmlFor="phone">Phone number</label><input className={styles.input} id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30}/></div>
      <div className={styles.field}><label className={styles.label} htmlFor="email">Email</label><input className={styles.input} id="email" name="email" type="email" autoComplete="email" required maxLength={254}/></div>
      <div className={styles.field}><label className={styles.label} htmlFor="zip">ZIP code</label><input className={styles.input} id="zip" name="zip" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} required/></div>
      <div className={styles.fieldFull}><label className={styles.label} htmlFor="service">Service needed</label><select id="service" name="service" className={styles.input} required defaultValue=""><option value="" disabled>Select a service</option>{contactOptions.map(option=><option key={option}>{option}</option>)}</select></div>
      <div className={styles.fieldFull}><label className={styles.label} htmlFor="message">Project details</label><textarea className={styles.textarea} id="message" name="message" placeholder="Tell us about the door, lock or product model, and whether this is urgent." required maxLength={3000}/></div>
      <div className={styles.fieldFull}><button className={styles.button} disabled={status==="sending"} type="submit">{status==="sending"?"Sending…":"Send quote request"}</button><p role="status" className={status==="error"?styles.error:styles.success}>{message}</p><p className={styles.privacy}>By submitting you are asking Papi Locksmith to contact you about this request. <a href="/privacyPolicy">Privacy policy</a>.</p></div>
    </form>
  </main>;
}
