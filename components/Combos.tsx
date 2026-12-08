"use client";

import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import { COMBOS, getProduct } from "@/lib/products";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";

export default function Combos() {
  const { addItem } = useCart();

  return (
    <section id="combos" aria-labelledby="combos-title" className="mx-auto max-w-6xl px-4 pb-12 md:pb-[72px]">
      <h2 id="combos-title" className="heading">Combos</h2>
      <div className="mt-3 h-0.5 w-10 bg-gold" aria-hidden="true" />
      <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
        {COMBOS.map((c) => {
          const items = c.includes.flatMap((id) => {
            const p = getProduct(id);
            return p ? [p] : [];
          });
          return (
            <Reveal key={c.id} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-card px-4 pb-5 pt-4">
                <div className="flex gap-2" aria-hidden="true">
                  {items.map((p) => (
                    <div key={p.id} className="relative h-16 w-16 overflow-hidden rounded-xl bg-bg">
                      <SafeImage src={p.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <h3 className="mt-4 font-heading text-xl text-fg">{c.name}</h3>
                <p className="mt-1 flex-1 text-sm">{items.map((p) => p.name).join(" + ")}</p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[18px] font-bold text-gold">{formatINR(c.price)}</span>
                  <s className="text-[13px] text-dim"><span className="sr-only">Price if bought separately </span>{formatINR(c.mrp)}</s>
                  <span className="text-[13px] font-medium text-gold">Save {formatINR(c.mrp - c.price)}</span>
                </div>
                <button type="button" onClick={() => addItem(c.id)} className="btn btn-primary mt-4 w-full">
                  Add to cart<span className="sr-only">: {c.name}</span>
                </button>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}