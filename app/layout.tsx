import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Alpine Tourismo | Premium European Chauffeur & Van Tours",
    template: "%s | Alpine Tourismo",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "European chauffeur service",
    "private van tours Europe",
    "Italy private transfers",
    "airport transfers Italy",
    "city to city transfers Europe",
    "luxury van hire Europe",
    "Alpine Tourismo",
  ],
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    url: site.url,
    title: "Alpine Tourismo | Premium European Chauffeur & Van Tours",
    description: site.description,
    images: [
      {
        url: "/images/hero-alpine.jpg",
        width: 1392,
        height: 752,
        alt: "Alpine Tourismo luxury van in the European Alps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alpine Tourismo | Premium European Chauffeur & Van Tours",
    description: site.description,
    images: ["/images/hero-alpine.jpg"],
  },
  icons: {
    icon: [{ url: "/brand/alpine-tourismo-logo.png", type: "image/png" }],
    apple: [{ url: "/brand/alpine-tourismo-logo.png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
