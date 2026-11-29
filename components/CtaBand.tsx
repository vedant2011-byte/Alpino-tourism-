import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type CtaBandProps = {
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
  primaryLabel?: string;
  primaryHref?: string;
};

export default function CtaBand({
  title,
  text,
  image = "/images/about-chauffeur.jpg",
  imageAlt = "Alpine Tourismo chauffeur opening the door of a luxury car",
  primaryLabel = "Request a quotation",
  primaryHref = "/booking",
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="cta-band__bg" aria-hidden="true">
        <Image src={image} alt={imageAlt} fill sizes="100vw" quality={70} />
      </div>
      <div className="container cta-band__inner">
        <div>
          <p className="eyebrow">Begin your journey</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__actions">
          <Link href={primaryHref} className="btn btn--gold">
            {primaryLabel}
          </Link>
          <a href={`mailto:${site.email}`} className="btn">
            Email our team
          </a>
        </div>
      </div>
    </section>
  );
}
