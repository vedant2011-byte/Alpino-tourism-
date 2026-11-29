import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = pageMetadata({
  title: "Testimonials",
  description:
    "Real feedback from Alpine Tourismo guests in Rome, Milan and Florence on punctual drivers, clean vehicles and smooth journeys across Europe.",
  path: "/testimonials",
  image: "/images/destinations/italy.jpg",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Real feedback"
        title={
          <>
            What our guests <em>say.</em>
          </>
        }
        lead={
          <p>
            Feedback published by Alpine Tourismo from guests who travelled with
            us in Rome, Milan and Florence. We have reproduced the wording as
            published and have not added ratings that were not provided.
          </p>
        }
        image="/images/destinations/italy.jpg"
        imageAlt="Historic Italian square with the Leaning Tower of Pisa"
        crumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />

      <section className="section">
        <div className="container">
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

          <div className="note">
            These are the testimonials published on the Alpine Tourismo website.
            We do not display aggregate ratings or review counts that we cannot
            verify.
          </div>
        </div>
      </section>

      <CtaBand
        title="Your journey, next."
        text="Tell us where you would like to go and we will reply with availability, the right vehicle and a quotation."
        image="/images/cabin-interior.jpg"
        imageAlt="Luxury van interior"
      />
    </>
  );
}
