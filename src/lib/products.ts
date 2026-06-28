import productBag from "@/assets/product-bag.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productShoes from "@/assets/product-shoes.jpg";
import productCoat from "@/assets/product-coat.jpg";
import productSunglasses from "@/assets/product-sunglasses.jpg";
import productDress from "@/assets/product-dress.jpg";
import collectionMen from "@/assets/collection-men.jpg";
import collectionWomen from "@/assets/collection-women.jpg";
import collectionAccessories from "@/assets/collection-accessories.jpg";

export type Gender = "Men" | "Women" | "Kids";

export const BRANDS = [
  "Nike",
  "Adidas",
  "Puma",
  "Zara",
  "H&M",
  "Gucci",
  "Louis Vuitton",
  "Balenciaga",
] as const;
export type Brand = (typeof BRANDS)[number];

export const CATEGORY_TREE: Record<Gender, string[]> = {
  Men: [
    "T-Shirts",
    "Shirts",
    "Polo Shirts",
    "Hoodies",
    "Jackets",
    "Jeans",
    "Trousers",
    "Shorts",
    "Shoes",
    "Accessories",
  ],
  Women: [
    "Dresses",
    "Tops",
    "T-Shirts",
    "Blouses",
    "Hoodies",
    "Jackets",
    "Jeans",
    "Skirts",
    "Shoes",
    "Handbags",
    "Accessories",
  ],
  Kids: [
    "Boys Clothing",
    "Girls Clothing",
    "T-Shirts",
    "School Wear",
    "Jackets",
    "Shoes",
    "Accessories",
  ],
};

export type Product = {
  id: string;
  brand: Brand;
  name: string;
  gender: Gender;
  subcategory: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  popularity: number;
  createdAt: number; // sortable
  badge?: string;
};

const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const shoeSizes = ["6", "7", "8", "9", "10", "11", "12"];
const kidsSizes = ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"];

function pickImage(gender: Gender, sub: string): string {
  const s = sub.toLowerCase();
  if (s.includes("shoe")) return productShoes;
  if (s.includes("dress") || s.includes("skirt") || s.includes("girls")) return productDress;
  if (s.includes("hand") || s.includes("bag")) return productBag;
  if (s.includes("jacket") || s.includes("coat") || s.includes("hoodie") || s.includes("school")) return productCoat;
  if (s.includes("accessor") || s.includes("watch")) return Math.random() > 0.5 ? productWatch : productSunglasses;
  if (gender === "Women") return productDress;
  if (gender === "Kids") return collectionAccessories;
  if (gender === "Men") return collectionMen;
  return collectionWomen;
}

function sizesFor(sub: string, gender: Gender): string[] {
  if (sub.toLowerCase().includes("shoe")) return shoeSizes;
  if (gender === "Kids") return kidsSizes;
  if (["Handbags", "Accessories"].includes(sub)) return ["One Size"];
  return clothingSizes;
}

const COLORS_POOL = ["Black", "White", "Gray", "Navy", "Beige", "Olive", "Burgundy", "Gold", "Ivory"];

type Seed = {
  brand: Brand;
  name: string;
  gender: Gender;
  subcategory: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  popularity: number;
  inStock?: boolean;
  badge?: string;
  colors?: string[];
};

const seeds: Seed[] = [
  // MEN
  { brand: "Nike", name: "Premium Cotton T-Shirt", gender: "Men", subcategory: "T-Shirts", price: 39, originalPrice: 55, rating: 4.9, reviews: 312, popularity: 98, badge: "Best Seller", colors: ["Black", "White", "Gray"] },
  { brand: "Adidas", name: "Essentials Crew Tee", gender: "Men", subcategory: "T-Shirts", price: 34, rating: 4.6, reviews: 184, popularity: 80, colors: ["Black", "Navy"] },
  { brand: "Zara", name: "Oxford Button-Down Shirt", gender: "Men", subcategory: "Shirts", price: 79, rating: 4.7, reviews: 96, popularity: 72, colors: ["White", "Blue"] },
  { brand: "Gucci", name: "Monogram Silk Shirt", gender: "Men", subcategory: "Shirts", price: 1290, rating: 4.9, reviews: 41, popularity: 65, badge: "Luxury", colors: ["Ivory", "Black"] },
  { brand: "Puma", name: "Classic Pique Polo", gender: "Men", subcategory: "Polo Shirts", price: 59, originalPrice: 75, rating: 4.5, reviews: 220, popularity: 78, colors: ["White", "Navy", "Black"] },
  { brand: "H&M", name: "Slim-Fit Cotton Polo", gender: "Men", subcategory: "Polo Shirts", price: 29, rating: 4.3, reviews: 410, popularity: 88, colors: ["Olive", "Beige", "Black"] },
  { brand: "Nike", name: "Tech Fleece Hoodie", gender: "Men", subcategory: "Hoodies", price: 129, rating: 4.8, reviews: 530, popularity: 95, badge: "Trending", colors: ["Black", "Gray"] },
  { brand: "Balenciaga", name: "Oversized Logo Hoodie", gender: "Men", subcategory: "Hoodies", price: 950, rating: 4.7, reviews: 38, popularity: 70, colors: ["Black", "Beige"] },
  { brand: "Louis Vuitton", name: "Damier Wool Bomber", gender: "Men", subcategory: "Jackets", price: 3450, rating: 4.9, reviews: 22, popularity: 60, badge: "Couture", colors: ["Black"] },
  { brand: "Adidas", name: "Track Jacket Heritage", gender: "Men", subcategory: "Jackets", price: 110, originalPrice: 140, rating: 4.6, reviews: 198, popularity: 82, colors: ["Navy", "Black"] },
  { brand: "Zara", name: "Slim Tapered Jeans", gender: "Men", subcategory: "Jeans", price: 89, rating: 4.5, reviews: 175, popularity: 76, colors: ["Black", "Navy"] },
  { brand: "H&M", name: "Straight Leg Denim", gender: "Men", subcategory: "Jeans", price: 49, originalPrice: 69, rating: 4.4, reviews: 320, popularity: 84, colors: ["Navy"] },
  { brand: "Gucci", name: "Wool Tailored Trousers", gender: "Men", subcategory: "Trousers", price: 980, rating: 4.8, reviews: 27, popularity: 58, colors: ["Black", "Gray"] },
  { brand: "Puma", name: "Performance Training Shorts", gender: "Men", subcategory: "Shorts", price: 35, rating: 4.5, reviews: 142, popularity: 74, colors: ["Black", "Olive"] },
  { brand: "Nike", name: "Air Knit Runner", gender: "Men", subcategory: "Shoes", price: 180, originalPrice: 220, rating: 4.9, reviews: 612, popularity: 99, badge: "New", colors: ["White", "Black"] },
  { brand: "Balenciaga", name: "Triple S Sneaker", gender: "Men", subcategory: "Shoes", price: 1090, rating: 4.7, reviews: 89, popularity: 86, colors: ["White", "Beige"] },
  { brand: "Louis Vuitton", name: "Monogram Leather Belt", gender: "Men", subcategory: "Accessories", price: 690, rating: 4.8, reviews: 54, popularity: 68, colors: ["Black", "Beige"] },

  // WOMEN
  { brand: "Gucci", name: "Gilded Soirée Gown", gender: "Women", subcategory: "Dresses", price: 4100, rating: 5.0, reviews: 18, popularity: 70, badge: "Couture", colors: ["Black", "Gold"] },
  { brand: "Zara", name: "Satin Slip Midi Dress", gender: "Women", subcategory: "Dresses", price: 119, originalPrice: 159, rating: 4.7, reviews: 240, popularity: 90, colors: ["Burgundy", "Black", "Ivory"] },
  { brand: "H&M", name: "Ribbed Knit Top", gender: "Women", subcategory: "Tops", price: 29, rating: 4.4, reviews: 380, popularity: 85, colors: ["Beige", "Black", "White"] },
  { brand: "Nike", name: "Sculpt Performance Tee", gender: "Women", subcategory: "T-Shirts", price: 45, rating: 4.6, reviews: 210, popularity: 82, colors: ["Black", "White"] },
  { brand: "Louis Vuitton", name: "Silk Monogram Blouse", gender: "Women", subcategory: "Blouses", price: 1450, rating: 4.9, reviews: 33, popularity: 64, colors: ["Ivory", "Gold"] },
  { brand: "Adidas", name: "Trefoil Cropped Hoodie", gender: "Women", subcategory: "Hoodies", price: 85, originalPrice: 110, rating: 4.5, reviews: 168, popularity: 80, colors: ["Black", "Gray"] },
  { brand: "Balenciaga", name: "Structured Wool Coat", gender: "Women", subcategory: "Jackets", price: 2890, rating: 4.8, reviews: 24, popularity: 66, badge: "Limited", colors: ["Black", "Beige"] },
  { brand: "Zara", name: "High-Rise Mom Jeans", gender: "Women", subcategory: "Jeans", price: 79, rating: 4.6, reviews: 290, popularity: 88, colors: ["Navy", "Black"] },
  { brand: "Gucci", name: "Pleated Mini Skirt", gender: "Women", subcategory: "Skirts", price: 1200, rating: 4.7, reviews: 36, popularity: 62, colors: ["Black", "Burgundy"] },
  { brand: "Puma", name: "Suede Classic Sneaker", gender: "Women", subcategory: "Shoes", price: 95, rating: 4.5, reviews: 320, popularity: 84, colors: ["Beige", "Black"] },
  { brand: "Nike", name: "Velvet Stiletto Heel", gender: "Women", subcategory: "Shoes", price: 980, rating: 4.7, reviews: 72, popularity: 75, badge: "Limited", colors: ["Black"] },
  { brand: "Louis Vuitton", name: "Noir Leather Tote", gender: "Women", subcategory: "Handbags", price: 1850, originalPrice: 2200, rating: 4.9, reviews: 112, popularity: 92, badge: "New", colors: ["Black", "Beige"] },
  { brand: "Gucci", name: "Marmont Shoulder Bag", gender: "Women", subcategory: "Handbags", price: 2380, rating: 4.9, reviews: 87, popularity: 89, colors: ["Black"] },
  { brand: "H&M", name: "Aurum Aviator Sunglasses", gender: "Women", subcategory: "Accessories", price: 39, rating: 4.4, reviews: 510, popularity: 86, colors: ["Gold", "Black"] },

  // KIDS
  { brand: "H&M", name: "Organic Cotton Tee 2-Pack", gender: "Kids", subcategory: "T-Shirts", price: 19, rating: 4.7, reviews: 420, popularity: 90, colors: ["White", "Navy"] },
  { brand: "Nike", name: "Mini Swoosh Tee", gender: "Kids", subcategory: "T-Shirts", price: 25, rating: 4.6, reviews: 280, popularity: 84, colors: ["Black", "White"] },
  { brand: "Zara", name: "Boys Linen Set", gender: "Kids", subcategory: "Boys Clothing", price: 49, originalPrice: 65, rating: 4.5, reviews: 130, popularity: 72, colors: ["Beige", "Ivory"] },
  { brand: "Zara", name: "Girls Tulle Dress", gender: "Kids", subcategory: "Girls Clothing", price: 59, rating: 4.8, reviews: 180, popularity: 80, colors: ["Ivory", "Burgundy"] },
  { brand: "H&M", name: "School Uniform Blazer", gender: "Kids", subcategory: "School Wear", price: 45, rating: 4.5, reviews: 95, popularity: 68, colors: ["Navy", "Black"] },
  { brand: "Adidas", name: "Kids Padded Jacket", gender: "Kids", subcategory: "Jackets", price: 89, originalPrice: 120, rating: 4.7, reviews: 160, popularity: 78, badge: "Warm", colors: ["Black", "Olive"] },
  { brand: "Puma", name: "Kids Velcro Trainer", gender: "Kids", subcategory: "Shoes", price: 55, rating: 4.6, reviews: 240, popularity: 82, colors: ["White", "Navy"] },
  { brand: "Nike", name: "Kids Knit Beanie", gender: "Kids", subcategory: "Accessories", price: 18, rating: 4.4, reviews: 310, popularity: 76, colors: ["Black", "Gray", "Burgundy"] },
];

export const products: Product[] = seeds.map((s, i) => {
  const colors = s.colors ?? COLORS_POOL.slice(0, 3);
  return {
    id: String(i + 1),
    brand: s.brand,
    name: s.name,
    gender: s.gender,
    subcategory: s.subcategory,
    price: s.price,
    originalPrice: s.originalPrice,
    rating: s.rating,
    reviews: s.reviews,
    image: pickImage(s.gender, s.subcategory),
    sizes: sizesFor(s.subcategory, s.gender),
    colors,
    inStock: s.inStock ?? true,
    popularity: s.popularity,
    createdAt: Date.now() - i * 86400000,
    badge: s.badge,
  };
});

export function discountPercent(p: Product): number | null {
  if (!p.originalPrice || p.originalPrice <= p.price) return null;
  return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
}
