import { media, type Category, type Media } from "./media";

export const site = {
  name: "interio_by_ram",
  displayName: "interio by ram",
  tagline: "Interior design studio",
  designer: "Ramanath A.R.",
  cities: ["Bengaluru", "Trivandrum"],
  citiesLabel: "Bengaluru & Trivandrum",
  email: "interiobyramanath@gmail.com",
  phone: "919061565867",
  phoneDisplay: "+91 90615 65867",
  instagram: { handle: "_interio_by_ram_", url: "https://www.instagram.com/_interio_by_ram_" },
  youtube: { handle: "@interio_by_ram", url: "https://www.youtube.com/@interio_by_ram" },
  year: 2026,
  description:
    "interio_by_ram is the independent interior design studio of Ramanath A.R. Functional, personalised and timeless residential and commercial interiors in Bengaluru and Trivandrum, from concept and 3D visualisation to working drawings and site execution.",
} as const;

/** Absolute site URL for metadata, sitemap and structured data. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/approach", label: "Approach" },
] as const;

export function whatsappLink(text?: string) {
  return `https://wa.me/${site.phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const hero = {
  eyebrow: "Independent interior design studio · Bengaluru & Trivandrum",
  title: ["Spaces shaped", "around the way", "you live"],
  copy: "Functional, personalised and timeless interiors, conceived with creativity and realised with technical precision.",
  footnote: "Design-led spaces, thoughtfully considered",
};

export const about = {
  title: "A personal approach to every space.",
  paragraphs: [
    "I’m Ramanath A.R., an independent interior designer with 6+ years of experience across residential and commercial interior design. I create spaces that balance how they look, how they work, and the people who live or work within them.",
    "My practice spans concept development, space planning, 3D visualisation, detailed 2D working and production drawings, ceiling design, project coordination, and site execution. Each decision brings client vision, creativity, and technical precision into focus.",
  ],
  expertise: [
    "Residential interiors",
    "Commercial & hospitality",
    "Concept development",
    "Space planning",
    "3D visualisation",
    "2D working & production drawings",
    "Ceiling design",
    "Project coordination & site execution",
  ],
};

export const services = [
  {
    slug: "concept",
    title: "Interior concept development",
    short: "Establishing a clear design direction shaped by your needs, taste and space.",
    body: "Every project starts with listening. Your routines, your references and the realities of the site become a concept: a mood, a palette, a material story and a set of decisions that guide everything that follows.",
    image: "moodboards/contemporary",
  },
  {
    slug: "space-planning",
    title: "Space planning",
    short: "Organising layouts for intuitive movement and everyday function.",
    body: "Layouts are drawn around how a space is actually used: circulation, storage, light and the small daily movements that make a home or workplace feel effortless.",
    image: "residential/kitchenette-and-console",
  },
  {
    slug: "3d-visualisation",
    title: "3D visualisation",
    short: "Exploring spatial ideas through considered visual representations.",
    body: "Photoreal visualisations let you walk through the design before anything is built, so finishes, lighting and proportion can be refined with confidence.",
    image: "visualisation/living-evening",
  },
  {
    slug: "working-drawings",
    title: "2D working and production drawings",
    short: "Translating design intent into precise drawings for execution.",
    body: "Detailed plans, elevations, sections and joinery drawings give contractors and craftspeople exactly what they need, which keeps quality high and surprises on site low.",
    image: "visualisation/bed-from-above",
  },
  {
    slug: "ceiling-design",
    title: "Ceiling design",
    short: "Considering the overhead plane as part of the complete interior.",
    body: "Coves, coffers, recesses and lighting layouts are designed together, so the ceiling frames the room instead of being an afterthought.",
    image: "luxury/refined-living-room",
  },
  {
    slug: "project-coordination",
    title: "Project coordination",
    short: "Keeping design decisions aligned through the project and on site.",
    body: "From vendor drawings to site visits, I stay close to the work so the finished space matches the design that was agreed.",
    image: "residential/sculptural-living",
  },
] as const;

export const vision = {
  title: "Spaces with a lasting sense of belonging.",
  body: "To transform spaces into harmonious, inspiring environments that enhance daily life. Designs should blend aesthetics with functionality, reflect individual personalities, stand the test of time, and consider wellbeing and sustainability.",
};

export const mission = {
  title: "Thoughtful ideas, thoughtfully realised.",
  body: "To create innovative, personalised interiors through collaboration, attention to detail and attentive service. The aim is to develop solutions shaped around each client’s needs and aspirations, with the ambition to exceed expectations.",
};

export const principles = [
  { title: "Function first", body: "Beauty that lasts is built on layouts that work. Every room is planned around how it will be lived in." },
  { title: "Personal, never generic", body: "No two clients live the same way, so no two interiors should look the same." },
  { title: "Precise to the last detail", body: "Drawings, materials and site decisions are resolved carefully, so what is built matches what was designed." },
];

export const steps = [
  { title: "Discover", body: "Understand your space, needs, preferences and vision." },
  { title: "Develop", body: "Explore concepts, layouts and visual direction." },
  { title: "Detail", body: "Refine the design through drawings and considered decisions." },
  { title: "Deliver", body: "Coordinate the design intent as the space takes shape on site." },
];

export const categories: {
  id: Category;
  slug: string;
  label: string;
  title: string;
  kicker: string;
  intro: string;
  description: string;
}[] = [
  {
    id: "residential",
    slug: "residential",
    label: "Residential",
    title: "Residential projects.",
    kicker: "Completed work / Residential projects",
    intro: "A closer look at residential interiors, from welcoming kitchens and living spaces to restful, layered bedrooms.",
    description: "Residential interior design by interio_by_ram: kitchens, living rooms, bedrooms and wardrobes for homes in Bengaluru and Trivandrum.",
  },
  {
    id: "luxury",
    slug: "luxury",
    label: "Luxury",
    title: "Luxury projects.",
    kicker: "Project collection / Interiors",
    intro: "A collection of richly layered living and entertaining spaces.",
    description: "Luxury residential interiors by interio_by_ram: layered living rooms, private bars, music rooms and fireside dining.",
  },
  {
    id: "commercial",
    slug: "commercial",
    label: "Commercial",
    title: "Commercial projects.",
    kicker: "Hospitality / Retail / Leisure",
    intro: "Cafés, restaurants, lounges and studios designed around the experience of the people who use them.",
    description: "Commercial interior design by interio_by_ram: cafés, restaurants, lounge bars, spas and leisure spaces.",
  },
  {
    id: "visualisation",
    slug: "3d-visualisation",
    label: "3D Visualisation",
    title: "3D visualisation.",
    kicker: "Visualisation / Design development",
    intro: "Photoreal views used to explore light, material and proportion before anything is built.",
    description: "3D interior visualisation by interio_by_ram: photoreal renders of living rooms, bedrooms and kitchens.",
  },
  {
    id: "moodboards",
    slug: "moodboards",
    label: "Moodboards",
    title: "Moodboards.",
    kicker: "Concept / Material & mood",
    intro: "Style studies that set the palette, materials and key elements for each design direction.",
    description: "Interior design moodboards by interio_by_ram: contemporary, minimalist, modern, Scandinavian, Indian contemporary and traditional heritage.",
  },
];

export const byCategory = (id: Category) => media.filter((m) => m.category === id);

export function img(key: string): Media {
  const [cat, slug] = key.split("/");
  const found = media.find((m) => m.category === cat && m.slug === slug);
  if (!found) throw new Error(`Unknown image ${key}`);
  return found;
}

/** Home page reel: a cross-section of the portfolio. */
export const reel = [
  "luxury/city-view-living",
  "residential/sculptural-living",
  "commercial/restaurant-mural",
  "luxury/private-bar",
  "residential/softly-layered-suite",
  "visualisation/living-evening",
  "luxury/evening-dining",
  "commercial/lounge-bar",
];
