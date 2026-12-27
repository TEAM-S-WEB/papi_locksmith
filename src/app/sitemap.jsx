import * as blogService from "@/services/blog.service";
import { SITE_URL } from "@/constants/guides";

const staticPaths = [
  "", "/about", "/contact", "/privacyPolicy", "/services",
  "/services/access-control", "/services/business-lockout", "/services/security-cameras",
  "/services/sliding-door", "/services/change-locks", "/services/door", "/services/door-repair",
  "/services/door-supplier", "/services/emergency-home-lockout", "/services/locksmith-near-me",
  "/services/emergency-car-lockout", "/services/emergency-locksmith", "/services/garage-door-service",
  "/services/lock-service", "/blogs", "/door-company-guide", "/home-depot-prices",
];
export default async function sitemap() {
  let blogs = [];
  if (process.env.API) {
    try {
      const result = await blogService.getAllBlogs();
      blogs = Array.isArray(result?.data) ? result.data.filter(b => b?._id && b.isPublished !== false) : [];
    } catch (error) { console.error("Could not fetch blog URLs for sitemap:", error.message); }
  }
  return [...staticPaths.map(path=>({url:SITE_URL+path})),
    ...blogs.map(blog=>({url:SITE_URL+"/blogs/"+encodeURIComponent(blog._id)}))];
}
