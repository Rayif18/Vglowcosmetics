import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Products",
  description: "Face wash, face cream, lip balm and face serum from VGlow Cosmetics.",
};

export default function ShopPage() {
  return <ProductGrid asPage />;
}
