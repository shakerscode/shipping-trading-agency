export const COMPANY_INFO = {
  name: "Mother Shipping & Trading Agency",
  shortName: "MSTA",
  tagline: "Safe & Efficient Movement of Goods — Trusted for 24 Years",
  established: "2001",
  yearsOfOperation: 24,
  phone: "+880 31 123 4567",
  phoneMobile: "+880 1700 000000",
  email: "info@mothershippingagency.com",
  emailQuote: "quote@mothershippingagency.com",
  whatsapp: "+8801700000000",
  address: {
    line1: "123 Port Road, Agrabad Commercial Area",
    city: "Chittagong",
    district: "Chattogram",
    country: "Bangladesh",
    postcode: "4100",
    full: "123 Port Road, Agrabad Commercial Area, Chittagong-4100, Bangladesh",
  },
  businessHours: {
    weekdays: "Saturday – Thursday",
    hours: "9:00 AM – 6:00 PM BST",
    closed: "Friday",
  },
  social: {
    facebook: "https://facebook.com/mothershippingagency",
    linkedin: "https://linkedin.com/company/mother-shipping-trading-agency",
    whatsapp: "https://wa.me/8801700000000",
  },
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.1234567890!2d91.8123456!3d22.3456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDIwJzQ0LjQiTiA5McKwNDgnNDQuNCJF!5e0!3m2!1sen!2sbd!4v1234567890",
} as const;

export const PEXELS_IMAGES = {
  hero: "https://images.pexels.com/photos/1117210/pexels-photo-1117210.jpeg?auto=compress&cs=tinysrgb&w=1600",
  port: "https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=1600",
  cargo: "https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=1600",
  vessel: "https://images.pexels.com/photos/3543759/pexels-photo-3543759.jpeg?auto=compress&cs=tinysrgb&w=1600",
  team: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1600",
  documents: "https://images.pexels.com/photos/95916/pexels-photo-95916.jpeg?auto=compress&cs=tinysrgb&w=1600",
  river: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1600",
  warehouse: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1600",
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Fleet", href: "#fleet" },
  { label: "Ports", href: "#ports" },
  { label: "Contact", href: "#contact" },
];

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    id: "cargo-shipping",
    slug: "cargo-shipping",
    title: "Cargo Shipping",
    description: "Inland and river cargo movement across all major waterways and ports of Bangladesh.",
    longDescription:
      "We provide comprehensive cargo shipping solutions across Bangladesh's extensive inland waterway network and coastal routes. Our experienced team ensures safe, timely, and cost-effective movement of all types of cargo.",
    icon: "Ship",
  },
  {
    id: "port-agency",
    slug: "port-agency",
    title: "Port Agency",
    description: "Representing vessel owners and operators at all major Bangladesh ports with expert local knowledge.",
    longDescription:
      "Our port agency services cover everything from vessel arrival planning to departure clearance. We act as your trusted representative at Chittagong, Mongla, Payra, and all inland ports.",
    icon: "Anchor",
  },
  {
    id: "freight-forwarding",
    slug: "freight-forwarding",
    title: "Freight Forwarding",
    description: "End-to-end cargo management, routing, and logistics coordination for seamless shipments.",
    longDescription:
      "From booking to delivery, we handle all aspects of freight forwarding including route optimization, carrier selection, cargo tracking, and full documentation support.",
    icon: "Package",
  },
  {
    id: "customs-clearance",
    slug: "customs-clearance",
    title: "Customs Clearance",
    description: "Full documentation, tariff classification, and regulatory compliance for import/export.",
    longDescription:
      "Our customs experts ensure smooth clearance at all Bangladesh ports and border points. We handle all NBR requirements, duty calculations, and compliance documentation.",
    icon: "FileText",
  },
  {
    id: "vessel-operations",
    slug: "vessel-operations",
    title: "Vessel Operations",
    description: "Berthing coordination, loading/discharge supervision, and full vessel turnaround management.",
    longDescription:
      "Professional vessel operations management covering berth allocation, cargo operations supervision, crew support, bunkering, and complete port turnaround coordination.",
    icon: "Layers",
  },
  {
    id: "documentation",
    slug: "documentation",
    title: "Documentation",
    description: "Bill of lading, manifests, certificates of origin, and all shipping compliance documents.",
    longDescription:
      "Comprehensive documentation services including bills of lading, cargo manifests, certificates of origin, dangerous goods declarations, and all regulatory filings required by Bangladesh authorities.",
    icon: "Clipboard",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const STATS: Stat[] = [
  {
    value: 24,
    suffix: "+",
    label: "Years of Experience",
    description: "Trusted operations since 2001",
  },
  {
    value: 500,
    suffix: "+",
    label: "Clients Served",
    description: "Across diverse industries",
  },
  {
    value: 8,
    suffix: "",
    label: "Ports Covered",
    description: "All major Bangladesh ports",
  },
  {
    value: 10000,
    suffix: "+",
    label: "Shipments Handled",
    description: "Successfully delivered",
  },
];

export interface Port {
  id: string;
  name: string;
  region: string;
  type: "sea" | "river" | "icd";
  lat: number;
  lng: number;
  description: string;
  isMain?: boolean;
}

export const PORTS: Port[] = [
  {
    id: "chittagong",
    name: "Chittagong Port",
    region: "Chattogram Division",
    type: "sea",
    lat: 22.3419,
    lng: 91.8155,
    description: "Bangladesh's primary seaport and commercial gateway",
    isMain: true,
  },
  {
    id: "mongla",
    name: "Mongla Port",
    region: "Khulna Division",
    type: "sea",
    lat: 22.4833,
    lng: 89.5989,
    description: "Second largest seaport in southwest Bangladesh",
  },
  {
    id: "payra",
    name: "Payra Port",
    region: "Barishal Division",
    type: "sea",
    lat: 21.8228,
    lng: 90.3225,
    description: "Bangladesh's newest deep-sea port",
  },
  {
    id: "dhaka-icd",
    name: "Dhaka ICD",
    region: "Dhaka Division",
    type: "icd",
    lat: 23.7461,
    lng: 90.4057,
    description: "Inland Container Depot at Kamalapur",
  },
  {
    id: "narayanganj",
    name: "Narayanganj River Port",
    region: "Dhaka Division",
    type: "river",
    lat: 23.6238,
    lng: 90.4968,
    description: "Major inland river terminal near Dhaka",
  },
  {
    id: "chandpur",
    name: "Chandpur Port",
    region: "Chattogram Division",
    type: "river",
    lat: 23.2329,
    lng: 90.6516,
    description: "Strategic river junction port",
  },
  {
    id: "barishal",
    name: "Barishal Port",
    region: "Barishal Division",
    type: "river",
    lat: 22.7010,
    lng: 90.3535,
    description: "Key river port for southern Bangladesh",
  },
  {
    id: "sirajganj",
    name: "Sirajganj Port",
    region: "Rajshahi Division",
    type: "river",
    lat: 24.4545,
    lng: 89.7089,
    description: "Northern inland river terminal on Jamuna",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
  industry: string;
  initials: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "MSTA has been our go-to shipping partner for over a decade. Their knowledge of Bangladesh's inland waterways is unmatched, and they consistently deliver our garment exports on time. The documentation team is meticulous — we've had zero compliance issues.",
    author: "Rahman Hossain",
    company: "Apex Garments Ltd.",
    industry: "Garments & Textiles",
    initials: "RH",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Moving bulk steel through multiple ports is complex. MSTA simplifies everything — from customs to berthing coordination. Their 24/7 operational team gives us real-time updates, which is critical for our production scheduling. Highly professional.",
    author: "Farida Begum",
    company: "Bangladesh Steel Mills Corp.",
    industry: "Steel & Heavy Industry",
    initials: "FB",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "We've worked with several shipping agents in Chittagong, but MSTA stands apart. Their government compliance track record is flawless, and their competitive rates have helped us reduce logistics costs by nearly 15%. A true long-term partner.",
    author: "Karim Chowdhury",
    company: "Sunrise FMCG Distribution",
    industry: "FMCG & Consumer Goods",
    initials: "KC",
    rating: 5,
  },
];

export interface WhyReason {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const WHY_REASONS: WhyReason[] = [
  {
    id: "compliance",
    number: "01",
    title: "Full Government Compliance",
    description:
      "Licensed and registered with all Bangladesh maritime authorities including BIWTA, NBR, and CPA. Zero compliance incidents in 24 years of operations.",
  },
  {
    id: "track-record",
    number: "02",
    title: "24-Year Proven Track Record",
    description:
      "Since 2001, we have navigated Bangladesh's evolving maritime landscape, handling thousands of shipments for clients across every major industry.",
  },
  {
    id: "multi-port",
    number: "03",
    title: "Multi-Port Coverage",
    description:
      "Operations spanning Chittagong, Mongla, Payra, and all major inland river ports — one agency partner for your entire Bangladesh logistics network.",
  },
  {
    id: "dedicated-team",
    number: "04",
    title: "Dedicated Operations Team",
    description:
      "Our experienced team of maritime professionals, customs specialists, and documentation experts works around the clock to keep your cargo moving.",
  },
  {
    id: "real-time",
    number: "05",
    title: "Real-Time Updates",
    description:
      "Proactive communication on vessel status, customs clearance progress, and cargo positioning. You are never left wondering about your shipment.",
  },
  {
    id: "competitive-rates",
    number: "06",
    title: "Competitive Rates",
    description:
      "Our long-standing relationships with carriers, port authorities, and logistics providers allow us to offer market-leading rates without compromising quality.",
  },
];

export interface FleetItem {
  id: string;
  title: string;
  description: string;
  imageKey: keyof typeof PEXELS_IMAGES;
  specs: string[];
}

export const FLEET_ITEMS: FleetItem[] = [
  {
    id: "inland-vessels",
    title: "Inland Vessels",
    description:
      "Purpose-built river barges and inland cargo vessels optimized for Bangladesh's waterway network, capable of navigating both tidal and freshwater routes.",
    imageKey: "vessel",
    specs: ["River barge operations", "Tidal waterway routing", "Bulk & general cargo", "Inter-district coverage"],
  },
  {
    id: "cargo-ships",
    title: "Cargo Operations",
    description:
      "Full-service cargo handling for international and coastal shipping, including container, break-bulk, and bulk cargo at all major seaports.",
    imageKey: "cargo",
    specs: ["Container handling", "Break-bulk cargo", "Bulk commodities", "Reefer cargo"],
  },
  {
    id: "port-operations",
    title: "Port Operations",
    description:
      "Comprehensive port operations management including berth planning, stevedoring coordination, and full vessel turnaround services across Bangladesh's port network.",
    imageKey: "river",
    specs: ["Berth coordination", "Stevedoring oversight", "Draft surveys", "Port clearance"],
  },
];

export const INDUSTRIES = [
  "Steel",
  "Garments",
  "Chemicals",
  "FMCG",
  "Textiles",
  "Pharmaceuticals",
  "Machinery",
  "Cement",
  "Agriculture",
  "Fertilizers",
];
