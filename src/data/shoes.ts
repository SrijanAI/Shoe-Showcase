export interface Shoe {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "Running" | "Casual" | "Sport" | "Lifestyle";
  image: string;
  sizes: number[];
  colors: string[];
}

export const shoes: Shoe[] = [
  {
    id: "air-zoom-pegasus",
    name: "Air Zoom Pegasus",
    price: 129.99,
    description:
      "A responsive everyday running shoe with Zoom Air cushioning for a smooth, fast ride. The breathable mesh upper keeps your feet cool mile after mile.",
    category: "Running",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["Red", "Black", "White"],
  },
  {
    id: "ultraboost-light",
    name: "Ultraboost Light",
    price: 189.99,
    description:
      "The lightest Ultraboost ever. Featuring Light BOOST cushioning and a Continental rubber outsole for ultimate grip and all-day energy return.",
    category: "Running",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: ["White", "Black", "Blue"],
  },
  {
    id: "classic-leather-club",
    name: "Classic Leather Club",
    price: 89.99,
    description:
      "Timeless leather sneakers with a soft garment leather upper and die-cut EVA midsole for lightweight cushioning. A wardrobe essential.",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
    sizes: [7, 8, 9, 10, 11],
    colors: ["White", "Cream", "Black"],
  },
  {
    id: "suede-classic-xxi",
    name: "Suede Classic XXI",
    price: 74.99,
    description:
      "An iconic streetwear staple reimagined for today. Premium suede upper with the signature formstrip and a rubber cupsole for heritage style.",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: ["Navy", "Grey", "Green"],
  },
  {
    id: "mercurial-vapor",
    name: "Mercurial Vapor XV",
    price: 249.99,
    description:
      "Engineered for explosive speed on the pitch. The Flyknit upper wraps your foot for a second-skin fit, while the NikeSkin overlay enhances ball touch.",
    category: "Sport",
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["Volt", "Black", "White"],
  },
  {
    id: "court-vision-low",
    name: "Court Vision Low",
    price: 69.99,
    description:
      "Basketball-inspired style meets everyday comfort. A clean leather upper with retro court lines and a cushy foam midsole for all-day wear.",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["White", "Black", "Red"],
  },
  {
    id: "gel-kayano-30",
    name: "Gel Kayano 30",
    price: 159.99,
    description:
      "Thirty years of innovation in one shoe. PureGEL cushioning and a 4D guidance system provide stability and comfort for long-distance runners.",
    category: "Running",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: ["Blue", "Black", "Grey"],
  },
  {
    id: "retro-high-og",
    name: "Retro High OG",
    price: 179.99,
    description:
      "The shoe that started it all, remastered. Premium leather construction with the iconic Wings logo and Nike Air cushioning for legendary comfort.",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["Chicago Red", "Royal Blue", "Shadow Grey"],
  },
  {
    id: "blazer-mid-77",
    name: "Blazer Mid '77",
    price: 109.99,
    description:
      "Vintage basketball roots meet modern street style. The exposed foam on the tongue and a crisp leather upper give it that perfectly worn-in look.",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&q=80",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: ["White/Black", "Sail", "Green"],
  },
  {
    id: "terrex-free-hiker",
    name: "Terrex Free Hiker 2",
    price: 219.99,
    description:
      "Trail-ready performance with city-level comfort. A BOOST midsole, Continental rubber grip, and a waterproof GORE-TEX membrane conquer any terrain.",
    category: "Sport",
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80",
    sizes: [8, 9, 10, 11, 12],
    colors: ["Olive", "Black", "Grey"],
  },
  {
    id: "old-skool",
    name: "Old Skool",
    price: 64.99,
    description:
      "The first shoe to bear the iconic sidestripe. Canvas and suede uppers with signature rubber waffle outsoles for that classic skate feel.",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    colors: ["Black/White", "Navy", "Checkerboard"],
  },
  {
    id: "metcon-9",
    name: "Metcon 9",
    price: 139.99,
    description:
      "Built for the toughest workouts. A wide, flat heel for stability during lifts and a flexible forefoot for sprints, with a textured rubber wrap for rope climbs.",
    category: "Sport",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["Black", "White", "Volt"],
  },
];

export const categories = ["All", "Running", "Casual", "Sport", "Lifestyle"] as const;

export function getShoeById(id: string): Shoe | undefined {
  return shoes.find((shoe) => shoe.id === id);
}

export function getShoesByCategory(category: string): Shoe[] {
  if (category === "All") return shoes;
  return shoes.filter((shoe) => shoe.category === category);
}

export function getFeaturedShoes(): Shoe[] {
  return [shoes[0], shoes[7], shoes[1], shoes[5]];
}
