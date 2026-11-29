import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "The journal",
  description:
    "Editorial notes on travelling Europe well: planning comfortable city-to-city journeys in Italy and choosing the best times to travel without traffic.",
  path: "/blog",
  image: "/images/destinations/italy.jpg",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="The journal"
        title={
          <>
            Notes on travelling <em>Europe well.</em>
          </>
        }
        lead={
          <p>
            Practical, unhurried guidance from the road — how to plan comfortable
            journeys and when to travel to avoid the crowds.
          </p>
        }
        image="/images/destinations/italy.jpg"
        imageAlt="Italian piazza in the evening"
        crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />

      <section className="section">
        <div className="container">
          <div className="post-grid">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 90}>
                <article className="post-card">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="post-card__media"
                    aria-label={post.title}
                  >
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      quality={80}
                    />
                  </Link>
                  <div className="post-card__body">
                    <div className="post-meta">
                      <span style={{ color: "var(--gold)" }}>{post.category}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p>{post.excerpt}</p>
                    <div className="post-card__foot">
                      <Link href={`/blog/${post.slug}`} className="link-arrow">
                        Read the article
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="note">
            We only publish articles written for Alpine Tourismo. Publication
            dates and bylines are shown only when they are verified, so none are
            displayed here.
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to put the planning behind you?"
        text="Share your route and dates. We will handle the driving, the timing and the details, and reply with a quotation."
        image="/images/hero-alpine.jpg"
        imageAlt="Luxury van on an alpine road"
      />
    </>
  );
}
