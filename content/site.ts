// Central content for the site. Edit text, contact details and prices here.
// Collections (names, covers, exclusions) live in collections.json; image sizes in photos.json (generated).
import collectionsConfig from "./collections.json";
import photos from "./photos.json";

export const site = {
  name: "Studio Melvin",
  // TODO(client): confirm Melvin's full professional name for the About page.
  photographer: "Melvin",
  location: "Abuja, Nigeria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "toumiazoma@yahoo.com",
  whatsapp: "2348174519586", // international format, digits only
  whatsappDisplay: "+234 817 451 9586",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/studiomelvin.ng" },
    { label: "X", href: "https://x.com/themelvin_a" },
  ],
} as const;

// Online booking (BookDex): sessions with Melvin, and MANHATTAN studio hire.
export const booking = {
  session: "https://bookdexhub.com/studio-melvin-06dada",
  studio: "https://bookdexhub.com/studio-melvin-54f20e",
} as const;

export const credits = {
  sponsor: { name: "BookDex", href: "https://bookdexhub.com", logo: "/partners/bookdex-white.png" },
  builder: { name: "Omasan Etsano", href: "https://omasan-etsano.vercel.app" },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Photography Programme", href: "/programme" },
  { label: "Contact", href: "/contact" },
] as const;

// DRAFT: written from confirmed facts only. Melvin to approve or replace before launch.
export const about = {
  availability: "Available for commissions, collaborations and studio bookings",
  paragraphs: [
    "Melvin is the photographer behind Studio Melvin, an Abuja studio creating portraits and visual stories with a considered, cinematic eye.",
    "Alongside his own work he runs MANHATTAN by Studio Melvin, a creative studio and event space, and teaches the next generation of photographers through The Institute of Visual Arts.",
  ],
  portrait: "STM_9036-Edit.jpg",
};

export const manhattan = {
  name: "MANHATTAN by Studio Melvin",
  description:
    "A professional creative studio and event space designed for photography, video production, content creation and small private events. It offers a clean, modern setup with flexible layouts, controlled lighting and essential amenities to support efficient, high-quality production.",
  image: "STM_9065.jpg",
};

// Payment details sent in the confirmation email so people can secure their slot.
// If any field is emptied, the email asks people to wait for payment details instead.
// TODO(client): confirm the full account name (the transfer screen showed "Studio Melvin Impressions -").
export const payment = {
  bank: "Moniepoint MFB",
  accountName: "Studio Melvin Impressions",
  accountNumber: "6285307493",
};

// About the instructor, shown on the Photography Programme page.
// DRAFT from what Melvin shared: started in 2017, little by little, beginning with a class.
export const instructor = {
  heading: "Learn from Melvin",
  paragraphs: [
    "Melvin's own journey in photography began in 2017, in a classroom. He started as a student, learning the camera, light and composition one lesson at a time.",
    "Little by little, that practice grew into Studio Melvin, the MANHATTAN studio and now The Institute of Visual Arts. He teaches the way he learned: hands-on, step by step, with real shoots from early in the course.",
  ],
  since: "2017",
};

export const programme = {
  institute: "The Institute of Visual Arts by Studio Melvin",
  name: "Photography Programme",
  tagline: "Learn the craft. Develop your vision. Tell stories through images.",
  duration: "12 weeks",
  formats: ["Online", "Physical"],
  description: [
    "The Photography Programme at The Institute of Visual Arts by Studio Melvin is a 12-week learning experience designed to equip aspiring photographers with the technical knowledge, creative skills and practical experience needed to excel in photography.",
    "The course begins with the fundamentals of photography, introducing students to camera operations, composition, directing, understanding light and visual storytelling.",
    "From the fifth week, students move into practical classes, applying their knowledge through hands-on sessions in lighting, outdoor photography and creative set design.",
    "With guided instruction, practical assignments and mentorship, students develop their creative vision, build confidence and learn to produce compelling photographs. Whether you are a beginner or refining existing skills, the programme is designed to help you approach photography with confidence and purpose.",
  ],
  curriculum: [
    { weeks: "Weeks 1–4", title: "Foundation", items: ["Camera operations", "Exposure", "Composition", "Fundamentals of photography", "Understanding the camera and its settings"] },
    { weeks: "Weeks 5–8", title: "Practical Development", items: ["Lighting classes", "Outdoor photography", "Set design", "Guided practical projects"] },
    { weeks: "Weeks 9–12", title: "Portfolio Development", items: ["Independent photography projects", "Portfolio preparation", "Exhibition preparation", "Final assessment"] },
  ],
  outcomes: [
    "A small portfolio of completed work",
    "Practical photography experience",
    "Improved technical and creative ability",
    "A Certificate of Proficiency in Photography",
  ],
  packages: [
    {
      id: "core",
      name: "Core Photography Programme",
      price: 600000,
      items: ["12-week Photography Programme", "Online or physical learning", "Photography fundamentals", "Camera operations and exposure", "Composition and visual storytelling", "Practical photography development", "Guided assignments", "Portfolio development"],
      cta: "Enquire About Core Programme",
    },
    {
      id: "video",
      name: "Video Specialist Programme",
      price: 800000,
      items: ["12-week programme", "Online or physical learning", "Photography training", "Video-specialist learning pathway"],
      cta: "Enquire About Video Specialist Programme",
    },
  ],
} as const;

export const formatNaira = (n: number) => "₦" + n.toLocaleString("en-NG");

export type Photo = { file: string; src: string; width: number; height: number; blur: string };
export type Collection = { slug: string; title: string; description: string; number: string; cover: Photo; photos: Photo[] };

const manifest = photos as unknown as { collections: Record<string, Photo[]>; portraits: Record<string, Omit<Photo, "file">> };

export const collections: Collection[] = collectionsConfig.map((c, i) => {
  const list = manifest.collections[c.slug] ?? [];
  const cover = list.find((p) => p.file === c.cover) ?? list[0];
  // Cover first, then the rest in shoot order.
  return { slug: c.slug, title: c.title, description: c.description, number: String(i + 1).padStart(2, "0"), cover, photos: [cover, ...list.filter((p) => p !== cover)] };
});

export const portrait = (file: string) => manifest.portraits[file];
