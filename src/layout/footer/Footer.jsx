import Link from "next/link";
import Image from "next/image";
import logo from "@/images/logo.png";
import { FiPhone } from "react-icons/fi";
import { PHONE_DISPLAY, PHONE_HREF } from "@/constants/guides";
import styles from "./footer.module.css";

export default function Footer(){
  return <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.brandColumn}><Link href="/" className={styles.brand}><Image src={logo} alt="Papi Locksmith" className={styles.brandImage} sizes="148px"/></Link><p>Locksmith and access solutions for homes and businesses in New York and New Jersey.</p><a href={PHONE_HREF} className={styles.phone}><FiPhone aria-hidden="true"/> {PHONE_DISPLAY}</a></div>
      <div><h2>Services</h2><Link href="/services/emergency-locksmith">Emergency locksmith</Link><Link href="/services/change-locks">Lock changes & rekeying</Link><Link href="/services/access-control">Magnetic & electric locks</Link><Link href="/services">All services</Link></div>
      <div><h2>Customer resources</h2><Link href="/door-company-guide">Door company guide</Link><Link href="/home-depot-prices">Home Depot prices</Link><Link href="/blogs">Security & door blog</Link><Link href="/#offers">Locksmith offers</Link></div>
      <div><h2>Company</h2><Link href="/about">About Papi</Link><Link href="/contact">Contact</Link><Link href="/privacyPolicy">Privacy policy</Link></div>
    </div>
    <div className={styles.bottom}>© {new Date().getFullYear()} Papi Locksmith. All rights reserved.</div>
  </footer>;
}
