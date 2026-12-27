import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { pageMetadata, SITE_URL } from "@/constants/guides";
import { blogPosts, blogIndexUpdated, formatBlogDate } from "@/constants/staticBlog";
import { blogImages } from "@/constants/blogImages";
import { Breadcrumb, JsonLd, breadcrumbSchema, ContactBand } from "@/components/editorial/Editorial";
import editorial from "@/components/editorial/editorial.module.css";
import styles from "./blogspage.module.css";

export const metadata=pageMetadata("Locksmith, Door & Security Blog","Practical guides to locksmith costs, lockouts, smart locks, commercial access, door repair and suppliers in New York, New Jersey and Philadelphia.", "/blogs");

const guides=[
  {title:"Door company guide",desc:"Compare Papi’s recommendations and additional regional providers.",href:"/door-company-guide"},
  {title:"Home Depot price guide",desc:"Compare dated examples of retail door and hardware prices.",href:"/home-depot-prices"},
  {title:"Service estimates",desc:"Browse basic labor and diagnostic estimates.",href:"/services#service-prices"},
];

export default function BlogsPage(){
  const [featured,...others]=blogPosts;
  const visual=blogImages[featured.image];
  return <main id="main-content" className={editorial.shell}>
    <JsonLd data={breadcrumbSchema("Blog","/blogs")}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage","@id":SITE_URL+"/blogs#page",url:SITE_URL+"/blogs",name:"Papi Locksmith blog",dateModified:blogIndexUpdated,mainEntity:{"@type":"ItemList",itemListElement:blogPosts.map((post,i)=>({"@type":"ListItem",position:i+1,name:post.title,url:SITE_URL+"/blogs/"+post.slug}))}}}/>
    <div className={editorial.wrap}>
      <Breadcrumb current="Blog"/>
      <header className={styles.intro}><p className={styles.label}>Papi Locksmith</p><h1>Lock, door & security guides.</h1><p>Practical answers for homeowners, landlords and businesses in New Jersey and New York, with regional door-supplier information for Philadelphia.</p></header>
      <article className={styles.featured}>
        <div className={styles.featureImage}><Image src={visual.image} alt={visual.alt} fill priority sizes="(max-width: 760px) 100vw, 50vw"/></div>
        <div className={styles.featureCopy}><p className={styles.label}>Featured · {featured.category}</p><h2><Link href={"/blogs/"+featured.slug}>{featured.title}</Link></h2><p>{featured.description}</p><div className={styles.articleMeta}><time dateTime={featured.published}>{formatBlogDate(featured.published)}</time></div><Link className={styles.button} href={"/blogs/"+featured.slug}>Read guide <FiArrowRight aria-hidden="true"/></Link></div>
      </article>
      <section className={styles.section} aria-labelledby="articles-heading"><div className={styles.sectionHeader}><h2 id="articles-heading">More articles</h2><p>{blogPosts.length} practical guides</p></div>
        <div className={styles.articleGrid}>{others.map(post=><article className={styles.articleCard} key={post.slug}><div className={styles.articleMeta}><span>{post.category}</span><time dateTime={post.published}>{formatBlogDate(post.published)}</time></div><h3><Link href={"/blogs/"+post.slug}>{post.title}</Link></h3><p>{post.description}</p><Link className={styles.readLink} href={"/blogs/"+post.slug}>Read article <FiArrowRight aria-hidden="true"/></Link></article>)}</div>
      </section>
      <section className={styles.section} aria-labelledby="resources-heading"><div className={styles.sectionHeader}><h2 id="resources-heading">Explore our resources</h2></div><div className={styles.resourceGrid}>{guides.map(g=><Link key={g.href} href={g.href} className={styles.resource}><div><h3>{g.title}</h3><p>{g.desc}</p></div><FiArrowRight aria-hidden="true"/></Link>)}</div></section>
      <ContactBand/>
    </div>
  </main>;
}
