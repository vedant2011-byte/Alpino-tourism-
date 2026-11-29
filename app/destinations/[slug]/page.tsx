import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { DestinationCard } from "@/components/cards";
import { destinations, destinationsBySlug } from "@/lib/destinations";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { servicesBySlug } from "@/lib/services";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinationsBySlug.get(slug);
  if (!destination) return { title: "Destination not found" };

  return pageMetadata({
    title: `${destination.name} private tours & transfers`,
    description: destination.intro[0].slice(0, 155),
    path: `/destinations/${destination.slug}`,
    image: destination.image,
  });
}

export default async function DestinationPage({ params }: Params) {
  const { slug } = await params;
  const destination = destinationsBySlug.get(slug);
  if (!destination) notFound();

  const availableServices = destination.services
    .map((serviceSlug) => servicesBySlug.get(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  const related = destinations
    .filter((item) => item.slug !== destination.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={destination.region}
        title={destination.name}
        lead={<p>{destination.tagline}</p>}
        image={destination.image}
        imageAlt={destination.imageAlt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split__body">
            <p className="eyebrow">Travel introduction</p>
            <h2>
              Arriving in <em>{destination.name}.</em>
            </h2>
            {destination.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="tag-row">
              <Link href="/booking" className="btn btn--gold">
                Plan a {destination.name} journey
              </Link>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Ask on WhatsApp
              </a>
            </div>
            <div className="note note--cream" style={{ color: "var(--muted)" }}>
              {destination.travelNote}
            </div>
          </Reveal>

          <Reveal className="split__media" delay={100}>
            <Image
              src={destination.image}
              alt={destination.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={84}
            />
            <span className="split__frame" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Suggested sightseeing</p>
              <h2 className="section-head__title">
                What we would <em>show you.</em>
              </h2>
              <p className="section-head__text">
                Suggestions, not a fixed itinerary. Tell us which appeal and we
                will build the day around them.
              </p>
            </div>
          </div>

          <div className="grid grid--4">
            {destination.sights.map((sight, index) => (
              <Reveal key={sight.title} delay={(index % 4) * 70}>
                <article
                  className="contact-card"
                  style={{ height: "100%", padding: 26 }}
                >
                  <span className="feature__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{sight.title}</h3>
                  <p>{sight.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Transport & touring</p>
              <h2 className="section-head__title">
                Services in <em>{destination.name}.</em>
              </h2>
              <p className="section-head__text">
                Availability is confirmed for your dates before we quote. Tell us
                the service you need and we will check it.
              </p>
            </div>
            <div className="section-head__aside">
              <Link href="/services" className="link-arrow">
                All services
              </Link>
            </div>
          </div>

          <div className="destination-services">
            {availableServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className=""
              >
                {service.navLabel}
              </Link>
            ))}
          </div>

          <div className="tag-row" style={{ marginTop: 30 }}>
            <Link href="/booking" className="btn btn--gold">
              Request a quotation
            </Link>
            <Link href="/contact" className="btn">
              Speak to our team
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="section-head__title">
                Nearby <em>destinations.</em>
              </h2>
            </div>
            <div className="section-head__aside">
              <Link href="/destinations" className="link-arrow">
                All destinations
              </Link>
            </div>
          </div>
          <div className="grid grid--3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <DestinationCard destination={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Let us plan your time in ${destination.name}.`}
        text="Send your dates and the places you would like to see. We will confirm availability, recommend a vehicle and reply with a quotation."
        image={destination.image}
        imageAlt={destination.imageAlt}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: destination.name,
          description: destination.intro[0],
          touristType: "Luxury travellers",
          url: `${site.url}/destinations/${destination.slug}`,
          includesAttraction: destination.sights.map((sight) => ({
            "@type": "TouristAttraction",
            name: sight.title,
            description: sight.text,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Destinations", path: "/destinations" },
          {
            name: destination.name,
            path: `/destinations/${destination.slug}`,
          },
        ])}
      />
    </>
  );
}

