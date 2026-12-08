import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

/** Home page (asPage=false) and /products (asPage=true). */
export default function ProductGrid({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";

  return (
    <section id="products" aria-labelledby="products-title" className="mx-auto max-w-6xl px-4 py-12 md:py-[72px]">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Heading id="products-title" className="heading">{asPage ? "All Products" : "Our Products"}</Heading>
          <div className="mt-3 h-0.5 w-10 bg-gold" aria-hidden="true" />
        </div>
        {!asPage && (
          <Link href="/products" className="shrink-0 text-sm text-gold hover:underline">View all products →</Link>
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {PRODUCTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.04} className="h-full">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}