export type NavItem = {
  label: string;
  href: string;
};

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Our Projects", href: "/#transformations" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "/contact/" },
];

export type HeroSlide = {
  id: string;
  badge: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export const heroSlides: HeroSlide[] = [
  {
    id: "plumbing",
    badge: "Professional Plumbing Services",
    heading: "Your Trusted Partner for Every Plumbing Need",
    description:
      "From leaking taps to complete pipeline installations, we deliver reliable plumbing solutions for your home and business.",
    image: "/images/hero-plumbing.webp",
    imageAlt:
      "Professional plumber in a clean navy uniform servicing a modern residential kitchen sink mixer fitting",
    primaryCta: { label: "Book a Plumber", href: "/contact/?service=Plumbing" },
    secondaryCta: { label: "Explore Services", href: "/services/plumbing/" },
  },
  {
    id: "grouting",
    badge: "Tile Grouting Services",
    heading: "Protect Your Tiles. Restore Your Spaces.",
    description:
      "Professional tile grouting and joint restoration solutions designed to improve appearance and reduce water penetration.",
    image: "/images/hero-grouting.webp",
    imageAlt:
      "Close-up of a technician applying precision epoxy tile grout across large-format modern bathroom tiles",
    primaryCta: { label: "Get a Free Quote", href: "/contact/?service=Tile+Grouting" },
    secondaryCta: { label: "Explore Grouting Services", href: "/services/grouting/" },
  },
  {
    id: "renovation",
    badge: "Bathroom Renovation",
    heading: "Transform Your Bathroom into a Better Space",
    description:
      "Upgrade your bathroom with modern fittings, elegant tiles, efficient plumbing and professional craftsmanship.",
    image: "/images/hero-renovation.webp",
    imageAlt:
      "Luxurious contemporary bathroom featuring frameless glass rain shower, backlit floating vanity, and stone porcelain tiles",
    primaryCta: { label: "Plan Your Renovation", href: "/contact/?service=Bathroom+Renovation" },
    secondaryCta: { label: "View Our Services", href: "/services/bathroom-renovation/" },
  },
];

export type ServiceCategory = {
  id: string;
  slug: string;
  href: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  ctaLabel: string;
  enquiryService: string;
  image: string;
  imageAlt: string;
  items: string[];
  highlights: { title: string; detail: string }[];
  processNotes: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "plumbing",
    slug: "plumbing",
    href: "/services/plumbing/",
    code: "01",
    title: "Plumbing Services",
    shortTitle: "Plumbing",
    summary: "Reliable plumbing solutions for residential and commercial properties.",
    description:
      "Whether it is a persistent leak under a kitchen sink, low shower pressure, a blocked floor trap, or a complete pipeline replacement, our team approaches every plumbing task with methodical inspection, neat execution, and durable fittings.",
    ctaLabel: "Book Plumbing Service",
    enquiryService: "Plumbing",
    image: "/images/service-plumbing.webp",
    imageAlt: "Clean modern chrome sink trap and brass valve plumbing installation under a bathroom basin",
    items: [
      "Water Leakage Repairs",
      "Tap and Faucet Repairs",
      "Pipeline Installation and Replacement",
      "Bathroom Plumbing",
      "Kitchen Plumbing",
      "Drainage Blockage Removal",
      "Toilet Repairs and Installation",
      "Water Tank Connections",
      "Washbasin Installation",
      "Water Pressure Troubleshooting",
      "Plumbing Maintenance",
      "Plumbing Inspection",
    ],
    highlights: [
      {
        title: "Accurate Fault Detection",
        detail: "We trace seepage, pressure drops, and drainage obstructions carefully before recommending repairs.",
      },
      {
        title: "Clean Workmanship",
        detail: "Surfaces and adjacent fixtures are protected, and the work area is tidied after completion.",
      },
      {
        title: "Suitable Components",
        detail: "Piping, valves, seals, and fittings are matched to your water line pressure and usage conditions.",
      },
    ],
    processNotes: [
      "Visual inspection of visible lines, traps, valves, and wet zones.",
      "Clear explanation of the root cause and practical repair options.",
      "Upfront quotation based on required materials and scope of work.",
      "Functional leak and flow check after installation or repair.",
    ],
  },
  {
    id: "grouting",
    slug: "grouting",
    href: "/services/grouting/",
    code: "02",
    title: "Tile Grouting Services",
    shortTitle: "Tile Grouting",
    summary: "Restore tile joints and improve the appearance and protection of tiled surfaces.",
    description:
      "Worn, cracked, or discoloured grout joints allow moisture to seep beneath tiles, causing damp floors, loose tiles, and dark fungal stains. Our precision regrouting and epoxy grouting services refresh wet areas and strengthen joint resistance.",
    ctaLabel: "Get Grouting Quote",
    enquiryService: "Tile Grouting",
    image: "/images/hero-grouting.webp",
    imageAlt: "Professional technician applying smooth epoxy grout onto modern porcelain bathroom wall tiles",
    items: [
      "Epoxy Grouting",
      "Bathroom Tile Grouting",
      "Floor Tile Grouting",
      "Kitchen Tile Grouting",
      "Old Grout Removal",
      "Tile Joint Regrouting",
      "Anti-Fungal Grouting",
      "Tile Gap Filling",
      "Grout Repair and Restoration",
      "Wet Area Sealing",
    ],
    highlights: [
      {
        title: "Moisture-Resistant Joints",
        detail: "Epoxy and anti-fungal formulations help resist water absorption, soap scum, and everyday staining.",
      },
      {
        title: "Thorough Preparation",
        detail: "Damaged cement grout is raked out and joints are cleaned dry before fresh grout is applied.",
      },
      {
        title: "Neat Colour-Matched Finish",
        detail: "Clean joint lines restore the crisp appearance of both wall and floor tile surfaces.",
      },
    ],
    processNotes: [
      "Assessment of joint depth, hollow tiles, and moisture exposure areas.",
      "Mechanical or manual removal of deteriorated old grout where needed.",
      "Masking, dust clearing, and careful application of epoxy or cementitious grout.",
      "Final sponge finishing and curing guidance before wet use resumes.",
    ],
  },
  {
    id: "bathroom-renovation",
    slug: "bathroom-renovation",
    href: "/services/bathroom-renovation/",
    code: "03",
    title: "Bathroom Renovation Services",
    shortTitle: "Bathroom Renovation",
    summary: "Complete bathroom transformation solutions combining functionality, comfort and modern design.",
    description:
      "From upgrading sanitaryware and shower areas to full strip-out, waterproofing, concealed plumbing, and new tiling, we coordinate the essential trades needed to turn dated bathrooms into clean, practical, lasting spaces.",
    ctaLabel: "Get Renovation Quote",
    enquiryService: "Bathroom Renovation",
    image: "/images/hero-renovation.webp",
    imageAlt: "Contemporary renovated bathroom with glass walk-in rain shower and floating illuminated vanity",
    items: [
      "Complete Bathroom Renovation",
      "Bathroom Remodeling",
      "Bathroom Tile Replacement",
      "Sanitaryware Installation",
      "Shower Installation",
      "Bathroom Waterproofing",
      "Bathroom Plumbing Upgrades",
      "Washbasin and Vanity Installation",
      "Toilet Replacement",
      "Bathroom Accessories Installation",
      "Bathroom Flooring",
      "Modern Bathroom Makeovers",
    ],
    highlights: [
      {
        title: "Coordinated Execution",
        detail: "Demolition, plumbing rough-ins, waterproofing, tiling, and fixture mounting follow a planned sequence.",
      },
      {
        title: "Waterproofing First",
        detail: "Floor slopes, corner joints, and drain collars receive proper waterproofing prior to tiling.",
      },
      {
        title: "Practical Layouts",
        detail: "We help optimise dry-wet separation, drainage slope, storage vanity placement, and fixture heights.",
      },
    ],
    processNotes: [
      "On-site measurement, layout discussion, and condition assessment.",
      "Itemised scope covering plumbing lines, waterproofing, tiles, and fittings.",
      "Staged execution with pressure and ponding checks before final tile work.",
      "Handover inspection covering taps, drains, shower glass, and silicone seals.",
    ],
  },
];

export const commonProblems = [
  { name: "Leaking Pipes", description: "Concealed or exposed pipe joints losing water steadily.", icon: "Droplets" },
  { name: "Dripping Taps", description: "Worn cartridges, washers, or mixers causing constant drips.", icon: "Gauge" },
  { name: "Blocked Drains", description: "Slow-moving floor traps, washbasins, and kitchen waste lines.", icon: "Waves" },
  { name: "Bathroom Seepage", description: "Damp patches on adjacent walls or ceilings below wet areas.", icon: "CloudRain" },
  { name: "Damaged Tile Grout", description: "Darkened, peeling, or missing grout lines between tiles.", icon: "Grid3x3" },
  { name: "Water Pressure Problems", description: "Weak shower flow or uneven hot and cold pressure.", icon: "Activity" },
  { name: "Broken Bathroom Fittings", description: "Loose mixers, faulty flush tanks, or damaged shower heads.", icon: "Wrench" },
  { name: "Old and Outdated Bathrooms", description: "Aged layouts, stained surfaces, and worn sanitaryware.", icon: "RefreshCw" },
  { name: "Cracked Tile Joints", description: "Open expansion gaps letting water reach the subfloor.", icon: "Layers" },
  { name: "Toilet Leakage", description: "Running cisterns, loose pan seals, or angle-valve drips.", icon: "ShieldAlert" },
  { name: "Damp Bathroom Floors", description: "Poor floor slope or failed sealing leaving standing puddles.", icon: "AlertTriangle" },
  { name: "Water Supply Issues", description: "Overhead tank connection faults or valve interruptions.", icon: "Pipette" },
] as const;

export const whyChooseUsItems = [
  {
    title: "Skilled Professionals",
    description:
      "Trained technicians handle plumbing diagnostics, neat epoxy grouting, waterproofing layers, and fixture installations with practical field discipline.",
    icon: "HardHat",
  },
  {
    title: "Quality Materials",
    description:
      "We select dependable piping, valves, anti-fungal grouts, waterproofing membranes, and sealants suited to daily residential and commercial wear.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Pricing",
    description:
      "Every job begins with a clear written scope and quotation based on site inspection and material choices before work commences.",
    icon: "FileCheck2",
  },
  {
    title: "Attention to Detail",
    description:
      "From accurate floor slopes and crisp silicone edges to aligned tile joints and spotless clean-up, small details shape the final finish.",
    icon: "Sparkles",
  },
  {
    title: "Reliable Service",
    description:
      "Clear communication on schedules, work stages, and realistic completion windows keeps your home or business running smoothly.",
    icon: "Clock",
  },
  {
    title: "Customer Satisfaction",
    description:
      "We walk through completed plumbing, grouting, and renovation work with you so every fitting and finish meets expectations.",
    icon: "ThumbsUp",
  },
] as const;

export const howItWorksSteps = [
  {
    step: "01",
    title: "Contact Us",
    description:
      "Tell us about your plumbing, grouting or renovation requirements via phone or WhatsApp enquiry.",
    icon: "MessageSquare",
  },
  {
    step: "02",
    title: "Inspection & Assessment",
    description:
      "We assess the problem on site and identify a practical, long-lasting solution suited to your space.",
    icon: "ClipboardCheck",
  },
  {
    step: "03",
    title: "Receive a Quotation",
    description:
      "Get a clear, itemised estimate based on the agreed scope of work and preferred materials.",
    icon: "ReceiptText",
  },
  {
    step: "04",
    title: "Professional Execution",
    description:
      "Our team completes the agreed work with careful attention to quality, waterproofing, and cleanliness.",
    icon: "CheckCircle2",
  },
] as const;

export const aboutHighlights = [
  {
    title: "Professional Workmanship",
    description: "Structured execution from diagnosis through finishing and clean handover.",
  },
  {
    title: "Quality Materials",
    description: "Durable fittings, waterproof coatings, and stain-resistant grouts.",
  },
  {
    title: "Transparent Quotations",
    description: "Clear scope-based estimates discussed upfront before work starts.",
  },
  {
    title: "Customer-Focused Service",
    description: "Practical advice tailored to your home, usage, and budget.",
  },
];

export type TransformationExample = {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  highlights: string[];
};

export const transformationExamples: TransformationExample[] = [
  {
    id: "complete-renovation",
    title: "Complete Bathroom Renovation",
    category: "Full Makeover",
    description:
      "Illustrative concept comparing an aged, worn bathroom against a bright modern renovation with frameless shower glass, concealed plumbing, and warm floating vanity lighting.",
    beforeImage: "/images/ba-complete-before.webp",
    afterImage: "/images/ba-complete-after.webp",
    beforeAlt: "Illustrative before view of a dated bathroom with yellowed tiles, old vanity, and visible wear",
    afterAlt: "Illustrative after view of a renovated contemporary bathroom with glass rain shower and oak vanity",
    highlights: ["Concealed Plumbing", "Waterproofing", "Frameless Shower"],
  },
  {
    id: "old-modernisation",
    title: "Old Bathroom Modernisation",
    category: "Modernisation",
    description:
      "Illustrative comparison showing how replacing dated fixtures, upgrading wall finishes, and improving lighting turns a cramped layout into a calm, functional space.",
    beforeImage: "/images/ba-modern-before.webp",
    afterImage: "/images/ba-modern-after.webp",
    beforeAlt: "Illustrative before view of an outdated bathroom with dull beige tiles and old wall fixtures",
    afterAlt: "Illustrative after view of a modernised bathroom with sleek ceramic tiles and backlit mirror",
    highlights: ["Updated Layout", "Modern Lighting", "Clean Finishes"],
  },
  {
    id: "tile-grouting",
    title: "Tile Grouting Restoration",
    category: "Epoxy Grouting",
    description:
      "Illustrative restoration demonstrating the visual and protective difference between stained, cracked cement grout lines and freshly applied anti-fungal epoxy joints.",
    beforeImage: "/images/ba-grout-before.webp",
    afterImage: "/images/ba-grout-after.webp",
    beforeAlt: "Illustrative before close-up of stained, cracked, darkened bathroom tile grout joints",
    afterAlt: "Illustrative after close-up of clean, bright, sealed epoxy bathroom tile grout lines",
    highlights: ["Old Grout Removal", "Epoxy Regrouting", "Stain Resistance"],
  },
  {
    id: "sanitaryware-upgrade",
    title: "Sanitaryware Upgrades",
    category: "Fittings Upgrade",
    description:
      "Illustrative upgrade replacing ageing washbasins, worn taps, and bulky toilets with clean contemporary sanitaryware and water-efficient chrome fittings.",
    beforeImage: "/images/ba-sanitary-before.webp",
    afterImage: "/images/ba-sanitary-after.webp",
    beforeAlt: "Illustrative before view of older mismatched bathroom sink, toilet, and tarnished faucet",
    afterAlt: "Illustrative after view of sleek wall-hung toilet, ceramic basin vanity, and brushed chrome tap",
    highlights: ["Wall-Hung Fixtures", "Mixer Taps", "Leak-Free Seals"],
  },
  {
    id: "flooring-replacement",
    title: "Bathroom Flooring Replacement",
    category: "Flooring & Slope",
    description:
      "Illustrative flooring upgrade moving from worn, slippery, damp tiles to textured matte stone-look porcelain tiles with proper drainage slope and sealed joints.",
    beforeImage: "/images/ba-floor-before.webp",
    afterImage: "/images/ba-floor-after.webp",
    beforeAlt: "Illustrative before view of worn cracked bathroom floor tiles with darkened drainage corner",
    afterAlt: "Illustrative after view of slip-resistant matte stone porcelain bathroom flooring with linear drain",
    highlights: ["Anti-Slip Tiles", "Drainage Slope", "Linear Drain"],
  },
];

export const galleryCategories = [
  "All",
  "Plumbing",
  "Tile Grouting",
  "Bathroom Renovation",
  "Bathroom Interiors",
  "Waterproofing",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  description: string;
  image: string;
  alt: string;
  tag: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "r1",
    title: "Apartment Water Meter Manifold",
    category: "Plumbing",
    description: "Real site installation of a 4-line CPVC distribution manifold with individual water meters and ball valves.",
    image: "/images/project-water-meter-manifold.webp",
    alt: "Four-line CPVC apartment water meter manifold with brass fittings and red shut-off valves installed on terrace",
    tag: "Real Site Photo",
  },
  {
    id: "r2",
    title: "CPVC Pipeline & Valve Assembly",
    category: "Plumbing",
    description: "On-site team assembling multi-flat CPVC supply lines, unions, and shut-off valves cleanly.",
    image: "/images/project-cpvc-valve-assembly.webp",
    alt: "Plumbing technicians assembling a four-line CPVC pipe manifold with red ball valves on site",
    tag: "Real Site Photo",
  },
  {
    id: "r3",
    title: "Double Granite Counter Washbasin",
    category: "Bathroom Renovation",
    description: "Real site installation of dual undermount ceramic basins fitted cleanly into a black granite vanity counter.",
    image: "/images/project-double-granite-basin.webp",
    alt: "Dual undermount white washbasins installed cleanly inside a black granite countertop",
    tag: "Real Site Photo",
  },
  {
    id: "r4",
    title: "Wall Mixer Inspection & Servicing",
    category: "Plumbing",
    description: "Close-up inspection of a chrome bathroom wall mixer and concealed hot/cold inlets for leak repair and servicing.",
    image: "/images/project-wall-mixer-inspection.webp",
    alt: "Chrome bathroom wall mixer inspected for seepage, joint sealing, and servicing",
    tag: "Real Site Photo",
  },
  {
    id: "r5",
    title: "Utility Sink Fitting & Flow Test",
    category: "Plumbing",
    description: "Real site installation of a wall-mounted stainless-steel utility sink with bracket support, flexible drain trap, and live water flow test.",
    image: "/images/project-utility-sink-test.webp",
    alt: "Stainless-steel utility sink mounted on metal brackets with chrome tap running water during flow test",
    tag: "Real Site Photo",
  },
  {
    id: "r6",
    title: "Overhead SWR Drain Pipe Repair",
    category: "Plumbing",
    description: "On-site servicing and joint replacement of overhead apartment SWR drainage lines.",
    image: "/images/project-ceiling-drain-repair.webp",
    alt: "Plumbing technician on ladder repairing overhead SWR drainage pipe joints in an apartment parking area",
    tag: "Real Site Photo",
  },
  {
    id: "r7",
    title: "Multi-Line Drainage Bend Alignment",
    category: "Plumbing",
    description: "Careful alignment and sealing of overhead drainage elbows, tees, and vertical drop stacks.",
    image: "/images/project-swr-elbow-fitting.webp",
    alt: "Technician aligning and sealing multi-line overhead SWR drainage bends and pipe connections",
    tag: "Real Site Photo",
  },
  {
    id: "r8",
    title: "Drainage Joint Seepage Inspection",
    category: "Waterproofing",
    description: "Close-up fault diagnosis of a leaking overhead SWR drainage joint causing ceiling dampness before repair.",
    image: "/images/project-drain-leak-inspection.webp",
    alt: "Close-up inspection of overhead SWR drain line joint showing seepage and dampness prior to repair",
    tag: "Real Site Photo",
  },
  {
    id: "r9",
    title: "Floor Drain Trap Sealing & Grouting",
    category: "Tile Grouting",
    description: "On-site sealing and cement-grout packing around a bathroom floor drain collar to stop seepage.",
    image: "/images/project-floor-drain-cement-sealing.webp",
    alt: "Technician packing and sealing a bathroom floor drain trap collar with cement grout mix",
    tag: "Real Site Photo",
  },
  {
    id: "r10",
    title: "Wall-Hung WC & Health Faucet Setup",
    category: "Bathroom Renovation",
    description: "Side view of a wall-hung ceramic commode, floor drain, and stainless-steel health faucet installation.",
    image: "/images/project-wall-hung-wc-side.webp",
    alt: "Wall-hung white ceramic toilet commode installed beside stainless-steel health faucet and floor drain",
    tag: "Real Site Photo",
  },
  {
    id: "r11",
    title: "Concealed WC Flush & Outlet Repair",
    category: "Plumbing",
    description: "Inspection and repair of concealed wall-hung WC mounting rods, flush pipe collar, and outlet seal.",
    image: "/images/project-wall-hung-wc-repair.webp",
    alt: "Exposed concealed wall-hung commode flush pipe seal and threaded mounting rods during repair",
    tag: "Real Site Photo",
  },
  {
    id: "g1",
    title: "Luxury Walk-In Rain Shower",
    category: "Bathroom Interiors",
    description: "Illustrative finish featuring large-format matte tiles, recessed niche, and linear drain.",
    image: "/images/gallery-shower.webp",
    alt: "Modern walk-in glass shower with recessed illuminated niche and linear drain",
    tag: "Illustrative Example",
  },
  {
    id: "g2",
    title: "Precision Epoxy Grouting",
    category: "Tile Grouting",
    description: "Illustrative application of moisture-resistant epoxy grout across porcelain wall tiles.",
    image: "/images/hero-grouting.webp",
    alt: "Technician applying epoxy tile grout with rubber float on modern bathroom tiles",
    tag: "Illustrative Example",
  },
  {
    id: "g3",
    title: "Liquid Waterproofing Membrane",
    category: "Waterproofing",
    description: "Illustrative sub-tile waterproofing preparation across wet floor zones and wall corners.",
    image: "/images/gallery-waterproofing.webp",
    alt: "Aqua-blue waterproof membrane applied cleanly on bathroom subfloor before tiling",
    tag: "Illustrative Example",
  },
  {
    id: "g4",
    title: "Kitchen Sink Mixer Servicing",
    category: "Plumbing",
    description: "Illustrative under-counter plumbing inspection and brushed chrome mixer installation.",
    image: "/images/hero-plumbing.webp",
    alt: "Plumber servicing modern brushed chrome kitchen sink faucet connection",
    tag: "Illustrative Example",
  },
  {
    id: "g5",
    title: "Contemporary Master Bathroom",
    category: "Bathroom Renovation",
    description: "Illustrative full bathroom makeover with floating vanity and concealed plumbing.",
    image: "/images/hero-renovation.webp",
    alt: "Contemporary master bathroom with floating vanity, LED mirror, and glass shower",
    tag: "Illustrative Example",
  },
  {
    id: "g6",
    title: "Manifold & Pressure Valve Setup",
    category: "Plumbing",
    description: "Illustrative tidy residential water supply manifold and brass pressure valve inspection.",
    image: "/images/about-technician.webp",
    alt: "Plumbing technician inspecting neatly installed brass valves and pipe manifold",
    tag: "Illustrative Example",
  },
  {
    id: "g7",
    title: "Under-Sink Trap & Valve Finish",
    category: "Plumbing",
    description: "Illustrative clean exposed chrome bottle trap and braided stainless supply lines.",
    image: "/images/service-plumbing.webp",
    alt: "Spotless chrome sink trap and brass shutoff valve installation under bathroom basin",
    tag: "Illustrative Example",
  },
  {
    id: "g8",
    title: "Sealed Tile Joint Detail",
    category: "Tile Grouting",
    description: "Illustrative restored bathroom tile joints after removing old stained cement grout.",
    image: "/images/ba-grout-after.webp",
    alt: "Clean sealed epoxy grout lines between light stone porcelain bathroom tiles",
    tag: "Illustrative Example",
  },
  {
    id: "g9",
    title: "Modern Floating Vanity Zone",
    category: "Bathroom Interiors",
    description: "Illustrative warm oak vanity paired with vessel basin and wall-mounted brushed fittings.",
    image: "/images/ba-sanitary-after.webp",
    alt: "Modern ceramic vanity basin with wall-mounted tap and warm mirror lighting",
    tag: "Illustrative Example",
  },
  {
    id: "g10",
    title: "Matte Anti-Slip Bathroom Floor",
    category: "Bathroom Renovation",
    description: "Illustrative replacement flooring with stone-look porcelain tiles and flush drain.",
    image: "/images/ba-floor-after.webp",
    alt: "Modern matte stone porcelain bathroom flooring with stainless linear drain",
    tag: "Illustrative Example",
  },
  {
    id: "g11",
    title: "Full Bath Concept Remodel",
    category: "Bathroom Renovation",
    description: "Illustrative complete renovation blending clean glass lines with warm stone tones.",
    image: "/images/ba-complete-after.webp",
    alt: "Renovated residential bathroom showcasing glass enclosure and modern tiling",
    tag: "Illustrative Example",
  },
  {
    id: "g12",
    title: "Modernised Compact Bath",
    category: "Bathroom Interiors",
    description: "Illustrative compact bathroom upgrade focused on bright surfaces and neat fittings.",
    image: "/images/ba-modern-after.webp",
    alt: "Modernised compact bathroom with bright ceramic tiles and sleek fixtures",
    tag: "Illustrative Example",
  },
];

export const propertiesWeServe = [
  {
    title: "Individual Houses",
    description: "Dependable upkeep, leak repairs, grouting, and bathroom upgrades for independent homes.",
    icon: "Home",
  },
  {
    title: "Apartments",
    description: "Clean, neighbour-considerate plumbing, seepage sealing, and compact bathroom makeovers.",
    icon: "Building2",
  },
  {
    title: "Villas",
    description: "Multi-bathroom renovations, pressure balancing, tank lines, and epoxy grouting.",
    icon: "Castle",
  },
  {
    title: "Residential Communities",
    description: "Scheduled plumbing maintenance, shared utility line inspections, and wet-area care.",
    icon: "Users",
  },
  {
    title: "Offices",
    description: "Washroom repairs, sanitaryware replacements, drainage clearing, and neat upgrades.",
    icon: "Briefcase",
  },
  {
    title: "Commercial Properties",
    description: "Practical plumbing, regrouting, and restroom maintenance built for frequent daily use.",
    icon: "Store",
  },
] as const;

export const faqItems = [
  {
    question: "What plumbing services do you provide?",
    answer:
      "We handle residential and commercial plumbing work including water leakage repairs, tap and faucet servicing, pipeline installation and replacement, bathroom and kitchen plumbing, drainage blockage removal, toilet repairs and installation, water tank connections, washbasin mounting, water pressure troubleshooting, and general plumbing inspections.",
  },
  {
    question: "Do you offer complete bathroom renovation?",
    answer:
      "Yes. We provide complete bathroom renovation covering layout planning, plumbing line upgrades, waterproofing, floor and wall tile replacement, sanitaryware and shower installation, vanity fitting, accessories mounting, and final sealing.",
  },
  {
    question: "What is epoxy grouting?",
    answer:
      "Epoxy grouting uses a two-part resin-based filler instead of traditional porous cement grout. Once cured, it forms a dense, water-resistant, stain-resistant joint that helps reduce moisture penetration, fungal staining, and crumbling in wet areas like bathrooms and kitchens.",
  },
  {
    question: "Can you replace damaged bathroom tile grout?",
    answer:
      "Yes. Damaged, cracked, hollow, or discoloured grout can be carefully raked out and cleaned before applying fresh epoxy or anti-fungal grout. During inspection, we also check whether any tiles underneath have loosened or if deeper waterproofing attention is needed.",
  },
  {
    question: "How much does bathroom renovation cost?",
    answer:
      "Bathroom renovation costs vary depending on bathroom size, the condition of existing concealed plumbing and waterproofing, the scope of demolition, and your choice of tiles, sanitaryware, and shower fittings. After an on-site inspection and scope discussion, we provide a clear, itemised quotation.",
  },
  {
    question: "How long does bathroom renovation take?",
    answer:
      "Timelines depend on whether the work is a targeted fixture/grouting refresh or a complete strip-out involving new pipelines, waterproofing curing periods, tiling, and glass installation. We share a realistic schedule with your quotation once the scope is confirmed.",
  },
  {
    question: "Can bathroom leakage be repaired without removing tiles?",
    answer:
      "In some cases—such as surface seepage caused solely by worn tile joints, open wall-floor corners, or leaking exposed fittings—regrouting with epoxy and resealing wet areas can resolve the issue without tile removal. However, if leakage originates from a concealed pipe inside the wall or subfloor, targeted tile access may be required after inspection.",
  },
  {
    question: "Do you provide commercial plumbing services?",
    answer:
      "Yes. Alongside individual homes, apartments, and villas, we support offices, residential communities, and commercial properties with plumbing repairs, drainage clearance, washroom regrouting, sanitaryware upgrades, and preventive inspections.",
  },
  {
    question: "How can I book a service?",
    answer:
      "You can call us directly using the phone button or submit the enquiry form on our Contact page. Submitting the form opens WhatsApp with your details pre-filled so you can send your service request immediately and schedule an inspection.",
  },
];

export const enquiryServices = [
  "Plumbing",
  "Tile Grouting",
  "Bathroom Renovation",
  "Waterproofing",
  "Other",
] as const;

export type ProjectVideo = {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  src: string;
  poster: string;
  posterAlt: string;
  highlights: string[];
};

export const projectVideos: ProjectVideo[] = [
  {
    id: "exterior-high-rise-plumbing",
    title: "Exterior Wall Pipeline & Drainage Work",
    category: "Plumbing · On-Site Video",
    duration: "0:33",
    description:
      "Real site footage of our technician working safely with rope access to inspect and repair exterior vertical plumbing and drainage pipelines on a multi-story building.",
    src: "/videos/exterior-high-rise-plumbing.mp4",
    poster: "/videos/exterior-high-rise-plumbing-poster.webp",
    posterAlt:
      "Technician secured by rope repairing exterior vertical plumbing pipes on a multi-story building wall",
    highlights: ["Exterior Pipelines", "Leak & Joint Repair", "Multi-Story Access"],
  },
  {
    id: "basin-drain-installation",
    title: "Washbasin Installation & Flow Check",
    category: "Plumbing · On-Site Video",
    duration: "0:36",
    description:
      "Walkthrough of newly fitted wall-mounted washbasins, concealed and exposed drain connections, supply valves, and a live running-water test to verify smooth drainage and leak-free joints.",
    src: "/videos/basin-drain-installation.mp4",
    poster: "/videos/basin-drain-installation-poster.webp",
    posterAlt:
      "Newly installed ceramic washbasin with running water flow test verifying proper drainage and faucet installation",
    highlights: ["Washbasin Mounting", "Waste & Supply Lines", "Live Flow Test"],
  },
];
