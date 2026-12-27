import Link from "next/link";
import * as blogService from "@/services/blog.service";
import { pageMetadata } from "@/constants/guides";
import { Breadcrumb, SectionHeading, ButtonLink } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/editorial.module.css";

export const metadata=pageMetadata("Locksmith & Door Resources","Read guides on locksmith services, door companies, retail hardware pricing and access control.", "/blogs");
async function getAllBlogs() {
  if(!process.env.API)return [];
  try {
    const result=await blogService.getAllBlogs();
    return Array.isArray(result?.data)?result.data.filter(blog=>blog?._id&&blog.isPublished!==false):[];
  }catch(error){console.error("Failed to fetch blogs:",error.message);return [];}
}

export default async function BlogsPage(){
  const blogs=await getAllBlogs();
  return <main id="main-content" className={styles.shell}><div className={styles.wrap}>
    <Breadcrumb current="Resources"/>
    <header className={styles.pageIntro}><p className={styles.eyebrow}>Papi Locksmith resources</p><h1 className={styles.pageTitle}>Lock, door & security guides</h1><p className={styles.lead}>Practical information to help you compare security products, local providers and installation options.</p></header>
    <section className={styles.section}><SectionHeading title="Featured guides"/><div className={styles.grid3}>
      <article className={styles.card}><h3>Door supply and repair companies</h3><p>Compare Papi’s recommended providers and alternatives in NJ, NY and the Philadelphia area.</p><ButtonLink href="/door-company-guide" secondary>View guide</ButtonLink></article>
      <article className={styles.card}><h3>Home Depot retail price guide</h3><p>Review specific hardware and door product price examples before planning your budget.</p><ButtonLink href="/home-depot-prices" secondary>View prices</ButtonLink></article>
      <article className={styles.card}><h3>Smart locks and access control</h3><p>Compare electronic entry, magnetic locks and electric door hardware.</p><ButtonLink href="/services/access-control" secondary>Explore options</ButtonLink></article>
    </div></section>
    {blogs.length>0&&<section className={styles.section}><SectionHeading title="More articles"/><div className={styles.grid3}>{blogs.map(blog=><article className={styles.card} key={blog._id}><h3>{blog.title}</h3>{blog.date&&<p className={styles.note}>{new Date(blog.date).toLocaleDateString("en-US")}</p>}<p>{blog.subtitle||blog.article?.[0]?.slice(0,180)||""}</p><Link className={styles.textLink} href={`/blogs/${encodeURIComponent(blog._id)}`}>Read article</Link></article>)}</div></section>}
  </div></main>;
}
