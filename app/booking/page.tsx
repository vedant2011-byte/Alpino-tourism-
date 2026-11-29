import type { Metadata } from "next";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Book your journey",
  description:
    "Request a premium chauffeur or private van journey across Europe. Share your route, date and vehicle preference and our team will reply with availability and a quotation.",
  path: "/booking",
  image: "/images/city-sclass.jpg",
});

export default function BookingPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Booking"
        title={
          <>
            Request your <em>journey.</em>
          </>
        }
        lead={
          <p>
            Tell us where you are going and when. We will confirm availability,
            recommend the right vehicle and reply with a quotation — usually
            within one working day.
          </p>
        }
        image="/images/city-sclass.jpg"
        imageAlt="Luxury car waiting in a European city square at dusk"
        crumbs={[{ label: "Home", href: "/" }, { label: "Booking" }]}
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal>
            <BookingForm />
          </Reveal>

          <Reveal delay={100}>
            <div className="contact-cards">
              <div className="contact-card contact-card--gold">
                <h3>How your booking is confirmed</h3>
                <ol
                  style={{
                    display: "grid",
                    gap: 14,
                    margin: "16px 0 0",
                    counterReset: "n",
                  }}
                >
                  {[
                    "You send the request with your route and details.",
                    "Our team checks availability and replies with a quotation.",
                    "Your booking is confirmed once you receive that confirmation from us.",
                  ].map((step, index) => (
                    <li key={step} style={{ display: "flex", gap: 12 }}>
                      <span className="gold" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="contact-card">
                <h3>Prefer to talk?</h3>
                <p>
                  Our team can help you plan the route directly, in Hindi,
                  English or Punjabi.
                </p>
                <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
                  {site.phones.map((phone) => (
                    <a key={phone.href} href={`tel:${phone.href}`}>
                      {phone.display}{" "}
                      <span style={{ color: "var(--muted-dim)" }}>
                        · {phone.label}
                      </span>
                    </a>
                  ))}
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp · {site.whatsapp.display}
                  </a>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </div>

              <div className="contact-card">
                <h3>Good to know</h3>
                <p>
                  No payment is taken through this website. Prices are quoted
                  individually because routes, dates and vehicles vary. Changes
                  to a confirmed booking must be requested in advance and are
                  subject to availability.
                </p>
                <p style={{ marginTop: 12 }}>
                  <Link
                    href="/terms-and-conditions"
                    style={{ color: "var(--gold-light)" }}
                  >
                    Read our booking terms →
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
