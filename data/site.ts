export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  summary: string;
  description: string;
  materials: string[];
  care: string;
  makingTime: string;
  palette: string;
  image: string;
  positions: string[];
  rating: number;
  reviewCount: number;
  accent: string;
};

export type Review = {
  productId: string;
  name: string;
  rating: number;
  comment: string;
};

export const products: Product[] = [
  {
    id: "sunflower-tote",
    name: "Sunflower Market Tote",
    category: "Bags",
    price: "From $48",
    summary: "A sunny carry-all with raised petals and a soft cotton lining.",
    description:
      "Built for market mornings, cafe days, and gifting moments. The tote mixes sturdy stitch tension with a dimensional sunflower front panel so it feels practical without losing the handmade magic.",
    materials: ["Cotton yarn", "Lined interior", "Magnetic snap", "Reinforced handles"],
    care: "Spot clean with cool water and dry flat in shade.",
    makingTime: "4-5 days",
    palette: "marigold, sage, cream",
    image: "/images/crochet-hero.png",
    positions: ["50% 50%", "72% 44%", "36% 56%", "57% 70%"],
    rating: 4.9,
    reviewCount: 34,
    accent: "#f2b84b",
  },
  {
    id: "strawberry-pouch",
    name: "Strawberry Puff Pouch",
    category: "Accessories",
    price: "From $28",
    summary: "A playful berry pouch with bobble texture and leafy drawstrings.",
    description:
      "Small enough for daily essentials and detailed enough to feel collectible. Each puff stitch is shaped for a soft sculpted surface that looks sweet from every angle.",
    materials: ["Acrylic-cotton blend", "Drawstring closure", "Leaf applique"],
    care: "Hand wash gently, press in a towel, reshape while damp.",
    makingTime: "2-3 days",
    palette: "berry red, blush, leaf green",
    image: "/images/crochet-hero.png",
    positions: ["28% 48%", "24% 64%", "40% 38%", "18% 42%"],
    rating: 4.8,
    reviewCount: 27,
    accent: "#d45f63",
  },
  {
    id: "cloud-cardigan",
    name: "Cloudloop Baby Cardigan",
    category: "Wearables",
    price: "From $62",
    summary: "A soft heirloom cardigan with rounded edges and pearl-like buttons.",
    description:
      "Designed as a keepsake piece for newborn photos, birthdays, and wrapped-up winter mornings. The texture is plush, breathable, and made to sit gently on delicate skin.",
    materials: ["Baby-soft yarn", "Smooth buttons", "Ribbed cuffs"],
    care: "Wash cold in a mesh bag or by hand; lay flat to dry.",
    makingTime: "6-8 days",
    palette: "baby blue, oat, pearl",
    image: "/images/crochet-hero.png",
    positions: ["63% 38%", "70% 58%", "52% 42%", "80% 35%"],
    rating: 5,
    reviewCount: 19,
    accent: "#78aac3",
  },
  {
    id: "lavender-bouquet",
    name: "Everlasting Lavender Bouquet",
    category: "Decor",
    price: "From $36",
    summary: "Crocheted lavender stems wrapped like a forever flower bundle.",
    description:
      "A no-wilt bouquet for desks, bedside corners, and thank-you gifts. Each stem is wired for gentle shaping and finished with a soft ribbon wrap.",
    materials: ["Cotton thread", "Flexible floral wire", "Ribbon wrap"],
    care: "Dust lightly and keep away from heavy moisture.",
    makingTime: "3-4 days",
    palette: "lavender, moss, linen",
    image: "/images/crochet-hero.png",
    positions: ["46% 36%", "55% 26%", "37% 31%", "63% 28%"],
    rating: 4.9,
    reviewCount: 22,
    accent: "#9b78bb",
  },
  {
    id: "pocket-pals",
    name: "Pocket Pal Amigurumi",
    category: "Plush",
    price: "From $24",
    summary: "Tiny made-to-order characters with embroidered faces.",
    description:
      "Soft little companions for shelves, bags, party favors, and comfort gifts. The faces are stitched instead of glued, keeping each pal expressive and child-friendly.",
    materials: ["Plush yarn", "Polyfill", "Embroidered details"],
    care: "Surface clean; squeeze with a towel and air dry.",
    makingTime: "2-4 days",
    palette: "custom colors available",
    image: "/images/crochet-hero.png",
    positions: ["78% 62%", "84% 48%", "69% 72%", "88% 66%"],
    rating: 4.9,
    reviewCount: 41,
    accent: "#67a884",
  },
  {
    id: "cozy-coaster-set",
    name: "Cozy Bloom Coaster Set",
    category: "Home",
    price: "From $30",
    summary: "A stack of flower coasters with scalloped stitch edges.",
    description:
      "Made for coffee tables that deserve texture. The coasters are thick enough to protect surfaces and flexible enough to stack into a cheerful little bloom.",
    materials: ["Absorbent cotton", "Scalloped edging", "Set of four"],
    care: "Machine wash cold in a bag; reshape and dry flat.",
    makingTime: "2 days",
    palette: "cream, coral, mint",
    image: "/images/crochet-hero.png",
    positions: ["42% 72%", "48% 82%", "30% 76%", "56% 78%"],
    rating: 4.7,
    reviewCount: 16,
    accent: "#ef8d73",
  },
];

export const sampleReviews: Review[] = [
  {
    productId: "sunflower-tote",
    name: "Maya",
    rating: 5,
    comment: "The petals have so much depth. It feels like carrying sunshine.",
  },
  {
    productId: "strawberry-pouch",
    name: "Iris",
    rating: 5,
    comment: "Soft, sturdy, and exactly the kind of playful gift I wanted.",
  },
  {
    productId: "cloud-cardigan",
    name: "Noor",
    rating: 5,
    comment: "Beautifully packed and delicate without feeling fragile.",
  },
  {
    productId: "pocket-pals",
    name: "Elena",
    rating: 5,
    comment: "The tiny stitched face had so much personality.",
  },
];

export const ownerStory = {
  name: "Rey of Crawrchet",
  image: "/images/owner-story.png",
  intro:
    "Crawrchet began as a small table covered in yarn scraps, half-finished flowers, and a stubborn belief that useful things can still feel personal.",
  body:
    "Every piece starts with a conversation: the color someone keeps saving, the gift they want to feel remembered, the little detail that would make an everyday object softer. The studio works slowly on purpose. Bags are reinforced where hands pull, plushies are embroidered for safety, and wearables are tested for comfort before they leave the basket.",
  pullQuote:
    "I want people to hold something I made and feel the hours in it — not as weight, but as warmth.",
  closing:
    "The goal is not to look factory-perfect. The goal is to make crochet that feels alive: textured, expressive, useful, and unmistakably made by a person who cared.",
};

export const socials = [
  { label: "Instagram", value: "@crawrchet", href: "https://instagram.com/" },
  { label: "WhatsApp", value: "Custom order chat", href: "https://wa.me/" },
  { label: "Email", value: "hello@crawrchet.studio", href: "mailto:hello@crawrchet.studio" },
  { label: "Phone", value: "+1 (555) 014-2981", href: "tel:+15550142981" },
  { label: "Pinterest", value: "Crochet moodboards", href: "https://pinterest.com/" },
  { label: "TikTok", value: "Making process clips", href: "https://tiktok.com/" },
  { label: "Facebook", value: "Local drops", href: "https://facebook.com/" },
  { label: "Shop", value: "Etsy storefront soon", href: "https://etsy.com/" },
];

export const customerNotes = [
  "Sunflower tote spotted at a weekend flower market.",
  "Tiny pocket pal packed into a birthday box.",
  "Lavender bouquet brightening a bedside shelf.",
  "Coaster set turning coffee breaks into a ritual.",
  "Baby cardigan gifted for a first birthday shoot.",
  "Strawberry pouch tucked into a thank-you basket.",
];
