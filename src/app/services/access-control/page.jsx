import Image from "next/image";
import access from "@/images/b.jpg";
import smart from "@/images/d.jpg";
import { Breadcrumb, ButtonLink, CheckList, ContactBand, FAQ, JsonLd, SectionHeading, breadcrumbSchema, faqSchema } from "@/components/editorial/Editorial";
import { pageMetadata } from "@/constants/guides";
import styles from "@/components/editorial/editorial.module.css";

const title="Smart Locks, Magnetic Locks & Electric Access Control";
const path="/services/access-control";
const description="Explore keypad and smart locks, electric strikes and electromagnetic locks for home and business doors in New York and New Jersey. Request a project quote.";
export const metadata=pageMetadata(title,description,path);
const faq=[
  {q:"Can a smart lock fit my existing door?",a:"It depends on the existing door preparation, thickness, lock type and condition. Share the lock model and a photo with your installer before ordering."},
  {q:"What types of doors use a magnetic lock or electric strike?",a:"These are commonly considered for controlled access at offices, multi-tenant buildings and commercial entrances. Suitability depends on the door, frame and exit requirements."},
  {q:"How much does an access-control upgrade cost?",a:"The total depends on hardware, door condition, wiring, power, credentials, safety requirements and installation. Ask for an itemized project quote rather than relying on a retail component price."},
];
export default function AccessControl(){
  return <main id="main-content" className={styles.shell}><JsonLd data={breadcrumbSchema("Access control",path)}/><JsonLd data={faqSchema(faq)}/>
    <div className={styles.wrap}><Breadcrumb current="Access control"/>
      <header className={styles.pageIntro}><p className={styles.eyebrow}>NY & NJ · Residential and commercial access</p><h1 className={styles.pageTitle}>{title}</h1><p className={styles.lead}>The right access solution should fit the door, the people using it and the property’s security needs. Discuss hardware choices, compatibility and professional installation before ordering.</p><div className={styles.actions}><ButtonLink href="/contact">Request current offers & pricing</ButtonLink></div></header>
      <section className={styles.section} id="smart-locks"><div className={styles.featureSplit}><div className={styles.featureImage}><Image src={smart} alt="Electronic lock on a wood door" fill sizes="(max-width:760px) 100vw, 50vw"/></div><div className={styles.featureContent}><h2>Smart and electronic door locks</h2><p>Keypad, app-connected and conventional electronic deadbolts can simplify everyday access. Compare compatibility, battery maintenance, access management and warranty.</p><CheckList items={["Homes and apartments with compatible doors","Code-based entry for authorized household members","Lock replacement and hardware upgrade planning"]}/></div></div></section>
      <section className={styles.section} id="commercial"><div className={styles.featureSplit}><div className={styles.featureImage}><Image src={access} alt="Electronic entry keypad at a building entrance" fill sizes="(max-width:760px) 100vw, 50vw"/></div><div className={styles.featureContent}><h2>Magnetic and electric locking systems</h2><p>Electromagnetic locks and electric strikes support controlled entry at appropriate commercial doors. System design requires a qualified professional to evaluate the door, power, access needs and applicable life-safety and exit requirements.</p><CheckList items={["Commercial entrances and managed properties","Access control and electric door hardware","Professional assessment of safe exit and door compatibility"]}/></div></div></section>
      <section className={styles.section}><SectionHeading title="Planning a security upgrade?" text="Ask about current project offers and compare hardware-only retail prices before agreeing to the full installed cost."/><div className={styles.actions}><ButtonLink href="/home-depot-prices" secondary>Compare retail hardware prices</ButtonLink><ButtonLink href="/door-company-guide" secondary>Find door companies</ButtonLink></div></section>
      <FAQ items={faq}/><ContactBand/>
    </div>
  </main>;
}
