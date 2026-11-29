import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms and conditions",
  description:
    "Alpine Tourismo booking terms: confirmation, pricing, payment, modifications, cancellations, luggage, belongings, delays and passenger responsibilities.",
  path: "/terms-and-conditions",
});

const sections = [
  { id: "booking", label: "Booking & confirmation" },
  { id: "payments", label: "Payments & pricing" },
  { id: "changes", label: "Cancellations & changes" },
  { id: "responsibilities", label: "Service responsibilities" },
  { id: "luggage", label: "Luggage & travel" },
  { id: "safety", label: "Safety & conduct" },
  { id: "liability", label: "Liability" },
  { id: "updates", label: "Policy updates" },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Legal"
        title="Terms and conditions"
        lead={
          <p>
            The terms that apply when you use Alpine Tourismo&rsquo;s services.
            They are intended to ensure a smooth, safe and reliable travel
            experience across Italy and Europe.
          </p>
        }
        image="/images/destinations/switzerland.jpg"
        imageAlt="Swiss alpine landscape"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and conditions" },
        ]}
      />

      <section className="section">
        <div className="container legal">
          <nav className="legal-nav" aria-label="On this page">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
          </nav>

          <div className="legal-body">
            <p>
              By using Alpine Tourismo&rsquo;s services, you agree to the
              following terms and conditions. These terms ensure a smooth, safe
              and reliable travel experience for all our customers across Italy
              and Europe.
            </p>

            <h2 id="booking">Booking and confirmation</h2>
            <ul>
              <li>
                <strong>Advance booking.</strong> All bookings must be made
                through our website, phone or email with accurate travel details.
              </li>
              <li>
                <strong>Confirmation process.</strong> Your booking is confirmed
                only after receiving a confirmation message from our team along
                with agreed pricing.
              </li>
            </ul>

            <h2 id="payments">Payments and pricing</h2>
            <ul>
              <li>
                <strong>Transparent pricing.</strong> All prices are shared in
                advance. No hidden charges apply unless additional services are
                requested.
              </li>
              <li>
                <strong>Payment terms.</strong> Payments may be required in
                advance or at the time of service, depending on the booking type.
              </li>
            </ul>

            <h2 id="changes">Cancellations and changes</h2>
            <ul>
              <li>
                <strong>Booking modifications.</strong> Changes to bookings must
                be informed in advance and are subject to availability.
              </li>
              <li>
                <strong>Cancellation policy.</strong> Cancellations made within a
                specific time frame may be eligible for partial or full refunds,
                depending on the situation.
              </li>
            </ul>

            <h2 id="responsibilities">Service responsibilities</h2>
            <ul>
              <li>
                <strong>Timely service.</strong> We aim to provide punctual
                pickups and drop-offs; however, delays due to traffic or
                unforeseen circumstances may occur.
              </li>
              <li>
                <strong>Customer responsibility.</strong> Customers must provide
                correct details and be ready at the scheduled pickup time.
              </li>
            </ul>

            <h2 id="luggage">Luggage and travel</h2>
            <ul>
              <li>
                <strong>Luggage policy.</strong> Passengers are responsible for
                carrying luggage within the vehicle capacity limits.
              </li>
              <li>
                <strong>Personal belongings.</strong> Alpine Tourismo is not
                responsible for lost or forgotten items inside vehicles.
              </li>
            </ul>

            <h2 id="safety">Safety and conduct</h2>
            <ul>
              <li>
                <strong>Passenger conduct.</strong> All passengers are expected to
                behave respectfully. Any damage to vehicles may result in
                additional charges.
              </li>
              <li>
                <strong>Driver authority.</strong> Drivers have the right to
                refuse service in case of unsafe or inappropriate behaviour.
              </li>
            </ul>

            <h2 id="liability">Liability</h2>
            <ul>
              <li>
                <strong>Service limitations.</strong> We are not liable for delays
                caused by external factors such as weather, road conditions or
                government restrictions.
              </li>
              <li>
                <strong>Third-party services.</strong> We may work with trusted
                partners; however, liability for their services may vary.
              </li>
            </ul>

            <h2 id="updates">Policy updates</h2>
            <p>
              Alpine Tourismo reserves the right to update these terms at any
              time. Customers are advised to review this page regularly to stay
              informed.
            </p>

            <p style={{ marginTop: 34 }}>
              Questions about these terms? Email{" "}
              <a href={`mailto:${site.email}`} className="gold">
                {site.email}
              </a>{" "}
              or read our{" "}
              <Link href="/privacy-policy" className="gold">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
