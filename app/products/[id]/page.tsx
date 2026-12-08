import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import { PRODUCTS, getProduct } from "@/lib/products";
import { ratingFor, reviewsFor } from "@/lib/reviews";
import { SITE } from "@/lib/site";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import Stars from "@/components/Stars";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description, openGraph: { images: [{ url: product.image }] } };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const reviews = reviewsFor(product.id);
  const { avg, count } = ratingFor(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const reviewLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(`Hello VGlow Cosmetics! I bought the ${product.name} and I would like to share a review.`)}`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-8 md:py-10">
      <ProductDetail product={product} />

      <section id="reviews" aria-labelledby="reviews-title" className="mt-20 border-t border-line pt-12">
        <h2 id="reviews-title" className="font-heading text-2xl sm:text-3xl">Reviews</h2>

        {count === 0 ? (
          <p className="mt-4 text-muted">
            No reviews yet. Bought this product?{" "}
            <a href={reviewLink} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
              Send us your review on WhatsApp
            </a>.
          </p>
        ) : (
          <>
            <div className="mt-4 flex items-center gap-4">
              <span className="font-heading text-4xl text-gold">{avg.toFixed(1)}</span>
              <div>
                <Stars value={avg} count={count} hideLabel />
                <p className="mt-1 text-sm text-muted">Based on {count} {count === 1 ? "review" : "reviews"}</p>
              </div>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {reviews.map((r) => (
                <figure key={r.id} className="rounded-lg border border-line bg-card p-6">
                  <Stars value={r.rating} count={1} hideLabel />
                  <blockquote className="mt-3 text-sm leading-relaxed">{r.text}</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-fg">{r.name} - {r.city}</span>
                    <span className="mt-1 flex items-center gap-1 text-xs text-ok">
                      <BadgeCheck size={14} aria-hidden="true" /> Verified Buyer
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </section>

      <section aria-labelledby="related-title" className="mt-20">
        <h2 id="related-title" className="font-heading text-2xl sm:text-3xl">You may also like</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}