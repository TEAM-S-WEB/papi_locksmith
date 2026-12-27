"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiSearch, FiArrowRight, FiX, FiHome, FiKey, FiLock, FiSmartphone, FiZap, FiShield, FiLogIn, FiTruck, FiGrid, FiBriefcase, FiCamera, FiMapPin } from "react-icons/fi";
import { serviceCatalog, serviceCategories, quoteUrl } from "@/constants/serviceCatalog";
import styles from "./service.module.css";

const catalogGroups = [
  {title:"Emergency lockouts",ids:["home-lockout","car-lockout","business-lockout"]},
  {title:"Home locks & keyless entry",ids:["rekey","deadbolt","smart-lock"]},
  {title:"Commercial access & security",ids:["electric-strike","magnetic-lock","camera"]},
  {title:"Door & garage services",ids:["door-repair","sliding-door","garage-door"]},
];

const icons = {home:FiHome,car:FiTruck,key:FiKey,lock:FiLock,smart:FiSmartphone,bolt:FiZap,shield:FiShield,door:FiLogIn,garage:FiGrid,business:FiBriefcase,camera:FiCamera};

export function QuickQuote(){
  const router=useRouter();
  const [service,setService]=useState("");
  const [zip,setZip]=useState("");
  const selected=serviceCatalog.find(s=>s.id===service);
  function submit(e){
    e.preventDefault();
    if(!selected||!/^\d{5}$/.test(zip))return;
    router.push(quoteUrl(selected,zip));
  }
  return <section className={styles.finder} aria-labelledby="finder-heading">
    <div className={styles.finderIntro}><h2 id="finder-heading">Find your starting estimate</h2><p>Select a service and your ZIP to request a quote.</p></div>
    <form className={styles.finderForm} onSubmit={submit}>
      <div className={styles.finderField}><label htmlFor="quick-service">What do you need?</label><select id="quick-service" value={service} onChange={e=>setService(e.target.value)} required><option value="" disabled>Select a service</option>{serviceCatalog.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></div>
      <div className={styles.finderField}><label htmlFor="quick-zip">Your ZIP code</label><div className={styles.inputIcon}><FiMapPin aria-hidden="true"/><input id="quick-zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} placeholder="e.g. 10001" value={zip} onChange={e=>setZip(e.target.value.replace(/\D/g,"").slice(0,5))} required/></div></div>
      <button type="submit" className={styles.darkButton}>Continue to quote <FiArrowRight aria-hidden="true"/></button>
    </form>
    <p className={styles.finderEstimate} aria-live="polite">{selected?<><strong>${selected.price}</strong> starting estimate · {selected.scope}. Confirm full pricing and local availability.</>:"No commitment. Check the service scope and confirm the final price before booking."}</p>
  </section>;
}

export function ServiceExplorer({priceNote}){
  const [category,setCategory]=useState("all");
  const [query,setQuery]=useState("");
  const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const filtered=serviceCatalog.filter(s=>{
    const group=category==="all"||s.category===category||(category==="business"&&["electric-strike","magnetic-lock"].includes(s.id));
    const haystack=[s.title,s.desc,s.search,s.scope].join(" ").toLowerCase();
    return group&&words.every(w=>haystack.includes(w));
  });
  const groups=catalogGroups.map(g=>({...g,items:g.ids.map(id=>filtered.find(s=>s.id===id)).filter(Boolean)})).filter(g=>g.items.length);
  return <section className={styles.section} id="service-prices" aria-labelledby="prices-heading">
    <div className={styles.sectionHeader}><div><h2 id="prices-heading">Services & pricing</h2><p>Explore 12 straightforward service estimates, each under $250.</p></div><a href="/home-depot-prices" className={styles.inlineLink}>Compare hardware prices <FiArrowRight aria-hidden="true"/></a></div>
    <div className={styles.controls}>
      <div className={styles.filters} role="group" aria-label="Filter services">{serviceCategories.map(c=><button type="button" key={c.id} aria-pressed={category===c.id} className={category===c.id?styles.activeFilter:styles.filter} onClick={()=>setCategory(c.id)}>{c.label}</button>)}</div>
      <div className={styles.search}><FiSearch aria-hidden="true"/><input aria-label="Search services" type="search" placeholder="Search locks, keys, doors…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" aria-label="Clear search" onClick={()=>setQuery("")}><FiX aria-hidden="true"/></button>}</div>
    </div>
    <p className={styles.priceNote}>* {priceNote}</p>
    <p className={styles.count} role="status">{filtered.length} {filtered.length===1?"service":"services"} shown</p>
    <div className={styles.groupGrid} data-single={groups.length===1}>
      {groups.map(group=><section className={styles.serviceGroup} key={group.title} aria-label={group.title}>
        <h3 className={styles.groupHeading}>{group.title}</h3>
        <div className={styles.groupRows}>{group.items.map(s=>{const Icon=icons[s.icon];return <article className={styles.serviceRow} key={s.id}>
          <span className={styles.icon}><Icon aria-hidden="true"/></span>
          <div className={styles.serviceCopy}><h4><Link href={s.href}>{s.title} <FiArrowRight aria-hidden="true"/></Link></h4><p className={styles.scope}>{s.scope}</p><p className={styles.cardDesc}>{s.desc}</p></div>
          <div className={styles.serviceAction}><div className={styles.price}><small>Est. from</small><strong>${s.price}</strong></div><Link href={quoteUrl(s)} className={styles.cardQuote}>Get a quote</Link></div>
        </article>})}</div>
      </section>)}
    </div>
    {filtered.length===0&&<div className={styles.empty}><p>No services match your search.</p><button type="button" className={styles.darkButton} onClick={()=>{setQuery("");setCategory("all");}}>Show all services</button></div>}
  </section>;
}
