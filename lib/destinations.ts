export type Destination = {
  slug: string;
  name: string;
  region: string;
  image: string;
  imageAlt: string;
  tagline: string;
  intro: string[];
  sights: { title: string; text: string }[];
  services: string[];
  travelNote: string;
};

export const destinations: Destination[] = [
  {
    slug: "italy",
    name: "Italy",
    region: "Southern Europe",
    image: "/images/destinations/italy.jpg",
    imageAlt: "The Leaning Tower and cathedral square in Pisa, Italy",
    tagline: "Art, coastlines and long lunches",
    intro: [
      "Italy rewards slow travel. The country's great cities are close enough to connect by road, yet each has its own rhythm — Rome's layered history, Florence's Renaissance streets, Venice's waterways and Milan's quiet efficiency.",
      "With a private vehicle, the day is yours: leave before the tour buses, stop where the view opens up, and reach a hill town for lunch without consulting a timetable. Our team helps plan routes that connect the cities with the landscapes between them.",
    ],
    sights: [
      {
        title: "Rome & the Vatican",
        text: "The Colosseum, Roman Forum and St Peter's Basilica, with evenings in Trastevere.",
      },
      {
        title: "Florence & Tuscany",
        text: "Duomo views, Renaissance galleries and the vineyards and hill towns of Chianti.",
      },
      {
        title: "The Amalfi Coast",
        text: "Positano, Ravello and Sorrento, linked by one of Europe's most dramatic coastal roads.",
      },
      {
        title: "Venice & the Veneto",
        text: "Canal-side mornings in Venice and the villas and prosecco country inland.",
      },
    ],
    services: [
      "airport-transfers",
      "city-to-city",
      "hourly-taxi",
      "cruise-transfers",
      "wedding-transfers",
      "sic-tours",
    ],
    travelNote:
      "Italy is our home base, with offices in Bergamo and Amritsar. Route and vehicle availability is confirmed for your dates at quotation.",
  },
  {
    slug: "paris",
    name: "Paris",
    region: "France",
    image: "/images/destinations/paris.jpg",
    imageAlt: "Parisian boulevard with Haussmann buildings at golden hour",
    tagline: "The city that sets the standard",
    intro: [
      "Paris is a city best approached with a little ceremony. Arriving by private car, with the grand boulevards unfolding beyond the window, sets a different tone from the metro and the taxi rank.",
      "We cover airport and station transfers, days at your disposal and onward journeys into Normandy, Champagne or the Loire. For a first visit, we can plan a route that links the landmarks with quieter neighbourhoods.",
    ],
    sights: [
      {
        title: "The Seine & the Eiffel Tower",
        text: "Riverside walks, the Trocadéro viewpoint and evening illuminations.",
      },
      {
        title: "The Louvre & the Marais",
        text: "World-class collections followed by the arcades and courtyards of the Marais.",
      },
      {
        title: "Montmartre",
        text: "Sacre-Cœur, small studios and the café terraces of the old village.",
      },
      {
        title: "Versailles",
        text: "The palace and gardens, an easy day trip from the city by private car.",
      },
    ],
    services: [
      "airport-transfers",
      "hotel-transfers",
      "hourly-taxi",
      "disposal-taxi",
      "city-to-city",
    ],
    travelNote:
      "Paris is offered as its own destination. Transfers within the city and onward journeys into France are confirmed individually.",
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    region: "Central Europe",
    image: "/images/destinations/switzerland.jpg",
    imageAlt: "Swiss Alpine landscape with mountains and a lakeside village",
    tagline: "Alpine roads, engineered beautifully",
    intro: [
      "Switzerland's roads are an experience in themselves: lake shores, mountain passes and tunnels that deliver you into another valley entirely. A private car lets you travel at the pace the landscape deserves.",
      "We connect Zurich, Geneva and Basel with Lucerne, Interlaken and the alpine resorts, and can plan scenic routes with stops along the way. In winter, allow extra time for mountain conditions and check your itinerary with our team.",
    ],
    sights: [
      {
        title: "Lucerne",
        text: "The covered bridge, lake steamers and the view from the old walls.",
      },
      {
        title: "Interlaken & the Jungfrau region",
        text: "Two lakes, mountain railways and the high Alpine villages above them.",
      },
      {
        title: "Zermatt",
        text: "Car-free streets beneath the Matterhorn, reached by train from Täsch.",
      },
      {
        title: "The Engadin",
        text: "High alpine valleys, glacial lakes and the elegant streets of St Moritz.",
      },
    ],
    services: [
      "airport-transfers",
      "city-to-city",
      "private-chopper",
      "hourly-taxi",
      "private-jet",
    ],
    travelNote:
      "Mountain weather and seasonal passes can affect routes. Availability and timing are confirmed for your travel dates before booking.",
  },
  {
    slug: "spain",
    name: "Spain",
    region: "Iberian Peninsula",
    image: "/images/destinations/spain.jpg",
    imageAlt: "Spanish city architecture and plaza in warm evening light",
    tagline: "Warm light, late evenings",
    intro: [
      "Spain's cities are generous with their evenings. With a car and driver, you can move between Madrid's museums, Barcelona's modernisme and the white towns of Andalusia without the stress of parking or train times.",
      "We cover airport and city transfers, multi-day touring and long transfers between regions. Distances are considerable, so our team will help plan realistic days with comfortable breaks.",
    ],
    sights: [
      {
        title: "Barcelona",
        text: "Gaudí's Sagrada Família, the Gothic Quarter and the Passeig de Gràcia.",
      },
      {
        title: "Madrid",
        text: "The Prado and Reina Sofía, Retiro Park and late dinners in La Latina.",
      },
      {
        title: "Seville & Granada",
        text: "The Alcázar, flamenco and the Alhambra beneath the Sierra Nevada.",
      },
      {
        title: "The Costa Brava",
        text: "Coves and fishing villages along the northern Mediterranean coast.",
      },
    ],
    services: [
      "airport-transfers",
      "city-to-city",
      "hourly-taxi",
      "disposal-taxi",
      "private-yacht",
      "hotel-transfers",
    ],
    travelNote:
      "Spain covers a large area; long-distance transfers are quoted individually. Vehicle availability in each region is confirmed on request.",
  },
  {
    slug: "iceland",
    name: "Iceland",
    region: "North Atlantic",
    image: "/images/destinations/iceland.jpg",
    imageAlt: "Icelandic landscape with mountains, water and open sky",
    tagline: "Landscape at the edge of the map",
    intro: [
      "Iceland is a country of distance and drama: waterfalls, black-sand coasts, glacier lagoons and, in winter, the northern lights. A private driver makes the long empty roads comfortable and lets you stop whenever the light changes.",
      "We arrange airport transfers from Keflavík and private days along the Golden Circle and the south coast. Weather can change quickly, so itineraries are planned with flexibility and local conditions in mind.",
    ],
    sights: [
      {
        title: "Reykjavík",
        text: "Hallgrímskirkja, the harbour and the city's design and food scene.",
      },
      {
        title: "The Golden Circle",
        text: "Þingvellir, Geysir and Gullfoss, easily combined in a private day.",
      },
      {
        title: "The South Coast",
        text: "Seljalandsfoss, Skógafoss and the black sands at Reynisfjara.",
      },
      {
        title: "Glacier Lagoon",
        text: "Icebergs at Jökulsárlón, a rewarding long day from the capital.",
      },
    ],
    services: [
      "airport-transfers",
      "hourly-taxi",
      "city-to-city",
      "disposal-taxi",
    ],
    travelNote:
      "Icelandic weather can close roads at short notice. Itineraries are planned with this in mind and final availability is confirmed for your dates.",
  },
  {
    slug: "netherlands",
    name: "The Netherlands",
    region: "Western Europe",
    image: "/images/destinations/netherlands.jpg",
    imageAlt: "Dutch canal with historic gabled houses and a bridge",
    tagline: "Canals, design and easy distances",
    intro: [
      "The Netherlands is compact and beautifully connected, which makes it ideal for private travel. Amsterdam's canal ring, The Hague's embassies and Rotterdam's architecture are all within comfortable reach of one another.",
      "We provide airport transfers from Schiphol, city-to-city journeys and days at your disposal, including the flower fields in spring and the smaller historic towns beyond the Randstad.",
    ],
    sights: [
      {
        title: "Amsterdam",
        text: "Canal cruises, the Rijksmuseum and the quieter streets of the Jordaan.",
      },
      {
        title: "The Hague & Delft",
        text: "Dutch political history, Vermeer's city and its blue pottery workshops.",
      },
      {
        title: "Rotterdam",
        text: "Modern architecture, the harbour and the Markthal.",
      },
      {
        title: "Keukenhof",
        text: "Spring flower gardens, open for a short season each year.",
      },
    ],
    services: [
      "airport-transfers",
      "city-to-city",
      "hotel-transfers",
      "hourly-taxi",
      "cruise-transfers",
    ],
    travelNote:
      "City-centre access in Amsterdam can be restricted; drop-off points are confirmed with you. Availability is checked for your dates.",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    region: "British Isles",
    image: "/images/destinations/uk.jpg",
    imageAlt: "Historic British street scene with classic architecture",
    tagline: "From the city to the countryside",
    intro: [
      "The United Kingdom combines dense, historic cities with countryside that rewards a car. A private transfer makes airport arrivals calm and opens up days that would be awkward by rail.",
      "We cover London and its airports, journeys to Bath, Oxford and the Cotswolds, and longer transfers north. For multi-stop days, hourly and disposal services keep the vehicle with you throughout.",
    ],
    sights: [
      {
        title: "London",
        text: "Westminster, the museums of South Kensington and the City's older streets.",
      },
      {
        title: "Bath & the Cotswolds",
        text: "Roman baths, honey-coloured stone villages and quiet country lanes.",
      },
      {
        title: "Oxford & Cambridge",
        text: "University colleges, libraries and riverside walks.",
      },
      {
        title: "The Lake District",
        text: "Lakes, fells and market towns, best explored with a car and driver.",
      },
    ],
    services: [
      "airport-transfers",
      "city-to-city",
      "hotel-transfers",
      "disposal-taxi",
      "hourly-taxi",
    ],
    travelNote:
      "Requirements for cross-border and airport transfers vary. We confirm vehicle availability and any documentation needs before booking.",
  },
  {
    slug: "scandinavia",
    name: "Scandinavia",
    region: "Northern Europe",
    image: "/images/destinations/scandinavia.jpg",
    imageAlt: "Scandinavian waterfront with boats and northern light",
    tagline: "Clean lines, wide horizons",
    intro: [
      "Scandinavia is quiet, spacious and design-led, with cities that sit close to water and forest. Private transfers make short visits feel unhurried and longer journeys through the region genuinely comfortable.",
      "We arrange airport and city transfers in Denmark, Sweden and Norway, and can plan scenic journeys between the capitals. In winter, we build in extra time for weather and road conditions.",
    ],
    sights: [
      {
        title: "Copenhagen",
        text: "Nyhavn, Tivoli and the design districts around Strøget.",
      },
      {
        title: "Stockholm",
        text: "Gamla Stan, the archipelago ferries and the Vasa Museum.",
      },
      {
        title: "Oslo & the fjords",
        text: "Waterfront architecture and day journeys towards the western fjords.",
      },
      {
        title: "The Baltic coast",
        text: "Quiet seaside towns and long summer evenings north of the cities.",
      },
    ],
    services: [
      "airport-transfers",
      "city-to-city",
      "private-jet",
      "hourly-taxi",
      "hotel-transfers",
    ],
    travelNote:
      "Distances between Scandinavian cities are significant. We advise on realistic timings and confirm availability for each country separately.",
  },
];

export const destinationsBySlug = new Map(destinations.map((d) => [d.slug, d]));
