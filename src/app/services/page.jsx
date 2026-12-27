import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowDown, FiPhone, FiMapPin, FiCheckCircle, FiShield, FiShoppingBag, FiBookOpen, FiClock } from "react-icons/fi";
import keyPhoto from "@/images/f.jpg";
import smartPhoto from "@/images/d.jpg";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/editorial/Editorial";
import { PHONE_DISPLAY, PHONE_HREF } from "@/constants/contact";
import { SITE_URL, pageMetadata } from "@/constants/guides";
import { serviceCatalog, serviceFaq } from "@/constants/serviceCatalog";
import { QuickQuote, ServiceExplorer } from "./ServiceExplorer";
import styles from "./service.module.css";

const title = "Locksmith Services & Prices in NY and NJ";
const description = "Compare locksmith service estimates from $89 in New Jersey and New York: lockouts, rekeying, lock changes, smart locks, electric and magnetic access control, and door repair.";
export const metadata = pageMetadata(title, description, "/services");

const additional = [
  {name:"Emergency locksmith services",href:"/services/emergency-locksmith"},
  {name:"Find a locksmith near you",href:"/services/locksmith-near-me"},
  {name:"Door services",href:"/services/door"},
  {name:"Door supply & replacement",href:"/services/door-supplier"}
];
const areas = [
  {name:"New Jersey",desc:"For home, business or vehicle lock inquiries in North, Central or South Jersey, call with your town and ZIP to confirm coverage."},
  {name:"New York",desc:"For NYC boroughs and surrounding New York communities, share your specific location to confirm availability and visit terms."}
];
const priceNote = "Planning estimates for the stated basic labor or assessment only, not binding offers. Hardware, travel, after-hours fees, taxes and additional or complex work may cost extra. Confirm the complete quote before booking.";

export default function ServicesPage(){
  return <main id="main-content" className={styles.page}>
    <JsonLd data={breadcrumbSchema("Services","/services")}/>
    <JsonLd data={faqSchema(serviceFaq)}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage","@id":SITE_URL+"/services#page",url:SITE_URL+"/services",name:title,description,isPartOf:{"@id":SITE_URL+"#website"},mainEntity:{"@type":"ItemList",itemListElement:serviceCatalog.map((s,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Service",name:s.title,description:s.desc,url:SITE_URL+s.href,provider:{"@id":SITE_URL+"#organization"},areaServed:[{"@type":"State",name:"New Jersey"},{"@type":"State",name:"New York"}]}}))}}}/>
    <div className={styles.wrap}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}><FiMapPin aria-hidden="true"/> NEW YORK & NEW JERSEY</p>
          <h1>Locksmith services.<br/><span>Clearer prices.</span></h1>
          <p className={styles.intro}>Locked out, changing locks, or planning a smart security upgrade? Find the right service and see a starting estimate before you request a quote.</p>
          <div className={styles.heroActions}><a href={PHONE_HREF} className={styles.limeButton}><FiPhone aria-hidden="true"/> {PHONE_DISPLAY}</a><a href="#service-prices" className={styles.heroLink}>Explore prices <FiArrowDown aria-hidden="true"/></a></div>
          <p className={styles.heroNote}><FiClock aria-hidden="true"/> Urgent request? Call to confirm availability.</p>
        </div>
        <div className={styles.heroVisual}><Image src={keyPhoto} alt="Hand holding house keys in front of an entry door" fill priority sizes="(max-width: 760px) 100vw, 46vw"/><div className={styles.heroPrice}><span>Basic service estimates</span><strong>$89–$249</strong><small>Labor or assessment examples*</small></div></div>
      </section>
      <QuickQuote/>
      <div className={styles.assurance}><span><FiCheckCircle aria-hidden="true"/> Compare scope before booking</span><span><FiShield aria-hidden="true"/> Residential & commercial</span><span><FiMapPin aria-hidden="true"/> Confirm service by ZIP</span></div>
      <ServiceExplorer priceNote={priceNote}/>
      <section className={styles.feature} aria-labelledby="smart-heading">
        <div className={styles.featureImage}><Image src={smartPhoto} alt="Electronic keyless entry lock installed on a wood door" fill sizes="(max-width:760px) 100vw, 40vw"/></div>
        <div className={styles.featureCopy}><p className={styles.sectionLabel}>Security upgrades</p><h2 id="smart-heading">Go keyless.<br/>Stay in control.</h2><p>From a keypad lock for your front door to a magnetic lock or electric strike for commercial access, compare the right technology for your door before buying hardware.</p><div className={styles.featureOptions}><span><strong>$179</strong> Smart lock labor estimate</span><span><strong>$199</strong> Electric strike assessment</span><span><strong>$249</strong> Magnetic lock assessment</span></div><Link href="/services/access-control" className={styles.darkButton}>Explore access control <FiArrowRight aria-hidden="true"/></Link></div>
      </section>
      <section className={styles.section} aria-labelledby="resources">
        <div className={styles.sectionHeader}><div><h2 id="resources">Make an informed decision.</h2><p>Buying hardware or planning a larger door project? Use these resources before you commit.</p></div></div>
        <div className={styles.resourceGrid}><Link className={styles.resource} href="/home-depot-prices"><FiShoppingBag aria-hidden="true"/><div><h3>Home Depot hardware prices</h3><p>Compare example retail prices for locks, doors and related equipment — separately from installation.</p></div><FiArrowRight aria-hidden="true"/></Link><Link className={styles.resource} href="/door-company-guide"><FiBookOpen aria-hidden="true"/><div><h3>Door company recommendations</h3><p>Compare our preferred providers and other suppliers in NJ, NY and the Philadelphia area.</p></div><FiArrowRight aria-hidden="true"/></Link></div>
        <div className={styles.additional}>{additional.map(a=><Link key={a.href} href={a.href}>{a.name} <FiArrowRight aria-hidden="true"/></Link>)}</div>
      </section>
      <section className={styles.section} aria-labelledby="area-heading">
        <div className={styles.sectionHeader}><div><h2 id="area-heading">Locksmith services near you</h2><p>Request help for your exact ZIP code. Availability and response times depend on the location and service.</p></div></div>
        <div className={styles.areaGrid}>{areas.map(a=><article className={styles.areaCard} key={a.name}><FiMapPin aria-hidden="true"/><div><h3>{a.name}</h3><p>{a.desc}</p></div></article>)}</div>
      </section>
      <section className={styles.faqSection} aria-labelledby="faq-heading">
        <div className={styles.faqIntro}><p className={styles.sectionLabel}>Ask Papi Locksmith</p><h2 id="faq-heading">Good questions.<br/>Clear answers.</h2><p>Everything to know before requesting a locksmith or door security quote.</p><a href={PHONE_HREF} className={styles.darkButton}><FiPhone aria-hidden="true"/> Talk to us</a></div>
        <div className={styles.faqList}>{serviceFaq.map(({q,a},i)=><details key={q} open={i===0?true:undefined}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
      </section>
      <section className={styles.bottomCta}><div><h2>Ready to secure your door?</h2><p>Tell us your location, what you need and how urgently. Get a quote before you commit.</p></div><div className={styles.heroActions}><Link href="/contact" className={styles.limeButton}>Request a quote <FiArrowRight aria-hidden="true"/></Link><a href={PHONE_HREF} className={styles.heroLink}><FiPhone aria-hidden="true"/> {PHONE_DISPLAY}</a></div></section>
    </div>
  </main>;
}
