/**
 * All site copy and imagery lives here.
 * To swap in real project photos: drop files in /public/projects and replace
 * the `src` values below with e.g. "/projects/condo-living.jpg".
 */

const u = (id: string, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "interio_by_ram",
  descriptor: "Interior Design Studio",
  designer: "Ramanath A.R.",
  cities: "Bengaluru & Trivandrum",
  year: 2026,
  instagram: "interio_by_ram",
  email: "", // optional — shown in contact + footer when filled
  phone: "919061565867", // WhatsApp, international format, digits only
  phoneDisplay: "+91 90615 65867",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export const hero = {
  image: u("1616486338812-3dadae4b4ace", 1800),
  alt: "Light-filled living room with a soft sectional, woven textures and a round coffee table",
};

export const about = {
  image: u("1631679706909-1844bbd07221", 1400),
  alt: "Soft neutral living room with woven wall mirrors and curved furniture",
  detail: u("1567016432779-094069958ea5", 900),
  detailAlt: "Close detail of a rust upholstered sofa",
  highlights: [
    "Residential & commercial interiors",
    "Concept, planning & 3D visualisation",
    "Working drawings & ceiling design",
    "Site coordination through handover",
  ],
};

export const services = [
  {
    title: "Interior concept development",
    body: "Establishing a clear design direction shaped by your needs, taste and space.",
  },
  {
    title: "Space planning",
    body: "Organising layouts for intuitive movement, light and everyday function.",
  },
  {
    title: "3D visualisation",
    body: "Exploring materials, light and proportion through photoreal renders before anything is built.",
  },
  {
    title: "2D working & production drawings",
    body: "Translating design intent into precise, buildable drawings for every trade on site.",
  },
  {
    title: "Ceiling design",
    body: "Treating the overhead plane as part of the composition — lighting, coves and detail.",
  },
  {
    title: "Project coordination",
    body: "Keeping decisions aligned with contractors and vendors, from site measure to handover.",
  },
];

export const featured = [
  {
    title: "Condominium Residence",
    place: "Bengaluru",
    type: "Residential · 3 BHK",
    image: u("1600607687939-ce8a6c25118c"),
    alt: "Open-plan living room with timber feature wall and soft grey sofa",
  },
  {
    title: "The Courtyard Home",
    place: "Trivandrum",
    type: "Residential · Villa",
    image: u("1617806118233-18e1de247200"),
    alt: "Dining room with emerald velvet chairs and a sculptural chandelier",
  },
  {
    title: "Quiet Suite",
    place: "Bengaluru",
    type: "Residential · Master bedroom",
    image: u("1505693416388-ac5ce068fe85"),
    alt: "Bedroom with tufted headboard, layered linen and brass lamps",
  },
  {
    title: "Studio Workspace",
    place: "Bengaluru",
    type: "Commercial · Office",
    image: u("1497366811353-6870744d04b2"),
    alt: "Industrial office with full-height glazing and a long meeting table",
  },
  {
    title: "Stone & Shadow Bath",
    place: "Trivandrum",
    type: "Residential · Bathroom",
    image: u("1600566752355-35792bedcfea"),
    alt: "Dark bathroom with freestanding tub and clerestory window",
  },
];

export type WorkCategory = "residential" | "commercial" | "visualisation" | "drawings";

export const workTabs: { id: WorkCategory; label: string }[] = [
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "visualisation", label: "3D Visualisation" },
  { id: "drawings", label: "Technical Drawings" },
];

export type WorkItem = {
  id: string;
  category: WorkCategory;
  title: string;
  caption: string;
  image?: string;
  alt?: string;
  drawing?: "plan" | "ceiling" | "elevation";
  tall?: boolean;
};

export const work: WorkItem[] = [
  { id: "r1", category: "residential", title: "Sunlit living", caption: "Condominium Residence", image: u("1600210492486-724fe5c67fb0", 1400), alt: "Bright living room with leather sofa and gallery wall", tall: true },
  { id: "r2", category: "residential", title: "Layered calm", caption: "Bedroom styling", image: u("1615874959474-d609969a20ed", 1400), alt: "Bedroom with plants, rattan pendant and layered bedding" },
  { id: "r3", category: "residential", title: "Soft geometry", caption: "Family lounge", image: u("1618221195710-dd6b41faaea6", 1400), alt: "Grey sofa lounge with clerestory window and arc lamp" },
  { id: "r4", category: "residential", title: "Woven light", caption: "Living & reading nook", image: u("1615529182904-14819c35db37", 1400), alt: "Living room with woven pendants and framed prints", tall: true },
  { id: "r5", category: "residential", title: "Warm minimal", caption: "Guest bedroom", image: u("1540518614846-7eded433c457", 1400), alt: "Bedroom with rust ottomans and statement art" },
  { id: "r6", category: "residential", title: "Gathering space", caption: "Open living", image: u("1556228453-efd6c1ff04f6", 1400), alt: "Living room with macramé wall art and blush armchairs" },
  { id: "c1", category: "commercial", title: "Collaborative floor", caption: "Studio Workspace", image: u("1497366216548-37526070297c", 1400), alt: "Office corridor with glass partitions and teal feature wall", tall: true },
  { id: "c2", category: "commercial", title: "Breakout lounge", caption: "Creative office", image: u("1524758631624-e2822e304c36", 1400), alt: "Office breakout lounge with sculptural chairs and floor lamp" },
  { id: "c3", category: "commercial", title: "Board room", caption: "Corporate interior", image: u("1497366811353-6870744d04b2", 1400), alt: "Meeting space with long table and full-height glazing" },
  { id: "v1", category: "visualisation", title: "Glass pavilion", caption: "Exterior render", image: u("1600585154340-be6161a56a0c", 1400), alt: "Night render of a modern home glowing beneath a tree", tall: true },
  { id: "v2", category: "visualisation", title: "Timber & concrete", caption: "Living render", image: u("1600607687939-ce8a6c25118c", 1400), alt: "Render of open living room with timber wall" },
  { id: "v3", category: "visualisation", title: "Facade study", caption: "Massing render", image: u("1600566753190-17f0baa2a6c3", 1400), alt: "Render of a contemporary facade with timber cladding" },
  { id: "d1", category: "drawings", title: "Furniture layout", caption: "Working drawing · 1:50", drawing: "plan", tall: true },
  { id: "d2", category: "drawings", title: "Reflected ceiling plan", caption: "Ceiling design · 1:50", drawing: "ceiling" },
  { id: "d3", category: "drawings", title: "Wardrobe elevation", caption: "Production drawing · 1:20", drawing: "elevation" },
];

export const statement =
  "Every space should balance how it looks, how it works, and the people who live within it.";

export const principles = [
  {
    kicker: "Functional",
    title: "Designed for daily life",
    body: "Plans begin with how you move, rest, cook and gather — so the space supports you long after the styling is done.",
  },
  {
    kicker: "Personal",
    title: "Shaped around you",
    body: "Your routines, collections and taste set the brief. No two homes leave the studio looking the same.",
  },
  {
    kicker: "Timeless",
    title: "Built to age well",
    body: "Honest materials and careful proportion over passing trends — interiors that feel as right in ten years as on day one.",
  },
];

export const process = [
  { title: "Discover", body: "Site visit, measurements and a conversation about how you live, your budget and your timeline." },
  { title: "Design", body: "Concept boards, space planning and 3D visualisation to agree the look and feel before work begins." },
  { title: "Detail", body: "2D working drawings, ceiling plans and material schedules — every decision resolved on paper." },
  { title: "Deliver", body: "Coordination with contractors and vendors, regular site reviews, and a careful handover." },
];
