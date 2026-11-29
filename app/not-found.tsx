import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="notfound">
      <div>
        <p className="eyebrow eyebrow--center">Off the map</p>
        <p className="notfound__code" aria-hidden="true">
          404
        </p>
        <h1>This route does not exist.</h1>
        <p>
          The page may have moved, or the address may be incomplete. Let us guide
          you back to the journey.
        </p>
        <div
          className="tag-row"
          style={{ justifyContent: "center", marginTop: 8 }}
        >
          <Link href="/" className="btn btn--gold">
            Return home
          </Link>
          <Link href="/booking" className="btn">
            Book a journey
          </Link>
          <Link href="/contact" className="btn">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
