import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";
import { fleet } from "@/lib/fleet";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Our fleet",
  description:
    "Chauffeur-driven Mercedes S-Class, Vito 8+1, Sprinter 10 and 16 seaters, and a standard minivan — comfortable vehicles for every European journey.",
  path: "/fleet",
  image: "/images/cabin-interior.jpg",
});

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="The fleet"
        title={
          <>
            Travel in a vehicle <em>fit for the journey.</em>
          </>
        }
        lead={
          <p>
            Executive saloons, eight-seat Vitos and spacious Sprinters — each one
            chauffeur-driven, prepared for the road and matched to your group.
          </p>
        }
        image="/images/cabin-interior.jpg"
        imageAlt="Luxury leather passenger cabin of an Alpine Tourismo van"
        crumbs={[{ label: "Home", href: "/" }, { label: "Fleet" }]}
      />

      <section className="section">
        <div className="container">
          <div className="note" style={{ marginTop: 0, marginBottom: 20 }}>
            Passenger and luggage information below reflects what is published
            for each vehicle. We do not quote exact luggage capacities because
            they depend on the group and the bags — tell us what you are
            travelling with and our team will confirm the right vehicle.
          </div>

          {fleet.map((vehicle, index) => (
            <div
              className={`fleet-detail${
                index % 2 === 1 ? " fleet-detail--reverse" : ""
              }`}
              key={vehicle.slug}
            >
              <Reveal className="fleet-detail__media">
                <div className="fleet-detail__ring">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    quality={86}
                  />
                </div>
              </Reveal>
              <Reveal className="fleet-detail__body" delay={100}>
                <p className="eyebrow">{vehicle.tagline}</p>
                <h2>{vehicle.name}</h2>
                <p className="fleet-detail__desc">{vehicle.description}</p>

                <div className="fleet-card__specs">
                  {vehicle.capacity ? (
                    <span className="pill">{vehicle.capacity}</span>
                  ) : (
                    <span className="pill">{vehicle.bodyType}</span>
                  )}
                  <span className="pill pill--muted">Professional chauffeur</span>
                  <span className="pill pill--muted">Europe-wide</span>
                </div>

                <ul className="spec-list">
                  {vehicle.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                  <li>{vehicle.luggage}</li>
                </ul>

                <div className="tag-row" style={{ marginTop: 0 }}>
                  <Link
                    href={`/booking?vehicle=${vehicle.slug}`}
                    className="btn btn--gold"
                  >
                    Reserve this vehicle
                  </Link>
                  <Link href="/contact" className="btn">
                    Ask a question
                  </Link>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt section--tight">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Not sure which to choose?</p>
              <h2 className="section-head__title">
                We will match the vehicle <em>to the journey.</em>
              </h2>
            </div>
            <div className="section-head__aside">
              <a href={`tel:${site.phones[0].href}`} className="link-arrow">
                Call {site.phones[0].display}
              </a>
            </div>
          </div>
          <p className="lead">
            Share your passenger numbers, luggage and route. For long transfers
            we may recommend a larger van for comfort; for arrivals and city
            journeys, the S-Class or a Vito is often the better fit.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your vehicle, waiting where you land."
        text="Tell us your journey and we will confirm the right vehicle, availability and a clear quotation."
        image="/images/hero-alpine.jpg"
        imageAlt="Alpine Tourismo van on a mountain road"
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Alpine Tourismo fleet",
          itemListElement: fleet.map((vehicle, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: vehicle.name,
            description: vehicle.description,
          })),
        }}
      />
    </>
  );
}
