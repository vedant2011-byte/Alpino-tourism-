import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { ServiceCard } from "@/components/cards";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description:
    "Alpine Tourismo is a premium European travel and chauffeur service: personalised journeys, professional drivers, comfortable vehicles and multilingual support in Hindi, English and Punjabi.",
  path: "/about",
  image: "/images/about-chauffeur.jpg",
});

const pillars = [
  {
    title: "Personalised journeys",
    text: "Routes shaped around your interests rather than a fixed itinerary — the landmarks you came to see, and the quieter places between them.",
  },
  {
    title: "Professional chauffeurs",
    text: "Licensed, well-trained drivers who know the roads, arrive on time and treat every journey as a matter of professional pride.",
  },
  {
    title: "Comfortable vehicles",
    text: "A fleet of minivans and Mercedes vehicles, chosen for the size of your group and the length of the journey.",
  },
  {
    title: "Customised routes",
    text: "City to city, airport to hotel, or a full day of sightseeing with stops you have chosen in advance.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Travel Europe <em>the better way.</em>
          </>
        }
        lead={
          <p>
            Welcome to Alpine Tourismo, your partner for unforgettable van tours
            and private chauffeur journeys across Europe.
          </p>
        }
        image="/images/about-chauffeur.jpg"
        imageAlt="Alpine Tourismo chauffeur opening the door of a luxury car in Europe"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split__body">
            <p className="eyebrow">Our story</p>
            <h2>
              Immersive travel, <em>personalised.</em>
            </h2>
            <p>
              At Alpine Tourismo we pride ourselves on delivering immersive and
              personalised travel experiences that capture the essence of
              Europe&rsquo;s rich cultural tapestry. With a deep understanding of
              the continent&rsquo;s diverse destinations and a commitment to
              excellence, we work to make every journey exceptional.
            </p>
            <p>
              Our team is made up of passionate travel enthusiasts. What sets us
              apart is a blend of expertise: extensive knowledge of Europe&rsquo;s
              most iconic landmarks and hidden gems, alongside an understanding
              of the specific needs and preferences of the people we travel with.
            </p>
            <p>
              Whether you are exploring the historic streets of Rome, marvelling
              at the landscapes of the Swiss Alps or savouring the culinary
              delights of Paris, we are here to make your European adventure
              unforgettable.
            </p>
          </Reveal>
          <Reveal className="split__media" delay={120}>
            <Image
              src="/images/cabin-interior.jpg"
              alt="Cream leather interior of an Alpine Tourismo luxury Mercedes van"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
            />
            <span className="split__frame" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="What we stand for"
            title={
              <>
                Four commitments, <em>every journey.</em>
              </>
            }
            text="Nothing elaborate — just the things that make a difference when you are travelling: preparation, comfort, good company and a route that makes sense."
          />
          <div className="feature-grid">
            {pillars.map((pillar, index) => (
              <Reveal className="feature" key={pillar.title} delay={index * 70}>
                <span className="feature__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split__media split__media--wide">
            <Image
              src="/images/city-sclass.jpg"
              alt="Alpine Tourismo Mercedes S-Class in a European city square"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
            />
          </Reveal>
          <Reveal className="split__body" delay={100}>
            <p className="eyebrow">Our team</p>
            <h2>
              Travelling in <em>your own language.</em>
            </h2>
            <p>
              One of our distinguishing features is our team of Indian drivers
              who are fluent in Hindi, English and Punjabi. This ensures seamless
              communication and a comfortable travel experience for guests from
              the Indian subcontinent — and a genuinely warm welcome for anyone
              who values it.
            </p>
            <p>
              Our Indian customer support team is available to answer questions
              about itineraries, vehicles and details of your journey, so nothing
              gets lost in translation. For guests travelling from India, that
              continuity of language and understanding is often the difference
              between a good trip and an effortless one.
            </p>
            <div className="tag-row">
              {site.languages.map((language) => (
                <span className="pill" key={language}>
                  {language}
                </span>
              ))}
              <span className="pill pill--muted">Indian customer support</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Where we travel"
            title={
              <>
                Italy at heart, <em>Europe in reach.</em>
              </>
            }
            text="Our offices are in Bergamo, Lisbon and Amritsar. Our journeys cover Italy and the destinations across Europe we are asked about most, with availability confirmed for each itinerary."
            aside={
              <Link href="/destinations" className="link-arrow">
                Destinations
              </Link>
            }
          />
          <div className="contact-cards">
            {site.offices.map((office) => (
              <div className="contact-card" key={office.country}>
                <h3>{office.country} office</h3>
                <address>
                  {office.lines.map((line) => (
                    <span key={line} style={{ display: "block" }}>
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title={
              <>
                The services behind <em>the journey.</em>
              </>
            }
            aside={
              <Link href="/services" className="link-arrow">
                All services
              </Link>
            }
          />
          <div className="grid grid--3">
            {[services[0], services[2], services[6]].map((service, index) => (
              <Reveal key={service.slug} delay={index * 80}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Real feedback"
            title={
              <>
                Guests who <em>travelled with us.</em>
              </>
            }
            aside={
              <Link href="/testimonials" className="link-arrow">
                Read more
              </Link>
            }
          />
          <div className="quotes">
            {testimonials.map((testimonial, index) => (
              <Reveal className="quote" key={testimonial.name} delay={index * 80}>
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

      <CtaBand
        title="Let us plan the journey with you."
        text="Share your route and dates and we will reply with availability and a quotation. You can also reach our team in Hindi, English or Punjabi."
        image="/images/hero-alpine.jpg"
        imageAlt="Luxury van on an alpine road"
      />
    </>
  );
}
