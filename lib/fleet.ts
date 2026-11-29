export type Vehicle = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  description: string;
  capacity?: string;
  bodyType: string;
  luggage: string;
  features: string[];
};

export const fleet: Vehicle[] = [
  {
    slug: "standard-mini-van",
    name: "Standard Mini Van",
    tagline: "Comfort for smaller groups",
    bodyType: "Minivan",
    image: "/images/fleet/mini-taxi.png",
    imageAlt:
      "Black standard mini van photographed on a cobbled European street",
    description:
      "A comfortable minivan for small groups exploring cities, with smooth travel and generous luggage space. A practical choice for airport transfers, hotel changes and shorter private transfers.",
    luggage:
      "Generous luggage space for a small group. Exact capacity depends on the number of passengers — tell us what you are travelling with and we will confirm the right vehicle.",
    features: [
      "Comfortable seating for small groups",
      "Generous luggage space",
      "Smooth, quiet ride in the city",
      "Professional chauffeur",
    ],
  },
  {
    slug: "mercedes-vito",
    name: "Mercedes Vito 8+1 Seater",
    tagline: "The group travel standard",
    bodyType: "Van",
    image: "/images/fleet/8-1.png",
    imageAlt: "Black Mercedes Vito van with 8+1 seating on a European street",
    description:
      "A spacious Mercedes Vito with 8 plus 1 seating, offering comfortable group travel with ample luggage space. Well suited to families, small tour groups and corporate teams travelling together.",
    capacity: "8 + 1 seats",
    luggage:
      "Ample luggage space alongside the seating. Share your passenger and suitcase count and our team will confirm the arrangement.",
    features: [
      "8 plus 1 seating configuration",
      "Spacious, comfortable interior",
      "Ample luggage space",
      "Professional chauffeur",
    ],
  },
  {
    slug: "mercedes-sprinter-10",
    name: "Mercedes Sprinter 10 Seater",
    tagline: "Space for the whole group",
    bodyType: "Minibus",
    image: "/images/fleet/10-1.png",
    imageAlt: "Black Mercedes Sprinter 10 seater van in a European town",
    description:
      "A Mercedes Sprinter with ten seats, offering spacious interiors, a smooth ride and generous luggage capacity for group travel. Ideal when the itinerary includes several stops and everyone wants to stay together.",
    capacity: "10 seats",
    luggage:
      "Generous luggage capacity for group travel. Exact luggage arrangements are confirmed against your passenger numbers.",
    features: [
      "Ten-seat group layout",
      "Spacious interior",
      "Smooth ride on longer journeys",
      "Generous luggage capacity",
    ],
  },
  {
    slug: "mercedes-sprinter-16",
    name: "Mercedes Sprinter 16 Seater",
    tagline: "Group journeys, one vehicle",
    bodyType: "Minibus",
    image: "/images/fleet/16-1.png",
    imageAlt: "Black Mercedes Sprinter 16 seater minibus on a cobbled street",
    description:
      "A Mercedes Sprinter with sixteen seats, providing spacious interiors and a smooth ride for larger groups, with generous luggage capacity. A practical solution for delegations, celebrations and multi-day tours.",
    capacity: "16 seats",
    luggage:
      "Generous luggage capacity. For full groups, luggage space is shared — our team will confirm what fits for your itinerary.",
    features: [
      "Sixteen-seat layout",
      "Spacious interiors for larger groups",
      "Smooth ride over longer distances",
      "Generous luggage capacity",
    ],
  },
  {
    slug: "mercedes-s-class",
    name: "Mercedes S-Class",
    tagline: "The executive standard",
    bodyType: "Executive saloon",
    image: "/images/fleet/s-class-1.png",
    imageAlt: "Black Mercedes S-Class saloon photographed in a European city",
    description:
      "Refined comfort, a quiet ride and elegant design for premium travel. The S-Class is our choice for executive transfers, airport arrivals and occasions that call for a little more ceremony.",
    luggage:
      "Luggage space is suited to a small number of passengers. Tell us what you are carrying and we will advise whether a larger vehicle is better.",
    features: [
      "Refined, quiet ride",
      "Elegant interior and exterior design",
      "Advanced comfort features",
      "Professional chauffeur",
    ],
  },
];

export const fleetBySlug = new Map(fleet.map((v) => [v.slug, v]));
