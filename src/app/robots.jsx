import { SITE_URL } from "@/constants/guides";
export default function robots() {
  return { rules: { userAgent:"*", allow:"/",disallow:"/private/" }, sitemap:SITE_URL+"/sitemap.xml" };
}
