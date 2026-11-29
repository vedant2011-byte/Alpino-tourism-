import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { DestinationCard } from "@/components/cards";
import { destinations } from "@/lib/destinations";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Destinations",
  description:
    "Explore Italy, Paris, Switzerland, Spain, Iceland, the Netherlands, the United Kingdom and Scandinavia with private chauffeur and van tour services.",
  path: "/destinations",
  image: "/images/destinations/switzerland.jpg",
});

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title={
          <>
            Europe, one <em>considered route</em> at a time.
          </>
        }
        lead={
          <p>
            Eight destinations we are asked about most, with the sightseeing we
            would suggest and the services we can arrange there.
          </p>
        }
        image="/images/destinations/switzerland.jpg"
        imageAlt="Swiss alpine landscape with lake and mountains"
        crumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
      />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Where we travel"
            title={
              <>
                Choose a country. <em>We will shape the days.</em>
              </>
            }
            text="Each guide is an introduction rather than a fixed itinerary. Routes, vehicles and availability are confirmed for your dates when we quote."
            aside={
              <Link href="/booking" className="link-arrow">
                Plan a journey
              </Link>
            }
          />
          <div className="grid grid--4">
            {destinations.map((destination, index) => (
              <Reveal key={destination.slug} delay={(index % 4) * 70}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>

          <div className="note">
            We do not claim that every vehicle or service is available in every
            destination. Some routes, ports and mountain roads have seasonal or
            access restrictions — our team will confirm what is possible before
            your booking is finalised.
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us where Europe should take you."
        text="Send us the cities, the dates and the shape of the trip you have in mind. We will reply with a route, a recommended vehicle and a quotation."
        image="/images/destinations/italy.jpg"
        imageAlt="Historic Italian square"
      />
    </>
  );
}
