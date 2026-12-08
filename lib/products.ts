// Sellable items. Prices in INR. `mrp` is the printed MRP (strike-through only shown when mrp > price).
// To hide a strike-through, delete that product's `mrp` line.

export type Product = {
  id: string;
  name: string;
  label: string;
  detail?: string; // shade / weight line under the product name
  price: number;
  mrp?: number;
  cardLine: string; // one line, shown on the card
  description: string; // product page: Description
  benefits: string[]; // product page: Benefits (tick list)
  howToUse: string; // product page: How to Use
  image: string;
  alt: string;
};

export type Combo = { id: string; name: string; includes: string[]; price: number; mrp: number };

export const PRODUCTS: readonly Product[] = [
  {
    id: "face-wash",
    name: "V Glow Face Wash",
    label: "Face care",
    price: 199,
    mrp: 200,
    cardLine: "Daily deep cleansing. Removes dirt, oil, makeup.",
    description:
      "Daily deep cleansing. Removes dirt, oil and makeup. A gentle, non-drying, foaming cleanser for morning and night.",
    benefits: [
      "Deep cleanses",
      "Removes dirt, oil and makeup",
      "Gentle and non-drying",
      "Foaming cleanser",
      "For daily use, morning and night",
      "Suitable for all skin types",
    ],
    howToUse: "Wet your face, take a small amount, massage gently and rinse. Use morning and night.",
    image: "/images/products/1-facewash.jpg",
    alt: "V Glow Face Wash",
  },
  {
    id: "whitening-cream",
    name: "V Glow Whitening Cream",
    label: "Face care",
    price: 999,
    mrp: 1000,
    cardLine: "For brighter, even-toned, hydrated skin.",
    description:
      "For brighter, even-toned, hydrated skin. Reduces dark spots and dullness. Velvety texture that absorbs fast.",
    benefits: [
      "Brightens skin",
      "Evens skin tone",
      "Deeply hydrates",
      "Reduces dark spots and dullness",
      "Velvety, fast-absorbing texture",
      "Sits well under sunscreen",
    ],
    howToUse:
      "Apply a small amount on a clean face and massage gently until absorbed. Use morning and night. Use sunscreen in the day.",
    image: "/images/products/2-whitening-cream.jpg",
    alt: "V Glow Whitening Cream jar",
  },
  {
    id: "lip-balm",
    name: "V Glow Lip Balm",
    label: "Lip care",
    detail: "Shade: Nude Shade | Weight: 10g",
    price: 299,
    mrp: 300,
    cardLine: "Smooth, creamy, deep hydration for dry lips.",
    description:
      "A smooth, creamy lip balm with deep hydration. Non-sticky, for dry or chapped lips. Nude Shade, 10g.",
    benefits: [
      "Smooth, creamy texture",
      "Deep hydration",
      "Non-sticky",
      "Repairs dry and chapped lips",
      "Gives a soft nude tint",
      "For daily use",
    ],
    howToUse: "Apply directly on your lips. Reapply as needed.",
    image: "/images/products/3-lipbalm.jpg",
    alt: "V Glow Lip Balm in Nude Shade",
  },
  {
    id: "mystic-perfume",
    name: "Mystic Perfume",
    label: "Fragrance",
    price: 799,
    mrp: 1000,
    cardLine: "Earthy, fresh, floral, calm balanced fragrance.",
    description:
      "A calm, balanced, long-lasting fragrance. Top notes: earthy, fresh. Heart: floral. Base: rich earthy.",
    benefits: [
      "Calm, balanced fragrance",
      "Long-lasting",
      "For daily and evening use",
      "Unisex",
    ],
    howToUse: "Spray on pulse points such as wrist and neck. Do not rub. Reapply after 6-8 hours if needed.",
    image: "/images/products/4-mystic-perfume.jpg",
    alt: "Mystic Perfume bottle",
  },
];

// mrp for combos = what the items cost if bought separately.
export const COMBOS: readonly Combo[] = [
  { id: "glow-duo", name: "Glow Duo", includes: ["face-wash", "whitening-cream"], price: 1098, mrp: 1198 },
  { id: "full-glow-kit", name: "Full Glow Kit", includes: ["face-wash", "whitening-cream", "lip-balm", "mystic-perfume"], price: 2095, mrp: 2296 },
];

type Sellable = { id: string; name: string; price: number };

/** Everything the cart can hold: products and combos. */
export const PRODUCT_MAP: ReadonlyMap<string, Sellable> = new Map<string, Sellable>(
  [...PRODUCTS, ...COMBOS].map((i) => [i.id, i] as const),
);

/** Single products only (used for product pages). */
export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

/** Small picture for the cart: a product's own photo, or the first product in a combo. */
export function getThumb(id: string): string | undefined {
  const p = getProduct(id);
  if (p) return p.image;
  const c = COMBOS.find((x) => x.id === id);
  return c ? getProduct(c.includes[0])?.image : undefined;
}