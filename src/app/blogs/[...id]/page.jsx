import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { blogPosts, getBlogPost, formatBlogDate } from "@/constants/staticBlog";
import { blogImages } from "@/constants/blogImages";
import { SITE_URL, pageMetadata } from "@/constants/guides";
import { JsonLd, ContactBand } from "@/components/editorial/Editorial";
import editorial from "@/components/editorial/editorial.module.css";
import styles from "./blog.module.css";

export const dynamicParams=false;
export function generateStaticParams(){return blogPosts.map(post=>({id:[post.slug]}));}
async function resolvePost(params){const {id}=await params;return Array.isArray(id)&&id.length===1?getBlogPost(id[0]):undefined;}
export async function generateMetadata({params}){
  const post=await resolvePost(params);
  if(!post)return {title:"Article not found",robots:{index:false,follow:true}};
  const path="/blogs/"+post.slug;
  const base=pageMetadata(post.title,post.description,path);
  const photo=blogImages[post.image];
  return {...base,openGraph:{...base.openGraph,type:"article",publishedTime:post.published,modifiedTime:post.updated,authors:[SITE_URL],...(photo?{images:[{url:photo.image.src,alt:photo.alt}]}:{})}};
}
export default async function ArticlePage({params}){
  const post=await resolvePost(params);
  if(!post)notFound();
  const path="/blogs/"+post.slug;
  const photo=blogImages[post.image];
  const related=blogPosts.filter(b=>b.slug!==post.slug).sort((a,b)=>Number(b.category===post.category)-Number(a.category===post.category)).slice(0,3);
  const toc=post.sections.map((s,i)=>({id:"section-"+(i+1),title:s.heading}));
  return <main id="main-content" className={editorial.shell}>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE_URL},{"@type":"ListItem",position:2,name:"Blog",item:SITE_URL+"/blogs"},{"@type":"ListItem",position:3,name:post.title,item:SITE_URL+path}]}}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"BlogPosting","@id":SITE_URL+path+"#article",mainEntityOfPage:{"@type":"WebPage","@id":SITE_URL+path},headline:post.title,description:post.description,datePublished:post.published,dateModified:post.updated,author:{"@type":"Organization",name:"Papi Locksmith",url:SITE_URL},publisher:{"@id":SITE_URL+"#organization"},inLanguage:"en-US",articleSection:post.category,...(photo?{image:[SITE_URL+photo.image.src]}:{})}}/>
    <div className={editorial.wrap}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blogs">Blog</Link><span aria-hidden="true">/</span><span aria-current="page">{post.category}</span></nav>
      <div className={styles.articleLayout}>
        <article className={styles.article}>
          <header className={styles.header}><p className={styles.category}>{post.category}</p><h1>{post.title}</h1><div className={styles.meta}><span>By Papi Locksmith</span><span>Published <time dateTime={post.published}>{formatBlogDate(post.published)}</time></span>{post.updated!==post.published&&<span>Updated <time dateTime={post.updated}>{formatBlogDate(post.updated)}</time></span>}</div></header>
          {photo&&<div className={styles.photo}><Image src={photo.image} alt={photo.alt} fill priority sizes="(max-width: 760px) 100vw, 760px"/></div>}
          <p className={styles.intro}>{post.intro}</p>
          {post.sections.map((s,i)=><section id={toc[i].id} className={styles.bodySection} key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((p,j)=><p key={j}>{p}</p>)}{s.bullets&&<ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}</section>)}
          {post.sources&&<section className={styles.sources}><h2>Helpful safety resources</h2>{post.sources.map(s=><a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</section>}
          <section className={styles.links}><h2>Explore related services</h2>{post.links.map(l=><Link key={l.href} href={l.href}>{l.label} <FiArrowRight aria-hidden="true"/></Link>)}</section>
        </article>
        <aside className={styles.sidebar}><nav aria-label="On this page"><h2>On this page</h2>{toc.map(t=><a key={t.id} href={"#"+t.id}>{t.title}</a>)}</nav><div className={styles.sideCard}><h2>Compare service estimates</h2><p>Browse basic labor and assessment prices, then confirm your quote.</p><Link href="/services#service-prices">Explore services <FiArrowRight aria-hidden="true"/></Link></div></aside>
      </div>
      <section className={styles.related}><h2>More from the blog</h2><div className={styles.relatedGrid}>{related.map(b=><Link key={b.slug} href={"/blogs/"+b.slug} className={styles.relatedCard}><span>{b.category}</span><h3>{b.title}</h3><span className={styles.read}>Read article <FiArrowRight aria-hidden="true"/></span></Link>)}</div><Link className={styles.backLink} href="/blogs">View all articles <FiArrowRight aria-hidden="true"/></Link></section>
      <ContactBand/>
    </div>
  </main>;
}
