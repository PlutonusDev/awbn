export const siteConfig = {
  name: "Australian Wagyu Beef Network",
  shortName: "AWBN",
  tagline: "Premium Wagyu genetics, production and marketing",
  heroHeadline: "Buying and Selling Premium Wagyu Cattle for Over 30 Years",
  description:
    "Australian Wagyu Beef Network (AWBN) is a family-owned Wagyu genetics, production and marketing business based in Glen Innes, New South Wales, supplying premium Wagyu beef to producers, feedlots and export markets around the world.",
  phone: "0408 252 089",
  phoneHref: "tel:+61408252089",
  email: "info@awbn.com.au",
  location: {
    line1: "Glen Innes",
    line2: "New South Wales, Australia",
    region: "Glen Innes, New South Wales",
  },
  social: {
    facebook: "https://www.facebook.com/awbnAustralia/",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Why Wagyu", href: "/why-wagyu" },
  { label: "Sales", href: "/sales" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export type NavChild = {
  label: string;
  href: string;
  description: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      {
        label: "About Us",
        href: "/about",
        description: "Our family, our history and Glen Innes, NSW",
      },
      {
        label: "Why Wagyu",
        href: "/why-wagyu",
        description: "Marbling, genetics and what sets Wagyu apart",
      },
    ],
  },
  {
    label: "What We Do",
    children: [
      {
        label: "Services",
        href: "/services",
        description: "Genetics, planning, finance, marketing & transport",
      },
      {
        label: "Sales",
        href: "/sales",
        description: "Cattle and genetics currently available",
      },
    ],
  },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "30+", label: "Years in Wagyu" },
  { value: "12", label: "Export markets worldwide" },
  { value: "3rd", label: "Generation on the land" },
  { value: "1,073m", label: "Elevation, Glen Innes, NSW" },
];

export const exportMarkets = [
  "Taiwan",
  "China",
  "Hong Kong",
  "Singapore",
  "Indonesia",
  "Vietnam",
  "United Kingdom",
  "France",
  "Germany",
  "Denmark",
  "South Africa",
  "United States",
];

export type Service = {
  slug: string;
  icon:
    | "dna"
    | "clipboard"
    | "handshake"
    | "megaphone"
    | "truck";
  image: string;
  title: string;
  summary: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "genetics-and-breeding",
    icon: "dna",
    image: "/images/awbn/thumb-services-embryo-transfer.jpg",
    title: "Genetics & Breeding",
    summary:
      "Elite Fullblood and Purebred Wagyu genetics selected for marbling, growth and structural soundness.",
    description:
      "Three decades of breeding decisions have shaped a genetic base built around marbling, fertility and doing-ability in the Glen Innes climate. We help producers source the right bulls, semen and embryos for their herd, and provide ongoing advice as your program matures.",
    points: [
      "Access to proven Fullblood and Purebred Wagyu bloodlines",
      "Semen and embryo sourcing from leading Australian programs",
      "Mating advice to lift marbling without sacrificing growth",
      "Support for F1, F2 and progressing crossbred programs",
    ],
  },
  {
    slug: "production-planning",
    icon: "clipboard",
    image: "/images/awbn/thumb-services-backgrounding.jpg",
    title: "Production Planning",
    summary:
      "Breeding and feeding programs mapped against the specifications buyers actually pay for.",
    description:
      "Every market - whether it's a domestic feedlot or an export program in Asia or Europe - has its own specifications for weight, age, fat cover and marble score. We work with producers to plan joinings, weaning weights and feeding programs that hit those targets consistently, season after season.",
    points: [
      "Herd planning aligned to feedlot and export specifications",
      "Seasonal feed budgeting for the Glen Innes climate",
      "Weight-for-age and marbling benchmarks tracked over time",
      "Guidance on backgrounding, agistment and finishing options",
    ],
  },
  {
    slug: "financial-assistance",
    icon: "handshake",
    image: "/images/awbn/thumb-services-consulting.jpg",
    title: "Financial Assistance",
    summary:
      "Flexible agistment and finance arrangements so producers can grow without large upfront capital.",
    description:
      "Wagyu's long production cycle can be a barrier to entry. AWBN structures agistment, share-farming and supply arrangements that let producers bring land, labour and management to the table while we help carry the genetic and financial risk - at no upfront cost to join the network.",
    points: [
      "No upfront cost to join the AWBN producer network",
      "Agistment and share-farming arrangements tailored to your property",
      "Cattle supplied on flexible terms to suit your cash flow",
      "Transparent return models agreed before cattle arrive",
    ],
  },
  {
    slug: "marketing-and-logistics",
    icon: "megaphone",
    image: "/images/awbn/hero-winner.webp",
    title: "Marketing & Logistics",
    summary:
      "Direct lines to feedlots, processors and export buyers across twelve countries.",
    description:
      "We sell into both the domestic feedlot sector and a long-standing export network spanning Taiwan, China, Hong Kong, Singapore, Indonesia, Vietnam, the UK, France, Germany, Denmark, South Africa and the United States. Producers in our network get the benefit of those relationships without having to build them from scratch.",
    points: [
      "Established relationships with feedlots and processors",
      "Export pathways across Asia, Europe, the UK and the US",
      "Forward contracts and scheduling to smooth cash flow",
      "Paperwork, NVDs and compliance handled on your behalf",
    ],
  },
  {
    slug: "livestock-transport",
    icon: "truck",
    image: "/images/awbn/promo-truck-service.webp",
    title: "Livestock Transport",
    summary:
      "End-to-end transport coordination from the paddock to the feedlot, processor or port.",
    description:
      "Getting cattle off the property in good condition matters as much as how they were bred and fed. We coordinate livestock transport across the Glen Innes district and interstate, scheduling pickups around weather, yardings and buyer requirements.",
    points: [
      "Scheduled pickups coordinated around yardings and weather",
      "Experienced livestock carriers across NSW and interstate",
      "Loading facilities and yard advice for new producers",
      "Full visibility from the property to the final destination",
    ],
  },
];

export type GeneticType = {
  name: string;
  purity: string;
  description: string;
};

export const geneticTypes: GeneticType[] = [
  {
    name: "Fullblood Wagyu",
    purity: "100% Wagyu",
    description:
      "Both parents are registered Fullblood Wagyu with no other breed influence. Fullblood genetics carry the highest marbling potential and form the foundation of AWBN's breeding program.",
  },
  {
    name: "Purebred Wagyu",
    purity: "93.75%+ Wagyu",
    description:
      "Achieved through successive generations of breeding up from a crossbred base. Purebred cattle retain most of the marbling and carcase characteristics of Fullblood genetics.",
  },
  {
    name: "F1 Wagyu Cross",
    purity: "50% Wagyu",
    description:
      "The first cross of a Fullblood Wagyu over a British or European breed, typically Angus or Holstein. F1 cattle are the backbone of Australia's Wagyu beef supply, balancing marbling with growth and feed efficiency.",
  },
  {
    name: "Wagyu-Influence",
    purity: "Variable",
    description:
      "Later-generation crossbred cattle (F2, F3 and beyond) bred up over time. Marbling potential increases with each generation toward Purebred status.",
  },
];

export const marbleScale = [
  {
    score: "0 - 2",
    label: "Standard Beef",
    description:
      "Typical of grass-fed commercial beef with little visible intramuscular fat.",
  },
  {
    score: "3 - 4",
    label: "Select Wagyu Cross",
    description:
      "Entry-level Wagyu-influenced beef with noticeably finer texture and flavour than standard grades.",
  },
  {
    score: "5 - 6",
    label: "Premium F1",
    description:
      "Heavy, even marbling typical of well-finished F1 Wagyu, prized by domestic restaurants and butchers.",
  },
  {
    score: "7 - 9",
    label: "Reserve Purebred",
    description:
      "Dense marbling associated with Purebred Wagyu finished on long grain feeding programs.",
  },
  {
    score: "9+",
    label: "Elite Fullblood",
    description:
      "The pinnacle of the Beef Marble Score scale, reserved for Fullblood Wagyu carcases destined for the world's top tables.",
  },
];

export const healthFacts = [
  "A higher ratio of monounsaturated to saturated fat than standard beef breeds.",
  "Rich in oleic acid - the same heart-healthy fatty acid found in olive oil.",
  "A lower fat melting point, giving Wagyu its signature 'melt in the mouth' texture.",
  "Naturally higher levels of conjugated linoleic acid (CLA) and omega-3 and omega-6 fatty acids.",
];

export type SalesListing = {
  category: string;
  image: string;
  title: string;
  description: string;
  status: string;
};

export const salesListings: SalesListing[] = [
  {
    category: "Bulls",
    image: "/images/awbn/thumb-scruff-the-bull.jpg",
    title: "Fullblood Wagyu Bulls",
    description:
      "Registered Fullblood bulls selected for high marbling EBVs, structural soundness and fertility. Suitable for Fullblood, Purebred or F1 breeding programs.",
    status: "Enquire for availability",
  },
  {
    category: "Females",
    image: "/images/awbn/thumb-sales-wagyu-cattle.jpg",
    title: "F1 Wagyu Heifers (Angus base)",
    description:
      "Quiet, well-grown F1 heifers suited to joining or on-selling into established Wagyu cross programs.",
    status: "Enquire for availability",
  },
  {
    category: "Feeders",
    image: "/images/awbn/promo-wagyu-cattle.webp",
    title: "Wagyu x Angus Feeder Steers",
    description:
      "Feeder cattle bred and grown on Glen Innes pastures, ready for backgrounding or entry into long-fed Wagyu feedlot programs.",
    status: "Seasonal - contact for current numbers",
  },
  {
    category: "Breeders",
    image: "/images/awbn/hero-cattle-feeding.webp",
    title: "Joined Cows & Cows with Calves at Foot",
    description:
      "Commercial and Wagyu-influence breeders, joined to Wagyu bulls, available periodically as part of herd rebalancing.",
    status: "Contact for current listings",
  },
  {
    category: "Genetics",
    image: "/images/awbn/thumb-services-embryo-transfer.jpg",
    title: "Semen & Embryos",
    description:
      "Semen and embryos from proven Fullblood sires available to producers looking to lift marbling genetics within their existing herd.",
    status: "Contact for catalogue",
  },
];

export const timeline = [
  {
    period: "Early days",
    title: "A commercial breeding operation at Glen Innes",
    description:
      "Our family began breeding cattle on the granite belt country around Glen Innes, building a reputation for well-grown, well-bred commercial cattle.",
  },
  {
    period: "Introducing Wagyu",
    title: "First Wagyu genetics enter the herd",
    description:
      "Fullblood and Purebred Wagyu genetics were introduced to the breeding program, beginning a multi-generation focus on marbling and carcase quality.",
  },
  {
    period: "Building the network",
    title: "Australian Wagyu Beef Network is established",
    description:
      "AWBN was formed to help other producers access the same genetics, markets and support - turning a single family's program into a network of producers across Glen Innes and the surrounding district.",
  },
  {
    period: "Today",
    title: "A network supplying twelve countries",
    description:
      "Three generations on, AWBN supports producers across NSW with genetics, production planning, finance, marketing and transport - supplying premium Wagyu to domestic and export markets around the world.",
  },
];

export type TeamRole = {
  name?: string;
  role: string;
  focus: string;
};

export const teamRoles: TeamRole[] = [
  {
    name: "Jerome Hayden",
    role: "Founder & Principal",
    focus:
      "Three decades of breeding decisions, buyer relationships and an eye for genetics that work in this country.",
  },
  {
    role: "Livestock & Production",
    focus:
      "Day-to-day herd management, feeding programs and the on-the-ground work of getting cattle to spec.",
  },
  {
    role: "Genetics & Breeding",
    focus:
      "Sourcing semen, embryos and bulls, and matching genetics to each producer's herd and country.",
  },
  {
    role: "Sales, Logistics & Producer Support",
    focus:
      "The first call for producers in the network - markets, contracts, transport and the paperwork that goes with it.",
  },
];
