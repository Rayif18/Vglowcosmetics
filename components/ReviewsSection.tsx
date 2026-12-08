import { BadgeCheck, Star } from "lucide-react";
import { REVIEWS } from "@/lib/reviews";
import { getProduct } from "@/lib/products";
import Stars from "./Stars";
import Reveal from "./Reveal";

export default function ReviewsSection() {
  const empty = REVIEWS.length === 0;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="mx-auto max-w-6xl px-4 py-12 md:py-[72px]">
      <h2 id="reviews-title" className="heading">Reviews</h2>
      <div className="mt-3 h-0.5 w-10 bg-gold" aria-hidden="true" />
      {empty && <p className="mt-4">Real reviews from our customers will appear here.</p>}

      <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-6">
        {empty
          ? [0, 1, 2].map((i) => (
              <figure key={i} className="rounded-2xl border border-dashed border-line bg-card px-4 pb-5 pt-4">
                <div className="flex gap-0.5 text-dim" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={16} />)}
                </div>
                <blockquote className="mt-4 text-dim">Your review will appear here</blockquote>
                <figcaption className="mt-5 text-sm text-dim">
                  Name - City
                  <span className="mt-2 flex items-center gap-1 text-xs">
                    <BadgeCheck size={14} aria-hidden="true" /> Verified Buyer
                  </span>
                </figcaption>
              </figure>
            ))
          : REVIEWS.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.04} className="h-full">
                <figure className="h-full rounded-2xl border border-line bg-card px-4 pb-5 pt-4">
                  <Stars value={r.rating} count={1} hideLabel />
                  <blockquote className="mt-4 text-fg">{r.text}</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-fg">{r.name} - {r.city}</span>
                    <span className="text-muted"> on {getProduct(r.productId)?.name}</span>
                    <span className="mt-2 flex items-center gap-1 text-xs text-ok">
                      <BadgeCheck size={14} aria-hidden="true" /> Verified Buyer
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
      </div>
    </section>
  );
}