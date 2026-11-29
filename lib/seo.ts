import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/hero-alpine.jpg",
  type = "website",
  noIndex = false,
}: PageMeta): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type,
      images: [
        {
          url: image,
          width: 1392,
          height: 752,
          alt: `${site.name} — ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [image],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/alpine-tourismo-logo-wide.png`,
  image: `${site.url}/images/hero-alpine.jpg`,
  description: site.description,
  slogan: site.positioning,
  email: site.email,
  telephone: site.phones.map((p) => p.display),
  areaServed: [
    "Italy",
    "France",
    "Switzerland",
    "Spain",
    "Iceland",
    "Netherlands",
    "United Kingdom",
    "Scandinavia",
  ],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Via Roma 74, Grumello del Monte",
      addressLocality: "Bergamo",
      postalCode: "24064",
      addressCountry: "IT",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Rua Elias Garcia 173 B",
      addressLocality: "Agualva-Cacém",
      postalCode: "2735-267",
      addressCountry: "PT",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "H. No. 434, Kot Khalsa, Guru Ramdass",
      addressLocality: "Amritsar",
      postalCode: "143001",
      addressCountry: "IN",
    },
  ],
  contactPoint: site.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.href,
    contactType: "customer service",
    availableLanguage: ["English", "Hindi", "Punjabi", "Italian"],
  })),
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
