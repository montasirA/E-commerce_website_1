import { Category, EditorialStory, JournalArticle, Product } from "@/lib/types";

export const siteStats = [
  { label: "Collections", value: "18" },
  { label: "Countries", value: "42" },
  { label: "Same-day dispatch", value: "98%" }
];

export const categories: Category[] = [
  {
    id: "women",
    name: "Women",
    description: "Fluid tailoring, quiet textures, and modern silhouettes.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "men",
    name: "Men",
    description: "Refined essentials engineered for everyday luxury.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "shoes",
    name: "Shoes",
    description: "Architectural forms in leather, suede, and satin.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Quiet statements for the final layer of polish.",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80"
  }
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "draped-wool-coat",
    name: "Draped Wool Coat",
    category: "Women",
    subtitle: "Double-faced wool with sculpted lapel",
    price: 420,
    previousPrice: 480,
    rating: 4.8,
    reviews: 128,
    colors: ["Ivory", "Black", "Camel"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    isFeatured: true,
    stock: 12,
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "A softly structured coat designed to move between sharp city mornings and late evening dinners with ease.",
    details: [
      "Italian wool blend",
      "Satin half lining",
      "Concealed button placket",
      "Dry clean only"
    ]
  },
  {
    id: "p2",
    slug: "silk-column-dress",
    name: "Silk Column Dress",
    category: "Women",
    subtitle: "Bias-cut silk with clean square neckline",
    price: 285,
    rating: 4.9,
    reviews: 74,
    colors: ["Espresso", "Pearl"],
    sizes: ["XS", "S", "M"],
    isFeatured: true,
    stock: 6,
    images: [
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "A narrow silhouette with liquid movement, finished with precise seaming and a low-key shine.",
    details: [
      "100% mulberry silk",
      "Invisible back zip",
      "Midi length",
      "Limited edition capsule"
    ]
  },
  {
    id: "p3",
    slug: "tailored-pleat-trouser",
    name: "Tailored Pleat Trouser",
    category: "Men",
    subtitle: "High-rise trouser in textured suiting cloth",
    price: 190,
    rating: 4.7,
    reviews: 93,
    colors: ["Charcoal", "Sand"],
    sizes: ["30", "32", "34", "36"],
    isNew: true,
    stock: 17,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Crisp front pleats, a long leg line, and a restrained drape built for versatile formal dressing.",
    details: [
      "Wool-viscose twill",
      "Horn-effect button closure",
      "Side adjusters",
      "Relaxed taper fit"
    ]
  },
  {
    id: "p4",
    slug: "atelier-leather-tote",
    name: "Atelier Leather Tote",
    category: "Accessories",
    subtitle: "Structured daily tote in full-grain leather",
    price: 360,
    rating: 4.9,
    reviews: 51,
    colors: ["Black", "Taupe"],
    sizes: ["One Size"],
    isFeatured: true,
    stock: 9,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "A clean-lined tote with enough structure for work, travel, and quiet statement dressing.",
    details: [
      "Full-grain leather exterior",
      "Suede lining",
      "Magnetic closure",
      "Interior zip compartment"
    ]
  }
];

export const editorials: EditorialStory[] = [
  {
    id: "e1",
    title: "Soft tailoring for longer days",
    subtitle: "Neutral layers, airy fabrics, and deliberate restraint.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: "e2",
    title: "Evening, reduced to essentials",
    subtitle: "A monochrome story in satin, wool, and glossed leather.",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1400&q=80"
  }
];

export const journal: JournalArticle[] = [
  {
    id: "j1",
    title: "The return of precision dressing",
    excerpt:
      "Why clean shoulders, elongated hems, and quiet accessories define the season.",
    category: "Style Journal",
    image:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "j2",
    title: "How to build a five-piece travel wardrobe",
    excerpt:
      "A sharper carry-on formula for city breaks, gallery visits, and dinner reservations.",
    category: "Editorial",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
  }
];

export const recommendationRail = [
  "Complete the look with tonal leather accessories.",
  "Recently viewed products can be surfaced as a retention layer.",
  "Abandoned cart reminders are ready to connect to CRM automations."
];

export const instagramMoments = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
];

export const filters = {
  sizes: ["XS", "S", "M", "L", "XL", "30", "32", "34", "36"],
  colors: ["Black", "Ivory", "Camel", "Sand", "Taupe", "Espresso", "Pearl"],
  sort: ["Newest", "Price: Low to High", "Price: High to Low", "Most Popular"]
};

export const cartItems = [
  {
    id: "c1",
    name: "Draped Wool Coat",
    price: 420,
    quantity: 1,
    size: "M",
    color: "Camel"
  },
  {
    id: "c2",
    name: "Atelier Leather Tote",
    price: 360,
    quantity: 1,
    size: "One Size",
    color: "Black"
  }
];

export const orderTimeline = [
  { label: "Order placed", date: "25 Apr 2026", status: "done" },
  { label: "Payment confirmed", date: "25 Apr 2026", status: "done" },
  { label: "Preparing package", date: "26 Apr 2026", status: "active" },
  { label: "In transit", date: "27 Apr 2026", status: "upcoming" },
  { label: "Delivered", date: "29 Apr 2026", status: "upcoming" }
];

export const adminMetrics = [
  { label: "Revenue", value: "$184.2K", change: "+18.4%" },
  { label: "Orders", value: "2,481", change: "+9.2%" },
  { label: "Returning customers", value: "61%", change: "+6.1%" },
  { label: "Average order", value: "$212", change: "+4.3%" }
];

export const adminOrders = [
  { id: "#AN-1048", customer: "Nadia Rahman", total: "$640", status: "Packed" },
  { id: "#AN-1047", customer: "Jamil Stone", total: "$285", status: "Paid" },
  { id: "#AN-1046", customer: "Ava Brooks", total: "$980", status: "Review" }
];

export const adminProducts = [
  { name: "Draped Wool Coat", sku: "AW26-001", stock: 12, status: "Healthy" },
  { name: "Silk Column Dress", sku: "AW26-014", stock: 6, status: "Low" },
  { name: "Atelier Leather Tote", sku: "AC26-021", stock: 9, status: "Healthy" }
];
