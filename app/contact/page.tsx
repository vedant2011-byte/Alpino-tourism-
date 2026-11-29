import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Speak to Alpine Tourismo in Italy, Portugal or India. Call +39 344 796 9195, +39 329 779 8518 or +91 73472 16526, email info@alpinetourismo.com or message us on WhatsApp.",
  path: "/contact",
  image: "/images/destinations/paris.jpg",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Contact"
        title={
          <>
            We are here <em>when you need us.</em>
          </>
        }
        lead={
          <p>
            Questions about a route, a vehicle or a quotation — reach us by
            phone, email or WhatsApp, in Hindi, English or Punjabi.
          </p>
        }
        image="/images/destinations/paris.jpg"
        imageAlt="Parisian boulevard at golden hour"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            <Reveal>
              <div className="contact-card contact-card--gold" style={{ height: "100%" }}>
                <p className="eyebrow" style={{ marginBottom: 12 }}>
                  European desk
                </p>
                <h3>Call us in Italy</h3>
                <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
                  {site.phones
                    .filter((phone) => phone.label === "Italy")
                    .map((phone) => (
                      <a
                        key={phone.href}
                        href={`tel:${phone.href}`}
                        style={{ fontSize: 15, color: "var(--white)" }}
                      >
                        {phone.display}
                      </a>
                    ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="contact-card" style={{ height: "100%" }}>
                <p className="eyebrow" style={{ marginBottom: 12 }}>
                  India desk
                </p>
                <h3>Indian customer support</h3>
                <a
                  href={`tel:${site.phones[2].href}`}
                  style={{ fontSize: 15, color: "var(--white)" }}
                >
                  {site.phones[2].display}
                </a>
                <p style={{ marginTop: 12 }}>
                  Support in Hindi, English and Punjabi for guests travelling
                  from India.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="contact-card" style={{ height: "100%" }}>
                <p className="eyebrow" style={{ marginBottom: 12 }}>
                  Write to us
                </p>
                <h3>Email &amp; WhatsApp</h3>
                <div style={{ display: "grid", gap: 8, marginTop: 4 }}>
                  <a
                    href={`mailto:${site.email}`}
                    style={{ fontSize: 15, color: "var(--white)" }}
                  >
                    {site.email}
                  </a>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp · {site.whatsapp.display}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt section--tight">
        <div className="container contact-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Send a message</p>
              <h2
                style={{
                  fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)",
                  marginBottom: 18,
                }}
              >
                How can we help?
              </h2>
              <p className="lead" style={{ marginBottom: 28 }}>
                For a quotation, include your route, dates, passenger numbers and
                preferred vehicle. For anything else, a note is enough.
              </p>
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <p className="eyebrow">Our offices</p>
              <h2
                style={{
                  fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)",
                  marginBottom: 18,
                }}
              >
                Where we are based.
              </h2>
              <div className="office-list">
                {site.offices.map((office) => (
                  <div className="office" key={office.country}>
                    <span className="office__country">{office.country}</span>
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
              <div className="note">
                Our team operates across European time zones. We do not publish
                fixed office hours, so for urgent travel arrangements please call
                or message us on WhatsApp — that is the fastest way to reach us.
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
