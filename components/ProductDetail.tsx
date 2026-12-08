"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/products";
import { ratingFor } from "@/lib/reviews";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import SafeImage from "./SafeImage";
import Stars from "./Stars";
import Price from "./Price";
import Accordion from "./Accordion";

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const { avg, count } = ratingFor(product.id);

  const add = () => addItem(product.id, qty);
  // Buy now: WhatsApp with this item only. The cart is not changed.
  const buyNow = () => {
    const link = generateWhatsAppLink(
      [{ id: product.id, name: product.name, price: product.price, qty }],
      product.price * qty,
    );
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/products" className="hover:text-gold">Products</Link> / <span className="text-fg">{product.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        {/* Tall on mobile (70% of screen height), 4:3 on desktop */}
        <div className="relative h-[70svh] max-h-[560px] overflow-hidden rounded-2xl border border-line bg-card md:sticky md:top-24 md:aspect-[4/3] md:h-auto md:max-h-none md:self-start">
          <SafeImage src={product.image} alt={product.alt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-center" />
        </div>

        <div>
          <p className="label">{product.label}</p>
          <h1 className="heading mt-2">{product.name}</h1>
          {product.detail && <p className="mt-1 text-sm">{product.detail}</p>}
          <a href="#reviews" className="mt-3 inline-block"><Stars value={avg} count={count} /></a>
          <div className="mt-4"><Price price={product.price} mrp={product.mrp} large /></div>

          <div className="mt-6 flex items-center gap-4">
            <span className="text-sm">Quantity</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:text-gold">
                <Minus size={16} aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-fg" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:text-gold">
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Desktop buttons. On mobile the sticky bar below is used. */}
          <div className="mt-6 hidden gap-3 md:grid md:grid-cols-2">
            <button type="button" onClick={add} className="btn btn-outline">Add to cart</button>
            <button type="button" onClick={buyNow} className="btn btn-primary"><MessageCircle size={18} aria-hidden="true" /> Buy now</button>
          </div>

          <div className="mt-8">
                        <Accordion
              items={[
                { title: "Description", content: product.description, defaultOpen: true },
                {
                  title: "Benefits",
                  content: (
                    <ul className="space-y-2">
                      {product.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check size={16} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  ),
                },
                { title: "How to Use", content: product.howToUse },
                { title: "Delivery and payment", content: "Cash on Delivery and UPI. Delivery in 3-5 days, all India. 7 days easy return." },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Mobile sticky bar: price always visible */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-2">
          <span className="mr-auto text-[18px] font-bold text-gold">{formatINR(product.price * qty)}</span>
          <button type="button" onClick={add} className="btn btn-outline px-4">Add to cart</button>
          <button type="button" onClick={buyNow} className="btn btn-primary px-4">Buy now</button>
        </div>
      </div>
    </div>
  );
}