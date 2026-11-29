import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { posts, postsBySlug } from "@/lib/blog";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = postsBySlug.get(slug);
  if (!post) return { title: "Article not found" };

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = postsBySlug.get(slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug);

  return (
    <>
      <PageHero
        compact
        eyebrow={post.category}
        title={post.title}
        lead={<p>{post.excerpt}</p>}
        image={post.image}
        imageAlt={post.imageAlt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/blog" },
          { label: post.title },
        ]}
      >
        <div className="post-meta" style={{ marginTop: 24, marginBottom: 0 }}>
          <span style={{ color: "var(--gold)" }}>{post.category}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <article className="article">
            <div className="article__hero">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 780px"
                quality={82}
              />
            </div>

            <div className="prose">
              {post.body.map((block, index) => {
                if (block.type === "h2") {
                  return <h2 key={`${block.type}-${index}`}>{block.text}</h2>;
                }
                if (block.type === "ul") {
                  return (
                    <ul key={`${block.type}-${index}`}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={`${block.type}-${index}`}>{block.text}</p>;
              })}
            </div>

            <div className="tag-row" style={{ marginTop: 40 }}>
              <Link href="/booking" className="btn btn--gold">
                Plan your journey
              </Link>
              <Link href="/services" className="btn">
                Explore our services
              </Link>
            </div>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Continue reading</p>
                <h2 className="section-head__title">
                  Related <em>articles.</em>
                </h2>
              </div>
              <div className="section-head__aside">
                <Link href="/blog" className="link-arrow">
                  The journal
                </Link>
              </div>
            </div>
            <div className="post-grid">
              {related.map((item) => (
                <article className="post-card" key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="post-card__media"
                    aria-label={item.title}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      quality={78}
                    />
                  </Link>
                  <div className="post-card__body">
                    <div className="post-meta">
                      <span style={{ color: "var(--gold)" }}>
                        {item.category}
                      </span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3>
                      <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p>{item.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Ready to travel without the logistics?"
        text="Tell us the cities and dates and we will plan the driving, the timings and the comfort."
        image="/images/cabin-interior.jpg"
        imageAlt="Luxury van interior"
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          image: `${site.url}${post.image}`,
          articleSection: post.category,
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
            logo: `${site.url}/brand/alpine-tourismo-logo-wide.png`,
          },
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          url: `${site.url}/blog/${post.slug}`,
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
    </>
  );
}
