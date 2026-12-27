import Link from "next/link";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { recommended, alternatives, guideFaq, UPDATED, SITE_URL, pageMetadata } from "@/constants/guides";
import { Breadcrumb, ButtonLink, CheckList, ContactBand, FAQ, JsonLd, SectionHeading, breadcrumbSchema, faqSchema } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/editorial.module.css";

const path = "/door-company-guide";
const title = "Door Supply & Repair Companies in NJ, NY & Philadelphia";
const description = "Compare Papi Locksmith’s recommended door companies, garage door specialists and major suppliers across New Jersey, New York and the Philadelphia area. Official sources and practical quote advice.";
export const metadata = pageMetadata(title, description, path);

const regions = [
  { title: "New Jersey", text: "Compare Brenton for entry, patio and general door projects, and Literally or Freedom for garage door work. EZ2Fix and local Precision branches provide other options." },
  { title: "New York", text: "For NYC and nearby New York communities, ask Brenton if it covers your exact address. Precision has regional New York branches; verify borough or county coverage." },
  { title: "Philadelphia & surrounding PA", text: "For projects in greater Philadelphia, confirm ZIP coverage with Brenton and compare the appropriate Precision branch or local Overhead Door distributor." },
];

export default function DoorGuide() {
  return <main id="main-content" className={styles.shell}>
    <JsonLd data={breadcrumbSchema("Door company guide", path)}/>
    <JsonLd data={faqSchema(guideFaq)}/>
    <JsonLd data={{ "@context":"https://schema.org", "@type":"Article", headline:title, description, datePublished:"2026-12-26", dateModified:"2026-12-27", author:{ "@type":"Organization",name:"Papi Locksmith",url:SITE_URL }, publisher:{ "@type":"Organization",name:"Papi Locksmith",url:SITE_URL }, mainEntityOfPage:SITE_URL+path, about:[{ "@type":"Thing", name:"Door supply and repair" },{ "@type":"Place", name:"New Jersey" }, { "@type":"Place", name:"New York" }, { "@type":"City",name:"Philadelphia" }] }}/>
    <div className={styles.wrap}>
      <Breadcrumb current="Door company guide"/>
      <header className={styles.pageIntro}>
        <p className={styles.eyebrow}>Papi Locksmith · Regional buyer’s guide</p>
        <h1 className={styles.pageTitle}>{title}</h1>
        <p className={styles.lead}>Need a new entry door, a sliding patio door repair or garage door service? Start with our recommended providers, then compare additional companies and suppliers that fit your project.</p>
        <p className={styles.updated}>Published {UPDATED} · Updated December 27, 2026 · By Papi Locksmith</p>
        <div className={styles.disclosure}><strong>About our recommendations:</strong> Our featured selections reflect Papi Locksmith’s own market survey and working relationships. We work with the featured providers; Brenton is also part of our wider business interests. This is our editorial shortlist, not independent customer ratings or a claim that other companies perform worse. Service details are based on provider websites; verify current availability and credentials directly.</div>
      </header>
      <section className={styles.section}>
        <SectionHeading eyebrow="Our recommendations" title="Papi’s recommended door companies" text="Our preferred order for customers comparing door services. Choose based on the type of work and your ZIP code."/>
        <ol className={styles.providerList} style={{listStyle:"none"}}>{recommended.map((p,i)=><li className={`${styles.provider} ${i===0?styles.featured:""}`} key={p.name}>
          <div className={styles.providerMark} aria-label={`Recommendation ${i+1}`}>{i+1}</div>
          <div><span className={styles.label}>{i===0?"First recommendation":p.category}</span><h3>{p.name}</h3><p className={styles.area}>{p.area}</p><p>{p.description}</p><p><strong>Consider for:</strong> {p.bestFor}</p></div>
          <ButtonLink href={p.url} secondary external related>Provider website</ButtonLink>
        </li>)}</ol>
      </section>
      <section className={styles.section}>
        <SectionHeading title="Other companies and suppliers to compare" text="Additional information for customers who want more estimates, a nearby franchise location or retail product options. These are not ranked by quality."/>
        <div className={styles.grid2}>{alternatives.map(p=><article className={styles.card} key={p.name}><span className={styles.label}>{p.category}</span><h3>{p.name}</h3><p className={styles.area}>{p.area}</p><p>{p.description}</p><a className={styles.textLink} href={p.url} target="_blank" rel="noopener noreferrer">Official website <FiArrowUpRight aria-hidden="true"/></a></article>)}</div>
      </section>
      <section className={styles.section}>
        <SectionHeading title="Choose by service area" text="No single listing guarantees service in every city. Ask the provider to confirm the full address, expected visit window and scope."/>
        <div className={styles.grid3}>{regions.map(r=><article className={styles.card} key={r.title}><h3>{r.title}</h3><p>{r.text}</p></article>)}</div>
      </section>
      <section className={styles.section}>
        <SectionHeading title="Before you hire a door contractor" text="Ask each provider the same questions so you can compare like for like."/>
        <CheckList items={["Do you supply the door, install it, repair it, or arrange work through a contractor?","Can you confirm applicable licensing, registration and insurance for the person or business doing the work?","What is included in the written quote: hardware, labor, removal, delivery and tax?","Are parts and labor covered separately by warranty?","Is an existing-door repair appropriate, or is replacement actually needed?"]}/>
        <div className={styles.actions}><Link href="/home-depot-prices" className={styles.textLink}>Compare retail material prices <FiArrowRight aria-hidden="true"/></Link><Link href="/services/access-control" className={styles.textLink}>Explore lock & access control <FiArrowRight aria-hidden="true"/></Link></div>
      </section>
      <FAQ items={guideFaq}/>
      <ContactBand title="Need help with the lock or access side of your door project?" description="Contact Papi Locksmith for a discussion of lock replacement, keyless access and related hardware."/>
    </div>
  </main>;
}
