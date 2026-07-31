/** Everything Liz might ask you to change lives here. */
export const site = {
  name: "Liz Hair and Beauty Salon",
  shortName: "Liz",
  tagline: "Hair & beauty salon · Hackney",
  address: { line1: "81 Amhurst Road", line2: "Hackney, London E8 2AH" },
  postcode: "E8 2AH",
  phone: {
    display: "+44 7477 386768",
    href: "tel:+447477386768",
    whatsapp: "447477386768",
  },
  rating: { score: 5.0, count: 172 },
  summaryHours: "Mon–Thu 9–6 · Fri–Sat 9–10 · Sun 10–6",
  hours: [
    { day: "Monday", time: "9am – 6pm" },
    { day: "Tuesday", time: "9am – 6pm" },
    { day: "Wednesday", time: "9am – 6pm" },
    { day: "Thursday", time: "9am – 6pm" },
    { day: "Friday", time: "9am – 10pm" },
    { day: "Saturday", time: "9am – 10pm" },
    { day: "Sunday", time: "10am – 6pm" },
  ],
  mapQuery: "81+Amhurst+Road,+London+E8+2AH",
} as const;

export const reviews = [
  {
    initial: "B",
    name: "Blessing Wanogho",
    meta: "Local Guide · Google review",
    quote:
      "I had my hair braided today by a very lovely lady named Liz. Her sister VeVe also helped as well. They were so nice and made my visit so pleasant and fun. Liz was quick and did my hair exactly how I wanted it.",
  },
  {
    initial: "P",
    name: "Parris Francis",
    meta: "Local Guide · Google review",
    quote:
      "Liz is lovely and so talented! I got small french curls with Liz which looked amazing. It was a great service in a welcoming and clean environment.",
  },
  {
    initial: "O",
    name: "Oluseyi Abdull",
    meta: "Google review",
    quote:
      "I got cornrows/canerows for the first time ever and it was done by Liz. She was attentive and considerate. Liz made sure that the experience was extremely pleasant and pain free. Hair looks fire too.",
  },
] as const;

export const stats = [
  { value: 5.0, decimals: 1, label: "Average Google rating" },
  { value: 172, decimals: 0, label: "Public Google reviews" },
  { value: 7, decimals: 0, label: "Days open each week" },
  { value: null, display: "E8", label: "Beside Hackney Downs" },
] as const;
