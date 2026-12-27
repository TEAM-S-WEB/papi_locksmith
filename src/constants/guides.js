export const SITE_URL = "https://www.papilocksmith.com";
export { PHONE_DISPLAY, PHONE_HREF } from "./contact";
export const UPDATED = "December 26, 2026";

export const recommended = [
  {
    name: "Brenton Services Inc.", initials: "B", category: "Door supply & repair",
    area: "New Jersey · New York · Pennsylvania (confirm ZIP)",
    description: "Our first recommendation for projects involving several kinds of doors. Brenton lists entry door, sliding and patio door, garage door and door supply services. Ask which contractor will perform the work and confirm coverage for your address.",
    bestFor: "A door supply or repair project that goes beyond garage doors.",
    url: "https://www.brentonservices.com/", source: "Brenton website",
  },
  {
    name: "Literally Garage Door LLC", initials: "L", category: "Garage door specialist",
    area: "Northern & Central New Jersey",
    description: "An owner-operated garage door business offering repairs, new installations, opener work and maintenance across northern and central NJ.",
    bestFor: "An existing garage door or opener that needs a specialist.",
    url: "https://www.literallygaragedoor.com/about.html", source: "Company service information",
  },
  {
    name: "Freedom Garage Door", initials: "F", category: "Garage doors & openers",
    area: "New Jersey (confirm ZIP)",
    description: "A family-operated garage door and opener business offering repairs, replacement, new installations and work with multiple door manufacturers.",
    bestFor: "Comparing garage door designs, repairs and opener replacements.",
    url: "https://www.freedomgaragedoornj.com/", source: "Company service information",
  },
];

export const alternatives = [
  {
    name: "Precision Garage Door Service", area: "NJ · NY · Greater Philadelphia",
    category: "Garage door franchise network",
    description: "A network of independently operated local garage door providers offering repair and installation. Find the location serving your ZIP and compare its specific estimate and warranty.",
    url: "https://www.precisiondoor.net/Locations",
  },
  {
    name: "EZ2Fix Garage Doors", area: "New Jersey",
    category: "Garage door specialist",
    description: "New Jersey garage door repair and installation provider with locations in Elmwood Park and Metuchen. Confirm service availability for your town.",
    url: "https://www.ez2fixllc.com/locations/",
  },
  {
    name: "Overhead Door", area: "Regional distributors",
    category: "Garage & commercial doors",
    description: "A door and opener brand with a distributor network. Search by ZIP for product purchases, installations or repairs.",
    url: "https://www.overheaddoor.com/find-a-distributor",
  },
  {
    name: "The Home Depot", area: "Retail stores & online",
    category: "Door and hardware retail",
    description: "A broad source for new doors, locks, garage openers and hardware, with installation services for eligible projects. Check local stock and installation terms separately.",
    url: "https://www.homedepot.com/services/c/door-installation/893e44520",
  },
  {
    name: "Lowe’s", area: "Retail stores & online",
    category: "Door and hardware retail",
    description: "Offers exterior door products and installation through independent installers. Useful for comparing product specifications and material prices.",
    url: "https://www.lowes.com/l/install/exterior-door",
  },
  {
    name: "A1 Garage Door Service", area: "South Jersey (Moorestown area)",
    category: "Garage door service network",
    description: "Offers garage door repairs, opener service and new door installation. Its Moorestown location is another option for customers in South Jersey; confirm ZIP coverage.",
    url: "https://a1garage.com/areas-served/moorestown-nj-garage-door-repair-installation-near-you/",
  },
  {
    name: "Clopay", area: "NJ · NY · PA (independent dealers)",
    category: "Garage door manufacturer & dealer network",
    description: "Garage door manufacturer with independent dealers offering installation and service. Use its locator to find a dealer and compare door models, parts and labor warranties.",
    url: "https://www.clopaydoor.com/where-to-buy",
  },
  {
    name: "Pella Windows & Doors", area: "NJ · NY · Greater Philadelphia",
    category: "Entry & patio door replacement",
    description: "A window and door brand with regional showrooms for comparing entry and patio doors, including sliding styles. Ask about replacement options and installation availability.",
    url: "https://www.pella.com/locations/philadelphia/showrooms/",
  },
  {
    name: "Renewal by Andersen", area: "Greater Philadelphia · NJ / NY metro",
    category: "Replacement windows & doors",
    description: "A replacement-window and door provider with regional locations. Consider it for a patio door replacement estimate, and confirm the local branch and installation scope.",
    url: "https://www.renewalbyandersen.com/locations/greater-philadelphia-pa",
  },
];

const hd = "https://www.homedepot.com";
const mechanical = hd + "/b/Hardware-Door-Hardware-Door-Locks/Keyed-Entry/Mechanical/N-5yc1vZc223Z1z1pj8mZ1z21ka8";
const electronic = hd + "/b/Hardware-Door-Hardware-Door-Locks-Electronic-Door-Locks-Electronic-Deadbolts/Kwikset/N-5yc1vZc29lZur";
const magnetic = hd + "/b/Hardware-Door-Hardware/The-Murphy-Door/Magnetic/N-5yc1vZc213Zfv3Z1z1750k";
const entry = hd + "/b/Doors-Windows-Exterior-Doors-Front-Doors/36-in/Steel/N-5yc1vZar90Z1z0v4peZ1z1scig";
const patio = hd + "/b/Doors-Windows-Exterior-Doors/JELD-WEN/Sliding-Patio-Door/Vinyl/N-5yc1vZas82Z2heZ1z0v1s4Z1z0vb2m";
const garage = hd + "/b/Doors-Windows-Garage-Doors-and-Parts-Garage-Doors/Pick-Up-Today/N-5yc1vZ2fkpfukZ1z175a5";
const opener = hd + "/b/Doors-Windows-Garage-Door-Openers-and-Accessories-Garage-Door-Openers/N-5yc1vZ2fkpfum";

export const priceGroups = [
  { title: "Mechanical locks", items: [
    { name: "Kwikset Tylo knob & deadbolt set", model: "96900-252", price: 28.47, url: mechanical },
    { name: "Schlage Georgian knob & deadbolt set", model: "FB50N V GEO 619", price: 49.97, url: mechanical },
    { name: "Schlage Latitude handle & deadbolt set", model: "FB50N G LAT 622", price: 70.97, url: mechanical },
  ]},
  { title: "Electronic & magnetic locks", items: [
    { name: "Kwikset Powerbolt 250 keypad deadbolt", model: "9250TRS15SMTRBP", price: 69.97, url: electronic },
    { name: "Kwikset HALO Wi-Fi touchscreen deadbolt, matte black", model: "939WIFITSCR514S", price: 199, url: electronic },
    { name: "Murphy Door electromagnetic interior-door latch with button and fob", model: "EML-WKF-HD", price: 298, url: magnetic },
  ]},
  { title: "Entry & patio doors", items: [
    { name: "JELD-WEN 36 × 80 in. primed steel door slab", model: "THDQC227700092", price: 198, url: entry },
    { name: "Masonite 36 × 80 in. steel prehung utility door", model: "10923", price: 269, url: entry },
    { name: "JELD-WEN V-2500 72 × 80 in. vinyl sliding patio door with Low-E argon glass", model: "THDJW238100066", price: 1247.72, url: patio },
  ]},
  { title: "Garage doors & openers", items: [
    { name: "Chamberlain smart chain-drive opener, 1/2 HP", model: "D1000", price: 199, url: opener },
    { name: "Chamberlain smart belt-drive opener with battery backup, 1/2 HP", model: "B3010", price: 229, url: opener },
    { name: "Clopay 8 × 7 ft. non-insulated white garage door", model: "HDB", price: 458, url: garage },
    { name: "Clopay 8 × 7 ft. insulated white garage door, R-6.5", model: "2050", price: 598, url: garage },
  ]},
];

export const homeFaq = [
  { q: "Can I request a locksmith quote in New Jersey or New York?", a: "Yes. Contact Papi Locksmith with your ZIP code, door type and the issue. Ask for the service window, visit fee and estimated total before booking." },
  { q: "What is the difference between a smart lock and an electromagnetic lock?", a: "A smart lock typically provides keyless residential access through a keypad or app. A magnetic lock uses an electromagnet to hold a door closed and is generally part of a professionally designed access-control system." },
  { q: "Can I buy my own lock or door hardware?", a: "You can compare retail products at stores such as The Home Depot. Ask us to confirm door compatibility and discuss installation before purchasing." },
  { q: "Where can I compare door repair and supply companies?", a: "Our regional guide lists Papi's recommended providers and additional options in New Jersey, New York and the Philadelphia area, with service descriptions and direct sources." },
];

export const guideFaq = [
  { q: "Which company does Papi recommend for door supply and general door repair?", a: "Brenton Services Inc. is our first listed recommendation for projects spanning multiple door types. Our recommendations reflect our own market survey and working relationships, not an independent consumer rating." },
  { q: "Who can repair a garage door in New Jersey?", a: "Our recommended providers include Literally Garage Door LLC and Freedom Garage Door. Brenton also lists garage door services. Precision and EZ2Fix are additional options to compare. Confirm availability in your town." },
  { q: "Who should I contact for a door project in New York or Philadelphia?", a: "Check Brenton's service area for your ZIP and the appropriate Precision branch for garage doors. Other providers in this guide may cover New Jersey only. Request confirmation before booking." },
  { q: "Should I buy the door separately or hire a supplier and installer?", a: "Compare both options. A supplier-installer may coordinate sizing, ordering and installation. Buying separately lets you compare material cost, but check compatibility, delivery, installation and labor warranty before ordering." },
];

export const priceFaq = [
  { q: "Are these Home Depot installation prices?", a: "No. These examples are advertised retail product prices in US dollars, not installed prices. Taxes, shipping, diagnosis, labor and additional hardware are not included unless the retailer explicitly states otherwise." },
  { q: "Can I use these prices as a quote?", a: "No. The examples were checked on December 26, 2026. Choose your local store or ZIP on Home Depot's website and confirm the current model price and inventory." },
  { q: "Can I find everything for my door project at The Home Depot?", a: "Home Depot carries a very broad assortment of doors, locks, openers, hinges and related hardware. Specialized commercial hardware, custom sizes and site-specific access-control parts may need a dedicated supplier." },
];

export function pageMetadata(title, description, path) {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: "Papi Locksmith" },
    twitter: { card: "summary", title, description },
  };
}
