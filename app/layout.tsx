import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mothershippingagency.com"),
  title: {
    default:
      "Mother Shipping & Trading Agency | Cargo & Inland Shipping Bangladesh",
    template: "%s | Mother Shipping & Trading Agency",
  },
  description:
    "Mother Shipping & Trading Agency (MSTA) — Bangladesh's trusted inland and cargo shipping agency for 24+ years. Port agency, freight forwarding, customs clearance, and vessel operations across all major Bangladesh ports.",
  keywords: [
    "shipping agency Bangladesh",
    "cargo shipping Bangladesh",
    "inland shipping",
    "freight forwarding Bangladesh",
    "port agency Chittagong",
    "customs clearance Bangladesh",
    "vessel operations",
    "MSTA",
    "Mother Shipping",
    "cargo transport Bangladesh",
    "river cargo shipping",
    "shipping company Bangladesh",
    "logistics Bangladesh",
  ],
  authors: [{ name: "Mother Shipping & Trading Agency" }],
  creator: "MSTA",
  publisher: "Mother Shipping & Trading Agency",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_BD",
    url: "https://mothershippingagency.com",
    siteName: "Mother Shipping & Trading Agency",
    title:
      "Mother Shipping & Trading Agency | Trusted Cargo & Shipping Since 2001",
    description:
      "24+ years of reliable inland and cargo shipping across Bangladesh. Port agency, freight forwarding, and customs compliance.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mother Shipping & Trading Agency — Bangladesh Cargo Shipping",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mother Shipping & Trading Agency",
    description:
      "Bangladesh's trusted inland and cargo shipping agency since 2001.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://mothershippingagency.com",
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_TOKEN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1628",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mother Shipping & Trading Agency",
  alternateName: "MSTA",
  url: "https://mothershippingagency.com",
  logo: "https://mothershippingagency.com/favicon.svg",
  foundingDate: "2001",
  description:
    "Leading inland and cargo shipping agency in Bangladesh, serving all major ports for 24+ years.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Port Road, Agrabad Commercial Area",
    addressLocality: "Chittagong",
    addressRegion: "Chattogram",
    postalCode: "4100",
    addressCountry: "BD",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+880-31-123-4567",
    contactType: "customer service",
    availableLanguage: ["English", "Bengali"],
    areaServed: "BD",
  },
  sameAs: [],
  serviceArea: { "@type": "Country", name: "Bangladesh" },
  numberOfEmployees: { "@type": "QuantitativeValue", value: 50 },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Shipping & Logistics Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Cargo Shipping" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Port Agency" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Freight Forwarding" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Customs Clearance" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Vessel Operations" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Shipping Documentation" },
      },
    ],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mother Shipping & Trading Agency",
  image: "https://mothershippingagency.com/og-image.png",
  url: "https://mothershippingagency.com",
  telephone: "+880-31-123-4567",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Port Road, Agrabad Commercial Area",
    addressLocality: "Chittagong",
    addressRegion: "Chattogram",
    postalCode: "4100",
    addressCountry: "BD",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  priceRange: "$$",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://mothershippingagency.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://mothershippingagency.com/#services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "About",
      item: "https://mothershippingagency.com/#about",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Contact",
      item: "https://mothershippingagency.com/#contact",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
