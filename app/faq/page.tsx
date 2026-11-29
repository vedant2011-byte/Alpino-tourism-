import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently asked questions",
  description:
    "Answers on custom routes, sightseeing stops, luggage, booking changes, flight and cruise details, quotations and what happens after confirmation.",
  path: "/faq",
  image: "/images/about-chauffeur.jpg",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Good to know"
        title={
          <>
            Frequently asked <em>questions.</em>
          </>
        }
        lead={
          <p>
            The practical details guests ask about most, answered from our
            published services and terms. If your question is not here, our team
            is one message away.
          </p>
        }
        image="/images/about-chauffeur.jpg"
        imageAlt="Chauffeur welcoming a guest outside a European hotel"
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section className="section">
        <div className="container">
          <FaqList />

          <div className="note">
            These answers reflect what Alpine Tourismo publishes about its
            services and terms. They are not a guarantee of availability on any
            particular date — every journey is confirmed individually. For
            anything unclear, please{" "}
            <Link href="/contact" style={{ color: "var(--gold-light)" }}>
              contact our team
            </Link>
            .
          </div>
        </div>
      </section>

      <CtaBand
        title="Still deciding? Ask us directly."
        text="Send your route and dates and we will answer with availability, the right vehicle and a clear quotation."
        image="/images/airport-night.jpg"
        imageAlt="Luxury van waiting at an airport terminal"
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer.join(" "),
            },
          })),
        }}
      />
    </>
  );
}
