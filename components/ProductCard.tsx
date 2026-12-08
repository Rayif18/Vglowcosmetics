"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";
import { ratingFor } from "@/lib/reviews";
import SafeImage from "./SafeImage";
import Stars from "./Stars";
import Price from "./Price";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { avg, count } = ratingFor(product.id);
  const href = `/products/${product.id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
      <Link href={href} aria-label={`View ${product.name}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-card">
          <SafeImage
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width:1024px) 25vw, 50vw"
            className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-4 pb-5 pt-4">
        <p className="label">{product.label}</p>
        <h3 className="mt-2 line-clamp-1 font-heading text-[15px] text-fg md:text-lg">
          <Link href={href} className="hover:text-gold">{product.name}</Link>
        </h3>
                <p className="mt-1 line-clamp-1 text-[13px]">{product.cardLine}</p>
        <div className="mt-2"><Stars value={avg} count={count} size={14} /></div>
        <div className="mt-3 flex-1"><Price price={product.price} mrp={product.mrp} /></div>
        <button type="button" onClick={() => addItem(product.id)} className="btn btn-primary mt-4 w-full px-2">
          Add to cart<span className="sr-only">: {product.name}</span>
        </button>
      </div>
    </article>
  );
}