import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Alpine Tourismo collects, uses and protects personal information, and how to exercise your data rights.",
  path: "/privacy-policy",
});

const sections = [
  { id: "information-we-collect", label: "Information we collect" },
  { id: "how-we-use-information", label: "How we use it" },
  { id: "data-protection", label: "Data protection" },
  { id: "sharing-information", label: "Sharing information" },
  { id: "your-rights", label: "Your rights" },
  { id: "policy-updates", label: "Policy updates" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Legal"
        title="Privacy policy"
        lead={
          <p>
            How Alpine Tourismo collects, uses and safeguards your personal
            information when you interact with this website and our travel
            services.
          </p>
        }
        image="/images/destinations/paris.jpg"
        imageAlt="European city street at dusk"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy policy" },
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
              At Alpine Tourismo, we are committed to protecting your personal
              information and ensuring a safe and secure experience while using
              our services. This Privacy Policy outlines how we collect, use and
              safeguard your data when you interact with our website and travel
              services.
            </p>

            <h2 id="information-we-collect">Information we collect</h2>
            <ul>
              <li>
                <strong>Personal details.</strong> We may collect your name,
                phone number, email address and booking details when you make
                enquiries or reservations.
              </li>
              <li>
                <strong>Usage data.</strong> Information such as website
                activity, browser type and IP address may be collected to improve
                the user experience.
              </li>
              <li>
                <strong>Communication data.</strong> Any information you provide
                through forms, emails or customer support interactions is
                securely stored.
              </li>
            </ul>

            <h2 id="how-we-use-information">How we use your information</h2>
            <ul>
              <li>
                <strong>Service delivery.</strong> To manage bookings, provide
                travel services and communicate important updates regarding your
                trips.
              </li>
              <li>
                <strong>Customer support.</strong> To respond to enquiries,
                provide assistance and improve our overall service quality.
              </li>
              <li>
                <strong>Improvement and analytics.</strong> To analyse website
                performance and enhance the user experience through better
                services and features.
              </li>
            </ul>

            <h2 id="data-protection">Data protection and security</h2>
            <ul>
              <li>
                <strong>Secure storage.</strong> We use reliable systems and
                security measures to protect your personal data from unauthorised
                access.
              </li>
              <li>
                <strong>Confidential handling.</strong> Your information is
                handled with strict confidentiality and used only for
                service-related purposes.
              </li>
            </ul>

            <h2 id="sharing-information">Sharing of information</h2>
            <ul>
              <li>
                <strong>Trusted partners only.</strong> We may share necessary
                information with trusted service providers for booking and
                operational purposes.
              </li>
              <li>
                <strong>No data selling.</strong> We do not sell, rent or trade
                your personal information to third parties.
              </li>
            </ul>

            <h2 id="your-rights">Your rights</h2>
            <ul>
              <li>
                <strong>Access and control.</strong> You have the right to access,
                update or request deletion of your personal data at any time.
              </li>
              <li>
                <strong>Opt-out options.</strong> You can choose to opt out of
                promotional communications whenever you prefer.
              </li>
            </ul>
            <p>
              To make a privacy request, contact us at{" "}
              <a href={`mailto:${site.email}`} className="gold">
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={`tel:${site.phones[0].href}`} className="gold">
                {site.phones[0].display}
              </a>
              .
            </p>

            <h2 id="policy-updates">Policy updates</h2>
            <p>
              Alpine Tourismo may update this Privacy Policy from time to time. We
              encourage users to review this page regularly to stay informed
              about how we protect your information.
            </p>

            <p style={{ marginTop: 34 }}>
              Read our{" "}
              <Link href="/terms-and-conditions" className="gold">
                terms and conditions
              </Link>{" "}
              for booking, payment and cancellation information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
