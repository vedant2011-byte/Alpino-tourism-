import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { ServiceCard } from "@/components/cards";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Airport and corporate transfers, city-to-city journeys, cruise and hotel transfers, hourly chauffeur service, weddings, MICE and SIC tours, plus private jet, helicopter and yacht hire.",
  path: "/services",
  image: "/images/airport-night.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Travel, <em>arranged precisely.</em>
          </>
        }
        lead={
          <p>
            Thirteen ways to move through Europe — each one planned
            individually, with the vehicle and timing that suit the journey.
          </p>
        }
        image="/images/airport-night.jpg"
        imageAlt="Luxury van waiting outside a European airport terminal at night"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Chauffeur & transfer services"
            title={
              <>
                Choose the journey <em>you need.</em>
              </>
            }
            text="Transfers are quoted after we confirm the route and vehicle. Private touring, charters and shared tours have their own arrangements, which we explain on each page."
          />
          <div className="grid grid--3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 70}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>

          <div className="note">
            Every service is confirmed individually. We do not publish fixed
            prices because routes, dates and vehicles vary — send your details
            and our team will reply with availability and a clear quotation.
            Private jet, helicopter and yacht arrangements are made with
            trusted third-party operators.
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Not sure where to begin?"
            title={
              <>
                Tell us the journey. <em>We will do the rest.</em>
              </>
            }
            text="If your plans combine several services — an airport pickup, a few days of touring and a transfer to the coast — describe the whole trip and we will build a single plan around it."
            aside={
              <Link href="/contact" className="link-arrow">
                Contact the team
              </Link>
            }
          />
          <div className="tag-row">
            <Link href="/booking" className="btn btn--gold">
              Request a quotation
            </Link>
            <Link href="/faq" className="btn">
              How booking works
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="A quotation, tailored to your journey."
        text="No fixed packages and no hidden extras. Share your route and we will confirm availability, the right vehicle and agreed pricing before your booking is finalised."
        image="/images/city-sclass.jpg"
        imageAlt="Luxury car in a European city square"
      />
    </>
  );
}
