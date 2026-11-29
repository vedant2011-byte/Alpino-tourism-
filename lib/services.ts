export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  kicker: string;
  summary: string;
  image: string;
  imageAlt: string;
  intro: string[];
  benefits: string[];
  useCases: string[];
  goodToKnow: string;
};

export const services: Service[] = [
  {
    slug: "airport-transfers",
    name: "Airport Transfers",
    navLabel: "Airport Transfers",
    kicker: "Arrivals, handled quietly",
    summary:
      "Punctual, comfortable airport transfers with a professional driver waiting to meet you and take care of the details.",
    image: "/images/airport-night.jpg",
    imageAlt:
      "Black luxury van waiting outside a European airport terminal at night",
    intro: [
      "Arriving in a new country should feel effortless. Our airport transfer service pairs a well-maintained vehicle with a professional driver who meets you at arrivals with a name sign and helps with your luggage, so the first moments of your journey are calm rather than complicated.",
      "Share your flight number, terminal and destination when you book. Our team plans the pickup around the details you provide and confirms the meeting arrangements with you before you travel.",
    ],
    benefits: [
      "Professional driver meeting you at arrivals with a name sign",
      "Help with luggage from the terminal to the vehicle",
      "A direct, comfortable transfer to your hotel or onward destination",
      "Support in Hindi, English and Punjabi from our team",
    ],
    useCases: [
      "Arriving at a European airport and continuing to a city hotel",
      "Late-night or early-morning flights where public transport is limited",
      "Families and groups travelling with several pieces of luggage",
    ],
    goodToKnow:
      "Airport transfers are quoted individually after we confirm the airport, destination, date and vehicle. Flight details help our team plan the pickup.",
  },
  {
    slug: "corporate-transfers",
    name: "Business & Corporate Transfers",
    navLabel: "Business / Corporate",
    kicker: "Discreet, punctual, professional",
    summary:
      "Reliable executive transport for meetings, conferences and corporate travel, planned around your schedule.",
    image: "/images/city-sclass.jpg",
    imageAlt:
      "Black Mercedes S-Class parked in a European city square at blue hour",
    intro: [
      "Business travel works best when the transport is invisible: on time, quiet and precisely organised. Our corporate transfer service is built around appointments, with professional drivers and comfortable vehicles suited to executives, colleagues and visiting guests.",
      "Tell us your agenda and we will help plan pickups between the airport, hotel, office and evening engagements. For groups travelling together, larger vans can keep the whole team on the same schedule.",
    ],
    benefits: [
      "Punctual pickups planned around your meeting schedule",
      "Quiet, comfortable vehicles with professional drivers",
      "Flexible vehicle selection for solo executives or larger teams",
      "One point of contact for itinerary changes and coordination",
    ],
    useCases: [
      "Executive airport pickups and hotel-to-office transfers",
      "Delegations moving between venues during a conference",
      "Client hosting and guest transport for corporate events",
    ],
    goodToKnow:
      "Corporate itineraries with several stops or a full-day schedule are quoted individually. Share your agenda and passenger numbers so we can recommend the right solution.",
  },
  {
    slug: "city-to-city",
    name: "City-to-City Transfers",
    navLabel: "City-to-City Transfers",
    kicker: "The journey is part of the trip",
    summary:
      "Private transfers between European cities, with direct routes, comfortable vehicles and time to enjoy the scenery.",
    image: "/images/hero-alpine.jpg",
    imageAlt:
      "Black luxury van on a mountain road in the Swiss Alps at dusk",
    intro: [
      "Travelling between cities does not have to mean timetables, crowded platforms or changing trains with luggage. A private city-to-city transfer takes you directly from door to door, at your own pace, in a vehicle chosen for the size of your group.",
      "Our drivers know the long-distance routes through Italy and across Europe, and our team will help you plan realistic timings so the day feels unhurried. Scenic detours and sightseeing stops can be arranged in advance where the itinerary allows.",
    ],
    benefits: [
      "Direct travel without changes or unnecessary stops",
      "Flexible pickup and drop-off locations",
      "Comfortable seating and luggage space for longer journeys",
      "Scenic routes and agreed stops along the way",
    ],
    useCases: [
      "Rome to Florence, Milan to Venice or similar intercity journeys",
      "Crossing borders with a group and their luggage",
      "A leisurely route with a lunch stop or a short sightseeing visit",
    ],
    goodToKnow:
      "Long-distance routes are quoted individually based on distance, vehicle and timing. Availability across borders is confirmed before your booking is finalised.",
  },
  {
    slug: "cruise-transfers",
    name: "Cruise Port Transfers",
    navLabel: "Cruise Port Transfers",
    kicker: "From ship to shore, seamlessly",
    summary:
      "Hassle-free transfers between cruise terminals, airports and hotels, with space for the luggage a voyage requires.",
    image: "/images/cruise-port.jpg",
    imageAlt:
      "Cruise liner in a Mediterranean port with a black luxury van waiting nearby",
    intro: [
      "A cruise begins and ends with logistics. Our cruise port transfer service connects the terminal with your airport, hotel or city destination, with a professional driver and a vehicle suited to the luggage of a longer trip.",
      "Share your sailing details, terminal and preferred timing when you request a quotation. Our team will confirm the pickup plan and meeting point with you before the day of travel.",
    ],
    benefits: [
      "Transfers to and from cruise terminals",
      "Generous luggage capacity in vans suited to longer trips",
      "Professional drivers who understand port pickups",
      "Coordinated timing around your boarding or disembarkation",
    ],
    useCases: [
      "Arriving by air and continuing directly to the cruise terminal",
      "Disembarking and travelling onward to a hotel or another city",
      "Groups travelling together with several suitcases each",
    ],
    goodToKnow:
      "Port access rules and meeting points vary by terminal, so each transfer is confirmed individually. Share your ship and sailing details when you enquire.",
  },
  {
    slug: "hotel-transfers",
    name: "Hotel Transfers",
    navLabel: "Hotel Transfers",
    kicker: "Between stays, without friction",
    summary:
      "Smooth transfers between hotels, stations and city addresses, so changing accommodation never disrupts your trip.",
    image: "/images/about-chauffeur.jpg",
    imageAlt:
      "Chauffeur holding open the door of a black Mercedes S-Class outside a grand hotel",
    intro: [
      "Changing hotels, moving to a villa or transferring to a station should take minutes of your attention, not hours of your day. Our hotel transfer service collects you at the door, helps with luggage and takes you directly to your next address.",
      "We work with city-centre hotels and quieter countryside stays alike. Tell us the addresses and access details, and our team will plan a pickup that suits the location.",
    ],
    benefits: [
      "Door-to-door service between your accommodation and next stop",
      "Assistance with luggage on arrival and departure",
      "Clean, comfortable vehicles for short city journeys",
      "Pickup times planned around check-out and check-in",
    ],
    useCases: [
      "Moving between two hotels during a multi-city trip",
      "Hotel to railway station or airport connections",
      "Arriving at a countryside villa with luggage and shopping",
    ],
    goodToKnow:
      "Short city transfers are quoted per journey. Accessibility of some historic city centres can affect drop-off points, and our team will advise when confirming.",
  },
  {
    slug: "hourly-taxi",
    name: "Hourly Taxi Service",
    navLabel: "Hourly Taxi Service",
    kicker: "Your driver, by the hour",
    summary:
      "A dedicated driver and vehicle at your disposal for a fixed duration, with the freedom to travel at your own pace.",
    image: "/images/cabin-interior.jpg",
    imageAlt: "Cream leather passenger cabin of a luxury Mercedes van",
    intro: [
      "Some days do not fit a simple A-to-B transfer. The hourly taxi service gives you a dedicated driver and vehicle for an agreed number of hours, ready to wait while you meet, shop or explore, and to take you on to the next stop.",
      "This is a flexible way to see a city or manage a busy day of appointments. Tell us the hours you need and the places you have in mind; our team will help shape a sensible itinerary and quote accordingly.",
    ],
    benefits: [
      "A dedicated driver for the duration you book",
      "Waiting time and multiple stops within the agreed itinerary",
      "Freedom to adjust the plan during the day",
      "Comfortable vehicle for errands, meetings or sightseeing",
    ],
    useCases: [
      "A day of business meetings across a city",
      "Shopping or sightseeing with waiting time included",
      "Guests who prefer not to plan every minute in advance",
    ],
    goodToKnow:
      "Hourly service is quoted by duration and vehicle, not as a fixed price. Extra time beyond the agreed booking may be chargeable and is confirmed with you first.",
  },
  {
    slug: "wedding-transfers",
    name: "Wedding Transfers",
    navLabel: "Wedding Transfers",
    kicker: "Arrive beautifully",
    summary:
      "Elegant, carefully timed wedding transport for couples, families and guests on the day itself.",
    image: "/images/wedding.jpg",
    imageAlt:
      "Elegant black wedding car decorated with white flowers in a Tuscan courtyard",
    intro: [
      "On a wedding day, timing and calm matter more than anywhere else. Our wedding transfer service provides immaculate vehicles, professionally presented drivers and a plan that gets the couple and their guests where they need to be, on time.",
      "We can coordinate several vehicles for a larger celebration, from the bride's journey to the ceremony through to the evening return. Share the schedule and locations and our team will help build a transport plan around it.",
    ],
    benefits: [
      "Elegant vehicles suited to wedding photography",
      "Professionally presented, courteous drivers",
      "Coordinated timing for couples, family and guests",
      "Multiple vehicles arranged as one plan",
    ],
    useCases: [
      "Couple's transfer to the ceremony and reception",
      "Guest shuttles between hotels and the venue",
      "A stylish onward journey at the end of the evening",
    ],
    goodToKnow:
      "Wedding transport is quoted individually after we understand the venue, timings and number of vehicles required. Early enquiry is recommended for peak wedding dates.",
  },
  {
    slug: "disposal-taxi",
    name: "Disposal Taxi Services",
    navLabel: "Disposal Taxi",
    kicker: "At your disposal, all day",
    summary:
      "A vehicle and driver reserved for a fixed period, ideal for days that combine meetings, shopping and sightseeing.",
    image: "/images/cabin-interior.jpg",
    imageAlt: "Luxury van interior with leather seating and warm lighting",
    intro: [
      "A disposal service reserves a driver and vehicle for a set duration rather than a single journey. The vehicle stays with you, so you can move between appointments, shops and sights without arranging each leg separately.",
      "It is a practical choice for guests who want flexibility without driving in an unfamiliar city. We agree the duration and outline itinerary in advance, then the day can unfold at your pace.",
    ],
    benefits: [
      "Driver and vehicle reserved for the agreed period",
      "Multiple stops within the booked time",
      "No repeated booking or waiting for each journey",
      "A comfortable base between appointments",
    ],
    useCases: [
      "A day mixing business appointments and leisure",
      "Guests who want a car available throughout an event",
      "Visiting several sights in and around a city",
    ],
    goodToKnow:
      "Disposal bookings are confirmed for a defined duration and itinerary. Additional hours are subject to availability and confirmed with you in advance.",
  },
  {
    slug: "mice-tours",
    name: "MICE Tours",
    navLabel: "MICE Tours",
    kicker: "Meetings, incentives, conferences, events",
    summary:
      "Coordinated transport for corporate groups, combining business logistics with a genuinely enjoyable travel programme.",
    image: "/images/city-sclass.jpg",
    imageAlt: "Luxury car in a European city square in the evening",
    intro: [
      "MICE travel asks for two things at once: precision during the working day and a sense of occasion afterwards. We provide coordinated group transport for meetings, incentive trips, conferences and events, with vehicles and drivers matched to the programme.",
      "From delegate arrivals to venue shuttles and evening transfers, our team helps plan the movement of the group so schedules hold together. Larger vehicles keep colleagues together and simplify coordination.",
    ],
    benefits: [
      "Coordinated transport for groups and delegates",
      "Vehicles matched to group size and programme",
      "Professional drivers briefed on the itinerary",
      "Support with venue and hotel transfer planning",
    ],
    useCases: [
      "Conference delegate arrivals and venue shuttles",
      "Incentive trips combining business and sightseeing",
      "Evening event transport for a corporate group",
    ],
    goodToKnow:
      "MICE programmes are quoted after reviewing the group size, itinerary and timings. Transport is planned and confirmed with the organiser in advance.",
  },
  {
    slug: "sic-tours",
    name: "SIC Shared Coach Tours",
    navLabel: "SIC Shared Tours",
    kicker: "Shared journeys, fixed itineraries",
    summary:
      "Comfortable shared coach tours along fixed itineraries, a sociable and accessible way to see popular destinations.",
    image: "/images/destinations/italy.jpg",
    imageAlt: "Historic Italian piazza with the Leaning Tower of Pisa",
    intro: [
      "Shared coach tours (SIC) follow fixed itineraries and bring travellers together in one comfortable coach. They are a straightforward way to visit well-known destinations, with a professional driver and a set programme for the day.",
      "Because these tours are shared, departure points, timings and stops are pre-arranged rather than personalised. Our team can explain the available itineraries and help you choose the one that suits your dates.",
    ],
    benefits: [
      "Comfortable shared coach travel on fixed itineraries",
      "A cost-conscious option for popular sightseeing routes",
      "Professional drivers and an organised daily programme",
      "A sociable way to travel if you are exploring alone",
    ],
    useCases: [
      "A day trip to a well-known destination from your base city",
      "Travellers who are happy to follow a set programme",
      "Visitors looking for an organised shared sightseeing option",
    ],
    goodToKnow:
      "SIC tours operate on fixed routes and schedules, so they cannot be customised like a private tour. Availability, departure points and timing are confirmed on request.",
  },
  {
    slug: "private-jet",
    name: "Private Jet Hire",
    navLabel: "Private Jet Hire",
    kicker: "Above the ordinary",
    summary:
      "Private air travel arranged around your schedule, with seamless transfers between the airport and your destination.",
    image: "/images/jet.jpg",
    imageAlt: "Private jet on a European airport apron at dusk",
    intro: [
      "For journeys where time matters most, private jet hire offers flexibility and privacy that scheduled travel cannot match. We help arrange private air travel through trusted aviation partners, coordinated with your ground transport.",
      "Share your route, dates and passenger numbers and our team will explore the options available for your itinerary. Ground transfers to and from the aircraft can be arranged as part of the same plan.",
    ],
    benefits: [
      "Flexible routes and departure times where available",
      "Private, discreet travel with a smaller footprint",
      "Coordinated ground transfers to and from the aircraft",
      "A single point of contact for the journey",
    ],
    useCases: [
      "Time-sensitive business travel between European cities",
      "Special occasions and private group journeys",
      "Reaching destinations poorly served by scheduled flights",
    ],
    goodToKnow:
      "Private jet hire is arranged with third-party operators and is subject to aircraft availability, route approvals and operator terms. Every request is quoted individually.",
  },
  {
    slug: "private-chopper",
    name: "Private Chopper Hire",
    navLabel: "Private Chopper Hire",
    kicker: "See Europe from above",
    summary:
      "Scenic and time-efficient helicopter travel, arranged with professional operators and coordinated with your itinerary.",
    image: "/images/chopper.jpg",
    imageAlt: "Private helicopter on a helipad with the Swiss Alps behind",
    intro: [
      "A helicopter turns a long road journey into a short flight over some of Europe's most beautiful landscapes. We arrange private chopper hire with professional operators, from city transfers to scenic flights over the Alps and coastlines.",
      "Tell us where you would like to fly and when, and our team will check the options available. Where it suits your plans, we can connect the flight with a chauffeured transfer at either end.",
    ],
    benefits: [
      "Fast, scenic travel between destinations",
      "Professional pilots and operators",
      "Avoidance of road congestion and long detours",
      "Coordinated ground transport before and after the flight",
    ],
    useCases: [
      "A scenic flight over the Alps or a coastal region",
      "Reaching a remote hotel or resort more quickly",
      "A memorable addition to a special celebration",
    ],
    goodToKnow:
      "Helicopter services depend on weather, airspace permissions and operator availability. Flights are arranged with third-party operators and quoted individually.",
  },
  {
    slug: "private-yacht",
    name: "Private Yacht Hire",
    navLabel: "Private Yacht Hire",
    kicker: "A day on the water",
    summary:
      "Exclusive yacht experiences along Europe's coastlines, arranged with professional crews and paired with ground transfers.",
    image: "/images/yacht.jpg",
    imageAlt:
      "Teak deck of a private yacht with Mediterranean coastline in the background",
    intro: [
      "Europe is best understood from the water as well as the road. Private yacht hire offers a quiet, exclusive day along the coast, with a professional crew and a schedule shaped around you.",
      "We arrange yacht experiences through trusted partners and can coordinate the drive to the marina as part of the same itinerary. Share your preferred coastline, date and group size to begin planning.",
    ],
    benefits: [
      "Exclusive use of a yacht with a professional crew",
      "Coastal scenery away from crowded routes",
      "Ground transfers to and from the marina arranged together",
      "A relaxed setting for celebrations or quiet afternoons",
    ],
    useCases: [
      "A day along the Amalfi coast or another Mediterranean shoreline",
      "Celebrations with family or a small group of friends",
      "Combining a coastal stay with time on the water",
    ],
    goodToKnow:
      "Yacht availability, moorings and weather conditions vary by season. Charters are arranged with third-party operators and quoted individually.",
  },
];

export const servicesBySlug = new Map(services.map((s) => [s.slug, s]));

export const serviceNames = services.map((s) => s.name);
