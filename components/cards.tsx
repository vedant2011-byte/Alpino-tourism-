import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/destinations";
import type { Service } from "@/lib/services";
import type { Vehicle } from "@/lib/fleet";

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <article className="service-card">
      <div className="service-card__media">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={78}
        />
        {typeof index === "number" && (
          <span className="service-card__index">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="service-card__body">
        <h3 className="service-card__title">
          <Link href={`/services/${service.slug}`}>{service.name}</Link>
        </h3>
        <p className="service-card__text">{service.summary}</p>
        <div className="service-card__foot">
          <Link href={`/services/${service.slug}`} className="link-arrow">
            Discover
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="dest-card"
      aria-label={`${destination.name} destination guide`}
    >
      <Image
        src={destination.image}
        alt={destination.imageAlt}
        fill
        sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 25vw"
        quality={80}
      />
      <div className="dest-card__body">
        <div>
          <h3 className="dest-card__name">{destination.name}</h3>
          <span className="dest-card__meta">{destination.region}</span>
        </div>
        <span className="dest-card__arrow" aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="fleet-card">
      <div className="fleet-card__media">
        <div className="fleet-card__ring">
          <Image
            src={vehicle.image}
            alt={vehicle.imageAlt}
            fill
            sizes="(max-width: 720px) 80vw, 260px"
            quality={82}
          />
        </div>
      </div>
      <div className="fleet-card__body">
        <h3 className="fleet-card__name">{vehicle.name}</h3>
        <p className="fleet-card__desc">{vehicle.description}</p>
        <div className="fleet-card__specs">
          {vehicle.capacity ? (
            <span className="pill">{vehicle.capacity}</span>
          ) : null}
          <span className="pill pill--muted">{vehicle.bodyType}</span>
          <span className="pill pill--muted">Chauffeur driven</span>
        </div>
        <div className="fleet-card__foot">
          <Link href={`/booking?vehicle=${vehicle.slug}`} className="btn btn--sm">
            Reserve this vehicle
          </Link>
        </div>
      </div>
    </article>
  );
}
