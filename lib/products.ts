import { Product } from "@/types";

const API_URL = "https://fakestoreapi.com";

const LOCAL_PRODUCTS: Product[] = [
  {
    id: 101,
    title: "Aura Minimalist Watch",
    price: 195.00,
    description: "A sleek, silver-mesh wrist watch with a clean white face and silver markers. Precision quartz movement meeting timeless design.",
    category: "jewelery",
    image: "/products/aura-watch.png",
    rating: { rate: 4.9, count: 124 }
  },
  {
    id: 102,
    title: "Luxe Leather Weekender",
    price: 450.00,
    description: "Premium tan leather travel bag with brass hardware. Handcrafted for the sophisticated traveler who values durability and style.",
    category: "men's clothing",
    image: "/products/luxe-bag.png",
    rating: { rate: 4.8, count: 86 }
  },
  {
    id: 103,
    title: "Sonic Pulse Headphones",
    price: 299.00,
    description: "Matte black over-ear wireless headphones with industry-leading noise cancellation and acoustic precision.",
    category: "electronics",
    image: "/products/sonic-headphones.png",
    rating: { rate: 5.0, count: 210 }
  },
  {
    id: 104,
    title: "Nordic Oak Chair",
    price: 850.00,
    description: "Minimalist wooden chair crafted from sustainably sourced light oak with a premium white fabric cushion.",
    category: "electronics", // Using electronics for now to fit existing filters
    image: "/products/nordic-chair.png",
    rating: { rate: 4.7, count: 45 }
  },
  {
    id: 105,
    title: "Velvet Night Candle",
    price: 65.00,
    description: "A luxury scented candle in a dark amber glass jar. Notes of sandalwood, oud, and midnight jasmine.",
    category: "jewelery",
    image: "/products/velvet-candle.png",
    rating: { rate: 4.9, count: 312 }
  }
];

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    const apiProducts = await res.json();
    return [...LOCAL_PRODUCTS, ...apiProducts];
  } catch (error) {
    console.error("API error, falling back to local products:", error);
    return LOCAL_PRODUCTS;
  }
}

export async function getProduct(id: string): Promise<Product | undefined> {
  const localProduct = LOCAL_PRODUCTS.find(p => p.id === Number(id));
  if (localProduct) return localProduct;

  try {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) return undefined;
    return res.json();
  } catch (error) {
    return undefined;
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    const res = await fetch(`${API_URL}/products/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    const apiCategories = await res.json();
    // In a real app we'd also add any new local categories here
    return apiCategories;
  } catch (error) {
    return ["electronics", "jewelery", "men's clothing", "women's clothing"];
  }
}
