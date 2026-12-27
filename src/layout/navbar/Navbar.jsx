"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/images/logo_black.png";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiPhone } from "react-icons/fi";
import { PHONE_DISPLAY, PHONE_HREF } from "@/constants/guides";
import styles from "./navbar.module.css";

const links = [
  ["Home", "/"], ["Services", "/services"], ["Door Company Guide", "/door-company-guide"],
  ["Home Depot Prices", "/home-depot-prices"], ["Blog", "/blogs"], ["Contact", "/contact"],
];

export default function Navbar() {
  const [open,setOpen]=useState(false);
  const path=usePathname();
  const isActive=(href)=>href==="/"?path===href:path===href||path?.startsWith(href+"/");
  return <header className={styles.header}>
    <div className={styles.top}><div className={styles.topInner}><span>Locksmith & access control · NY / NJ</span><a href={PHONE_HREF}><FiPhone aria-hidden="true"/> {PHONE_DISPLAY}</a></div></div>
    <div className={styles.navbar}>
      <Link href="/" aria-label="Papi Locksmith home" className={styles.brand} onClick={()=>setOpen(false)}><Image src={logo} alt="Papi Locksmith" className={styles.brandImage} sizes="(max-width: 400px) 114px, 134px" priority/></Link>
      <button type="button" className={styles.hamburger} onClick={()=>setOpen(v=>!v)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="site-navigation">{open?<FiX/>:<FiMenu/>}</button>
      <nav id="site-navigation" aria-label="Main navigation" className={`${styles.navLinks} ${open?styles.showNavLinks:""}`} onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
        {links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={isActive(href)?"page":undefined} className={`${styles.navLink} ${isActive(href)?styles.active:""}`}>{label}</Link>)}
      </nav>
      <Link href="/contact" className={styles.quote} onClick={()=>setOpen(false)}>Get a quote</Link>
    </div>
  </header>;
}
