import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { ServiceCard } from "@/components/cards";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { services, servicesBySlug } from "@/lib/services";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesBySlug.get(slug);
  if (!service) return { title: "Service not found" };

  return pageMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = servicesBySlug.get(slug);
  if (!service) notFound();

  const related = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.kicker}
        title={service.name}
        lead={<p>{service.summary}</p>}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.navLabel },
        ]}
      />

      <section className="section">
        <div className="container split split--reverse">
          <Reveal className="split__body">
            <p className="eyebrow">The service</p>
            <h2>
              Planned around <em>your journey.</em>
            </h2>
            {service.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="tag-row">
              <Link
                href={`/booking?service=${service.slug}`}
                className="btn btn--gold"
              >
                Request this service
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
          </Reveal>

          <Reveal className="split__media split__media--wide" delay={100}>
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={82}
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="grid grid--2">
            <Reveal>
              <p className="eyebrow">What you can expect</p>
              <h2 style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)" }}>
                Benefits of the journey
              </h2>
              <ul className="spec-list" style={{ marginTop: 26 }}>
                {service.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow">When guests use it</p>
              <h2 style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)" }}>
                Suitable occasions
              </h2>
              <ul className="spec-list" style={{ marginTop: 26 }}>
                {service.useCases.map((useCase) => (
                  <li key={useCase}>{useCase}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="note">{service.goodToKnow}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Continue exploring</p>
              <h2 className="section-head__title">
                Other <em>services.</em>
              </h2>
            </div>
            <div className="section-head__aside">
              <Link href="/services" className="link-arrow">
                All services
              </Link>
            </div>
          </div>
          <div className="grid grid--3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ServiceCard service={item} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Arrange your ${service.name.toLowerCase()}.`}
        text="Send your route, date and passenger details. Our team will confirm availability, recommend the right vehicle and reply with a quotation."
        image={service.image}
        imageAlt={service.imageAlt}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.summary,
          serviceType: service.name,
          provider: {
            "@type": "TravelAgency",
            name: site.name,
            url: site.url,
            telephone: site.phones[0].href,
          },
          areaServed: "Europe",
          url: `${site.url}/services/${service.slug}`,
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
    </>
  );
}
