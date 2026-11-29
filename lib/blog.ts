export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readTime: string;
  category: string;
  body: Block[];
};

/**
 * Editorial articles carried over from the published Alpine Tourismo blog.
 * No publication dates or author bylines are shown because none are verified.
 */
export const posts: Post[] = [
  {
    slug: "how-to-plan-comfortable-city-to-city-travel",
    title: "How to Plan Comfortable City-to-City Travel in Italy",
    excerpt:
      "Travelling between Italian cities can be smooth and enjoyable when it is planned properly. Here is how to think about routes, comfort and timing.",
    image: "/images/destinations/italy.jpg",
    imageAlt: "Historic Italian square with the Leaning Tower of Pisa",
    readTime: "5 min read",
    category: "Travel planning",
    body: [
      {
        type: "p",
        text: "Travelling between cities in Italy can be smooth and enjoyable when planned properly. Start by deciding your departure city and destination, whether it is Rome to Florence, Milan to Venice, or any scenic route. Consider travel time, road conditions and peak hours. Early planning helps avoid last-minute stress and ensures better availability of vehicles and services.",
      },
      { type: "h2", text: "Choose the right travel option" },
      {
        type: "p",
        text: "Selecting the right transport plays a major role in your comfort. Private transfers offer flexibility, privacy and direct routes without unnecessary stops. Unlike public transport, you can travel at your own pace and schedule. Choosing a professional service ensures experienced drivers and well-maintained vehicles for a relaxed journey.",
      },
      { type: "h2", text: "Focus on comfort and space" },
      {
        type: "p",
        text: "Comfort is essential, especially for long-distance travel. Always select a vehicle that suits your needs. For solo or couple travel, a sedan works perfectly, while larger groups may prefer spacious vans. Ensure there is enough legroom and luggage space to avoid inconvenience during the journey.",
      },
      { type: "h2", text: "Book in advance for convenience" },
      {
        type: "p",
        text: "Advance booking is one of the best ways to secure a smooth experience. It allows you to choose your preferred vehicle, confirm pickup timings and avoid delays. Pre-booked services also ensure that your driver arrives on time, helping you stay on schedule without unnecessary waiting.",
      },
      { type: "h2", text: "Consider timing and traffic" },
      {
        type: "p",
        text: "Timing your journey wisely can make a big difference. Early morning or late evening departures often help avoid heavy traffic in busy cities like Rome or Milan. Planning around traffic conditions ensures a faster and more comfortable ride, especially during peak tourist seasons.",
      },
      { type: "h2", text: "Benefits of private city transfers" },
      {
        type: "ul",
        items: [
          "Direct travel without multiple stops",
          "Flexible pickup and drop-off locations",
          "Professional and courteous drivers",
          "Clean, comfortable and well-maintained vehicles",
          "Stress-free travel without handling luggage repeatedly",
        ],
      },
      { type: "h2", text: "Enjoy the journey experience" },
      {
        type: "p",
        text: "Italy is known for its beautiful landscapes, historic towns and scenic roads. City-to-city travel is not just about reaching your destination but also enjoying the journey. Sit back, relax and take in the views of rolling hills, vineyards and charming villages along the way.",
      },
      { type: "h2", text: "Travel with confidence" },
      {
        type: "p",
        text: "Choosing a reliable service ensures peace of mind throughout your trip. With a dependable team, you get timely pickups and a comfortable ride tailored to your needs. Every journey is handled with attention to detail, allowing you to travel confidently across Italy.",
      },
    ],
  },
  {
    slug: "best-time-to-travel-around-italy",
    title: "Best Time to Travel Around Italy Without Traffic",
    excerpt:
      "Traffic in Rome, Milan and Florence can shape your day. Knowing when the roads are quieter helps you plan a smoother, more relaxed journey.",
    image: "/images/city-sclass.jpg",
    imageAlt: "Black luxury car in a European city square in the evening",
    readTime: "4 min read",
    category: "Travel planning",
    body: [
      {
        type: "p",
        text: "Travelling across Italy can be a beautiful experience, but traffic in major cities like Rome, Milan and Florence can affect your journey. Knowing when roads are less crowded helps you enjoy a smoother and more relaxing ride. Traffic is usually heavier during morning and evening rush hours when locals commute for work, making timing an important factor.",
      },
      { type: "h2", text: "Early morning travel advantage" },
      {
        type: "p",
        text: "One of the best times to travel is early morning. Roads are generally quieter, especially between 5 AM and 8 AM. This time allows you to avoid busy city traffic and reach your destination faster. Early departures are ideal for airport transfers or long-distance travel between cities, giving you a calm and efficient start to your journey.",
      },
      { type: "h2", text: "Late evening and night travel" },
      {
        type: "p",
        text: "Late evening travel is another great option. After 8 PM, traffic in most areas starts to reduce significantly. Travelling at night provides a peaceful experience with less congestion on highways and city roads. It is especially helpful for those who prefer a relaxed journey without the pressure of crowded streets.",
      },
      { type: "h2", text: "Avoiding peak hours" },
      {
        type: "p",
        text: "To ensure a comfortable trip, it is best to avoid peak hours. These usually occur between 8 AM and 10 AM and between 5 PM and 8 PM. During these times, roads are filled with local traffic, leading to delays and longer travel times. Planning your ride outside these hours helps you save time and avoid unnecessary stress.",
      },
      { type: "h2", text: "Weekdays versus weekends" },
      {
        type: "p",
        text: "Traffic patterns can also vary depending on the day. Weekdays often have more traffic in business areas due to office hours. On weekends, city centres may still be busy due to tourists, but highways and intercity routes are usually smoother. Choosing the right day for your journey can make a noticeable difference.",
      },
      { type: "h2", text: "Seasonal travel considerations" },
      {
        type: "p",
        text: "Italy experiences high tourist traffic during peak seasons like summer and holidays. Popular routes and cities can become crowded, increasing travel time. Travelling during off-season months, or planning your journey during less busy times of the day, can help you avoid heavy congestion and enjoy a more comfortable ride.",
      },
      { type: "h2", text: "Benefits of smart travel timing" },
      {
        type: "ul",
        items: [
          "Faster and smoother journeys",
          "Reduced waiting and delays",
          "A more relaxed travel experience",
          "Better time management for your schedule",
          "Comfortable, stress-free rides",
        ],
      },
      { type: "h2", text: "Travel comfort with professional services" },
      {
        type: "p",
        text: "Choosing a reliable transfer service adds another layer of convenience. Your journey can be planned to avoid busy routes wherever possible. Professional drivers understand local traffic patterns and select sensible timings and routes for a smooth experience.",
      },
      { type: "h2", text: "Enjoy stress-free travel across Italy" },
      {
        type: "p",
        text: "Travelling at the right time allows you to fully enjoy Italy's beauty without worrying about delays. Whether you are heading to a new city or catching a flight, proper planning ensures comfort and efficiency. With the right timing and a trusted service, every journey becomes easier, smoother and more enjoyable.",
      },
    ],
  },
];

export const postsBySlug = new Map(posts.map((p) => [p.slug, p]));
