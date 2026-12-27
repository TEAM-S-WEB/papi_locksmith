import Navbar from "@/layout/navbar/Navbar";
import Footer from "@/layout/footer/Footer";
import { BASE_DATA } from "@/constants/base";
import { SITE_URL, PHONE_DISPLAY } from "@/constants/guides";
import { JsonLd } from "@/components/editorial/Editorial";
import "./globals.css";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BASE_DATA.siteName, template: "%s | Papi Locksmith" },
  description: BASE_DATA.description_global,
  icons: { icon: "/favicon.ico" },
  openGraph: { title: BASE_DATA.siteName, description: BASE_DATA.description_global, siteName: BASE_DATA.siteName, locale:"en_US",type:"website" },
  twitter: { card: "summary", title: BASE_DATA.siteName, description: BASE_DATA.description_global },
  robots: { index:true,follow:true,googleBot:{index:true,follow:true,"max-video-preview":-1,"max-image-preview":"large","max-snippet":-1} },
  verification: { google: BASE_DATA.verification_google },
  authors: [{name:BASE_DATA.siteName,url:SITE_URL}],
  publisher: BASE_DATA.siteName,
  category:"Home Services",
};
export const viewport = { width:"device-width", initialScale:1, themeColor:"#103b30",colorScheme:"light" };

export default function RootLayout({children}){
  return <html lang="en"><body>
    <JsonLd data={{"@context":"https://schema.org","@graph":[
      {"@type":"Organization","@id":SITE_URL+"#organization",name:BASE_DATA.siteName,url:SITE_URL,telephone:PHONE_DISPLAY,areaServed:[{"@type":"State",name:"New Jersey"},{"@type":"State",name:"New York"}]},
      {"@type":"WebSite","@id":SITE_URL+"#website",url:SITE_URL,name:BASE_DATA.siteName,publisher:{"@id":SITE_URL+"#organization"},inLanguage:"en-US"}
    ]}}/>
    <Navbar/>{children}<Footer/>
    <Script src="https://www.googletagmanager.com/gtag/js?id=G-FG1YRFKX6D" strategy="afterInteractive"/>
    <Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[]; function gtag(){dataLayer.push(arguments);} gtag('js',new Date()); gtag('config','G-FG1YRFKX6D');`}</Script>
  </body></html>;
}
