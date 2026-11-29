import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/lib/destinations";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import ReplayIntroButton from "./ReplayIntroButton";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Image
              src="/brand/alpine-tourismo-logo-wide.png"
              alt="Alpine Tourismo — Europe Van Tours"
              width={815}
              height={324}
            />
            <p>
              Alpine Tourismo offers reliable travel services across Europe with
              professional drivers, comfortable vehicles and smooth journeys —
              safe, timely and stress-free transfers for airport, city and
              long-distance travel.
            </p>
            <p className="footer-tagline">Europe Van Tours</p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul className="footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/fleet">Fleet</Link>
              </li>
              <li>
                <Link href="/destinations">Destinations</Link>
              </li>
              <li>
                <Link href="/testimonials">Testimonials</Link>
              </li>
              <li>
                <Link href="/blog">Journal</Link>
              </li>
              <li>
                <Link href="/faq">FAQ</Link>
              </li>
              <li>
                <Link href="/booking">Booking</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul className="footer-links">
              {services.slice(0, 8).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>
                    {service.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" style={{ color: "var(--gold)" }}>
                  All services →
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Destinations</h3>
            <ul className="footer-links">
              {destinations.map((destination) => (
                <li key={destination.slug}>
                  <Link href={`/destinations/${destination.slug}`}>
                    {destination.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h3>Get in touch</h3>
            {site.phones.map((phone) => (
              <a key={phone.href} href={`tel:${phone.href}`}>
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp · {site.whatsapp.display}
            </a>

            <div className="footer-office">
              <strong>Italy office</strong>
              <address>
                Via Roma 74, Grumello del Monte
                <br />
                Bergamo, Italy 24064
              </address>
            </div>
            <div className="footer-office">
              <strong>Portugal office</strong>
              <address>
                De Alpine Tourismo Unipessoal Lda
                <br />
                Rua Elias Garcia 173 B
                <br />
                2735-267 Agualva-Cacém
              </address>
            </div>
            <div className="footer-office">
              <strong>India</strong>
              <address>
                H. No. 434, Kot Khalsa, Guru Ramdass
                <br />
                Amritsar 143001
              </address>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} Alpine Tourismo. All rights reserved.
          </p>
          <div className="footer-legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/booking">Book Now</Link>
          </div>
          <ReplayIntroButton />
        </div>
      </div>
    </footer>
  );
}
