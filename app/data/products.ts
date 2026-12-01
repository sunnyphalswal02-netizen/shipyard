export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  color: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "trail-daypack",
    name: "Trail Daypack",
    category: "Packs",
    price: 88,
    description:
      "A light, all-day pack with a clever place for everything and room for one more detour.",
    image: "/products/trail-daypack.svg",
    color: "#d7e1cc",
    badge: "Bestseller",
  },
  {
    id: "shoreline-flask",
    name: "Shoreline Flask",
    category: "Drinkware",
    price: 32,
    description:
      "Double-wall stainless steel keeps your coffee warm from first light to trailhead.",
    image: "/products/shoreline-flask.svg",
    color: "#f0d4b8",
  },
  {
    id: "weekender-tent",
    name: "Weekender Tent",
    category: "Shelter",
    price: 248,
    description:
      "A two-person home base that sets up quickly, so you can spend more time out there.",
    image: "/products/weekender-tent.svg",
    color: "#e5d7a8",
    badge: "New",
  },
  {
    id: "summit-cap",
    name: "Summit Cap",
    category: "Apparel",
    price: 36,
    description:
      "An easy-fitting cotton cap with a curved brim for sunny miles and slow mornings.",
    image: "/products/summit-cap.svg",
    color: "#d9d4e4",
  },
  {
    id: "camp-mug",
    name: "Camp Mug Set",
    category: "Drinkware",
    price: 44,
    description:
      "Two sturdy enamel mugs, ready for coffee at camp or a little fresh air at home.",
    image: "/products/camp-mug.svg",
    color: "#e7c7c2",
  },
  {
    id: "coast-blanket",
    name: "Coast Blanket",
    category: "Camp life",
    price: 74,
    description:
      "A soft, packable blanket for breezy beach afternoons and one-more-story campfires.",
    image: "/products/coast-blanket.svg",
    color: "#c5dce0",
  },
  {
    id: "field-binoculars",
    name: "Field Binoculars",
    category: "Essentials",
    price: 118,
    description:
      "Bring the faraway a little closer, from backyard birdwatching to big-sky weekends.",
    image: "/products/field-binoculars.svg",
    color: "#d1d8b8",
  },
  {
    id: "pocket-lantern",
    name: "Pocket Lantern",
    category: "Lighting",
    price: 52,
    description:
      "A warm, dimmable glow in a compact lantern that makes every campsite feel like yours.",
    image: "/products/pocket-lantern.svg",
    color: "#f0d2a4",
    badge: "Staff pick",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
