import Link from "next/link";
import { FiArrowUpRight, FiArrowRight, FiCheck, FiPhone } from "react-icons/fi";
import { PHONE_HREF, PHONE_DISPLAY, SITE_URL } from "@/constants/guides";
import styles from "./editorial.module.css";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function breadcrumbSchema(title, path) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: title, item: SITE_URL + path },
  ] };
}

export function faqSchema(faq) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
  })) };
}

export function ButtonLink({ href, children, secondary = false, external = false, related = false }) {
  const className = secondary ? styles.outlineButton : styles.button;
  return external ? <a className={className} href={href} rel={related ? "sponsored noopener noreferrer" : "noopener noreferrer"} target="_blank">{children}<FiArrowUpRight aria-hidden="true"/></a> :
    <Link href={href} className={className}>{children}<FiArrowRight aria-hidden="true"/></Link>;
}

export function CallButton() {
  return <a className={styles.button} href={PHONE_HREF}><FiPhone aria-hidden="true"/> {PHONE_DISPLAY}</a>;
}

export function SectionHeading({ eyebrow, title, text, id }) {
  return <div className={styles.sectionHeading}>
    {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
    <h2 id={id}>{title}</h2>
    {text && <p className={styles.lead}>{text}</p>}
  </div>;
}

export function Breadcrumb({ current }) {
  return <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{current}</span></nav>;
}

export function FAQ({ items }) {
  return <section className={styles.section} aria-labelledby="faq-heading">
    <SectionHeading title="Frequently asked questions" id="faq-heading"/>
    <div className={styles.faq}>{items.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>;
}

export function CheckList({ items }) {
  return <ul className={styles.checkList}>{items.map(item => <li key={item}><FiCheck aria-hidden="true"/><span>{item}</span></li>)}</ul>;
}

export function ContactBand({ title = "Let’s talk about your door or lock.", description = "Tell us your ZIP code, door type and what needs attention. We’ll discuss your options and availability." }) {
  return <section className={styles.contactBand}><div><h2>{title}</h2><p>{description}</p></div><div className={styles.actions}><ButtonLink href="/contact">Request a quote</ButtonLink><a className={styles.lightLink} href={PHONE_HREF}><FiPhone aria-hidden="true"/> {PHONE_DISPLAY}</a></div></section>;
}
