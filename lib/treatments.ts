export type PriceRow = { name: string; price: string };

export type Treatment = {
  id: string;
  title: string;
  blurb: string;
  icon: "braids" | "cornrows" | "weave" | "wig" | "kids" | "beauty";
  cta: string;
  rows: PriceRow[];
  badge?: string;
  featured?: boolean;
};

export const treatments: Treatment[] = [
  {
    id: "signature-braids",
    title: "Signature Braids",
    blurb: "Neat parts, comfortable tension and a finish shaped around you.",
    icon: "braids",
    cta: "Request braids",
    badge: "5.0 rated",
    featured: true,
    rows: [
      { name: "Box braids", price: "Quote" },
      { name: "Single plaits / twists", price: "Quote" },
      { name: "French curl braids", price: "Quote" },
      { name: "Crochet braids", price: "Quote" },
    ],
  },
  {
    id: "cornrows",
    title: "Cornrows & Canerows",
    blurb: "Clean sections and careful edges, without unnecessary pulling.",
    icon: "cornrows",
    cta: "Request cornrows",
    rows: [
      { name: "Cornrows / canerows", price: "Quote" },
      { name: "Men's cornrows", price: "Quote" },
      { name: "Cornrow designs", price: "Quote" },
    ],
  },
  {
    id: "weaves-tracks",
    title: "Weaves & Tracks",
    blurb: "Protective installs with a natural finish and honest advice.",
    icon: "weave",
    cta: "Request a weave",
    rows: [
      { name: "Weave-on", price: "Quote" },
      { name: "Tracks", price: "Quote" },
      { name: "Track styling", price: "Quote" },
    ],
  },
  {
    id: "custom-wigs",
    title: "Customised Wigs",
    blurb: "A wig shaped, fitted and styled to feel like yours.",
    icon: "wig",
    cta: "Request a wig consult",
    rows: [
      { name: "Customised wigs", price: "Quote" },
      { name: "Wig fitting & styling", price: "Quote" },
      { name: "Wig consultation", price: "Quote" },
    ],
  },
  {
    id: "kids-men",
    title: "Kids & Men's Hair",
    blurb: "Patient, gentle appointments for children and sharp men's styles.",
    icon: "kids",
    cta: "Request a family booking",
    rows: [
      { name: "Kids' single plaits", price: "Quote" },
      { name: "Kids' twists", price: "Quote" },
      { name: "Men's cornrows", price: "Quote" },
    ],
  },
  {
    id: "beauty-extras",
    title: "Beauty Extras",
    blurb: "Finishing touches and skin consultations alongside your hair visit.",
    icon: "beauty",
    cta: "Request beauty extras",
    rows: [
      { name: "Eyebrow services", price: "Quote" },
      { name: "Facial consultation", price: "Free" },
      { name: "Facials", price: "Quote" },
    ],
  },
];
