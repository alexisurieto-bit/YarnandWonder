import bloomTote from "@/assets/bloom-tote.asset.json";
import cloudBlanket from "@/assets/cloud-blanket.asset.json";
import mabelBunny from "@/assets/mabel-bunny.asset.json";
import roseCushion from "@/assets/rose-cushion.asset.json";
import sageHat from "@/assets/sage-hat.asset.json";
import skyScarf from "@/assets/sky-scarf.asset.json";

export type ProductCategory = "Accessories" | "Home" | "Baby" | "Toys";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  alt: string;
  description: string;
  details: string[];
  note: string;
};

export const products: Product[] = [
  {
    id: "bloom-tote",
    name: "Bloom Tote",
    category: "Accessories",
    price: 5800,
    image: bloomTote.url,
    alt: "Dusty rose and cream floral crochet tote bag",
    description: "A rose and cream granny-square crochet tote with two handles and an open top.",
    details: ["Cotton yarn", "Floral granny-square design", "Comfortable double handles"],
    note: "Each floral arrangement has its own subtle character.",
  },
  {
    id: "cloud-blanket",
    name: "Cloud Blanket",
    category: "Baby",
    price: 9200,
    image: cloudBlanket.url,
    alt: "Folded soft blue and cream crocheted baby blanket",
    description: "A blue and cream crochet blanket finished with a scalloped border.",
    details: ["Soft baby-friendly yarn", "Scalloped border", "Lightweight, cozy texture"],
    note: "Colour combinations can be discussed in your order request.",
  },
  {
    id: "mabel-bunny",
    name: "Mabel Bunny",
    category: "Toys",
    price: 4200,
    image: mabelBunny.url,
    alt: "Cream crocheted bunny with long ears and a dusty rose bow",
    description: "A cream crochet bunny with long ears and a rose neck bow.",
    details: ["Soft cotton-blend yarn", "Embroidered facial details", "Removable neck bow"],
    note: "Small decorative details may not suit very young children.",
  },
  {
    id: "sage-sunhat",
    name: "Sage Sunhat",
    category: "Accessories",
    price: 4600,
    image: sageHat.url,
    alt: "Sage green crocheted bucket hat with scalloped brim",
    description: "A sage crochet bucket hat with a wavy brim.",
    details: ["Breathable cotton yarn", "Soft scalloped brim", "Flexible, packable shape"],
    note: "Sizing preferences can be included in your order request.",
  },
  {
    id: "rose-garden-cushion",
    name: "Rose Garden Cushion",
    category: "Home",
    price: 6400,
    image: roseCushion.url,
    alt: "Dusty rose floral crochet cushion on a cream plinth",
    description: "A cushion with rose and cream floral granny squares on the front.",
    details: ["Cushion insert included", "Floral granny-square front", "Simple envelope-style back"],
    note: "Natural yarn and handmade stitches give every piece small variations.",
  },
  {
    id: "sky-scarf",
    name: "Sky Scarf",
    category: "Accessories",
    price: 3800,
    image: skyScarf.url,
    alt: "Soft blue crochet scarf with cream stripes and fringe",
    description: "A blue crochet scarf with cream stripes and fringed ends.",
    details: ["Soft acrylic-blend yarn", "Hand-twisted fringe", "Generous wrap length"],
    note: "Ask about alternative colours when sending your request.",
  },
];

export const productCategories: Array<"All" | ProductCategory> = [
  "All",
  "Accessories",
  "Home",
  "Baby",
  "Toys",
];

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
