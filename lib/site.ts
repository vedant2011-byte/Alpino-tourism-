export const site = {
  name: "Alpine Tourismo",
  legalName: "De Alpine Tourismo Unipessoal LDA",
  tagline: "Europe Van Tours",
  positioning: "Curated European Elegance",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.alpinetourismo.com",
  email: "info@alpinetourismo.com",
  description:
    "Premium chauffeur services, private van tours and personalised journeys across Europe. Curated European elegance with professional drivers, comfortable vehicles and routes designed around you.",
  phones: [
    {
      label: "Italy",
      display: "+39 344 796 9195",
      href: "+393447969195",
    },
    {
      label: "Italy",
      display: "+39 329 779 8518",
      href: "+393297798518",
    },
    {
      label: "India",
      display: "+91 73472 16526",
      href: "+917347216526",
    },
  ],
  whatsapp: {
    display: "+39 329 779 8518",
    href: "https://wa.me/393297798518",
  },
  offices: [
    {
      country: "Italy",
      lines: ["Via Roma 74, Grumello del Monte", "Bergamo, Italy 24064"],
    },
    {
      country: "Portugal",
      lines: [
        "De Alpine Tourismo Unipessoal Lda",
        "Rua Elias Garcia 173 B",
        "2735-267 Agualva-Cacém, Portugal",
      ],
    },
    {
      country: "India",
      lines: ["H. No. 434, Kot Khalsa, Guru Ramdass", "Amritsar 143001"],
    },
  ],
  languages: ["Hindi", "English", "Punjabi"],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Destinations", href: "/destinations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const phoneLinks = site.phones.map((phone) => ({
  ...phone,
  tel: `tel:${phone.href}`,
}));
