import { FiArrowUpRight } from "react-icons/fi";
import { priceGroups, priceFaq, UPDATED, SITE_URL, pageMetadata } from "@/constants/guides";
import { Breadcrumb, ButtonLink, CheckList, ContactBand, FAQ, JsonLd, SectionHeading, breadcrumbSchema, faqSchema } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/editorial.module.css";

const path="/home-depot-prices";
const title="Home Depot Door & Lock Price Guide";
const description="Explore dated Home Depot product price examples for mechanical locks, smart locks, magnetic latches, entry and patio doors, garage doors and openers. Retail materials only; installation is separate.";
export const metadata=pageMetadata(title, description, path);
const currency = new Intl.NumberFormat("en-US", {style:"currency",currency:"USD"});

export default function PriceGuide(){
  return <main id="main-content" className={styles.shell}>
    <JsonLd data={breadcrumbSchema("Home Depot price guide",path)}/>
    <JsonLd data={faqSchema(priceFaq)}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"Article",headline:title,description,datePublished:"2026-12-26",dateModified:"2026-12-26",author:{"@type":"Organization",name:"Papi Locksmith",url:SITE_URL},publisher:{"@type":"Organization",name:"Papi Locksmith",url:SITE_URL},mainEntityOfPage:SITE_URL+path}}/>
    <div className={styles.wrap}>
      <Breadcrumb current="Home Depot price guide"/>
      <header className={styles.pageIntro}>
        <p className={styles.eyebrow}>Retail product prices · USD</p><h1 className={styles.pageTitle}>{title}</h1>
        <p className={styles.lead}>You can find most of the essentials for a door or lock project at The Home Depot, from simple deadbolts to electronic locks, complete doors and garage openers. Use these examples as a starting point for your material budget.</p>
        <p className={styles.updated}>Price snapshot checked {UPDATED} · Not live prices</p>
        <div className={styles.priceHero}><div><h2>One place to compare a wide range of hardware</h2><p>Choose your local store or ZIP code on Home Depot’s website to check current prices, stock, exact models and installation options. Specialized commercial parts may require a separate supplier.</p></div><ButtonLink external href="https://www.homedepot.com/">Shop Home Depot</ButtonLink></div>
      </header>
      <section className={styles.section}>
        <SectionHeading title="Sample advertised product prices" text="Prices below were listed by The Home Depot when reviewed, before tax and excluding delivery and installation. Availability, finishes and local pricing can change."/>
        {priceGroups.map(group=><div className={styles.priceGroup} key={group.title}>
          <h3>{group.title}</h3>
          <table className={styles.priceTable} aria-label={group.title}><thead><tr><th scope="col">Product / model</th><th scope="col">Retail price</th><th scope="col">Source</th></tr></thead><tbody>
            {group.items.map(item=><tr key={item.model+item.name}><td>{item.name}<span className={styles.model}>Model: {item.model}</span></td><td>{currency.format(item.price)}</td><td><a className={styles.textLink} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`See Home Depot listing for ${item.name}`}>Listing <FiArrowUpRight aria-hidden="true"/></a></td></tr>)}
          </tbody></table>
        </div>)}
        <p className={styles.note}>These are separate product examples, not a complete shopping list. The electromagnetic latch shown is a Murphy Door interior-door accessory, not a quote for a commercial fire-rated access-control system. Papi Locksmith does not sell these products through this page or represent Home Depot.</p>
      </section>
      <section className={styles.section}>
        <SectionHeading title="Product price is not the full installation cost" text="When comparing a contractor’s installed quote with a store price, check whether the same model, material and scope are being compared."/>
        <CheckList items={["Measure and confirm handing, frame condition and compatibility before purchasing.","Confirm whether the product includes all required hardware, mounting parts and accessories.","Ask about service or diagnostic fees, installation labor, delivery and removal.","For magnetic locks and electric strikes, discuss the entire access-control system and safe exit requirements with a qualified installer.","For heavy garage doors, spring systems and commercial access control, use qualified professionals."]}/>
        <div className={styles.actions}><ButtonLink href="/door-company-guide" secondary>Compare door providers</ButtonLink><ButtonLink href="/services/access-control" secondary>Explore electronic lock options</ButtonLink></div>
      </section>
      <FAQ items={priceFaq}/>
      <ContactBand title="Already found a lock or door you like?" description="Send us the product name, model number and ZIP code to discuss fit and installation options."/>
    </div>
  </main>;
}
