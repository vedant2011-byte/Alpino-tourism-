import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import IntroExperience from "@/components/IntroExperience";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { DestinationCard, ServiceCard, VehicleCard } from "@/components/cards";
import { destinations } from "@/lib/destinations";
import { faqs } from "@/lib/faqs";
import { fleet } from "@/lib/fleet";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

const baseMetadata: Metadata = pageMetadata({
  title: "Premium European Chauffeur Services & Private Van Tours",
  description:
    "Explore Europe in exceptional comfort with Alpine Tourismo — premium chauffeur services, private van tours and personalised journeys across Italy, France, Switzerland and beyond.",
  path: "/",
});

const homeMetadata: Metadata = {
  ...baseMetadata,
  title: {
    absolute: "Alpine Tourismo | Premium European Chauffeur & Van Tours",
  },
};

const features = [
  {
    title: "Elite Chauffeurs",
    text: "Licensed, well-trained drivers focused on safe, smooth and reliable journeys across Europe.",
    icon: (
      <path
        d="M4 19h16M6 19V9l6-4 6 4v10M9 19v-5h6v5"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Round the clock",
    text: "We operate 24/7 so travel plans run smoothly at any hour, with support when you need it.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.1" fill="none" />
        <path d="M12 8v4.5l3 1.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "A warm welcome",
    text: "Your driver meets you at arrivals with a name sign and personally assists with a smooth pickup.",
    icon: (
      <path
        d="M4 20c0-4 3.6-6 8-6s8 2 8 6M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "European reach",
    text: "Major cities and scenic destinations across Europe, with consistent service quality every time.",
    icon: (
      <path
        d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
];

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <IntroExperience />

      <section className="hero">
        <div className="hero__media">
          <Image
            src="/images/hero-alpine.jpg"
            alt="Black Alpine Tourismo luxury van on an alpine road at dusk"
            fill
            priority
            sizes="100vw"
            quality={84}
          />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">Curated European elegance</p>
            <h1>
              Explore Europe in <em>Exceptional Comfort.</em>
            </h1>
            <p className="hero__sub">
              Discover Europe with premium chauffeur services, private van tours
              and personalised journeys.
            </p>
            <div className="hero__actions">
              <Link href="/booking" className="btn btn--gold">
                Book your journey
              </Link>
              <Link href="/services" className="btn">
                Explore our services
              </Link>
            </div>
          </div>
          <div className="hero__aside">
            <span>
              <strong>Europe Van Tours</strong>
            </span>
            <span>Italy · France · Switzerland · Beyond</span>
            <span>Hindi · English · Punjabi</span>
          </div>
        </div>
        <span className="hero__scroll" aria-hidden="true" />
      </section>

      <section className="section" id="welcome">
        <div className="container split">
          <Reveal className="split__media">
            <Image
              src="/images/about-chauffeur.jpg"
              alt="Alpine Tourismo chauffeur welcoming a guest outside a European hotel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
            />
            <span className="split__frame" aria-hidden="true" />
          </Reveal>
          <Reveal className="split__body" delay={120}>
            <p className="eyebrow">Welcome to Alpine Tourismo</p>
            <h2>
              Europe, arranged with care <em>around you.</em>
            </h2>
            <p>
              Alpine Tourismo is a premium European travel and chauffeur service
              built for travellers who would rather experience Europe than
              manage it. From the moment you land to the last stretch of a
              long journey, a professional driver and a comfortable vehicle are
              waiting.
            </p>
            <p>
              Our team speaks Hindi, English and Punjabi and understands the
              details that make travel comfortable — clear communication,
              sensible timings, help with luggage and routes shaped around what
              you actually want to see.
            </p>
            <div className="signature">
              <span className="signature__mark" aria-hidden="true">
                A
              </span>
              <div>
                <span className="signature__name">Alpine Tourismo</span>
                <span className="signature__role">
                  Private travel &amp; chauffeur service · Europe
                </span>
              </div>
            </div>
            <div className="tag-row">
              <Link href="/about" className="link-arrow">
                Our story
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Why travel with us"
            title={
              <>
                The difference is in <em>the details.</em>
              </>
            }
            text="Reliable service, experienced drivers and thoughtfully planned journeys across Europe — with attention to detail and consistent quality you can trust."
            aside={
              <Link href="/about" className="link-arrow">
                About us
              </Link>
            }
          />
          <div className="feature-grid">
            {features.map((feature, index) => (
              <Reveal className="feature" key={feature.title} delay={index * 80}>
                <span className="feature__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <svg
                  className="feature__icon"
                  viewBox="0 0 24 24"
                  role="presentation"
                  aria-hidden="true"
                >
                  {feature.icon}
                </svg>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our services"
            title={
              <>
                Every journey, <em>considered.</em>
              </>
            }
            text="Transfers, private touring and occasions that call for something more — each service planned with the same quiet attention."
            aside={
              <Link href="/services" className="link-arrow">
                All thirteen services
              </Link>
            }
          />
          <div className="grid grid--3">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 80}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="The fleet"
            title={
              <>
                Vehicles chosen for <em>the road ahead.</em>
              </>
            }
            text="From an executive saloon for two to a sixteen-seat Sprinter for a group, every vehicle is chauffeur-driven and prepared for your journey."
            aside={
              <Link href="/fleet" className="link-arrow">
                View the fleet
              </Link>
            }
          />
          <div className="grid grid--3">
            {[fleet[1], fleet[3], fleet[4]].map((vehicle, index) => (
              <Reveal key={vehicle.slug} delay={index * 80}>
                <VehicleCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Destinations"
            title={
              <>
                Europe, <em>curated.</em>
              </>
            }
            text="Eight destinations we know well — from Italian cities and Parisian boulevards to the Icelandic coast and the Swiss Alps."
            aside={
              <Link href="/destinations" className="link-arrow">
                All destinations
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
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title={
              <>
                Three steps to <em>the open road.</em>
              </>
            }
            text="Every booking is quoted personally, because every journey is different. Here is how it comes together."
          />
          <div className="steps">
            <Reveal className="step">
              <span className="step__num">01</span>
              <h3>Share your journey</h3>
              <p>
                Tell us your route, dates, passenger numbers and the service you
                have in mind. Add flight or cruise details if they help.
              </p>
            </Reveal>
            <Reveal className="step" delay={100}>
              <span className="step__num">02</span>
              <h3>Confirm the details</h3>
              <p>
                Our team replies with availability, the recommended vehicle and
                agreed pricing. Your booking is confirmed once you receive that
                confirmation.
              </p>
            </Reveal>
            <Reveal className="step" delay={200}>
              <span className="step__num">03</span>
              <h3>Meet your driver</h3>
              <p>
                On the day, your driver arrives at the pickup point with a name
                sign, ready to assist, and takes you safely to your destination.
              </p>
            </Reveal>
          </div>
          <div className="tag-row" style={{ marginTop: 34 }}>
            <Link href="/booking" className="btn btn--gold">
              Request a quotation
            </Link>
            <Link href="/faq" className="btn btn--light">
              Read the FAQ
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Real feedback"
            title={
              <>
                In our guests&rsquo; <em>words.</em>
              </>
            }
            aside={
              <Link href="/testimonials" className="link-arrow">
                All testimonials
              </Link>
            }
          />
          <div className="quotes">
            {testimonials.map((testimonial, index) => (
              <Reveal className="quote" key={testimonial.name} delay={index * 90}>
                <span className="quote__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p className="quote__text">{testimonial.quote}</p>
                <div className="quote__person">
                  <span className="quote__name">{testimonial.name}</span>
                  <span className="quote__place">{testimonial.place}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Good to know"
            title={
              <>
                Questions, <em>answered.</em>
              </>
            }
            text="A few things guests ask before they travel. If yours is not here, our team is a message away."
            aside={
              <Link href="/faq" className="link-arrow">
                All questions
              </Link>
            }
          />
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </section>

      <CtaBand
        title="Ready to explore Europe in true comfort?"
        text={`Tell us where you would like to go. We will reply with availability and a quotation — no fixed packages, no guesswork. Or call us on ${site.phones[1].display}.`}
      />
    </>
  );
}
