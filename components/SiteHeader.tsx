"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { destinations } from "@/lib/destinations";
import { services } from "@/lib/services";
import { navigation, site } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("is-locked");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className={`site-header${scrolled || menuOpen ? " is-solid" : ""}`}>
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="Alpine Tourismo home">
            <Image
              src="/brand/alpine-tourismo-logo-wide.png"
              alt="Alpine Tourismo — Europe Van Tours"
              width={815}
              height={324}
              priority
            />
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            <ul className="nav-list">
              {navigation.map((item) => {
                if (item.label === "Services") {
                  return (
                    <li className="nav-item" key={item.href}>
                      <Link
                        href={item.href}
                        className="nav-link"
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        Services
                        <span className="nav-caret" aria-hidden="true">
                          ▾
                        </span>
                      </Link>
                      <div className="nav-menu nav-menu--wide">
                        <div className="nav-menu-grid">
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="nav-menu-link"
                            >
                              {service.navLabel}
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="nav-menu-link"
                            style={{ color: "var(--gold)" }}
                          >
                            All services →
                          </Link>
                        </div>
                      </div>
                    </li>
                  );
                }

                if (item.label === "Destinations") {
                  return (
                    <li className="nav-item" key={item.href}>
                      <Link
                        href={item.href}
                        className="nav-link"
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        Destinations
                        <span className="nav-caret" aria-hidden="true">
                          ▾
                        </span>
                      </Link>
                      <div className="nav-menu">
                        <div className="nav-menu-grid">
                          {destinations.map((destination) => (
                            <Link
                              key={destination.slug}
                              href={`/destinations/${destination.slug}`}
                              className="nav-menu-link"
                            >
                              {destination.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </li>
                  );
                }

                return (
                  <li className="nav-item" key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link"
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <a className="header-phone" href="tel:+393297798518">
              +39 329 779 8518
            </a>

            <Link href="/booking" className="btn btn--gold btn--sm">
              Book Now
            </Link>
          </nav>

          <div className="header-actions">
            <Link href="/booking" className="btn btn--gold btn--sm header-book">
              Book
            </Link>
            <button
              type="button"
              className="burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-menu"
        id="mobile-menu"
        data-open={menuOpen ? "true" : "false"}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__top">
          <Link href="/" aria-label="Alpine Tourismo home" onClick={() => setMenuOpen(false)}>
            <Image
              src="/brand/alpine-tourismo-logo-wide.png"
              alt="Alpine Tourismo"
              width={815}
              height={324}
            />
          </Link>
          <div className="mobile-menu__actions">
            <Link href="/booking" className="btn btn--gold btn--sm">
              Book
            </Link>
            <button
              type="button"
              className="burger"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              style={{ position: "static" }}
            >
              <span style={{ transform: "translateY(4px) rotate(45deg)" }} />
              <span style={{ transform: "translateY(-4px) rotate(-45deg)" }} />
            </button>
          </div>
        </div>

        <div className="mobile-menu__inner">
          <nav aria-label="Mobile">
            <ul className="mobile-nav">
              {navigation.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mobile-link"
                    style={{ "--i": index } as React.CSSProperties}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    {item.label}
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                  {item.label === "Services" && (
                    <div className="mobile-sub">
                      {services.slice(0, 6).map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          tabIndex={menuOpen ? 0 : -1}
                        >
                          {service.navLabel}
                        </Link>
                      ))}
                      <Link href="/services" tabIndex={menuOpen ? 0 : -1}>
                        All services
                      </Link>
                    </div>
                  )}
                  {item.label === "Destinations" && (
                    <div className="mobile-sub">
                      {destinations.map((destination) => (
                        <Link
                          key={destination.slug}
                          href={`/destinations/${destination.slug}`}
                          tabIndex={menuOpen ? 0 : -1}
                        >
                          {destination.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/booking"
            className="btn btn--gold btn--block"
            tabIndex={menuOpen ? 0 : -1}
          >
            Book your journey
          </Link>

          <div className="mobile-contact">
            <p className="eyebrow">Speak to us</p>
            {site.phones.map((phone) => (
              <a key={phone.href} href={`tel:${phone.href}`} tabIndex={menuOpen ? 0 : -1}>
                {phone.display} · {phone.label}
              </a>
            ))}
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
            >
              WhatsApp · {site.whatsapp.display}
            </a>
            <a href={`mailto:${site.email}`} tabIndex={menuOpen ? 0 : -1}>
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
