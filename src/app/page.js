import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiKey, FiLock, FiShield, FiMapPin, FiClock, FiHome, FiGrid } from "react-icons/fi";
import technician from "@/images/about_b.jpg";
import keyPhoto from "@/images/f.jpg";
import smartPhoto from "@/images/d.jpg";
import accessPhoto from "@/images/b.jpg";
import doorPhoto from "@/images/hero.jpg";
import styles from "@/components/editorial/editorial.module.css";
import { ButtonLink, CallButton, ContactBand, FAQ, JsonLd, SectionHeading, faqSchema } from "@/components/editorial/Editorial";
import { homeFaq, pageMetadata } from "@/constants/guides";

export const metadata = pageMetadata(
  "Locksmith, Lock Replacement & Access Control in NY & NJ",
  "Request locksmith service, lock changes, smart locks and magnetic or electric access control. Explore current offer inquiries, local door-company recommendations and retail hardware prices.",
  "/"
);

const offers = [
  { title: "Lock change & rekeying", label: "Ask about multi-lock offers", photo: keyPhoto, alt: "Keys for an entry door", body: "Moved into a new home or need to change who has access? Ask about options for multiple locks in one visit.", href: "/services/change-locks" },
  { title: "Smart & electronic locks", label: "Ask about upgrade offers", photo: smartPhoto, alt: "Electronic keypad on a wood entry door", body: "Compare keypad and connected lock options for your existing door, with hardware and labor quoted separately.", href: "/services/access-control#smart-locks" },
  { title: "Magnetic & electric locks", label: "Ask about project pricing", photo: accessPhoto, alt: "Electronic access keypad at a building entrance", body: "Planning secure entry for an office, store or managed property? Discuss magnetic locks, electric strikes and access control.", href: "/services/access-control#commercial" },
];

const services = [
  { title: "Emergency locksmith", body: "For urgent home or business lock problems, call to confirm a service window and fees.", href: "/services/emergency-locksmith", Icon: FiKey },
  { title: "Locks & deadbolts", body: "Repair, replacement and rekeying options for residential and commercial doors.", href: "/services/lock-service", Icon: FiLock },
  { title: "Door repair", body: "Troubleshoot doors that stick, fail to latch or do not close properly.", href: "/services/door-repair", Icon: FiHome },
  { title: "Access control", body: "Discuss keyless access and commercial magnetic or electric door hardware.", href: "/services/access-control", Icon: FiGrid },
];

export default function Home() {
  return <main id="main-content" className={styles.shell}>
    <JsonLd data={faqSchema(homeFaq)}/>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Locksmith & access solutions · NY / NJ</p>
        <h1>Secure your space. Open the right doors.</h1>
        <p className={styles.lead}>From everyday locks and emergency lockouts to smart entry and commercial access control, Papi Locksmith helps you find the right solution for your property.</p>
        <div className={styles.actions}><CallButton/><ButtonLink href="/contact" secondary>Request a quote</ButtonLink></div>
      </div>
      <div className={styles.heroPhoto}><Image src={technician} alt="Technician working on hardware at an exterior door" fill priority sizes="(max-width: 760px) 100vw, 52vw"/><span className={styles.heroPhotoNote}>Residential & commercial lock solutions</span></div>
    </section>
    <div className={styles.quickStrip}><div className={`${styles.wrap} ${styles.quickInner}`}>
      <div className={styles.quickItem}><FiClock aria-hidden="true"/> Emergency requests</div>
      <div className={styles.quickItem}><FiMapPin aria-hidden="true"/> New Jersey & New York</div>
      <div className={styles.quickItem}><FiShield aria-hidden="true"/> Security upgrade guidance</div>
    </div></div>
    <div className={styles.wrap}>
      <section className={styles.section} id="offers">
        <SectionHeading eyebrow="Locksmith offers" title="Ask about savings on your next lock upgrade" text="Need several locks changed, keyless entry or a commercial access project? Tell us what you need and ask about available offers."/>
        <div className={styles.grid3}>{offers.map(o => <article className={styles.offer} key={o.title}>
          <div className={styles.offerPhoto}><Image src={o.photo} alt={o.alt} fill sizes="(max-width: 760px) 100vw, 33vw"/></div>
          <div className={styles.offerBody}><span className={styles.label}>{o.label}</span><h3>{o.title}</h3><p>{o.body}</p><Link className={styles.textLink} href={o.href}>Explore options <FiArrowRight aria-hidden="true"/></Link></div>
        </article>)}</div>
        <p className={styles.note}>Offers and availability must be confirmed before booking; no fixed discount or installation price is advertised.</p>
      </section>
      <section className={styles.section}>
        <SectionHeading eyebrow="Our services" title="What can we help you with?" text="Explore our service catalog and basic labor or assessment estimates before requesting a quote."/>
        <div className={styles.grid4}>{services.map(({ title, body, href, Icon }) => <article key={title} className={styles.card}>
          <span className={styles.cardIcon}><Icon aria-hidden="true"/></span><h3>{title}</h3><p>{body}</p><Link className={styles.textLink} href={href}>Learn more <FiArrowRight aria-hidden="true"/></Link>
        </article>)}</div>
        <div className={styles.actions}><ButtonLink href="/services#service-prices" secondary>See all services & pricing estimates</ButtonLink></div>
      </section>
      <section className={styles.section}>
        <div className={styles.featureSplit}>
          <div className={styles.featureImage}><Image src={doorPhoto} alt="Keys in the lock of an open exterior door" fill sizes="(max-width: 760px) 100vw, 50vw"/></div>
          <div className={styles.featureContent}><p className={styles.eyebrow}>Regional door guide</p><h2>Find the right door company for your project.</h2><p>Explore Papi’s recommendations based on our market survey and working relationships, plus additional door suppliers and garage door repair companies in New Jersey, New York and the Philadelphia area.</p><div className={styles.actions}><ButtonLink href="/door-company-guide">Compare door companies</ButtonLink></div></div>
        </div>
      </section>
      <section className={styles.section}>
        <SectionHeading eyebrow="Shop informed" title="Know the hardware cost before you book" text="The Home Depot carries a wide range of locks, entry doors, patio doors, garage doors and related hardware. Our pricing guide shows dated examples of retail product prices, separate from installation."/>
        <ButtonLink href="/home-depot-prices" secondary>Explore Home Depot price guide</ButtonLink>
      </section>
      <FAQ items={homeFaq}/>
      <ContactBand/>
    </div>
  </main>;
}
